import { useEffect, useState, type FormEvent } from 'react';
import { Check, Copy, ExternalLink, MapPin, MessageCircle, Phone } from 'lucide-react';
import { trackAnalyticsEvent } from '../utils/analytics';
import {
  SITE_CONFIG,
  TRIP_TYPE_OPTIONS,
  VEHICLE_OPTIONS,
  type TripTypeOption,
  type VehicleOption,
} from '../data/siteContent';
import {
  buildWhatsAppUrl,
  formatWhatsAppEnquiryMessage,
  getTodayIsoDate,
  validateBookingForm,
  type BookingFormData,
  type BookingFormErrors,
} from '../utils/booking';

export interface BookingPrefill {
  pickupLocation?: string;
  dropLocation?: string;
  tripType?: TripTypeOption;
  vehiclePreference?: VehicleOption;
  nonce: number;
}

interface BookingSectionProps {
  prefill: BookingPrefill | null;
}

interface SubmittedEnquiry {
  message: string;
  whatsappUrl: string;
}

const INPUT_BASE =
  'w-full bg-white border border-[#C9D2DF] px-4 py-3.5 text-base text-[#142B4A] placeholder-[#7C8798] focus:border-[#DF2434] focus:outline-none transition-colors';

const INPUT_ERROR = 'border-[#E07A5F] focus:border-[#E07A5F]';

