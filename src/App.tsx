/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { BookingSection, type BookingPrefill } from './components/BookingSection';
import { DestinationsSection } from './components/DestinationsSection';
import { FleetSection } from './components/FleetSection';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { ServicesSection } from './components/ServicesSection';
import { WhyChooseSection } from './components/WhyChooseSection';
import type { Destination, TripTypeOption, VehicleOption } from './data/siteContent';

export default function App() {
  const [bookingPrefill, setBookingPrefill] = useState<BookingPrefill | null>(null);

  const scrollToBooking = () => {
    const el = document.getElementById('booking');
    el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleSelectVehicle = (vehicle: VehicleOption) => {
    setBookingPrefill({
      vehiclePreference: vehicle,
      nonce: Date.now(),
    });
    scrollToBooking();
  };

  const handleSelectService = (tripType: TripTypeOption) => {
    setBookingPrefill({
      tripType,
      nonce: Date.now(),
    });
    scrollToBooking();
  };

  const handleSelectDestination = (destination: Destination) => {
    setBookingPrefill({
      pickupLocation: 'Coimbatore',
      dropLocation: destination.name,
      tripType: destination.suggestedTripType,
      nonce: Date.now(),
    });
    scrollToBooking();
  };

  return (
    <div className="min-h-screen bg-[#080808] text-white">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:bg-[#C8A45D] focus:text-[#080808] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold"
      >
        Skip to main content
      </a>

      <Header />

      <main id="main-content">
        <HeroSection />
        <AboutSection />
        <FleetSection onSelectVehicle={handleSelectVehicle} />
        <ServicesSection onSelectService={handleSelectService} />
        <WhyChooseSection />
        <DestinationsSection onSelectDestination={handleSelectDestination} />
        <BookingSection prefill={bookingPrefill} />
      </main>

      <Footer />
    </div>
  );
}
