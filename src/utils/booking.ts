import { SITE_CONFIG, type TripTypeOption, type VehicleOption } from '../data/siteContent';

export interface BookingFormData {
  customerName: string;
  mobileNumber: string;
  pickupLocation: string;
  dropLocation: string;
  journeyDate: string;
  tripType: TripTypeOption;
  vehiclePreference: VehicleOption;
  additionalRequirements: string;
}

export type BookingFormErrors = Partial<Record<keyof BookingFormData, string>>;

/**
 * Strips whitespace, hyphens, parentheses, and a leading +91/91/0 country prefix
 * to extract the core 10-digit Indian mobile number when applicable.
 */
export function normalizeIndianMobile(raw: string): string {
  const digits = raw.replace(/\D/g, '');
  if (digits.length === 12 && digits.startsWith('91')) {
    return digits.slice(2);
  }
  if (digits.length === 11 && digits.startsWith('0')) {
    return digits.slice(1);
  }
  return digits;
}

/**
 * Checks whether the supplied phone string is a valid 10-digit Indian mobile number
 * (starts with 6–9) or a valid international number between 10 and 15 digits.
 */
export function isValidPhoneNumber(raw: string): boolean {
  const trimmed = raw.trim();
  if (!trimmed) return false;
  const digits = trimmed.replace(/\D/g, '');

  // Explicit international number with '+' other than India (+91)
  if (trimmed.startsWith('+') && !trimmed.startsWith('+91')) {
    return digits.length >= 10 && digits.length <= 15;
  }

  const local = normalizeIndianMobile(trimmed);
  return /^[6-9]\d{9}$/.test(local);
}

/**
 * Returns today's date in YYYY-MM-DD local format.
 */
export function getTodayIsoDate(now: Date = new Date()): string {
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

/**
 * Validates booking enquiry inputs and returns per-field error messages.
 */
export function validateBookingForm(
  data: BookingFormData,
  todayIso: string = getTodayIsoDate()
): BookingFormErrors {
  const errors: BookingFormErrors = {};

  if (data.customerName.trim().length < 2) {
    errors.customerName = 'Please enter your full name.';
  }

  if (!data.mobileNumber.trim()) {
    errors.mobileNumber = 'Please enter your mobile number.';
  } else if (!isValidPhoneNumber(data.mobileNumber)) {
    errors.mobileNumber = 'Enter a valid 10-digit Indian mobile number (or international number with +).';
  }

  if (data.pickupLocation.trim().length < 2) {
    errors.pickupLocation = 'Please enter a pickup location.';
  }

  if (data.dropLocation.trim().length < 2) {
    errors.dropLocation = 'Please enter a drop location or destination.';
  }

  if (!data.journeyDate.trim()) {
    errors.journeyDate = 'Please select your journey date.';
  } else if (data.journeyDate < todayIso) {
    errors.journeyDate = 'Journey date cannot be in the past.';
  }

  if (!data.tripType) {
    errors.tripType = 'Please choose a trip type.';
  }

  if (!data.vehiclePreference) {
    errors.vehiclePreference = 'Please select a preferred vehicle.';
  }

  return errors;
}

/**
 * Formats an ISO date string (YYYY-MM-DD) into a clear readable date (e.g., 28 Dec 2026).
 */
export function formatJourneyDate(isoDate: string): string {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(isoDate.trim());
  if (!match) return isoDate;
  const [, year, month, day] = match;
  const months = [
    'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
    'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec',
  ];
  const monthIdx = Number(month) - 1;
  if (monthIdx < 0 || monthIdx > 11) return isoDate;
  return `${Number(day)} ${months[monthIdx]} ${year}`;
}

/**
 * Builds the plain-text WhatsApp enquiry message addressed to RACE TRACK TRAVELS.
 */
export function formatWhatsAppEnquiryMessage(data: BookingFormData): string {
  const lines = [
    `Hello ${SITE_CONFIG.brandName},`,
    '',
    'I would like to request a taxi booking quotation with the following details:',
    '',
    `Name: ${data.customerName.trim()}`,
    `Mobile: ${data.mobileNumber.trim()}`,
    `Pickup Location: ${data.pickupLocation.trim()}`,
    `Drop Location: ${data.dropLocation.trim()}`,
    `Journey Date: ${formatJourneyDate(data.journeyDate)}`,
    `Trip Type: ${data.tripType}`,
    `Vehicle Preference: ${data.vehiclePreference}`,
  ];

  const notes = data.additionalRequirements.trim();
  if (notes) {
    lines.push(`Additional Requirements: ${notes}`);
  }

  lines.push('', 'Please share availability and quotation. Thank you.');
  return lines.join('\n');
}

/**
 * Builds a complete WhatsApp deep link targeting +91 90801 28297 with pre-filled message.
 */
export function buildWhatsAppUrl(message?: string): string {
  if (!message || !message.trim()) {
    return SITE_CONFIG.whatsappBaseUrl;
  }
  return `${SITE_CONFIG.whatsappBaseUrl}?text=${encodeURIComponent(message)}`;
}

/**
 * Builds a quick WhatsApp deep link for a specific vehicle, service, or route enquiry.
 */
export function buildQuickWhatsAppUrl(context: string): string {
  return buildWhatsAppUrl(
    `Hello ${SITE_CONFIG.brandName}, I would like to enquire about ${context}. Please share availability and a quotation.`
  );
}
