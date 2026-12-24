import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildQuickWhatsAppUrl,
  buildWhatsAppUrl,
  formatJourneyDate,
  formatWhatsAppEnquiryMessage,
  isValidPhoneNumber,
  normalizeIndianMobile,
  validateBookingForm,
  type BookingFormData,
} from './booking';
import { FLEET_VEHICLES, POPULAR_DESTINATIONS, SITE_CONFIG, TRAVEL_SERVICES } from '../data/siteContent';

const VALID_BOOKING: BookingFormData = {
  customerName: 'Arjun Karthik',
  mobileNumber: '+91 98422 12345',
  pickupLocation: 'Coimbatore Airport',
  dropLocation: 'Ooty',
  journeyDate: '2026-12-28',
  tripType: 'Hill-Station Trip',
  vehiclePreference: 'Innova Crysta',
  additionalRequirements: 'Need child seat and early morning pickup at 6 AM',
};

test('normalizeIndianMobile strips formatting and country code', () => {
  assert.equal(normalizeIndianMobile('+91 98422 12345'), '9842212345');
  assert.equal(normalizeIndianMobile('098422-12345'), '9842212345');
  assert.equal(normalizeIndianMobile('919842212345'), '9842212345');
});

test('isValidPhoneNumber validates Indian and international numbers', () => {
  assert.equal(isValidPhoneNumber('9842212345'), true);
  assert.equal(isValidPhoneNumber('+91 90801 28297'), true);
  assert.equal(isValidPhoneNumber('+44 7911 123456'), true);
  assert.equal(isValidPhoneNumber('12345'), false);
  assert.equal(isValidPhoneNumber('5123456789'), false);
  assert.equal(isValidPhoneNumber(''), false);
});

test('validateBookingForm catches missing and past fields', () => {
  const emptyErrors = validateBookingForm(
    {
      customerName: '',
      mobileNumber: '',
      pickupLocation: '',
      dropLocation: '',
      journeyDate: '',
      tripType: 'Local Taxi',
      vehiclePreference: 'Sedan',
      additionalRequirements: '',
    },
    '2026-12-24'
  );
  assert.ok(emptyErrors.customerName);
  assert.ok(emptyErrors.mobileNumber);
  assert.ok(emptyErrors.pickupLocation);
  assert.ok(emptyErrors.dropLocation);
  assert.ok(emptyErrors.journeyDate);

  const pastDateErrors = validateBookingForm(
    { ...VALID_BOOKING, journeyDate: '2026-12-23' },
    '2026-12-24'
  );
  assert.equal(pastDateErrors.journeyDate, 'Journey date cannot be in the past.');
});

test('validateBookingForm accepts valid booking enquiry', () => {
  const errors = validateBookingForm(VALID_BOOKING, '2026-12-24');
  assert.deepEqual(errors, {});
});

test('formatJourneyDate converts ISO dates cleanly', () => {
  assert.equal(formatJourneyDate('2026-12-28'), '28 Dec 2026');
  assert.equal(formatJourneyDate('2027-01-05'), '5 Jan 2027');
});

test('formatWhatsAppEnquiryMessage and buildWhatsAppUrl format correctly', () => {
  const message = formatWhatsAppEnquiryMessage(VALID_BOOKING);
  assert.match(message, /RACE TRACK TRAVELS/);
  assert.match(message, /Name: Arjun Karthik/);
  assert.match(message, /Mobile: \+91 98422 12345/);
  assert.match(message, /Pickup Location: Coimbatore Airport/);
  assert.match(message, /Drop Location: Ooty/);
  assert.match(message, /Journey Date: 28 Dec 2026/);
  assert.match(message, /Trip Type: Hill-Station Trip/);
  assert.match(message, /Vehicle Preference: Innova Crysta/);
  assert.match(message, /Additional Requirements: Need child seat/);

  const url = buildWhatsAppUrl(message);
  assert.ok(url.startsWith('https://wa.me/919080128297?text='));
  assert.equal(decodeURIComponent(url.split('?text=')[1]), message);

  assert.equal(buildWhatsAppUrl(), 'https://wa.me/919080128297');
  assert.ok(buildQuickWhatsAppUrl('Innova Crysta').startsWith('https://wa.me/919080128297?text='));
});

test('public site content exposes no internal tariff figures or fake ratings', () => {
  const serialized = JSON.stringify({
    SITE_CONFIG,
    FLEET_VEHICLES,
    TRAVEL_SERVICES,
    POPULAR_DESTINATIONS,
  });
  assert.equal(serialized.includes('₹'), false, 'Currency symbol should not appear in public content');
  assert.equal(/\/km\b/i.test(serialized), false, 'Per-km rates must not be published');
  assert.equal(/130\s*km/i.test(serialized), false, 'Minimum distance rule must not be published');
  assert.equal(/rating|review|stars/i.test(serialized), false, 'No fake reviews or ratings');
});
