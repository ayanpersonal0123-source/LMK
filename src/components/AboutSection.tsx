import { motion } from 'motion/react';
import { ArrowUpRight, Star } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import { SafeImage } from './SafeImage';

export function AboutSection() {
  return (
    <section id="about" className="py-20 md:py-28 bg-[#FFF9F1]">
      <div className="max-w-[1360px] mx-auto px-5 md:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-stretch">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6"
          >
            <div className="h-full rounded-md overflow-hidden border border-[#999B82]/25 bg-[#F5EEE4]">
              <SafeImage
                src={siteConfig.about.image}
                alt={siteConfig.about.imageAlt}
                containerClassName="w-full aspect-[4/5] lg:aspect-auto lg:h-full min-h-[420px]"
                className="w-full h-full object-cover"
                fallbackTitle="Lucknow Modular Kitchen Interior"
              />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 flex flex-col justify-between py-2"
          >
            <div>
              <p className="text-[11px] md:text-xs uppercase tracking-[0.2em] text-[#747653] font-semibold mb-4 flex items-center gap-3">
                <span className="inline-block w-5 h-[1.5px] bg-[#B68A60]" aria-hidden="true" />
                <span>The Studio</span>
              </p>

              <h2 className="font-serif text-[clamp(2rem,3.4vw,3.1rem)] leading-[1.14] tracking-[-0.01em] text-[#37382F] font-normal mb-7">
                {siteConfig.about.heading}
              </h2>

              <div className="space-y-5 text-[15px] md:text-base leading-[1.75] text-[#37382F]/82 max-w-xl">
                {siteConfig.about.paragraphs.map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
              </div>
            </div>

            <div className="mt-10 pt-8 border-t border-[#999B82]/30 space-y-8">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                {siteConfig.about.highlights.map((item) => (
                  <div key={item.label}>
                    <p className="text-[11px] uppercase tracking-[0.14em] text-[#747653] font-semibold mb-1.5">
                      {item.label}
                    </p>
                    <p className="text-sm font-medium text-[#37382F] leading-snug">
                      {item.value}
                    </p>
                  </div>
                ))}
              </div>

              <div className="pt-6 border-t border-[#999B82]/30 flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div className="flex items-center gap-1 text-[#B68A60]" aria-hidden="true">
                    <Star className="w-4 h-4 fill-[#B68A60]" />
                  </div>
                  <div className="flex items-baseline gap-2 text-sm text-[#37382F]">
                    <span className="font-semibold tabular-nums">
                      {siteConfig.googleRating.score} / {siteConfig.googleRating.outOf}
                    </span>
                    <span className="text-[#999B82]" aria-hidden="true">
                      ·
                    </span>
                    <span className="text-[#37382F]/78 tabular-nums">
                      {siteConfig.googleRating.reviewCount} Google Reviews
                    </span>
                  </div>
                </div>

                <a
                  href={siteConfig.googleRating.reviewsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-[#263C32] hover:text-[#747653] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#747653]"
                >
                  <span>Read Google Reviews</span>
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
