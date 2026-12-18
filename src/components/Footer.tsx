import { ArrowUpRight, Instagram, Youtube, Facebook } from 'lucide-react';
import { siteConfig, getWhatsAppUrl } from '../config/siteConfig';
import { BrandLogo } from './BrandLogo';

const FOOTER_NAV = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Designs', href: '#designs' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Contact', href: '#contact' },
];

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#292929] text-[#F7F5F0] pt-16 pb-10">
      <div className="max-w-[1360px] mx-auto px-5 md:px-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-14 border-b border-[#F7F5F0]/12">
          <div className="md:col-span-5">
            <a
              href="#home"
              className="inline-flex items-center mb-5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F7F5F0]"
              aria-label="Lucknow Modular Kitchen — Back to top"
            >
              <BrandLogo variant="dark" size="footer" />
            </a>

            <p className="text-sm leading-relaxed text-[#F7F5F0]/75 max-w-sm mb-6">
              {siteConfig.category}. Crafting bespoke L-shaped, U-shaped, parallel, island, straight, and contemporary modular kitchens in Lucknow.
            </p>

            <a
              href={getWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#594638] text-[#FFFFFF] text-xs font-medium tracking-wide hover:bg-[#A58A6A] transition-colors"
            >
              <span>Enquire on WhatsApp</span>
              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          </div>

          <div className="md:col-span-3">
            <p className="text-xs tracking-[0.16em] text-[#D8C8B3] font-medium mb-4">
              Navigation
            </p>
            <ul className="space-y-2.5 text-sm text-[#F7F5F0]/80">
              {FOOTER_NAV.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="hover:text-[#FFFFFF] transition-colors"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4">
            <p className="text-xs tracking-[0.16em] text-[#D8C8B3] font-medium mb-4">
              Contact & Social
            </p>
            <div className="space-y-3 text-sm text-[#F7F5F0]/80 mb-6">
              <p className="leading-relaxed">{siteConfig.address}</p>
              <p>
                <a
                  href={siteConfig.phoneHref}
                  className="text-[#FFFFFF] hover:text-[#D8C8B3] transition-colors tabular-nums"
                >
                  {siteConfig.phoneDisplay}
                </a>
              </p>
            </div>

            <div className="flex items-center gap-4">
              <a
                href={siteConfig.social.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Lucknow Modular Kitchen on Instagram"
                className="w-10 h-10 border border-[#F7F5F0]/20 flex items-center justify-center text-[#F7F5F0]/85 hover:bg-[#F7F5F0] hover:text-[#292929] transition-colors"
              >
                <Instagram className="w-4 h-4" aria-hidden="true" />
              </a>
              <a
                href={siteConfig.social.youtubeUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Lucknow Modular Kitchen on YouTube"
                className="w-10 h-10 border border-[#F7F5F0]/20 flex items-center justify-center text-[#F7F5F0]/85 hover:bg-[#F7F5F0] hover:text-[#292929] transition-colors"
              >
                <Youtube className="w-4 h-4" aria-hidden="true" />
              </a>
              <a
                href={siteConfig.social.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Lucknow Modular Kitchen on Facebook"
                className="w-10 h-10 border border-[#F7F5F0]/20 flex items-center justify-center text-[#F7F5F0]/85 hover:bg-[#F7F5F0] hover:text-[#292929] transition-colors"
              >
                <Facebook className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-[#F7F5F0]/60">
          <p>
            © {year} {siteConfig.businessName}. All rights reserved.
          </p>
          <p>Bajrang Nagar, Kalyanpur, Lucknow, Uttar Pradesh</p>
        </div>
      </div>
    </footer>
  );
}
