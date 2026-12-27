type AnalyticsEventName = 'phone_click' | 'whatsapp_click' | 'booking_enquiry_submit';

declare global {
  interface Window {
    dataLayer?: Array<Record<string, unknown>>;
  }
}

/**
 * Pushes privacy-conscious interaction events to GTM.
 * Do not include customer names, phone numbers, or booking details.
 */
export function trackAnalyticsEvent(
  event: AnalyticsEventName,
  parameters: Record<string, unknown> = {}
) {
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({ event, ...parameters });
}
