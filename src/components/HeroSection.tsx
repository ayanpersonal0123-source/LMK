import { motion } from 'motion/react';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { siteConfig, getWhatsAppUrl } from '../config/siteConfig';
import { SafeImage } from './SafeImage';

export function HeroSection() {
  return (
    <section
      id="home"
      className="pt-20 pb-14 md:pt-28 md:pb-20 lg:pt-[116px] lg:pb-24 bg-[#F5EEE4] border-b border-[#999B82]/20"
    >
      <div className="max-w-[1360px] mx-auto px-5 md:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          <div className="lg:col-span-5 flex flex-col justify-center py-4 lg:py-8">
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="text-[11px] md:text-xs uppercase tracking-[0.2em] text-[#747653] font-semibold mb-5 flex items-center gap-3"
            >
              <span className="inline-block w-6 h-[1.5px] bg-[#B68A60]" aria-hidden="true" />
              <span>Lucknow Modular Kitchen</span>
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="font-serif text-[clamp(2.35rem,4.2vw,3.9rem)] leading-[1.1] tracking-[-0.015em] text-[#37382F] font-normal mb-6"
            >
              Where Beautiful Kitchens
              <br />
              Meet Thoughtful Design.
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
              className="text-[15px] md:text-[17px] text-[#37382F]/82 leading-[1.7] max-w-md mb-9"
            >
              {siteConfig.hero.subtitle}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.24, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-wrap items-center gap-3.5"
            >
              <a
                href="#designs"
                className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-md bg-[#747653] text-[#FFF9F1] text-sm font-medium tracking-wide whitespace-nowrap shrink-0 hover:bg-[#263C32] transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#263C32]"
              >
                <span>Explore Our Designs</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>

              <a
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-md bg-[#FFF9F1] border border-[#999B82]/55 text-[#263C32] text-sm font-medium tracking-wide whitespace-nowrap shrink-0 hover:border-[#263C32] hover:bg-[#F5EEE4] transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#263C32]"
              >
                <span>Enquire on WhatsApp</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.99 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 flex"
          >
            <div className="w-full rounded-md overflow-hidden border border-[#999B82]/25 bg-[#FFF9F1]">
              <SafeImage
                src={siteConfig.hero.image}
                alt={siteConfig.hero.imageAlt}
                loading="eager"
                fetchPriority="high"
                containerClassName="w-full aspect-[4/3] lg:aspect-auto lg:h-full min-h-[320px] lg:min-h-[520px]"
                className="w-full h-full object-cover object-center"
                fallbackTitle={siteConfig.businessName}
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
