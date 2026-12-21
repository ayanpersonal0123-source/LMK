import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { getWhatsAppUrl } from '../config/siteConfig';

const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Designs', href: '#designs' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Contact', href: '#contact' },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  const handleLinkClick = () => {
    setMobileOpen(false);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-colors duration-200 ${
        scrolled || mobileOpen
          ? 'bg-[#FFF9F1]/98 border-b border-[#999B82]/30'
          : 'bg-[#F5EEE4]/98 border-b border-[#999B82]/15'
      }`}
    >
      <div className="max-w-[1360px] mx-auto px-5 md:px-10 h-14 md:h-[76px] flex items-center justify-between gap-8">
        <a
          href="#home"
          className="inline-flex items-center focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#747653] shrink-0"
          aria-label="Lucknow Modular Kitchen — Home"
        >
          <BrandLogo variant="light" size="nav" />
        </a>

        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-9 text-[14px] font-medium text-[#37382F]"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="relative py-1 whitespace-nowrap shrink-0 hover:text-[#263C32] transition-colors after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[1.5px] after:w-0 after:bg-[#747653] hover:after:w-full after:transition-[width] after:duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#747653]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <a
            href={getWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 rounded-md bg-[#747653] text-[#FFF9F1] text-[13px] font-medium tracking-wide whitespace-nowrap shrink-0 hover:bg-[#263C32] transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#263C32]"
          >
            Get Free Quote
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-md text-[#263C32] hover:bg-[#999B82]/20 transition-colors focus-visible:outline-2 focus-visible:outline-[#747653]"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? (
              <X className="w-5 h-5" aria-hidden="true" />
            ) : (
              <Menu className="w-5 h-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="lg:hidden bg-[#FFF9F1] border-t border-[#999B82]/25 px-5 py-6">
          <nav aria-label="Mobile navigation" className="flex flex-col divide-y divide-[#999B82]/20">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={handleLinkClick}
                className="py-3.5 text-base font-medium text-[#37382F] hover:text-[#263C32] transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>
          <div className="pt-5">
            <a
              href={getWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              onClick={handleLinkClick}
              className="w-full inline-flex items-center justify-center px-5 py-3.5 rounded-md bg-[#747653] text-[#FFF9F1] text-sm font-medium tracking-wide hover:bg-[#263C32] transition-colors"
            >
              Get Free Quote
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
