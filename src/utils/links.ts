import type { EnquiryCategory } from '../types';

export const CATEGORY_LABELS: Record<EnquiryCategory, string> = {
  test_drive: 'Test Drive Enquiry',
  on_road_price: 'On-Road Price Enquiry',
  finance: 'Finance & Insurance Enquiry',
  service: 'Service Appointment',
  exchange: 'Car Exchange Enquiry',
  general: 'General Enquiry',
};

export interface WhatsappEnquiryPayload {
  referenceCode: string;
  category: EnquiryCategory;
  fullName: string;
  mobile: string;
  email?: string;
  vehicleModel?: string;
  fuelType?: string;
  transmission?: string;
  preferredDate?: string;
  preferredTime?: string;
  location?: string;
  serviceType?: string;
  existingVehicle?: string;
  message?: string;
}

export function buildWhatsappUrl(rawNumber: string, message: string): string {
  const digits = rawNumber.replace(/\D/g, '');
  const withCountry = digits.length === 10 ? `91${digits}` : digits;
  const encoded = encodeURIComponent(message);
  return `https://wa.me/${withCountry}?text=${encoded}`;
}

export function formatEnquiryWhatsappMessage(data: WhatsappEnquiryPayload): string {
  const lines: string[] = [
    'Hello Reddy & Reddy Motors,',
    '',
    `New *${CATEGORY_LABELS[data.category] || 'Enquiry'}* (Ref: ${data.referenceCode})`,
    `Name: ${data.fullName}`,
    `Mobile: ${data.mobile}`,
  ];
  if (data.email) lines.push(`Email: ${data.email}`);
  if (data.vehicleModel) lines.push(`Model: ${data.vehicleModel}`);
  if (data.fuelType) lines.push(`Fuel Type: ${data.fuelType}`);
  if (data.transmission) lines.push(`Transmission: ${data.transmission}`);
  if (data.serviceType) lines.push(`Service Type: ${data.serviceType}`);
  if (data.existingVehicle) lines.push(`Existing Vehicle: ${data.existingVehicle}`);
  if (data.preferredDate) lines.push(`Preferred Date: ${data.preferredDate}`);
  if (data.preferredTime) lines.push(`Preferred Time: ${data.preferredTime}`);
  if (data.location) lines.push(`Location: ${data.location}`);
  if (data.message) lines.push(`Message: ${data.message}`);
  return lines.join('\n');
}

export function buildTelUrl(rawNumber: string): string {
  const digits = rawNumber.replace(/\D/g, '');
  const withCountry = digits.length === 10 ? `+91${digits}` : `+${digits}`;
  return `tel:${withCountry}`;
}

export function formatIndianPhone(rawNumber: string): string {
  const digits = rawNumber.replace(/\D/g, '');
  if (digits.length === 10) {
    return `+91 ${digits.slice(0, 5)} ${digits.slice(5)}`;
  }
  return rawNumber;
}

export function isSafeMediaUrl(url?: string): boolean {
  if (!url) return false;
  if (url.startsWith('/') && !url.startsWith('//')) return true;
  try {
    const parsed = new URL(url);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}
