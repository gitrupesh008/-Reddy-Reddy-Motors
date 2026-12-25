import { FormEvent, useEffect, useState } from 'react';
import { CheckCircle2, AlertCircle, Loader2, MessageCircle, Copy, Check } from 'lucide-react';
import { EnquiryCategory, VehicleModel } from '../types';
import { formatIndianPhone, isSafeMediaUrl } from '../utils/links';

interface EnquiryFormProps {
  category: EnquiryCategory;
  vehicles: VehicleModel[];
  defaultVehicleModel?: string;
  submitLabel: string;
  sourcePage: string;
  compact?: boolean;
  darkSurface?: boolean;
  onSuccess?: (referenceCode: string) => void;
}

interface FormState {
  fullName: string;
  mobile: string;
  email: string;
  vehicleModel: string;
  fuelType: string;
  transmission: string;
  preferredDate: string;
  preferredTime: string;
  location: string;
  serviceType: string;
  existingVehicle: string;
  message: string;
  website: string; // honeypot
}

interface ConfirmationState {
  referenceCode: string;
  message: string;
  whatsappNumber: string;
  whatsappMessage: string;
  whatsappUrl: string;
}

export function EnquiryForm({
  category,
  vehicles,
  defaultVehicleModel = '',
  submitLabel,
  sourcePage,
  compact = false,
  darkSurface = false,
  onSuccess,
}: EnquiryFormProps) {
  const [form, setForm] = useState<FormState>({
    fullName: '',
    mobile: '',
    email: '',
    vehicleModel: defaultVehicleModel,
    fuelType: '',
    transmission: '',
    preferredDate: '',
    preferredTime: '',
    location: 'Vatluru Showroom, Eluru',
    serviceType: '',
    existingVehicle: '',
    message: '',
    website: '',
  });
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [confirmation, setConfirmation] = useState<ConfirmationState | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (defaultVehicleModel) {
      setForm((prev) => ({ ...prev, vehicleModel: defaultVehicleModel }));
    }
  }, [defaultVehicleModel]);

  const inputBase = darkSurface
    ? 'w-full px-3.5 py-2.5 text-[14px] rounded-md bg-white/10 border border-white/25 text-white placeholder:text-slate-300 focus:bg-white/15 focus:border-white focus:outline-none transition-colors'
    : 'w-full px-3.5 py-2.5 text-[14px] rounded-md bg-white border border-[#CBD5E1] text-[#0F172A] placeholder:text-[#94A3B8] focus:border-[#1B3B96] focus:outline-none transition-colors';

  const selectBase = darkSurface
    ? 'w-full px-3.5 py-2.5 text-[14px] rounded-md bg-[#162957] border border-white/25 text-white focus:border-white focus:outline-none transition-colors'
    : inputBase;

  const labelBase = darkSurface
    ? 'block text-[13px] font-medium text-slate-200 mb-1.5'
    : 'block text-[13px] font-medium text-[#1E293B] mb-1.5';

  const handleCopyMessage = async () => {
    if (!confirmation?.whatsappMessage) return;
    try {
      await navigator.clipboard.writeText(confirmation.whatsappMessage);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);

    const trimmedName = form.fullName.trim();
    if (trimmedName.length < 2) {
      setError('Please enter your full name.');
      return;
    }

    const digits = form.mobile.replace(/\D/g, '');
    const normalizedMobile = digits.length === 12 && digits.startsWith('91') ? digits.slice(2) : digits;
    if (!/^[6-9]\d{9}$/.test(normalizedMobile)) {
      setError('Please enter a valid 10-digit Indian mobile number.');
      return;
    }

    if (form.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }

    if ((category === 'test_drive' || category === 'on_road_price') && !form.vehicleModel) {
      setError('Please select a preferred Maruti Suzuki ARENA model.');
      return;
    }

    setSubmitting(true);
    try {
      const response = await fetch('/api/enquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          category,
          fullName: trimmedName,
          mobile: normalizedMobile,
          email: form.email.trim(),
          vehicleModel: form.vehicleModel,
          fuelType: form.fuelType,
          transmission: form.transmission,
          preferredDate: form.preferredDate,
          preferredTime: form.preferredTime,
          location: form.location.trim(),
          serviceType: form.serviceType,
          existingVehicle: form.existingVehicle.trim(),
          message: form.message.trim(),
          sourcePage,
          website: form.website,
        }),
      });

      const data = await response.json().catch(() => ({}));
      if (!response.ok) {
        setError(data.error || 'Could not submit your enquiry right now. Please try again.');
        return;
      }

      const safeWhatsappUrl =
        typeof data.whatsappUrl === 'string' && isSafeMediaUrl(data.whatsappUrl)
          ? data.whatsappUrl
          : '';

      setConfirmation({
        referenceCode: data.referenceCode,
        message:
          data.message ||
          'Thank you! Your enquiry has been saved. Tap below to send all details directly to our WhatsApp.',
        whatsappNumber: typeof data.whatsappNumber === 'string' ? data.whatsappNumber : '',
        whatsappMessage: typeof data.whatsappMessage === 'string' ? data.whatsappMessage : '',
        whatsappUrl: safeWhatsappUrl,
      });
      setCopied(false);
      setForm({
        fullName: '',
        mobile: '',
        email: '',
        vehicleModel: defaultVehicleModel,
        fuelType: '',
        transmission: '',
        preferredDate: '',
        preferredTime: '',
        location: 'Vatluru Showroom, Eluru',
        serviceType: '',
        existingVehicle: '',
        message: '',
        website: '',
      });
      onSuccess?.(data.referenceCode);
    } catch {
      setError(
        'Network error submitting your enquiry. Please check your connection or call 9848655545.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  if (confirmation) {
    return (
      <div
        className={`rounded-lg p-6 border ${
          darkSurface
            ? 'bg-white/10 border-white/20 text-white'
            : 'bg-[#F0FDF4] border-[#BBF7D0] text-[#14532D]'
        }`}
        role="status"
      >
        <div className="flex items-start gap-3">
          <CheckCircle2
            className={`w-6 h-6 shrink-0 mt-0.5 ${
              darkSurface ? 'text-[#4ADE80]' : 'text-[#15803D]'
            }`}
          />
          <div className="space-y-3 flex-1 min-w-0">
            <div>
              <h4 className="font-display text-[18px] font-semibold">
                Enquiry Saved &amp; Ready for WhatsApp
              </h4>
              <p className={`text-[14px] mt-1 ${darkSurface ? 'text-slate-200' : 'text-[#166534]'}`}>
                {confirmation.message}
              </p>
              <p className={`text-[13px] tabular-nums mt-1 ${darkSurface ? 'text-slate-300' : 'text-[#15803D]'}`}>
                Reference ID: <strong>{confirmation.referenceCode}</strong>
                {confirmation.whatsappNumber && (
                  <> · WhatsApp: <strong>{formatIndianPhone(confirmation.whatsappNumber)}</strong></>
                )}
              </p>
            </div>

            {confirmation.whatsappMessage && (
              <pre
                className={`text-[12px] leading-relaxed whitespace-pre-wrap break-words rounded-md p-3.5 border font-sans ${
                  darkSurface
                    ? 'bg-black/25 border-white/15 text-slate-100'
                    : 'bg-white border-[#BBF7D0] text-[#1E293B]'
                }`}
              >
                {confirmation.whatsappMessage}
              </pre>
            )}

            <div className="flex flex-wrap items-center gap-2.5 pt-1">
              {confirmation.whatsappUrl && (
                <a
                  href={confirmation.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-5 py-2.5 text-[14px] font-semibold rounded-md bg-[#15803D] hover:bg-[#166534] text-white transition-colors whitespace-nowrap"
                >
                  <MessageCircle className="w-4 h-4 shrink-0" />
                  <span>Send Details on WhatsApp</span>
                </a>
              )}

              {confirmation.whatsappMessage && (
                <button
                  type="button"
                  onClick={() => void handleCopyMessage()}
                  className={`inline-flex items-center justify-center gap-1.5 px-4 py-2.5 text-[13px] font-semibold rounded-md border transition-colors whitespace-nowrap ${
                    darkSurface
                      ? 'border-white/30 text-white hover:bg-white/10'
                      : 'border-[#15803D]/40 bg-white text-[#14532D] hover:bg-[#DCFCE7]'
                  }`}
                >
                  {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                  <span>{copied ? 'Copied' : 'Copy Details'}</span>
                </button>
              )}

              <button
                type="button"
                onClick={() => setConfirmation(null)}
                className={`px-3 py-2.5 text-[13px] font-medium underline underline-offset-4 transition-colors whitespace-nowrap ${
                  darkSurface ? 'text-slate-200 hover:text-white' : 'text-[#166534] hover:text-[#14532D]'
                }`}
              >
                Submit Another Enquiry
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  const today = new Date().toISOString().split('T')[0];

  return (
    <form onSubmit={handleSubmit} className="space-y-4" noValidate>
      {/* Hidden honeypot field for spam protection */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor={`website-${category}`}>Website</label>
        <input
          id={`website-${category}`}
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={form.website}
          onChange={(e) => setForm({ ...form, website: e.target.value })}
        />
      </div>

      {error && (
        <div
          role="alert"
          className={`flex items-start gap-2.5 p-3.5 rounded-md border text-[13px] ${
            darkSurface
              ? 'bg-red-950/60 border-red-400/50 text-red-100'
              : 'bg-red-50 border-red-200 text-red-800'
          }`}
        >
          <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
          <span>{error}</span>
        </div>
      )}

      <div className={`grid grid-cols-1 ${compact ? 'sm:grid-cols-2' : 'md:grid-cols-2'} gap-4`}>
        <div>
          <label htmlFor={`name-${category}`} className={labelBase}>
            Full Name <span className={darkSurface ? 'text-red-300' : 'text-red-600'}>*</span>
          </label>
          <input
            id={`name-${category}`}
            type="text"
            required
            placeholder="Enter your full name"
            value={form.fullName}
            onChange={(e) => setForm({ ...form, fullName: e.target.value })}
            className={inputBase}
          />
        </div>

        <div>
          <label htmlFor={`mobile-${category}`} className={labelBase}>
            Mobile Number <span className={darkSurface ? 'text-red-300' : 'text-red-600'}>*</span>
          </label>
          <input
            id={`mobile-${category}`}
            type="tel"
            required
            inputMode="numeric"
            placeholder="10-digit mobile number"
            value={form.mobile}
            onChange={(e) => setForm({ ...form, mobile: e.target.value })}
            className={`${inputBase} tabular-nums`}
          />
        </div>

        <div>
          <label htmlFor={`email-${category}`} className={labelBase}>
            Email Address
          </label>
          <input
            id={`email-${category}`}
            type="email"
            placeholder="you@example.com"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            className={inputBase}
          />
        </div>

        {(category === 'test_drive' ||
          category === 'on_road_price' ||
          category === 'finance' ||
          category === 'service' ||
          category === 'exchange') && (
          <div>
            <label htmlFor={`model-${category}`} className={labelBase}>
              {category === 'service' ? 'Vehicle Model' : 'Preferred Car Model'}{' '}
              {(category === 'test_drive' || category === 'on_road_price') && (
                <span className={darkSurface ? 'text-red-300' : 'text-red-600'}>*</span>
              )}
            </label>
            <select
              id={`model-${category}`}
              value={form.vehicleModel}
              onChange={(e) => setForm({ ...form, vehicleModel: e.target.value })}
              className={selectBase}
            >
              <option value="">Select model</option>
              {vehicles.map((v) => (
                <option key={v.slug} value={v.name}>
                  {v.name}
                </option>
              ))}
              {category === 'service' && <option value="Other Maruti Suzuki Model">Other Maruti Suzuki Model</option>}
            </select>
          </div>
        )}

        {category === 'on_road_price' && (
          <>
            <div>
              <label htmlFor={`fuel-${category}`} className={labelBase}>
                Preferred Fuel Type
              </label>
              <select
                id={`fuel-${category}`}
                value={form.fuelType}
                onChange={(e) => setForm({ ...form, fuelType: e.target.value })}
                className={selectBase}
              >
                <option value="">Select fuel type</option>
                <option value="Petrol">Petrol</option>
                <option value="CNG">CNG</option>
                <option value="Undecided">Undecided — Advise me</option>
              </select>
            </div>
            <div>
              <label htmlFor={`trans-${category}`} className={labelBase}>
                Preferred Transmission
              </label>
              <select
                id={`trans-${category}`}
                value={form.transmission}
                onChange={(e) => setForm({ ...form, transmission: e.target.value })}
                className={selectBase}
              >
                <option value="">Select transmission</option>
                <option value="Manual">Manual</option>
                <option value="AMT / Automatic">AMT / Automatic</option>
                <option value="Undecided">Undecided — Advise me</option>
              </select>
            </div>
          </>
        )}

        {category === 'test_drive' && (
          <>
            <div>
              <label htmlFor={`date-${category}`} className={labelBase}>
                Preferred Test Drive Date
              </label>
              <input
                id={`date-${category}`}
                type="date"
                min={today}
                value={form.preferredDate}
                onChange={(e) => setForm({ ...form, preferredDate: e.target.value })}
                className={`${inputBase} tabular-nums`}
              />
            </div>
            <div>
              <label htmlFor={`time-${category}`} className={labelBase}>
                Preferred Time
              </label>
              <select
                id={`time-${category}`}
                value={form.preferredTime}
                onChange={(e) => setForm({ ...form, preferredTime: e.target.value })}
                className={selectBase}
              >
                <option value="">Select preferred slot</option>
                <option value="Morning (9:30 AM – 12:00 PM)">Morning (9:30 AM – 12:00 PM)</option>
                <option value="Afternoon (12:00 PM – 4:00 PM)">Afternoon (12:00 PM – 4:00 PM)</option>
                <option value="Evening (4:00 PM – 7:00 PM)">Evening (4:00 PM – 7:00 PM)</option>
              </select>
            </div>
          </>
        )}

        {category === 'service' && (
          <>
            <div>
              <label htmlFor={`serviceType-${category}`} className={labelBase}>
                Service Requirement
              </label>
              <select
                id={`serviceType-${category}`}
                value={form.serviceType}
                onChange={(e) => setForm({ ...form, serviceType: e.target.value })}
                className={selectBase}
              >
                <option value="">Select service type</option>
                <option value="Periodic Maintenance">Periodic Maintenance</option>
                <option value="General Inspection / Check-up">General Inspection / Check-up</option>
                <option value="Repair / Diagnostics">Repair / Diagnostics</option>
                <option value="Genuine Spare Parts Enquiry">Genuine Spare Parts Enquiry</option>
              </select>
            </div>
            <div>
              <label htmlFor={`date-srv-${category}`} className={labelBase}>
                Preferred Service Date
              </label>
              <input
                id={`date-srv-${category}`}
                type="date"
                min={today}
                value={form.preferredDate}
                onChange={(e) => setForm({ ...form, preferredDate: e.target.value })}
                className={`${inputBase} tabular-nums`}
              />
            </div>
          </>
        )}

        {category === 'exchange' && (
          <div>
            <label htmlFor={`existing-${category}`} className={labelBase}>
              Existing Car (Make / Model / Year)
            </label>
            <input
              id={`existing-${category}`}
              type="text"
              placeholder="e.g., Alto 2018 / Swift 2020"
              value={form.existingVehicle}
              onChange={(e) => setForm({ ...form, existingVehicle: e.target.value })}
              className={inputBase}
            />
          </div>
        )}

        {(category === 'test_drive' || category === 'on_road_price' || category === 'exchange' || category === 'general') && (
          <div>
            <label htmlFor={`location-${category}`} className={labelBase}>
              Preferred Location
            </label>
            <input
              id={`location-${category}`}
              type="text"
              placeholder="e.g., Vatluru, Eluru"
              value={form.location}
              onChange={(e) => setForm({ ...form, location: e.target.value })}
              className={inputBase}
            />
          </div>
        )}
      </div>

      {!compact && (
        <div>
          <label htmlFor={`message-${category}`} className={labelBase}>
            {category === 'on_road_price' ? 'Additional Requirements' : 'Additional Message'}
          </label>
          <textarea
            id={`message-${category}`}
            rows={3}
            placeholder="Share variant preference, exchange request, or any questions for our team..."
            value={form.message}
            onChange={(e) => setForm({ ...form, message: e.target.value })}
            className={inputBase}
          />
        </div>
      )}

      <button
        type="submit"
        disabled={submitting}
        className={`w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 text-[14px] font-semibold rounded-md transition-colors disabled:opacity-70 disabled:cursor-not-allowed ${
          darkSurface
            ? 'bg-white text-[#0D1B3E] hover:bg-slate-100'
            : 'bg-[#1B3B96] text-white hover:bg-[#142D73]'
        }`}
      >
        {submitting && <Loader2 className="w-4 h-4 animate-spin" />}
        <span>{submitting ? 'Submitting...' : submitLabel}</span>
      </button>
    </form>
  );
}
