import { ArrowRight } from 'lucide-react';
import { SITE_CONFIG } from '../data/siteContent';

export function AboutSection() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="bg-[#FAF9F6] text-[#121212] py-20 sm:py-28 border-b border-[#E2DFD7]"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-stretch">
          {/* Editorial narrative */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            <p className="text-sm font-medium tracking-[0.12em] text-[#856620] mb-3">
              About {SITE_CONFIG.brandName}
            </p>
            <h2
              id="about-heading"
              className="font-display text-[clamp(2rem,3.6vw,3.25rem)] leading-[1.1] font-semibold tracking-[-0.01em] text-[#121212]"
              style={{ textWrap: 'balance' }}
            >
              Calm, Dependable Private Travel Rooted in Coimbatore
            </h2>

            <div className="mt-6 space-y-4 text-base leading-[1.7] text-[#45443F] max-w-2xl">
              <p>
                {SITE_CONFIG.brandName} is a dedicated taxi and travel service based in Coimbatore,
                Tamil Nadu, built around straightforward hospitality, clean vehicles, and punctual
                road travel. Whether you need a prompt ride across the city, an early-morning drop
                to Coimbatore International Airport, or a multi-day family tour into the Western
                Ghats, every trip is planned with care.
              </p>
              <p>
                Rather than impersonal automated bookings, you speak directly with our team by phone
                or WhatsApp. Share your route, date, and preferred vehicle, and we respond with a
                clear quotation before your chauffeur is dispatched.
              </p>
            </div>

            <div className="mt-8">
              <a
                href="#booking"
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#121212] border-b border-[#856620] pb-1 hover:text-[#856620] transition-colors"
              >
                <span>Request a Trip Quotation</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Factual service overview panel */}
          <div className="lg:col-span-5 bg-[#0D0D0D] text-white p-8 sm:p-10 flex flex-col justify-between border border-[#242422]">
            <div>
              <p className="text-xs font-medium tracking-[0.14em] text-[#C8A45D] mb-6">
                Service Profile
              </p>

              <dl className="divide-y divide-[#252522]">
                <div className="py-4 first:pt-0">
                  <dt className="text-xs text-[#A8A49B]">Operating Base</dt>
                  <dd className="mt-1 text-base font-medium text-white">
                    {SITE_CONFIG.locationLabel}
                  </dd>
                </div>

                <div className="py-4">
                  <dt className="text-xs text-[#A8A49B]">Coverage</dt>
                  <dd className="mt-1 text-base font-medium text-white">
                    Local city, outstation &amp; interstate routes across Tamil Nadu, Kerala &amp; Karnataka
                  </dd>
                </div>

                <div className="py-4">
                  <dt className="text-xs text-[#A8A49B]">Fleet Classes</dt>
                  <dd className="mt-1 text-base font-medium text-white">
                    Sedan · SUV · Innova · Innova Crysta
                  </dd>
                </div>

                <div className="py-4 last:pb-0">
                  <dt className="text-xs text-[#A8A49B]">Direct Reservations</dt>
                  <dd className="mt-1 text-base font-medium text-white tabular-nums">
                    <a
                      href={SITE_CONFIG.telHref}
                      className="hover:text-[#C8A45D] transition-colors"
                    >
                      {SITE_CONFIG.phoneDisplay}
                    </a>
                  </dd>
                </div>
              </dl>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
