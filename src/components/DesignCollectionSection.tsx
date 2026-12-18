import { motion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import { siteConfig, getWhatsAppUrl } from '../config/siteConfig';
import { SafeImage } from './SafeImage';

export function DesignCollectionSection() {
  return (
    <section id="designs" className="py-20 md:py-28 bg-[#D8C8B3]/30 border-y border-[#292929]/8">
      <div className="max-w-[1360px] mx-auto px-5 md:px-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14 md:mb-16">
          <div className="max-w-2xl">
            <p className="text-xs tracking-[0.18em] text-[#A58A6A] font-semibold mb-3">
              Design Collection
            </p>
            <h2 className="font-serif text-[clamp(2rem,3.4vw,3.1rem)] leading-[1.14] tracking-[-0.01em] text-[#292929] font-normal">
              Six Kitchen Architectures, Tailored to Your Floor Plan.
            </h2>
          </div>

          <a
            href={getWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 bg-[#594638] text-[#FFFFFF] text-sm font-medium tracking-wide whitespace-nowrap shrink-0 hover:bg-[#292929] transition-colors duration-200 self-start md:self-auto focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#594638]"
          >
            <span>Discuss Your Layout</span>
            <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
          </a>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-x-8 gap-y-14">
          {siteConfig.designCategories.map((category, index) => {
            const colSpanClass =
              category.featuredSpan === 'wide'
                ? 'lg:col-span-7'
                : category.featuredSpan === 'tall'
                ? 'lg:col-span-6'
                : category.id === 'straight'
                ? 'lg:col-span-6'
                : 'lg:col-span-5';

            const aspectClass =
              category.featuredSpan === 'wide'
                ? 'aspect-[16/10]'
                : category.featuredSpan === 'tall'
                ? 'aspect-[4/3]'
                : 'aspect-[4/3]';

            return (
              <motion.article
                key={category.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{
                  duration: 0.55,
                  delay: (index % 2) * 0.08,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className={`${colSpanClass} group flex flex-col`}
              >
                <div className="overflow-hidden bg-[#D8C8B3]/40 mb-5">
                  <SafeImage
                    src={category.image}
                    alt={category.alt}
                    containerClassName={`w-full ${aspectClass}`}
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                    fallbackTitle={category.title}
                  />
                </div>

                <div className="flex flex-col flex-1 justify-between">
                  <div>
                    <div className="flex items-center gap-2.5 text-xs text-[#A58A6A] font-medium mb-2">
                      <span className="tabular-nums text-[#594638] font-semibold">
                        {category.number}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{category.subtitle}</span>
                    </div>

                    <h3 className="font-serif text-2xl md:text-[26px] leading-snug text-[#292929] font-normal mb-2.5">
                      {category.title}
                    </h3>

                    <p className="text-[15px] leading-relaxed text-[#292929]/75 mb-3">
                      {category.description}
                    </p>
                    <p className="text-xs text-[#594638]/90 mb-5">
                      {category.layoutNote}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-[#292929]/10">
                    <a
                      href={getWhatsAppUrl(category.whatsappPrompt)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-sm font-medium text-[#594638] hover:text-[#292929] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#594638]"
                    >
                      <span>Enquire on WhatsApp</span>
                      <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
