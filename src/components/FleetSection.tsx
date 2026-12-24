import { ArrowRight, MessageCircle } from 'lucide-react';
import { FLEET_VEHICLES, type VehicleOption } from '../data/siteContent';
import { buildQuickWhatsAppUrl } from '../utils/booking';
import { ResilientImage } from './ResilientImage';

interface FleetSectionProps {
  onSelectVehicle: (vehicle: VehicleOption) => void;
}

export function FleetSection({ onSelectVehicle }: FleetSectionProps) {
  return (
    <section
      id="fleet"
      aria-labelledby="fleet-heading"
      className="bg-[#080808] text-white py-20 sm:py-28"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Section header */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 pb-12 border-b border-[#242422]">
          <div className="max-w-2xl">
            <p className="text-sm font-medium tracking-[0.12em] text-[#C8A45D] mb-3">
              Our Fleet
            </p>
            <h2
              id="fleet-heading"
              className="font-display text-[clamp(2rem,3.6vw,3.25rem)] leading-[1.1] font-semibold text-white"
              style={{ textWrap: 'balance' }}
            >
              Well-Maintained Vehicles for Every Journey
            </h2>
          </div>
          <p className="text-sm sm:text-base text-[#B8B4AA] max-w-md leading-relaxed">
            Choose the cabin class that fits your passengers, luggage, and route. Quotations are
            shared directly for your travel plan before confirmation.
          </p>
        </div>

        {/* 2x2 luxury vehicle showcase */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
          {FLEET_VEHICLES.map((vehicle) => (
            <article
              key={vehicle.id}
              className="group bg-[#101010] border border-[#242422] flex flex-col transition-colors duration-200 hover:border-[#C8A45D]/60"
            >
              <div className="aspect-[4/3] w-full overflow-hidden bg-[#141414]">
                <ResilientImage
                  src={vehicle.image}
                  alt={vehicle.imageAlt}
                  fallbackTitle={vehicle.name}
                  containerClassName="w-full h-full"
                  className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                />
              </div>

              <div className="p-6 sm:p-8 flex flex-col flex-1 justify-between">
                <div>
                  <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-[#C8A45D] mb-2">
                    <span>{vehicle.category}</span>
                    <span aria-hidden="true" className="text-[#5C5952]">·</span>
                    <span className="text-[#B8B4AA] tabular-nums">{vehicle.passengers}</span>
                    <span aria-hidden="true" className="text-[#5C5952]">·</span>
                    <span className="text-[#B8B4AA] tabular-nums">{vehicle.luggage}</span>
                  </div>

                  <h3 className="font-display text-3xl font-semibold text-white tracking-tight">
                    {vehicle.name}
                  </h3>

                  <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#C9C5BC]">
                    {vehicle.summary}
                  </p>

                  <p className="mt-3 text-xs sm:text-sm text-[#9B978E]">
                    Ideal for: {vehicle.idealFor}
                  </p>
                </div>

                <div className="mt-7 pt-5 border-t border-[#22221F] flex flex-wrap items-center justify-between gap-4">
                  <button
                    type="button"
                    onClick={() => onSelectVehicle(vehicle.name)}
                    className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-[#080808] bg-[#C8A45D] hover:bg-[#DAB873] transition-colors cursor-pointer whitespace-nowrap"
                  >
                    <span>Select {vehicle.name}</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>

                  <a
                    href={buildQuickWhatsAppUrl(`${vehicle.name} booking from Coimbatore`)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-sm font-medium text-[#D6D3CB] hover:text-[#C8A45D] transition-colors whitespace-nowrap"
                  >
                    <MessageCircle className="w-4 h-4" aria-hidden="true" />
                    <span>WhatsApp Quote</span>
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>

        <p className="mt-10 text-sm text-[#A8A49B] text-center">
          Vehicle tariffs vary by journey type, route distance, and terrain. Request a personalized
          quotation directly through our booking enquiry form or WhatsApp.
        </p>
      </div>
    </section>
  );
}
