import { motion } from 'motion/react';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { siteConfig, getWhatsAppUrl } from '../config/siteConfig';
import { SafeImage } from './SafeImage';

export function HeroSection() {
  return (
    <section
      id="home"
      className="relative min-h-[88vh] md:min-h-[92vh] pt-14 md:pt-[72px] flex items-end overflow-hidden bg-[#292929]"
    >
      <div className="absolute inset-0">
        <SafeImage
          src={siteConfig.hero.image}
          alt={siteConfig.hero.imageAlt}
          loading="eager"
          fetchPriority="high"
          containerClassName="w-full h-full"
          className="w-full h-full object-cover object-center"
          fallbackTitle={siteConfig.businessName}
        />
        <div
          className="absolute inset-0 bg-gradient-to-r from-[#292929]/80 via-[#292929]/50 to-[#292929]/20"
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-[#292929]/75 via-transparent to-[#292929]/25"
          aria-hidden="true"
        />
      </div>

      <div className="relative z-10 w-full max-w-[1360px] mx-auto px-5 md:px-10 pb-14 pt-24 md:pb-20 md:pt-32">
        <div className="max-w-3xl">
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="text-xs md:text-[13px] tracking-[0.18em] text-[#D8C8B3] font-medium mb-4"
          >
            Lucknow Modular Kitchen · Bespoke Kitchen Architecture
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="font-serif text-[clamp(2.35rem,4.6vw,4.25rem)] leading-[1.08] tracking-[-0.015em] text-[#FFFFFF] font-normal mb-6"
          >
            {siteConfig.hero.headline}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
            className="text-base md:text-lg text-[#F7F5F0]/90 leading-relaxed max-w-xl mb-9"
          >
            {siteConfig.hero.subtitle}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.24, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-wrap items-center gap-4"
          >
            <a
              href="#designs"
              className="inline-flex items-center gap-2.5 px-7 py-3.5 bg-[#F7F5F0] text-[#292929] text-sm font-medium tracking-wide whitespace-nowrap shrink-0 hover:bg-[#D8C8B3] transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFFFFF]"
            >
              <span>Explore Our Designs</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </a>

            <a
              href={getWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 px-7 py-3.5 border border-[#F7F5F0]/60 bg-[#292929]/45 backdrop-blur-xs text-[#FFFFFF] text-sm font-medium tracking-wide whitespace-nowrap shrink-0 hover:bg-[#594638] hover:border-[#594638] transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFFFFF]"
            >
              <span>Enquire on WhatsApp</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </a>
          </motion.div>
        </div>

        <div className="hidden md:flex items-center gap-3 absolute right-10 bottom-14 text-[#F7F5F0]/75 text-xs tracking-[0.18em]">
          <span>Scroll</span>
          <span className="block w-12 h-[1px] bg-[#F7F5F0]/50" aria-hidden="true" />
        </div>
      </div>
    </section>
  );
}
