import { useState } from 'react';
import { Plus, Minus } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';

export function FaqSection() {
  const [openId, setOpenId] = useState<string | null>(siteConfig.faqs[0]?.id ?? null);

  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="py-20 md:py-24 bg-[#F7F5F0] border-t border-[#292929]/10"
    >
      <div className="max-w-[1360px] mx-auto px-5 md:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16">
          <div className="lg:col-span-5">
            <p className="text-xs tracking-[0.18em] text-[#A58A6A] font-semibold mb-3">
              Common Questions
            </p>
            <h2
              id="faq-heading"
              className="font-serif text-[clamp(1.9rem,3.1vw,2.75rem)] leading-[1.15] tracking-[-0.01em] text-[#292929] font-normal mb-5"
            >
              Planning Your Modular Kitchen in Lucknow.
            </h2>
            <p className="text-[15px] leading-relaxed text-[#292929]/75 max-w-md">
              Answers to common questions about custom kitchen layouts, material choices, and starting a project with our team.
            </p>
          </div>

          <div className="lg:col-span-7 divide-y divide-[#292929]/12 border-y border-[#292929]/12">
            {siteConfig.faqs.map((faq) => {
              const isOpen = openId === faq.id;
              const panelId = `${faq.id}-panel`;
              const buttonId = `${faq.id}-button`;

              return (
                <div key={faq.id}>
                  <h3>
                    <button
                      id={buttonId}
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => setOpenId(isOpen ? null : faq.id)}
                      className="w-full py-6 flex items-center justify-between gap-6 text-left text-[#292929] hover:text-[#594638] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#594638]"
                    >
                      <span className="font-serif text-lg md:text-xl font-normal leading-snug">
                        {faq.question}
                      </span>
                      <span className="shrink-0 text-[#594638]" aria-hidden="true">
                        {isOpen ? (
                          <Minus className="w-4 h-4" strokeWidth={1.5} />
                        ) : (
                          <Plus className="w-4 h-4" strokeWidth={1.5} />
                        )}
                      </span>
                    </button>
                  </h3>

                  <div
                    id={panelId}
                    role="region"
                    aria-labelledby={buttonId}
                    hidden={!isOpen}
                    className="pb-6 pr-8 text-[15px] leading-relaxed text-[#292929]/78"
                  >
                    <p>{faq.answer}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
