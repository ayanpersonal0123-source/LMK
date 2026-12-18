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
  const props = { className: 'w-5 h-5 text-[#594638]', strokeWidth: 1.35, 'aria-hidden': true as const };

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
    <section className="py-20 md:py-28 bg-[#D8C8B3]/35 border-y border-[#292929]/8">
      <div className="max-w-[1360px] mx-auto px-5 md:px-10">
        <div className="max-w-2xl mb-14">
          <p className="text-xs tracking-[0.18em] text-[#A58A6A] font-semibold mb-3">
            Craft & Execution
          </p>
          <h2 className="font-serif text-[clamp(2rem,3.4vw,3.1rem)] leading-[1.14] tracking-[-0.01em] text-[#292929] font-normal">
            Thoughtful Details From Layout to Installation.
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 border-t border-l border-[#292929]/12">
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
              className="p-8 md:p-10 border-r border-b border-[#292929]/12 bg-[#F7F5F0]/55 hover:bg-[#F7F5F0] transition-colors duration-300"
            >
              <div className="flex items-center justify-between mb-8">
                <PillarIcon iconKey={item.iconKey} />
                <span className="text-xs font-medium tracking-[0.14em] text-[#A58A6A] tabular-nums">
                  {item.number}
                </span>
              </div>

              <h3 className="font-serif text-xl md:text-2xl text-[#292929] font-normal mb-3">
                {item.title}
              </h3>

              <p className="text-sm md:text-[15px] leading-relaxed text-[#292929]/75">
                {item.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
