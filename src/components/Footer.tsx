import { MapPin, MessageCircle, Phone } from 'lucide-react';
import { NAV_LINKS, SITE_CONFIG } from '../data/siteContent';
import { buildWhatsAppUrl } from '../utils/booking';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#142B4A] text-white border-t border-[#233D60]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 lg:gap-12">
          {/* Brand summary */}
          <div className="md:col-span-5">
            <a
              href="#top"
              className="font-display text-2xl font-semibold tracking-[0.06em] text-white"
            >
              {SITE_CONFIG.brandName}
            </a>
            <p className="mt-4 text-sm leading-relaxed text-[#CBD5E1] max-w-sm">
              Private taxi and travel service based in Coimbatore, Tamil Nadu—serving local city
              rides, airport transfers, outstation routes, one-way drops, and hill-station tours.
            </p>
          </div>

          {/* Quick links */}
          <div className="md:col-span-3">
            <h2 className="text-xs font-semibold tracking-[0.14em] text-[#F04452] mb-4 font-sans">
              Navigation
            </h2>
            <ul className="space-y-2.5 text-sm">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-[#E6EAF0] hover:text-white transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact details */}
          <div className="md:col-span-4">
            <h2 className="text-xs font-semibold tracking-[0.14em] text-[#F04452] mb-4 font-sans">
              Contact
            </h2>
            <ul className="space-y-3 text-sm">
              <li>
                <a
                  href={SITE_CONFIG.telHref}
                  className="inline-flex items-center gap-2.5 text-white hover:text-[#F04452] transition-colors tabular-nums"
                >
                  <Phone className="w-4 h-4 text-[#F04452]" aria-hidden="true" />
                  <span>{SITE_CONFIG.phoneDisplay}</span>
                </a>
              </li>
              <li>
                <a
                  href="tel:+918190029119"
                  className="inline-flex items-center gap-2.5 text-white hover:text-[#F04452] transition-colors tabular-nums"
                >
                  <Phone className="w-4 h-4 text-[#F04452]" aria-hidden="true" />
                  <span>+91 81900 29119</span>
                </a>
              </li>
              <li>
                <a
                  href={buildWhatsAppUrl(
                    `Hello ${SITE_CONFIG.brandName}, I would like to enquire about a taxi.`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 text-white hover:text-[#F04452] transition-colors"
                >
                  <MessageCircle className="w-4 h-4 text-[#F04452]" aria-hidden="true" />
                  <span>WhatsApp Us</span>
                </a>
              </li>
              <li className="inline-flex items-center gap-2.5 text-[#D4DCE7]">
                <MapPin className="w-4 h-4 text-[#F04452]" aria-hidden="true" />
                <span>{SITE_CONFIG.locationLabel}</span>
              </li>
              <li className="flex items-start gap-2.5 text-[#D4DCE7]">
                <MapPin className="w-4 h-4 mt-0.5 shrink-0 text-[#F04452]" aria-hidden="true" />
                <span>17A/38A, R.K.K Nagar, Neelikonampalayam, Tamil Nadu 641033</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 pt-6 border-t border-[#1D1D1B] flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 text-xs text-[#8C887E]">
          <p className="tabular-nums">
            &copy; {year} {SITE_CONFIG.brandName}. All rights reserved.
          </p>
          <p>Coimbatore, Tamil Nadu · Local &amp; Outstation Taxi Service</p>
        </div>
      </div>
    </footer>
  );
}
