import { motion } from 'motion/react';
import { ArrowUpRight, Instagram } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import { SafeImage } from './SafeImage';

export function InstagramSection() {
  return (
    <section className="py-20 md:py-28 bg-[#F7F5F0]">
      <div className="max-w-[1360px] mx-auto px-5 md:px-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <p className="text-xs tracking-[0.18em] text-[#A58A6A] font-semibold mb-3">
              Instagram · {siteConfig.social.instagramHandle}
            </p>
            <h2 className="font-serif text-[clamp(2rem,3.4vw,3.1rem)] leading-[1.14] tracking-[-0.01em] text-[#292929] font-normal">
              Follow Our Work.
            </h2>
          </div>

          <a
            href={siteConfig.social.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2.5 px-6 py-3 border border-[#292929]/25 text-[#292929] text-sm font-medium whitespace-nowrap shrink-0 hover:bg-[#292929] hover:text-[#FFFFFF] hover:border-[#292929] transition-colors duration-200 self-start md:self-auto focus-visible:outline-2 focus-visible:outline-[#594638]"
          >
            <Instagram className="w-4 h-4" aria-hidden="true" />
            <span>Follow Us on Instagram</span>
            <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
          </a>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {siteConfig.instagramFeed.map((post, idx) => (
            <motion.a
              key={post.id}
              href={siteConfig.social.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.45, delay: idx * 0.05, ease: [0.16, 1, 0.3, 1] }}
              className="group relative aspect-[4/5] overflow-hidden bg-[#D8C8B3]/35 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#594638]"
              aria-label={`${post.title} — View on Instagram`}
            >
              <SafeImage
                src={post.image}
                alt={post.alt}
                loading="lazy"
                containerClassName="w-full h-full"
                className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05]"
                fallbackTitle={post.title}
              />
              <div
                className="absolute inset-0 bg-gradient-to-t from-[#292929]/80 via-[#292929]/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                aria-hidden="true"
              />
              <div className="absolute inset-x-0 bottom-0 p-3.5 text-[#FFFFFF] opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <p className="text-xs font-medium leading-snug line-clamp-2">
                  {post.title}
                </p>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
