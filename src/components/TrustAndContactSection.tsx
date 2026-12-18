import { ArrowUpRight, MapPin, Phone, Star, MessageCircle, Instagram, Youtube, Facebook } from 'lucide-react';
import { siteConfig, getWhatsAppUrl } from '../config/siteConfig';

export function TrustAndContactSection() {
  return (
    <section id="contact" className="bg-[#F7F5F0] border-t border-[#292929]/10">
      {/* Customer Trust Strip */}
      <div className="border-b border-[#292929]/10 bg-[#FFFFFF]/60">
        <div className="max-w-[1360px] mx-auto px-5 md:px-10 py-10 md:py-12 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-8">
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-1 text-[#A58A6A]" aria-hidden="true">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    className={`w-4 h-4 ${i < 4 ? 'fill-[#A58A6A]' : 'fill-[#A58A6A]/45'}`}
                  />
                ))}
              </div>
              <span className="font-serif text-2xl md:text-3xl text-[#292929] tabular-nums">
                {siteConfig.googleRating.score} / {siteConfig.googleRating.outOf}
              </span>
            </div>

            <div className="text-sm text-[#292929]/80">
              <p className="font-medium text-[#292929]">Google Rating</p>
              <p className="tabular-nums text-[#292929]/70">
                Based on {siteConfig.googleRating.reviewCount} Google reviews
              </p>
            </div>
          </div>

          <a
            href={siteConfig.googleRating.reviewsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 border border-[#292929]/25 text-[#292929] text-sm font-medium whitespace-nowrap shrink-0 hover:bg-[#292929] hover:text-[#FFFFFF] hover:border-[#292929] transition-colors self-start md:self-auto focus-visible:outline-2 focus-visible:outline-[#594638]"
          >
            <span>Read Google Reviews</span>
            <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
          </a>
        </div>
      </div>

      {/* Contact & Showroom Map */}
      <div className="max-w-[1360px] mx-auto px-5 md:px-10 py-20 md:py-28">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-stretch">
          <div className="lg:col-span-5 flex flex-col justify-between">
            <div>
              <p className="text-xs tracking-[0.18em] text-[#A58A6A] font-semibold mb-3">
                Visit & Enquire
              </p>
              <h2 className="font-serif text-[clamp(2rem,3.4vw,3.1rem)] leading-[1.14] tracking-[-0.01em] text-[#292929] font-normal mb-6">
                Begin Your Kitchen Conversation.
              </h2>
              <p className="text-[15px] leading-relaxed text-[#292929]/75 mb-10 max-w-md">
                Share your floor plan, layout preferences, or schedule a visit to discuss finishes, modular hardware, and custom measurements.
              </p>

              <div className="space-y-6 border-t border-[#292929]/12 pt-8">
                <div className="flex items-start gap-4">
                  <MapPin className="w-5 h-5 text-[#594638] shrink-0 mt-0.5" strokeWidth={1.5} aria-hidden="true" />
                  <div>
                    <p className="text-xs tracking-[0.12em] text-[#A58A6A] font-medium mb-1">
                      Address
                    </p>
                    <p className="text-sm md:text-[15px] leading-relaxed text-[#292929]">
                      {siteConfig.address}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <Phone className="w-5 h-5 text-[#594638] shrink-0 mt-0.5" strokeWidth={1.5} aria-hidden="true" />
                  <div>
                    <p className="text-xs tracking-[0.12em] text-[#A58A6A] font-medium mb-1">
                      Phone & WhatsApp
                    </p>
                    <a
                      href={siteConfig.phoneHref}
                      className="text-sm md:text-[15px] font-medium text-[#292929] hover:text-[#594638] transition-colors tabular-nums"
                    >
                      {siteConfig.phoneDisplay}
                    </a>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-10 space-y-6">
              <div className="flex flex-wrap items-center gap-3">
                <a
                  href={getWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 px-6 py-3.5 bg-[#594638] text-[#FFFFFF] text-sm font-medium whitespace-nowrap shrink-0 hover:bg-[#292929] transition-colors"
                >
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                  <span>Enquire on WhatsApp</span>
                </a>

                <a
                  href={siteConfig.phoneHref}
                  className="inline-flex items-center gap-2 px-6 py-3.5 border border-[#292929]/25 text-[#292929] text-sm font-medium whitespace-nowrap shrink-0 hover:bg-[#292929] hover:text-[#FFFFFF] hover:border-[#292929] transition-colors"
                >
                  <span>Call Studio</span>
                </a>
              </div>

              <div className="pt-6 border-t border-[#292929]/10 flex flex-wrap items-center gap-6 text-sm text-[#292929]/80">
                <a
                  href={siteConfig.social.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 hover:text-[#594638] transition-colors"
                >
                  <Instagram className="w-4 h-4" aria-hidden="true" />
                  <span>Instagram</span>
                </a>
                <a
                  href={siteConfig.social.youtubeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 hover:text-[#594638] transition-colors"
                >
                  <Youtube className="w-4 h-4" aria-hidden="true" />
                  <span>YouTube</span>
                </a>
                <a
                  href={siteConfig.social.facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 hover:text-[#594638] transition-colors"
                >
                  <Facebook className="w-4 h-4" aria-hidden="true" />
                  <span>Facebook</span>
                </a>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 flex flex-col">
            <div className="relative flex-1 min-h-[360px] lg:min-h-[480px] bg-[#D8C8B3]/35 border border-[#292929]/12 overflow-hidden">
              <iframe
                title="Lucknow Modular Kitchen Location Map"
                src={siteConfig.googleMaps.embedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full h-full min-h-[360px] lg:min-h-[480px] border-0 grayscale-[20%] contrast-[96%]"
              />
            </div>

            <div className="mt-4 flex items-center justify-between text-xs text-[#292929]/70">
              <span>{siteConfig.shortAddress}</span>
              <a
                href={siteConfig.googleMaps.shareUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-medium text-[#594638] hover:text-[#292929] transition-colors whitespace-nowrap shrink-0"
              >
                <span>Open in Google Maps</span>
                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
