import 'dotenv/config';
import express, { Request, Response, NextFunction } from 'express';
import crypto from 'crypto';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import {
  DEFAULT_SETTINGS,
  DEFAULT_VEHICLES,
} from './src/data/defaultData';
import {
  buildWhatsappUrl,
  formatEnquiryWhatsappMessage,
} from './src/utils/links';
import type {
  DealershipSettings,
  EnquiryCategory,
  EnquiryRecord,
  EnquiryStatus,
  VehicleModel,
} from './src/types';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.basename(__dirname) === 'dist' ? path.resolve(__dirname, '..') : __dirname;

const DATA_DIR = path.resolve(ROOT_DIR, 'data');
const STORE_PATH = path.resolve(DATA_DIR, 'dealership-store.json');
const PORT = Number(process.env.PORT) || 3000;

interface AdminCredential {
  salt: string;
  hash: string;
  claimedAt: string;
}

interface StoreData {
  settings: DealershipSettings;
  vehicles: VehicleModel[];
  enquiries: EnquiryRecord[];
  adminCredential: AdminCredential | null;
}

interface SessionRecord {
  createdAt: number;
  expiresAt: number;
}

const VALID_CATEGORIES = new Set<EnquiryCategory>([
  'test_drive',
  'on_road_price',
  'finance',
  'service',
  'exchange',
  'general',
]);

const VALID_STATUSES = new Set<EnquiryStatus>([
  'new',
  'contacted',
  'scheduled',
  'closed',
]);

const sessions = new Map<string, SessionRecord>();
const rateBuckets = new Map<string, { count: number; resetAt: number }>();

const SESSION_TTL_MS = 24 * 60 * 60 * 1000;

function ensureStore(): StoreData {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  if (!fs.existsSync(STORE_PATH)) {
    const initial: StoreData = {
      settings: { ...DEFAULT_SETTINGS },
      vehicles: DEFAULT_VEHICLES.map((v) => ({ ...v })),
      enquiries: [],
      adminCredential: null,
    };
    writeStore(initial);
    return initial;
  }
  try {
    const raw = fs.readFileSync(STORE_PATH, 'utf-8');
    const parsed = JSON.parse(raw) as Partial<StoreData>;
    const defaultBySlug = new Map(DEFAULT_VEHICLES.map((v) => [v.slug, v]));
    const loadedVehicles =
      Array.isArray(parsed.vehicles) && parsed.vehicles.length > 0
        ? parsed.vehicles.map((v) => {
            if (!v.imageUrl) {
              const fallback = defaultBySlug.get(v.slug);
              if (fallback?.imageUrl) {
                return { ...v, imageUrl: fallback.imageUrl };
              }
            }
            return v;
          })
        : DEFAULT_VEHICLES.map((v) => ({ ...v }));
    return {
      settings: { ...DEFAULT_SETTINGS, ...(parsed.settings || {}) },
      vehicles: loadedVehicles,
      enquiries: Array.isArray(parsed.enquiries) ? parsed.enquiries : [],
      adminCredential: parsed.adminCredential || null,
    };
  } catch (err) {
    console.error('Failed to parse dealership store; initializing fresh defaults.', err);
    const fallback: StoreData = {
      settings: { ...DEFAULT_SETTINGS },
      vehicles: DEFAULT_VEHICLES.map((v) => ({ ...v })),
      enquiries: [],
      adminCredential: null,
    };
    return fallback;
  }
}

function writeStore(data: StoreData): void {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  const tmpPath = `${STORE_PATH}.${crypto.randomBytes(4).toString('hex')}.tmp`;
  fs.writeFileSync(tmpPath, JSON.stringify(data, null, 2), 'utf-8');
  fs.renameSync(tmpPath, STORE_PATH);
}

function hashPassword(password: string, saltHex?: string): { salt: string; hash: string } {
  const salt = saltHex || crypto.randomBytes(16).toString('hex');
  const hash = crypto.scryptSync(password, Buffer.from(salt, 'hex'), 64).toString('hex');
  return { salt, hash };
}

function safeEqualHex(a: string, b: string): boolean {
  const bufA = Buffer.from(a, 'hex');
  const bufB = Buffer.from(b, 'hex');
  if (bufA.length !== bufB.length) return false;
  return crypto.timingSafeEqual(bufA, bufB);
}

