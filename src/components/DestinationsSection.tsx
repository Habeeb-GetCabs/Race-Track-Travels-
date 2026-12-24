import { ArrowUpRight } from 'lucide-react';
import {
  POPULAR_DESTINATIONS,
  SITE_CONFIG,
  type Destination,
} from '../data/siteContent';
import { ResilientImage } from './ResilientImage';

interface DestinationsSectionProps {
  onSelectDestination: (destination: Destination) => void;
}

export function DestinationsSection({ onSelectDestination }: DestinationsSectionProps) {
  return (
    <section
      id="destinations"
      aria-labelledby="destinations-heading"
      className="bg-[#FAF9F6] text-[#121212] py-20 sm:py-28 border-b border-[#E2DFD7]"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Scenic banner visual */}
        <div className="relative overflow-hidden bg-[#0D0D0D] aspect-[16/9] sm:aspect-[21/9] mb-14">
          <ResilientImage
            src={SITE_CONFIG.destinationsBannerImage}
            alt="Black touring car driving along a misty winding highway through South Indian tea hills at golden hour"
            containerClassName="w-full h-full"
            className="w-full h-full object-cover"
            fallbackTitle="South India Hill Routes"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#080808]/90 via-[#080808]/45 to-transparent"
          />
          <div className="absolute inset-x-0 bottom-0 p-6 sm:p-10 lg:p-12 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
            <div className="max-w-2xl">
              <p className="text-xs sm:text-sm font-medium tracking-[0.12em] text-[#C8A45D] mb-2">
                Popular Destinations from Coimbatore
              </p>
              <h2
                id="destinations-heading"
                className="font-display text-[clamp(1.85rem,3.4vw,3.1rem)] leading-[1.08] font-semibold text-white"
                style={{ textWrap: 'balance' }}
              >
                Hill Stations, Heritage Towns &amp; Airport Corridors
              </h2>
            </div>
            <p className="text-xs sm:text-sm text-[#D6D3CB] max-w-xs">
              Select any destination below to pre-fill your booking enquiry form.
            </p>
          </div>
        </div>

        {/* Clean 3-column typographic route ledger */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-10">
          {POPULAR_DESTINATIONS.map((dest) => (
            <button
              key={dest.name}
              type="button"
              onClick={() => onSelectDestination(dest)}
              className="group text-left py-5 border-b border-[#DCD8CE] hover:border-[#856620] transition-colors flex items-center justify-between gap-4 cursor-pointer"
            >
              <div>
                <h3 className="font-display text-2xl font-semibold text-[#121212] group-hover:text-[#856620] transition-colors">
                  {dest.name}
                </h3>
                <p className="mt-1 text-xs sm:text-sm text-[#5A5852]">
                  <span>{dest.region}</span>
                  <span aria-hidden="true" className="mx-1.5 text-[#856620]">·</span>
                  <span>{dest.category}</span>
                </p>
              </div>

              <div className="flex flex-col items-end shrink-0">
                <span className="text-sm font-medium text-[#121212] tabular-nums">
                  {dest.approxDistance}
                </span>
                <span className="mt-1 inline-flex items-center gap-0.5 text-xs font-medium text-[#856620] group-hover:translate-x-0.5 transition-transform">
                  <span>Book</span>
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </span>
              </div>
            </button>
          ))}
        </div>

        <p className="mt-8 text-xs sm:text-sm text-[#5E5C56]">
          Approximate road distances are shown from central Coimbatore. Custom routes beyond this
          list are welcome—simply enter your pickup and drop locations in the booking form.
        </p>
      </div>
    </section>
  );
}
