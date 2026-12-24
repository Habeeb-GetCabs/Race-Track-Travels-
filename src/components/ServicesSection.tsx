import { ArrowUpRight } from 'lucide-react';
import { TRAVEL_SERVICES, type TripTypeOption } from '../data/siteContent';

interface ServicesSectionProps {
  onSelectService: (tripType: TripTypeOption) => void;
}

export function ServicesSection({ onSelectService }: ServicesSectionProps) {
  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="bg-[#FFFFFF] text-[#121212] py-20 sm:py-28 border-b border-[#E2DFD7]"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 pb-12">
          <div className="max-w-2xl">
            <p className="text-sm font-medium tracking-[0.12em] text-[#856620] mb-3">
              Services
            </p>
            <h2
              id="services-heading"
              className="font-display text-[clamp(2rem,3.6vw,3.25rem)] leading-[1.1] font-semibold text-[#121212]"
              style={{ textWrap: 'balance' }}
            >
              Tailored Taxi &amp; Travel Solutions from Coimbatore
            </h2>
          </div>
          <p className="text-sm sm:text-base text-[#52514C] max-w-md leading-relaxed">
            From quick city pickups to multi-day hill-station itineraries, select a service to
            request a direct quotation.
          </p>
        </div>

        {/* Balanced 3-column bento: (2+1) / (1+1+1) / (1+2) = 7 services, zero orphans */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 border-t border-l border-[#E2DFD7]">
          {TRAVEL_SERVICES.map((service, index) => {
            const isWide = index === 0 || index === 6;
            return (
              <article
                key={service.number}
                className={`border-r border-b border-[#E2DFD7] p-7 sm:p-9 flex flex-col justify-between transition-colors duration-200 hover:bg-[#FAF9F6] ${
                  isWide ? 'lg:col-span-2' : ''
                }`}
              >
                <div>
                  <span className="font-display text-2xl font-semibold text-[#856620] tabular-nums">
                    {service.number}.
                  </span>

                  <h3 className="mt-3 font-display text-2xl sm:text-[1.75rem] font-semibold text-[#121212] leading-snug">
                    {service.title}
                  </h3>

                  <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#45443F] max-w-xl">
                    {service.description}
                  </p>
                </div>

                <div className="mt-8 pt-4 border-t border-[#ECE9E2] flex flex-wrap items-center justify-between gap-3">
                  <span className="text-xs text-[#6A6861]">{service.detail}</span>

                  <button
                    type="button"
                    onClick={() => onSelectService(service.tripType)}
                    className="inline-flex items-center gap-1 text-sm font-semibold text-[#121212] hover:text-[#856620] transition-colors cursor-pointer whitespace-nowrap"
                  >
                    <span>Enquire</span>
                    <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
