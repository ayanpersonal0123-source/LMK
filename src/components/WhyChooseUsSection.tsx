import { motion } from 'motion/react';
import {
  Compass,
  Maximize,
  SlidersHorizontal,
  Layers,
  Grid2x2,
  Hammer,
} from 'lucide-react';
import { siteConfig, WhyChooseUsItem } from '../config/siteConfig';

function PillarIcon({ iconKey }: { iconKey: WhyChooseUsItem['iconKey'] }) {
  const props = { className: 'w-5 h-5 text-[#747653]', strokeWidth: 1.4, 'aria-hidden': true as const };

  switch (iconKey) {
    case 'design':
      return <Compass {...props} />;
    case 'space':
      return <Maximize {...props} />;
    case 'custom':
      return <SlidersHorizontal {...props} />;
    case 'finish':
      return <Layers {...props} />;
    case 'storage':
      return <Grid2x2 {...props} />;
    case 'craft':
      return <Hammer {...props} />;
  }
}

export function WhyChooseUsSection() {
  return (
    <section className="py-20 md:py-28 bg-[#F5EEE4] border-y border-[#999B82]/25">
      <div className="max-w-[1360px] mx-auto px-5 md:px-10">
        <div className="max-w-2xl mb-14">
          <p className="text-[11px] md:text-xs uppercase tracking-[0.2em] text-[#747653] font-semibold mb-3 flex items-center gap-3">
            <span className="inline-block w-5 h-[1.5px] bg-[#B68A60]" aria-hidden="true" />
            <span>Craft & Execution</span>
          </p>
          <h2 className="font-serif text-[clamp(2rem,3.4vw,3.1rem)] leading-[1.14] tracking-[-0.01em] text-[#37382F] font-normal">
            Thoughtful Details From Layout to Installation.
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {siteConfig.whyChooseUs.map((item, idx) => (
            <motion.div
              key={item.number}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{
                duration: 0.45,
                delay: idx * 0.05,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="p-8 md:p-9 rounded-md border border-[#999B82]/28 bg-[#FFF9F1] hover:border-[#747653]/55 transition-colors duration-300"
            >
              <div className="flex items-center justify-between mb-7">
                <span className="w-10 h-10 rounded-md bg-[#F5EEE4] border border-[#999B82]/25 flex items-center justify-center">
                  <PillarIcon iconKey={item.iconKey} />
                </span>
                <span className="text-xs font-semibold tracking-[0.14em] text-[#B68A60] tabular-nums">
                  {item.number}
                </span>
              </div>

              <h3 className="font-serif text-xl md:text-2xl text-[#37382F] font-normal mb-3">
                {item.title}
              </h3>

              <p className="text-sm md:text-[15px] leading-relaxed text-[#37382F]/80">
                {item.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
