import { motion } from 'motion/react';
import { ArrowUpRight, Star } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import { SafeImage } from './SafeImage';

export function AboutSection() {
  return (
    <section id="about" className="py-20 md:py-28 bg-[#F7F5F0]">
      <div className="max-w-[1360px] mx-auto px-5 md:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-stretch">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6"
          >
            <SafeImage
              src={siteConfig.about.image}
              alt={siteConfig.about.imageAlt}
              containerClassName="w-full aspect-[4/5] lg:aspect-auto lg:h-full min-h-[420px]"
              className="w-full h-full object-cover"
              fallbackTitle="Lucknow Modular Kitchen Interior"
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 flex flex-col justify-between py-2"
          >
            <div>
              <p className="text-xs tracking-[0.18em] text-[#A58A6A] font-semibold mb-4">
                The Studio
              </p>

              <h2 className="font-serif text-[clamp(2rem,3.4vw,3.1rem)] leading-[1.14] tracking-[-0.01em] text-[#292929] font-normal mb-7">
                {siteConfig.about.heading}
              </h2>

              <div className="space-y-5 text-[15px] md:text-base leading-[1.75] text-[#292929]/80 max-w-xl">
                {siteConfig.about.paragraphs.map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
              </div>
            </div>

            <div className="mt-10 pt-8 border-t border-[#292929]/12 space-y-8">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                {siteConfig.about.highlights.map((item) => (
                  <div key={item.label}>
                    <p className="text-xs tracking-[0.12em] text-[#A58A6A] font-medium mb-1">
                      {item.label}
                    </p>
                    <p className="text-sm font-medium text-[#292929] leading-snug">
                      {item.value}
                    </p>
                  </div>
                ))}
              </div>

              <div className="pt-6 border-t border-[#292929]/12 flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div className="flex items-center gap-1 text-[#A58A6A]" aria-hidden="true">
                    <Star className="w-4 h-4 fill-[#A58A6A]" />
                  </div>
                  <div className="flex items-baseline gap-2 text-sm text-[#292929]">
                    <span className="font-semibold tabular-nums">
                      {siteConfig.googleRating.score} / {siteConfig.googleRating.outOf}
                    </span>
                    <span className="text-[#292929]/45" aria-hidden="true">
                      ·
                    </span>
                    <span className="text-[#292929]/75 tabular-nums">
                      {siteConfig.googleRating.reviewCount} Google Reviews
                    </span>
                  </div>
                </div>

                <a
                  href={siteConfig.googleRating.reviewsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-[#594638] hover:text-[#292929] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#594638]"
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
