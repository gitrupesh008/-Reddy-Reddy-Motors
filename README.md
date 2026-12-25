# Reddy & Reddy Motors – Maruti Suzuki ARENA Eluru Website

Complete responsive dealership website and backend API for **Reddy & Reddy Motors**, an authorized Maruti Suzuki ARENA dealership at Old NH-5 Road, Vatluru, Eluru, Andhra Pradesh.

## Key Capabilities

- **Public Dealership Pages**: Home, About Us, Our Cars (all 8 ARENA models with official vehicle imagery from `arenaofeluru.com`, body/fuel filters, and 3-model comparison), Individual Vehicle Detail pages, What We Offer (Services), Finance & Insurance (with illustrative EMI calculator), Book a Test Drive, Get On-Road Price, Gallery with lightbox, and Contact Us with embedded Google Map.
- **Lead Generation Backend (`server.ts`)**: Express API (`POST /api/enquiries`) validating all 6 enquiry categories (Test Drive, On-Road Price, Finance, Service, Exchange, General), Indian 10-digit mobile numbers, honeypot spam protection, rate limiting, and atomic file storage in `data/dealership-store.json`.
- **Dealer Admin Console (`/admin`)**:
  - Set up your admin password securely on first visit right in the browser.
  - View, search, filter, update statuses, and export enquiries as CSV.
  - Update vehicle starting prices, disclaimer notes, availability notes, and photo URLs live.
  - Update sales phone, service phone, WhatsApp number, email, Google Maps URL, and timings centrally.
- **SEO Ready**: Unique route titles/meta descriptions, OpenGraph/Twitter tags, canonical URLs, dynamic `/robots.txt` and `/sitemap.xml`, and `AutoDealer` + `FAQPage` JSON-LD schema.

## Deployment (Node.js / Linux / Plesk)

1. Optionally set `APP_URL` and `PORT` in `.env` (defaults to `3000`).
2. Install dependencies: `npm install`
3. Build production bundle: `npm run build`
4. Start production server: `npm start`

## GitHub Pages

The public frontend is deployed to GitHub Pages by `.github/workflows/pages.yml` on pushes to `main`. GitHub Pages serves static files only; enquiry submission and the dealer admin API require the Node.js server described above.
