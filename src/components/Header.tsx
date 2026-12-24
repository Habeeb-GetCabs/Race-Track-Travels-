import { useEffect, useState } from 'react';
import { Menu, Phone, X } from 'lucide-react';
import { NAV_LINKS, SITE_CONFIG } from '../data/siteContent';
import { buildWhatsAppUrl } from '../utils/booking';

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 36);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleNavClick = () => setMenuOpen(false);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-colors duration-200 ${
        scrolled || menuOpen
          ? 'bg-[#080808]/95 backdrop-blur-md border-b border-[#242422]'
          : 'bg-gradient-to-b from-[#080808]/85 to-transparent border-b border-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 h-[68px] flex items-center justify-between gap-8">
        {/* Zone 1: Single-line wordmark only */}
        <a
          href="#top"
          className="font-display text-xl sm:text-2xl font-semibold tracking-[0.06em] text-white whitespace-nowrap shrink-0 hover:text-[#C8A45D] transition-colors"
        >
          {SITE_CONFIG.brandName}
        </a>

        {/* Zone 2: 5 concise single-line navigation links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-white/80"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="relative py-1 whitespace-nowrap shrink-0 hover:text-white transition-colors after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-px after:w-0 after:bg-[#C8A45D] after:transition-all after:duration-200 hover:after:w-full"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Single primary action (desktop) + menu trigger (mobile) */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href={SITE_CONFIG.telHref}
            className="hidden md:inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-[#080808] bg-[#C8A45D] hover:bg-[#DAB873] transition-colors whitespace-nowrap shrink-0"
          >
            <Phone className="w-4 h-4 stroke-[1.75]" aria-hidden="true" />
            <span>Call Now</span>
          </a>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 text-white border border-[#2F2F2C] hover:border-[#C8A45D] transition-colors"
          >
            {menuOpen ? (
              <X className="w-5 h-5" aria-hidden="true" />
            ) : (
              <Menu className="w-5 h-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile navigation drawer */}
      {menuOpen && (
        <div
          id="mobile-navigation"
          className="md:hidden bg-[#0A0A0A] border-t border-[#242422] px-5 pt-4 pb-6"
        >
          <nav aria-label="Mobile navigation" className="flex flex-col divide-y divide-[#1E1E1C]">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={handleNavClick}
                className="py-3.5 text-base font-medium text-white/90 hover:text-[#C8A45D] transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="mt-5 grid grid-cols-1 gap-3">
            <a
              href={buildWhatsAppUrl(
                `Hello ${SITE_CONFIG.brandName}, I would like to enquire about booking a taxi in Coimbatore.`
              )}
              target="_blank"
              rel="noopener noreferrer"
              onClick={handleNavClick}
              className="inline-flex items-center justify-center py-3 px-5 text-sm font-semibold text-[#080808] bg-[#C8A45D] hover:bg-[#DAB873] transition-colors"
            >
              WhatsApp Enquiry
            </a>
            <a
              href={SITE_CONFIG.telHref}
              onClick={handleNavClick}
              className="inline-flex items-center justify-center gap-2 py-3 px-5 text-sm font-medium text-white border border-[#3A3A36] hover:border-[#C8A45D] transition-colors tabular-nums"
            >
              <Phone className="w-4 h-4 stroke-[1.75]" aria-hidden="true" />
              <span>Call {SITE_CONFIG.phoneDisplay}</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
