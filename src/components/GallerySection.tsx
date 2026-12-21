import { lazy, Suspense, useMemo, useState } from 'react';
import { ArrowUpRight, Maximize2 } from 'lucide-react';
import { siteConfig, getWhatsAppUrl, GalleryItem } from '../config/siteConfig';
import { SafeImage } from './SafeImage';
import { Reveal } from './Reveal';

const Lightbox = lazy(() =>
  import('./Lightbox').then((mod) => ({ default: mod.Lightbox }))
);

const CATEGORIES: Array<'All' | GalleryItem['category']> = [
  'All',
  'Island & Open',
  'L & U-Shaped',
  'Parallel & Straight',
  'Details',
];

export function GallerySection() {
  const [selectedCategory, setSelectedCategory] = useState<'All' | GalleryItem['category']>('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filteredItems = useMemo(() => {
    if (selectedCategory === 'All') return siteConfig.galleryItems;
    return siteConfig.galleryItems.filter((item) => item.category === selectedCategory);
  }, [selectedCategory]);

  return (
    <section id="gallery" className="py-20 md:py-28 bg-[#FFF9F1] cv-auto">
      <div className="max-w-[1360px] mx-auto px-5 md:px-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-12">
          <div className="max-w-xl">
            <p className="text-[11px] md:text-xs uppercase tracking-[0.2em] text-[#747653] font-semibold mb-3 flex items-center gap-3">
              <span className="inline-block w-5 h-[1.5px] bg-[#B68A60]" aria-hidden="true" />
              <span>Project Gallery</span>
            </p>
            <h2 className="font-serif text-[clamp(2rem,3.4vw,3.1rem)] leading-[1.14] tracking-[-0.01em] text-[#37382F] font-normal">
              Curated Finishes & Architectural Studies.
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Filter gallery by kitchen category"
            className="flex flex-wrap items-center gap-1.5 rounded-md border border-[#999B82]/35 bg-[#F5EEE4] p-1"
          >
            {CATEGORIES.map((category) => {
              const isActive = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => {
                    setSelectedCategory(category);
                    setLightboxIndex(null);
                  }}
                  className={`px-3.5 py-2 rounded-sm text-xs font-medium whitespace-nowrap shrink-0 transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-[#263C32] ${
                    isActive
                      ? 'bg-[#747653] text-[#FFF9F1]'
                      : 'text-[#37382F]/80 hover:text-[#263C32] hover:bg-[#999B82]/22'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
          {filteredItems.map((item, idx) => {
            const isHeroTile = idx === 0 && filteredItems.length >= 4;
            const isPortraitTile = item.aspect === 'portrait' && filteredItems.length >= 4;

            const spanClass = isHeroTile
              ? 'md:col-span-8'
              : isPortraitTile
              ? 'md:col-span-4'
              : 'md:col-span-6';

            const sizes = isHeroTile
              ? '(min-width: 768px) 64vw, 100vw'
              : isPortraitTile
              ? '(min-width: 768px) 32vw, 100vw'
              : '(min-width: 768px) 48vw, 100vw';

            const aspectClass = isHeroTile
              ? 'aspect-[16/10]'
              : isPortraitTile
              ? 'aspect-[4/5] md:aspect-auto md:h-full'
              : 'aspect-[4/3]';

            return (
              <Reveal
                key={item.id}
                as="figure"
                rootMargin="-40px 0px"
                className={`${spanClass} group relative rounded-md overflow-hidden bg-[#F5EEE4]`}
              >
                <button
                  type="button"
                  onClick={() => setLightboxIndex(idx)}
                  className="block w-full h-full text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#263C32]"
                  aria-label={`Open ${item.title} in full view`}
                >
                  <SafeImage
                    src={item.image}
                    alt={item.alt}
                    loading="lazy"
                    sizes={sizes}
                    containerClassName={`w-full ${aspectClass}`}
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                    fallbackTitle={item.title}
                  />

                  <div
                    className="absolute inset-0 bg-gradient-to-t from-[#263C32]/85 via-[#263C32]/18 to-transparent opacity-80 md:opacity-0 md:group-hover:opacity-100 transition-opacity duration-300"
                    aria-hidden="true"
                  />

                  <div className="absolute top-4 right-4 w-9 h-9 rounded-sm bg-[#FFF9F1]/92 text-[#263C32] flex items-center justify-center opacity-90 md:opacity-0 md:group-hover:opacity-100 transition-opacity duration-300">
                    <Maximize2 className="w-4 h-4" aria-hidden="true" />
                  </div>

                  <figcaption className="absolute inset-x-0 bottom-0 p-5 md:p-6 text-[#FFF9F1] md:translate-y-2 md:opacity-0 md:group-hover:translate-y-0 md:group-hover:opacity-100 transition-[transform,opacity] duration-300">
                    <p className="text-[11px] uppercase tracking-[0.14em] text-[#F5EEE4]/88 mb-1">
                      {item.category} · {item.finish}
                    </p>
                    <p className="font-serif text-lg md:text-xl font-normal">
                      {item.title}
                    </p>
                  </figcaption>
                </button>
              </Reveal>
            );
          })}
        </div>

        <div className="mt-12 pt-8 border-t border-[#999B82]/30 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <p className="text-sm text-[#37382F]/80">
            Select any photograph to inspect cabinetry proportions and finishes, or request a tailored quote.
          </p>
          <a
            href={getWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-md bg-[#747653] text-[#FFF9F1] text-sm font-medium whitespace-nowrap shrink-0 hover:bg-[#263C32] transition-colors self-start sm:self-auto"
          >
            <span>Request Designs & Pricing on WhatsApp</span>
            <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
          </a>
        </div>
      </div>

      {lightboxIndex !== null && (
        <Suspense fallback={null}>
          <Lightbox
            items={filteredItems}
            activeIndex={lightboxIndex}
            onClose={() => setLightboxIndex(null)}
            onNavigate={(newIndex) => setLightboxIndex(newIndex)}
          />
        </Suspense>
      )}
    </section>
  );
}