export function BookingSection({ prefill }: BookingSectionProps) {
  const todayIso = getTodayIsoDate();

  const [formData, setFormData] = useState<BookingFormData>({
    customerName: '',
    mobileNumber: '',
    pickupLocation: '',
    dropLocation: '',
    journeyDate: todayIso,
    tripType: 'Outstation Taxi',
    vehiclePreference: 'Sedan',
    additionalRequirements: '',
  });

  const [errors, setErrors] = useState<BookingFormErrors>({});
  const [submitted, setSubmitted] = useState<SubmittedEnquiry | null>(null);
  const [copied, setCopied] = useState(false);

  // Sync pre-selected vehicle, service, or destination clicked elsewhere on the page
  useEffect(() => {
    if (!prefill) return;
    setSubmitted(null);
    setFormData((prev) => ({
      ...prev,
      pickupLocation: prefill.pickupLocation ?? prev.pickupLocation,
      dropLocation: prefill.dropLocation ?? prev.dropLocation,
      tripType: prefill.tripType ?? prev.tripType,
      vehiclePreference: prefill.vehiclePreference ?? prev.vehiclePreference,
    }));
    setErrors((prev) => ({
      ...prev,
      ...(prefill.pickupLocation ? { pickupLocation: undefined } : {}),
      ...(prefill.dropLocation ? { dropLocation: undefined } : {}),
    }));
  }, [prefill]);

  const updateField = <K extends keyof BookingFormData>(
    key: K,
    value: BookingFormData[K]
  ) => {
    setFormData((prev) => ({ ...prev, [key]: value }));
    if (errors[key]) {
      setErrors((prev) => ({ ...prev, [key]: undefined }));
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validateBookingForm(formData, getTodayIsoDate());
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      const firstErrorField = Object.keys(validationErrors)[0];
      const el = document.getElementById(`booking-${firstErrorField}`);
      el?.focus();
      return;
    }

    const message = formatWhatsAppEnquiryMessage(formData);
    const whatsappUrl = buildWhatsAppUrl(message);

    // A validated enquiry was handed off to WhatsApp; this is not a confirmed booking.
    trackAnalyticsEvent('booking_enquiry_submit', { enquiry_channel: 'whatsapp' });

    setErrors({});
    setCopied(false);
    setSubmitted({ message, whatsappUrl });

    // Open WhatsApp via a safe anchor click (avoids window.open)
    const link = document.createElement('a');
    link.href = whatsappUrl;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleCopyMessage = async () => {
    if (!submitted) return;
    try {
      await navigator.clipboard.writeText(submitted.message);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  const handleReset = () => {
    setSubmitted(null);
    setCopied(false);
    setErrors({});
    setFormData({
      customerName: '',
      mobileNumber: '',
      pickupLocation: '',
      dropLocation: '',
      journeyDate: getTodayIsoDate(),
      tripType: 'Outstation Taxi',
      vehiclePreference: 'Sedan',
      additionalRequirements: '',
    });
  };

  return (
    <section
      id="booking"
      aria-labelledby="booking-heading"
      className="booking-panel bg-[#F5F7FA] text-[#142B4A] py-12 sm:py-16"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left column: Direct reservation guidance */}
          <div className="lg:col-span-5">
            <p className="text-sm font-medium tracking-[0.12em] text-[#DF2434] mb-3">
              Booking Enquiry
            </p>
            <h2
              id="booking-heading"
              className="font-display text-[clamp(2rem,3.6vw,3.25rem)] leading-[1.1] font-semibold text-[#142B4A]"
              style={{ textWrap: 'balance' }}
            >
              Request Your Trip Quotation
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#536176] max-w-md">
              Complete the enquiry form with your route and travel date. On submission, your
              formatted booking request opens directly in WhatsApp addressed to our reservations
              desk.
            </p>

            <div className="mt-6 space-y-4 pt-5 border-t border-[#D8DFE9]">
              <a
                href={SITE_CONFIG.telHref}
                className="flex items-start gap-4 group"
              >
                <div className="w-11 h-11 shrink-0 border border-[#D4DAE4] group-hover:border-[#DF2434] flex items-center justify-center text-[#DF2434] transition-colors">
                  <Phone className="w-4 h-4" aria-hidden="true" />
                </div>
                <div>
                  <span className="block text-sm text-[#536176]">Call Direct</span>
                  <span className="mt-0.5 block text-base font-semibold text-[#142B4A] group-hover:text-[#DF2434] transition-colors tabular-nums">
                    {SITE_CONFIG.phoneDisplay}
                  </span>
                </div>
              </a>

              <a
                href={buildWhatsAppUrl(
                  `Hello ${SITE_CONFIG.brandName}, I would like to book a taxi.`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-4 group"
              >
                <div className="w-11 h-11 shrink-0 border border-[#D4DAE4] group-hover:border-[#DF2434] flex items-center justify-center text-[#DF2434] transition-colors">
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                </div>
                <div>
                  <span className="block text-xs text-[#667085]">WhatsApp Reservations</span>
                  <span className="mt-0.5 block text-lg font-medium text-[#142B4A] group-hover:text-[#DF2434] transition-colors tabular-nums">
                    {SITE_CONFIG.phoneDisplay}
                  </span>
                </div>
              </a>

              <div className="flex items-start gap-4">
                <div className="w-11 h-11 shrink-0 border border-[#D4DAE4] flex items-center justify-center text-[#DF2434]">
                  <MapPin className="w-4 h-4" aria-hidden="true" />
                </div>
                <div>
                  <span className="block text-xs text-[#667085]">Operating Location</span>
                  <span className="mt-0.5 block text-base font-medium text-[#142B4A]">
                    {SITE_CONFIG.locationLabel}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Right column: Enquiry form or confirmation state */}
          <div className="lg:col-span-7 bg-white border border-[#E3E8EF] p-6 sm:p-10">
            {submitted ? (
              <div className="space-y-6" role="status" aria-live="polite">
                <div>
                  <p className="text-xs font-medium tracking-[0.14em] text-[#DF2434] mb-2">
                    Enquiry Ready for WhatsApp
                  </p>
                  <h3 className="font-display text-3xl font-semibold text-[#142B4A]">
                    Confirm &amp; Send Your Message
                  </h3>
                  <p className="mt-2 text-sm text-[#667085] leading-relaxed">
                    Your booking enquiry has been formatted for{' '}
                    <span className="text-[#142B4A] tabular-nums whitespace-nowrap">
                      {SITE_CONFIG.phoneDisplay}
                    </span>
                    . If WhatsApp did not open automatically, use the button below to send it directly.
                  </p>
                </div>

                <pre className="bg-[#0A0A0A] border border-[#2A2A27] p-5 text-sm leading-relaxed text-[#E5E2DA] whitespace-pre-wrap font-sans overflow-x-auto">
                  {submitted.message}
                </pre>

                <div className="flex flex-col sm:flex-row gap-3">
                  <a
                    href={submitted.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-semibold text-[#142B4A] bg-[#DF2434] hover:bg-[#BD1828] transition-colors flex-1"
                  >
                    <MessageCircle className="w-4 h-4" aria-hidden="true" />
                    <span>Open WhatsApp</span>
                    <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>

                  <button
                    type="button"
                    onClick={handleCopyMessage}
                    className="inline-flex items-center justify-center gap-2 px-5 py-3.5 text-sm font-medium text-[#142B4A] border border-[#D4DAE4] hover:border-[#DF2434] transition-colors cursor-pointer whitespace-nowrap"
                  >
                    {copied ? (
                      <>
                        <Check className="w-4 h-4 text-[#DF2434]" aria-hidden="true" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-4 h-4" aria-hidden="true" />
                        <span>Copy Message</span>
                      </>
                    )}
                  </button>
                </div>

                <div className="pt-4 border-t border-[#E3E8EF] flex flex-wrap items-center gap-6 text-sm">
                  <button
                    type="button"
                    onClick={() => setSubmitted(null)}
                    className="text-[#DF2434] hover:text-[#BD1828] transition-colors cursor-pointer"
                  >
                    Edit Enquiry Details
                  </button>
                  <button
                    type="button"
                    onClick={handleReset}
                    className="text-[#667085] hover:text-[#142B4A] transition-colors cursor-pointer"
                  >
                    Start New Enquiry
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="booking-customerName"
                      className="block text-sm font-semibold text-[#344054] mb-1.5"
                    >
                      Customer Name <span className="text-[#DF2434]">*</span>
                    </label>
                    <input
                      id="booking-customerName"
                      name="customerName"
                      type="text"
                      autoComplete="name"
                      required
                      value={formData.customerName}
                      onChange={(e) => updateField('customerName', e.target.value)}
                      placeholder="Your full name"
                      aria-invalid={Boolean(errors.customerName)}
                      aria-describedby={errors.customerName ? 'err-customerName' : undefined}
                      className={`${INPUT_BASE} ${errors.customerName ? INPUT_ERROR : ''}`}
                    />
                    {errors.customerName && (
                      <p id="err-customerName" className="mt-1.5 text-xs text-[#F2A68D]">
                        {errors.customerName}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="booking-mobileNumber"
                      className="block text-xs font-medium text-[#344054] mb-2"
                    >
                      Mobile Number <span className="text-[#DF2434]">*</span>
                    </label>
                    <input
                      id="booking-mobileNumber"
                      name="mobileNumber"
                      type="tel"
                      autoComplete="tel"
                      required
                      value={formData.mobileNumber}
                      onChange={(e) => updateField('mobileNumber', e.target.value)}
                      placeholder="e.g. 98422 12345"
                      aria-invalid={Boolean(errors.mobileNumber)}
                      aria-describedby={errors.mobileNumber ? 'err-mobileNumber' : undefined}
                      className={`${INPUT_BASE} tabular-nums ${errors.mobileNumber ? INPUT_ERROR : ''}`}
                    />
                    {errors.mobileNumber && (
                      <p id="err-mobileNumber" className="mt-1.5 text-xs text-[#F2A68D]">
                        {errors.mobileNumber}
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="booking-pickupLocation"
                      className="block text-xs font-medium text-[#344054] mb-2"
                    >
                      Pickup Location <span className="text-[#DF2434]">*</span>
                    </label>
                    <input
                      id="booking-pickupLocation"
                      name="pickupLocation"
                      type="text"
                      required
                      value={formData.pickupLocation}
                      onChange={(e) => updateField('pickupLocation', e.target.value)}
                      placeholder="e.g. Coimbatore Airport / RS Puram"
                      aria-invalid={Boolean(errors.pickupLocation)}
                      aria-describedby={errors.pickupLocation ? 'err-pickupLocation' : undefined}
                      className={`${INPUT_BASE} ${errors.pickupLocation ? INPUT_ERROR : ''}`}
                    />
                    {errors.pickupLocation && (
                      <p id="err-pickupLocation" className="mt-1.5 text-xs text-[#F2A68D]">
                        {errors.pickupLocation}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="booking-dropLocation"
                      className="block text-xs font-medium text-[#344054] mb-2"
                    >
                      Drop Location <span className="text-[#DF2434]">*</span>
                    </label>
                    <input
                      id="booking-dropLocation"
                      name="dropLocation"
                      type="text"
                      required
                      value={formData.dropLocation}
                      onChange={(e) => updateField('dropLocation', e.target.value)}
                      placeholder="e.g. Ooty / Kodaikanal / Bengaluru"
                      aria-invalid={Boolean(errors.dropLocation)}
                      aria-describedby={errors.dropLocation ? 'err-dropLocation' : undefined}
                      className={`${INPUT_BASE} ${errors.dropLocation ? INPUT_ERROR : ''}`}
                    />
                    {errors.dropLocation && (
                      <p id="err-dropLocation" className="mt-1.5 text-xs text-[#F2A68D]">
                        {errors.dropLocation}
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                  <div>
                    <label
                      htmlFor="booking-journeyDate"
                      className="block text-xs font-medium text-[#344054] mb-2"
                    >
                      Journey Date <span className="text-[#DF2434]">*</span>
                    </label>
                    <input
                      id="booking-journeyDate"
                      name="journeyDate"
                      type="date"
                      required
                      min={todayIso}
                      value={formData.journeyDate}
                      onChange={(e) => updateField('journeyDate', e.target.value)}
                      aria-invalid={Boolean(errors.journeyDate)}
                      aria-describedby={errors.journeyDate ? 'err-journeyDate' : undefined}
                      className={`${INPUT_BASE} tabular-nums [color-scheme:light] ${
                        errors.journeyDate ? INPUT_ERROR : ''
                      }`}
                    />
                    {errors.journeyDate && (
                      <p id="err-journeyDate" className="mt-1.5 text-xs text-[#F2A68D]">
                        {errors.journeyDate}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="booking-tripType"
                      className="block text-xs font-medium text-[#344054] mb-2"
                    >
                      Trip Type <span className="text-[#DF2434]">*</span>
                    </label>
                    <select
                      id="booking-tripType"
                      name="tripType"
                      required
                      value={formData.tripType}
                      onChange={(e) => updateField('tripType', e.target.value as TripTypeOption)}
                      className={INPUT_BASE}
                    >
                      {TRIP_TYPE_OPTIONS.map((option) => (
                        <option key={option} value={option} className="bg-white text-[#142B4A]">
                          {option}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="booking-vehiclePreference"
                      className="block text-xs font-medium text-[#344054] mb-2"
                    >
                      Vehicle Preference <span className="text-[#DF2434]">*</span>
                    </label>
                    <select
                      id="booking-vehiclePreference"
                      name="vehiclePreference"
                      required
                      value={formData.vehiclePreference}
                      onChange={(e) =>
                        updateField('vehiclePreference', e.target.value as VehicleOption)
                      }
                      className={INPUT_BASE}
                    >
                      {VEHICLE_OPTIONS.map((option) => (
                        <option key={option} value={option} className="bg-white text-[#142B4A]">
                          {option}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="booking-additionalRequirements"
                    className="block text-xs font-medium text-[#344054] mb-2"
                  >
                    Additional Requirements <span className="text-[#7C7971]">(optional)</span>
                  </label>
                  <textarea
                    id="booking-additionalRequirements"
                    name="additionalRequirements"
                    rows={3}
                    value={formData.additionalRequirements}
                    onChange={(e) => updateField('additionalRequirements', e.target.value)}
                    placeholder="Pickup time, number of passengers, return date, luggage details, or sightseeing stops"
                    className={`${INPUT_BASE} resize-y`}
                  />
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    className="w-full inline-flex items-center justify-center gap-2.5 px-7 py-4 text-sm font-semibold text-[#142B4A] bg-[#DF2434] hover:bg-[#BD1828] transition-colors cursor-pointer"
                  >
                    <MessageCircle className="w-4 h-4 stroke-[2]" aria-hidden="true" />
                    <span>Send Enquiry via WhatsApp</span>
                  </button>
                  <p className="mt-3 text-xs text-[#667085] text-center">
                    No payment is collected here. You will receive a direct quotation on WhatsApp.
                  </p>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
