import { ArrowUpRight } from 'lucide-react';
import { siteConfig, getWhatsAppUrl } from '../config/siteConfig';
import { SafeImage } from './SafeImage';
import { Reveal } from './Reveal';

export function DesignCollectionSection() {
  return (
    <section id="designs" className="py-20 md:py-28 bg-[#F5EEE4] border-y border-[#999B82]/25 cv-auto">
      <div className="max-w-[1360px] mx-auto px-5 md:px-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14 md:mb-16">
          <div className="max-w-2xl">
            <p className="text-[11px] md:text-xs uppercase tracking-[0.2em] text-[#747653] font-semibold mb-3 flex items-center gap-3">
              <span className="inline-block w-5 h-[1.5px] bg-[#B68A60]" aria-hidden="true" />
              <span>Design Collection</span>
            </p>
            <h2 className="font-serif text-[clamp(2rem,3.4vw,3.1rem)] leading-[1.14] tracking-[-0.01em] text-[#37382F] font-normal">
              Six Kitchen Architectures, Tailored to Your Floor Plan.
            </h2>
          </div>

          <a
            href={getWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-md bg-[#747653] text-[#FFF9F1] text-sm font-medium tracking-wide whitespace-nowrap shrink-0 hover:bg-[#263C32] transition-colors duration-200 self-start md:self-auto focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#263C32]"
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

            const sizes =
              category.featuredSpan === 'wide'
                ? '(min-width: 1024px) 56vw, 100vw'
                : category.featuredSpan === 'tall' || category.id === 'straight'
                ? '(min-width: 1024px) 48vw, 100vw'
                : '(min-width: 1024px) 40vw, 100vw';

            const aspectClass =
              category.featuredSpan === 'wide'
                ? 'aspect-[16/10]'
                : 'aspect-[4/3]';

            return (
              <Reveal
                key={category.id}
                as="article"
                delayMs={(index % 2) * 80}
                rootMargin="-60px 0px"
                className={`${colSpanClass} group flex flex-col bg-[#FFF9F1] rounded-md border border-[#999B82]/25 overflow-hidden`}
              >
                <div className="overflow-hidden bg-[#F5EEE4]">
                  <SafeImage
                    src={category.image}
                    alt={category.alt}
                    sizes={sizes}
                    containerClassName={`w-full ${aspectClass}`}
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                    fallbackTitle={category.title}
                  />
                </div>

                <div className="flex flex-col flex-1 justify-between p-6 md:p-7">
                  <div>
                    <div className="flex items-center gap-2.5 text-[11px] uppercase tracking-[0.12em] text-[#747653] font-medium mb-2.5">
                      <span className="tabular-nums text-[#B68A60] font-semibold">
                        {category.number}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{category.subtitle}</span>
                    </div>

                    <h3 className="font-serif text-2xl md:text-[26px] leading-snug text-[#37382F] font-normal mb-2.5">
                      {category.title}
                    </h3>

                    <p className="text-[15px] leading-relaxed text-[#37382F]/80 mb-3">
                      {category.description}
                    </p>
                    <p className="text-xs text-[#747653] mb-5">
                      {category.layoutNote}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-[#999B82]/25">
                    <a
                      href={getWhatsAppUrl(category.whatsappPrompt)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-sm font-medium text-[#263C32] hover:text-[#747653] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#747653]"
                    >
                      <span>Enquire on WhatsApp</span>
                      <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
