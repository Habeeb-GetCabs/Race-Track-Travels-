import { ArrowDown, MessageCircle, Phone } from 'lucide-react';
import { SITE_CONFIG } from '../data/siteContent';
import { buildWhatsAppUrl } from '../utils/booking';
import { ResilientImage } from './ResilientImage';

export function HeroSection() {
  const heroWhatsAppUrl = buildWhatsAppUrl(
    `Hello ${SITE_CONFIG.brandName}, I would like to enquire about a taxi booking from Coimbatore.`
  );

  return (
    <section
      id="top"
      aria-label="Introduction"
      className="relative min-h-[100svh] w-full flex flex-col justify-between bg-[#080808] overflow-hidden"
    >
      {/* Full-bleed luxury automotive backdrop */}
      <div className="absolute inset-0">
        <ResilientImage
          src={SITE_CONFIG.heroImage}
          alt="Black executive sedan parked outside a minimalist architectural pavilion at twilight"
          containerClassName="w-full h-full"
          className="w-full h-full object-cover object-[64%_center] sm:object-[68%_center]"
          fallbackTitle={SITE_CONFIG.brandName}
          eager
        />
        {/* Measured scrim ensuring crisp contrast on left & bottom without muting vehicle sheen */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#080808]/95 via-[#080808]/70 to-[#080808]/20"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#080808] via-transparent to-[#080808]/40"
        />
      </div>

      {/* Main hero content */}
      <div className="relative z-10 max-w-7xl mx-auto w-full px-5 sm:px-8 pt-28 pb-12 sm:pt-40 sm:pb-20 flex-1 flex items-center">
        <div className="max-w-2xl animate-fade-in-up">
          <p className="text-sm font-medium tracking-[0.14em] text-[#C8A45D] mb-4">
            {SITE_CONFIG.locationLabel}
          </p>

          <h1
            className="font-display text-[clamp(2.65rem,5.4vw,4.75rem)] leading-[1.06] font-semibold tracking-[-0.01em] text-white"
            style={{ textWrap: 'balance' }}
          >
            Refined Chauffeur Travel Across South India
          </h1>

          <p className="mt-6 text-base sm:text-lg leading-relaxed text-[#D6D3CB] max-w-xl">
            Private, dependable taxi service in Coimbatore for local city rides, outstation journeys,
            one-way drops, airport transfers, and scenic hill-station tours.
          </p>

          <div className="mt-9 flex flex-col sm:flex-row sm:items-center gap-4">
            <a
              href={heroWhatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 text-sm font-semibold text-[#080808] bg-[#C8A45D] hover:bg-[#DAB873] transition-colors whitespace-nowrap"
            >
              <MessageCircle className="w-4 h-4 stroke-[2]" aria-hidden="true" />
              <span>WhatsApp Enquiry</span>
            </a>

            <a
              href={SITE_CONFIG.telHref}
              className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 text-sm font-medium text-white border border-white/35 hover:border-[#C8A45D] hover:text-[#C8A45D] bg-[#080808]/35 backdrop-blur-sm transition-colors whitespace-nowrap tabular-nums"
            >
              <Phone className="w-4 h-4 stroke-[1.75]" aria-hidden="true" />
              <span>Call {SITE_CONFIG.phoneDisplay}</span>
            </a>
          </div>
        </div>
      </div>

      {/* Bottom coverage rail anchored to the viewport edge */}
      <div className="relative z-10 border-t border-white/12 bg-[#080808]/75 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 text-xs sm:text-sm text-[#CFCBC2]">
          <div className="grid grid-cols-2 sm:flex sm:flex-wrap sm:items-center gap-x-4 gap-y-1.5 sm:gap-x-3">
            <span>Local City Rides</span>
            <span aria-hidden="true" className="hidden sm:inline text-[#C8A45D]">·</span>
            <span>Airport Transfers</span>
            <span aria-hidden="true" className="hidden sm:inline text-[#C8A45D]">·</span>
            <span>One-Way Drops</span>
            <span aria-hidden="true" className="hidden sm:inline text-[#C8A45D]">·</span>
            <span>Outstation &amp; Hill Stations</span>
          </div>

          <a
            href="#fleet"
            className="inline-flex items-center gap-1.5 text-[#C8A45D] hover:text-[#DAB873] transition-colors whitespace-nowrap shrink-0 self-start sm:self-auto"
          >
            <span>Explore Fleet</span>
            <ArrowDown className="w-3.5 h-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
