import { ArrowUpRight, Instagram } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import { SafeImage } from './SafeImage';
import { Reveal } from './Reveal';

export function InstagramSection() {
  return (
    <section className="py-20 md:py-28 bg-[#FFF9F1] cv-auto">
      <div className="max-w-[1360px] mx-auto px-5 md:px-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <p className="text-[11px] md:text-xs uppercase tracking-[0.2em] text-[#747653] font-semibold mb-3 flex items-center gap-3">
              <span className="inline-block w-5 h-[1.5px] bg-[#B68A60]" aria-hidden="true" />
              <span>Instagram · {siteConfig.social.instagramHandle}</span>
            </p>
            <h2 className="font-serif text-[clamp(2rem,3.4vw,3.1rem)] leading-[1.14] tracking-[-0.01em] text-[#37382F] font-normal">
              Follow Our Work.
            </h2>
          </div>

          <a
            href={siteConfig.social.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2.5 px-6 py-3 rounded-md bg-[#F5EEE4] border border-[#999B82]/55 text-[#263C32] text-sm font-medium whitespace-nowrap shrink-0 hover:bg-[#747653] hover:text-[#FFF9F1] hover:border-[#747653] transition-colors duration-200 self-start md:self-auto focus-visible:outline-2 focus-visible:outline-[#263C32]"
          >
            <Instagram className="w-4 h-4" aria-hidden="true" />
            <span>Follow Us on Instagram</span>
            <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
          </a>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {siteConfig.instagramFeed.map((post, idx) => (
            <Reveal
              key={post.id}
              as="a"
              href={siteConfig.social.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              delayMs={idx * 50}
              rootMargin="-40px 0px"
              className="group relative aspect-[4/5] rounded-md overflow-hidden bg-[#F5EEE4] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#263C32]"
              ariaLabel={`${post.title} — View on Instagram`}
            >
              <SafeImage
                src={post.image}
                alt={post.alt}
                loading="lazy"
                sizes="(min-width: 1024px) 16vw, (min-width: 768px) 32vw, 48vw"
                containerClassName="w-full h-full"
                className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05]"
                fallbackTitle={post.title}
              />
              <div
                className="absolute inset-0 bg-gradient-to-t from-[#263C32]/85 via-[#263C32]/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                aria-hidden="true"
              />
              <div className="absolute inset-x-0 bottom-0 p-3.5 text-[#FFF9F1] opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <p className="text-xs font-medium leading-snug line-clamp-2">
                  {post.title}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