function cleanString(value: unknown, maxLen = 200): string {
  if (typeof value !== 'string') return '';
  return value.trim().replace(/\s+/g, ' ').slice(0, maxLen);
}

function cleanMultiline(value: unknown, maxLen = 1000): string {
  if (typeof value !== 'string') return '';
  return value.trim().slice(0, maxLen);
}

function validateSafeUrl(value: string, allowLocalPath = false): boolean {
  if (!value) return true;
  if (allowLocalPath && value.startsWith('/') && !value.startsWith('//')) {
    return true;
  }
  try {
    const parsed = new URL(value);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}

function csvCell(value: unknown): string {
  let str = String(value ?? '').replace(/\r?\n/g, ' ');
  if (/^[=+\-@\t\r]/.test(str)) {
    str = `'${str}`;
  }
  return `"${str.replace(/"/g, '""')}"`;
}

function checkRateLimit(key: string, maxRequests: number, windowMs: number): boolean {
  const now = Date.now();
  const entry = rateBuckets.get(key);
  if (!entry || entry.resetAt <= now) {
    rateBuckets.set(key, { count: 1, resetAt: now + windowMs });
    return true;
  }
  if (entry.count >= maxRequests) {
    return false;
  }
  entry.count += 1;
  return true;
}

function requireAdmin(req: Request, res: Response, next: NextFunction): void {
  const authHeader = req.headers.authorization || '';
  if (!authHeader.startsWith('Bearer ')) {
    res.status(401).json({ error: 'Authentication required.' });
    return;
  }
  const token = authHeader.slice(7).trim();
  const session = sessions.get(token);
  if (!session || session.expiresAt <= Date.now()) {
    sessions.delete(token);
    res.status(401).json({ error: 'Session expired. Please sign in again.' });
    return;
  }
  next();
}

async function startServer() {
  const app = express();
  app.set('trust proxy', 1);
  app.use(express.json({ limit: '200kb' }));

  // Ensure store exists at boot
  ensureStore();

  app.get('/api/health', (_req, res) => {
    res.json({ status: 'ok', timestamp: new Date().toISOString() });
  });

  app.get('/api/bootstrap', (_req, res) => {
    const store = ensureStore();
    res.json({
      settings: store.settings,
      vehicles: store.vehicles,
    });
  });

  // Public Enquiry Submission
  app.post('/api/enquiries', async (req, res) => {
    const clientIp = req.ip || 'unknown';
    if (!checkRateLimit(`enquiry:${clientIp}`, 15, 15 * 60 * 1000)) {
      res.status(429).json({
        error: 'Too many enquiries submitted recently. Please wait a few minutes or call us directly.',
      });
      return;
    }

    const body = req.body || {};

    // Honeypot spam protection
    if (typeof body.website === 'string' && body.website.trim().length > 0) {
      res.status(400).json({ error: 'Invalid submission detected.' });
      return;
    }

    const category = cleanString(body.category, 30) as EnquiryCategory;
    if (!VALID_CATEGORIES.has(category)) {
      res.status(400).json({ error: 'Please select a valid enquiry category.' });
      return;
    }

    const fullName = cleanString(body.fullName, 120);
    if (fullName.length < 2) {
      res.status(400).json({ error: 'Please enter your full name.' });
      return;
    }

    const rawMobile = typeof body.mobile === 'string' ? body.mobile.replace(/\D/g, '') : '';
    const mobile = rawMobile.length === 12 && rawMobile.startsWith('91') ? rawMobile.slice(2) : rawMobile;
    if (!/^[6-9]\d{9}$/.test(mobile)) {
      res.status(400).json({
        error: 'Please enter a valid 10-digit Indian mobile number.',
      });
      return;
    }

    const email = cleanString(body.email, 160);
    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      res.status(400).json({ error: 'Please enter a valid email address.' });
      return;
    }

    const now = new Date();
    const id = crypto.randomUUID();
    const referenceCode = `RRM-${now.getFullYear().toString().slice(-2)}${String(
      now.getMonth() + 1
    ).padStart(2, '0')}-${crypto.randomBytes(2).toString('hex').toUpperCase()}`;

    const enquiry: EnquiryRecord = {
      id,
      referenceCode,
      category,
      status: 'new',
      fullName,
      mobile,
      email,
      vehicleModel: cleanString(body.vehicleModel, 80),
      fuelType: cleanString(body.fuelType, 40),
      transmission: cleanString(body.transmission, 40),
      preferredDate: cleanString(body.preferredDate, 30),
      preferredTime: cleanString(body.preferredTime, 40),
      location: cleanString(body.location, 120),
      message: cleanMultiline(body.message, 1000),
      serviceType: cleanString(body.serviceType, 80),
      existingVehicle: cleanString(body.existingVehicle, 120),
      sourcePage: cleanString(body.sourcePage, 80) || '/',
      adminNotes: '',
      createdAt: now.toISOString(),
    };

    let targetWhatsappNumber = DEFAULT_SETTINGS.whatsappNumber;
    try {
      const store = ensureStore();
      targetWhatsappNumber = store.settings.whatsappNumber || DEFAULT_SETTINGS.whatsappNumber;
      store.enquiries.unshift(enquiry);
      writeStore(store);
    } catch (err) {
      console.error('Failed to persist enquiry:', err);
      res.status(500).json({
        error: 'We could not save your enquiry right now. Please call us directly on 9848655545.',
      });
      return;
    }

    const whatsappMessage = formatEnquiryWhatsappMessage(enquiry);
    const whatsappUrl = buildWhatsappUrl(targetWhatsappNumber, whatsappMessage);

    res.status(201).json({
      success: true,
      referenceCode: enquiry.referenceCode,
      category: enquiry.category,
      createdAt: enquiry.createdAt,
      whatsappNumber: targetWhatsappNumber,
      whatsappMessage,
      whatsappUrl,
      message: 'Your enquiry has been saved. Tap below to send all details directly to our WhatsApp.',
    });
  });

  // Admin Auth Status
  app.get('/api/admin/status', (_req, res) => {
    const store = ensureStore();
    const claimed = Boolean(store.adminCredential);
    res.json({
      claimed,
      needsFirstRunSetup: !claimed,
    });
  });

  // First-Run Admin Setup (locks itself once claimed)
  app.post('/api/admin/claim', (req, res) => {
    const clientIp = req.ip || 'unknown';
    if (!checkRateLimit(`admin-claim:${clientIp}`, 10, 15 * 60 * 1000)) {
      res.status(429).json({ error: 'Too many setup attempts. Please wait and try again.' });
      return;
    }

    const store = ensureStore();
    if (store.adminCredential) {
      res.status(409).json({ error: 'Admin password has already been configured.' });
      return;
    }

    const password = typeof req.body?.password === 'string' ? req.body.password : '';
    if (password.length < 8 || password.length > 128) {
      res.status(400).json({ error: 'Please choose a password between 8 and 128 characters.' });
      return;
    }

    const { salt, hash } = hashPassword(password);
    store.adminCredential = {
      salt,
      hash,
      claimedAt: new Date().toISOString(),
    };
    writeStore(store);

    const token = crypto.randomBytes(32).toString('hex');
    const now = Date.now();
    sessions.set(token, { createdAt: now, expiresAt: now + SESSION_TTL_MS });

    res.status(201).json({
      token,
      expiresInMs: SESSION_TTL_MS,
      message: 'Admin password created and signed in.',
    });
  });

  // Admin Login
  app.post('/api/admin/login', (req, res) => {
    const clientIp = req.ip || 'unknown';
    if (!checkRateLimit(`admin-login:${clientIp}`, 12, 15 * 60 * 1000)) {
      res.status(429).json({ error: 'Too many sign-in attempts. Please wait 15 minutes.' });
      return;
    }

    const password = typeof req.body?.password === 'string' ? req.body.password : '';
    if (!password) {
      res.status(400).json({ error: 'Please enter the admin password.' });
      return;
    }

    const store = ensureStore();
    if (!store.adminCredential) {
      res.status(409).json({ error: 'Admin setup has not been completed yet.' });
      return;
    }
    const computed = hashPassword(password, store.adminCredential.salt);
    const valid = safeEqualHex(computed.hash, store.adminCredential.hash);

    if (!valid) {
      res.status(401).json({ error: 'Incorrect admin password.' });
      return;
    }

    const token = crypto.randomBytes(32).toString('hex');
    const now = Date.now();
    sessions.set(token, { createdAt: now, expiresAt: now + SESSION_TTL_MS });

    res.json({ token, expiresInMs: SESSION_TTL_MS });
  });

  app.post('/api/admin/logout', (req, res) => {
    const authHeader = req.headers.authorization || '';
    if (authHeader.startsWith('Bearer ')) {
      sessions.delete(authHeader.slice(7).trim());
    }
    res.json({ ok: true });
  });

  // Protected Admin Routes
  app.get('/api/admin/enquiries', requireAdmin, (req, res) => {
    const store = ensureStore();
    const category = cleanString(req.query.category, 40);
    const status = cleanString(req.query.status, 40);
    const search = cleanString(req.query.q, 80).toLowerCase();

    let results = store.enquiries;
    if (category && category !== 'all') {
      results = results.filter((e) => e.category === category);
    }
    if (status && status !== 'all') {
      results = results.filter((e) => e.status === status);
    }
    if (search) {
      results = results.filter(
        (e) =>
          e.fullName.toLowerCase().includes(search) ||
          e.mobile.includes(search) ||
          e.referenceCode.toLowerCase().includes(search) ||
          e.vehicleModel.toLowerCase().includes(search)
      );
    }

    res.json({
      total: store.enquiries.length,
      filtered: results.length,
      enquiries: results,
    });
  });

  app.patch('/api/admin/enquiries/:id', requireAdmin, (req, res) => {
    const id = cleanString(req.params.id, 80);
    const store = ensureStore();
    const idx = store.enquiries.findIndex((e) => e.id === id);
    if (idx === -1) {
      res.status(404).json({ error: 'Enquiry not found.' });
      return;
    }

    const nextStatus = cleanString(req.body?.status, 20) as EnquiryStatus;
    if (nextStatus) {
      if (!VALID_STATUSES.has(nextStatus)) {
        res.status(400).json({ error: 'Invalid status value.' });
        return;
      }
      store.enquiries[idx].status = nextStatus;
    }

    if (typeof req.body?.adminNotes === 'string') {
      store.enquiries[idx].adminNotes = cleanMultiline(req.body.adminNotes, 1000);
    }

    writeStore(store);
    res.json({ enquiry: store.enquiries[idx] });
  });

  app.delete('/api/admin/enquiries/:id', requireAdmin, (req, res) => {
    const id = cleanString(req.params.id, 80);
    const store = ensureStore();
    const before = store.enquiries.length;
    store.enquiries = store.enquiries.filter((e) => e.id !== id);
    if (store.enquiries.length === before) {
      res.status(404).json({ error: 'Enquiry not found.' });
      return;
    }
    writeStore(store);
    res.json({ ok: true });
  });

  app.get('/api/admin/enquiries/export.csv', requireAdmin, (_req, res) => {
    const store = ensureStore();
    const headers = [
      'Reference',
      'Date',
      'Category',
      'Status',
      'Name',
      'Mobile',
      'Email',
      'Vehicle Model',
      'Fuel',
      'Transmission',
      'Preferred Date',
      'Preferred Time',
      'Location',
      'Service Type',
      'Existing Vehicle',
      'Message',
      'Admin Notes',
    ];
    const rows = store.enquiries.map((e) =>
      [
        e.referenceCode,
        e.createdAt,
        e.category,
        e.status,
        e.fullName,
        e.mobile,
        e.email,
        e.vehicleModel,
        e.fuelType,
        e.transmission,
        e.preferredDate,
        e.preferredTime,
        e.location,
        e.serviceType,
        e.existingVehicle,
        e.message,
        e.adminNotes,
      ]
        .map(csvCell)
        .join(',')
    );
    const csv = [headers.map(csvCell).join(','), ...rows].join('\r\n');
    res.setHeader('Content-Type', 'text/csv; charset=utf-8');
    res.setHeader('Content-Disposition', 'attachment; filename="reddy-motors-enquiries.csv"');
    res.send(csv);
  });

  app.put('/api/admin/vehicles/:slug', requireAdmin, (req, res) => {
    const slug = cleanString(req.params.slug, 40);
    const store = ensureStore();
    const idx = store.vehicles.findIndex((v) => v.slug === slug);
    if (idx === -1) {
      res.status(404).json({ error: 'Vehicle model not found.' });
      return;
    }

    const body = req.body || {};
    const nextImageUrl = typeof body.imageUrl === 'string' ? body.imageUrl.trim() : store.vehicles[idx].imageUrl;
    if (!validateSafeUrl(nextImageUrl, true)) {
      res.status(400).json({ error: 'Image URL must start with https://, http://, or a local / path.' });
      return;
    }

    store.vehicles[idx] = {
      ...store.vehicles[idx],
      startingPriceDisplay:
        typeof body.startingPriceDisplay === 'string'
          ? cleanString(body.startingPriceDisplay, 60)
          : store.vehicles[idx].startingPriceDisplay,
      priceStatusNote:
        typeof body.priceStatusNote === 'string'
          ? cleanString(body.priceStatusNote, 180)
          : store.vehicles[idx].priceStatusNote,
      availabilityNote:
        typeof body.availabilityNote === 'string'
          ? cleanString(body.availabilityNote, 180)
          : store.vehicles[idx].availabilityNote,
      tagline:
        typeof body.tagline === 'string'
          ? cleanString(body.tagline, 180)
          : store.vehicles[idx].tagline,
      imageUrl: nextImageUrl,
      featured: typeof body.featured === 'boolean' ? body.featured : store.vehicles[idx].featured,
      updatedAt: new Date().toISOString().slice(0, 10),
    };

    writeStore(store);
    res.json({ vehicle: store.vehicles[idx] });
  });

  app.put('/api/admin/settings', requireAdmin, (req, res) => {
    const body = req.body || {};
    const store = ensureStore();

    const salesPhone = cleanString(body.salesPhone, 30) || store.settings.salesPhone;
    const servicePhone = cleanString(body.servicePhone, 30) || store.settings.servicePhone;
    const whatsappNumber = cleanString(body.whatsappNumber, 30) || store.settings.whatsappNumber;
    const email = cleanString(body.email, 160) || store.settings.email;
    const googleMapsUrl = cleanString(body.googleMapsUrl, 400) || store.settings.googleMapsUrl;

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      res.status(400).json({ error: 'Please provide a valid dealership email address.' });
      return;
    }
    if (!validateSafeUrl(googleMapsUrl, false)) {
      res.status(400).json({ error: 'Google Maps URL must be a valid https:// or http:// link.' });
      return;
    }

    store.settings = {
      ...store.settings,
      salesPhone,
      servicePhone,
      whatsappNumber,
      email,
      googleMapsUrl,
      showroomHours: cleanString(body.showroomHours, 120) || store.settings.showroomHours,
      serviceHours: cleanString(body.serviceHours, 120) || store.settings.serviceHours,
      defaultWhatsappMessage:
        cleanMultiline(body.defaultWhatsappMessage, 400) || store.settings.defaultWhatsappMessage,
    };

    writeStore(store);
    res.json({ settings: store.settings });
  });

  // Dynamic robots.txt & sitemap.xml
  app.get('/robots.txt', (req, res) => {
    const baseUrl = (process.env.APP_URL || `${req.protocol}://${req.get('host')}`).replace(/\/$/, '');
    res.type('text/plain').send(`User-agent: *\nAllow: /\nDisallow: /admin\n\nSitemap: ${baseUrl}/sitemap.xml\n`);
  });

  app.get('/sitemap.xml', (req, res) => {
    const baseUrl = (process.env.APP_URL || `${req.protocol}://${req.get('host')}`).replace(/\/$/, '');
    const store = ensureStore();
    const paths = [
      '/',
      '/about',
      '/cars',
      ...store.vehicles.map((v) => `/cars/${v.slug}`),
      '/services',
      '/finance',
      '/test-drive',
      '/on-road-price',
      '/gallery',
      '/contact',
    ];
    const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${paths
      .map((p) => `  <url><loc>${baseUrl}${p}</loc><changefreq>weekly</changefreq></url>`)
      .join('\n')}\n</urlset>`;
    res.type('application/xml').send(xml);
  });

  // Serve frontend (Vite dev middleware vs production dist)
  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(ROOT_DIR, 'dist');
    app.use(express.static(distDir));
    app.get('*', (req, res) => {
      if (req.path.startsWith('/api/')) {
        res.status(404).json({ error: 'API endpoint not found.' });
        return;
      }
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Reddy & Reddy Motors server running at http://localhost:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Server startup error:', err);
  process.exit(1);
});
