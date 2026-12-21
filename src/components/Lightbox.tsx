import { useEffect } from 'react';
import { X, ChevronLeft, ChevronRight, ArrowUpRight } from 'lucide-react';
import { GalleryItem, getWhatsAppUrl } from '../config/siteConfig';
import { getResponsiveImageMeta } from '../utils/responsiveImage';

interface LightboxProps {
  items: GalleryItem[];
  activeIndex: number | null;
  onClose: () => void;
  onNavigate: (newIndex: number) => void;
}

export function Lightbox({ items, activeIndex, onClose, onNavigate }: LightboxProps) {
  const isOpen = activeIndex !== null && items[activeIndex] !== undefined;
  const activeItem = isOpen ? items[activeIndex] : null;
  const responsive = activeItem ? getResponsiveImageMeta(activeItem.image) : null;

  useEffect(() => {
    if (!isOpen || activeIndex === null) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowLeft') {
        onNavigate((activeIndex - 1 + items.length) % items.length);
      } else if (e.key === 'ArrowRight') {
        onNavigate((activeIndex + 1) % items.length);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, activeIndex, items.length, onClose, onNavigate]);

  if (!isOpen || !activeItem || activeIndex === null) return null;

  const handlePrev = () => {
    onNavigate((activeIndex - 1 + items.length) % items.length);
  };

  const handleNext = () => {
    onNavigate((activeIndex + 1) % items.length);
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-[#263C32]/97 flex flex-col justify-between p-4 md:p-8"
      role="dialog"
      aria-modal="true"
      aria-label={activeItem.title}
      onClick={onClose}
    >
      <div
        className="flex items-center justify-between text-[#FFF9F1]"
        onClick={(e) => e.stopPropagation()}
      >
        <span className="text-xs tracking-[0.16em] text-[#F5EEE4]/85 tabular-nums">
          {String(activeIndex + 1).padStart(2, '0')} / {String(items.length).padStart(2, '0')}
        </span>

        <button
          type="button"
          onClick={onClose}
          className="inline-flex items-center justify-center w-11 h-11 rounded-md text-[#FFF9F1] hover:bg-[#FFF9F1]/10 transition-colors focus-visible:outline-2 focus-visible:outline-[#FFF9F1]"
          aria-label="Close image viewer"
        >
          <X className="w-5 h-5" aria-hidden="true" />
        </button>
      </div>

      <div
        className="relative flex-1 flex items-center justify-center my-4 min-h-0"
        onClick={(e) => e.stopPropagation()}
      >
        {items.length > 1 && (
          <button
            type="button"
            onClick={handlePrev}
            className="hidden md:inline-flex items-center justify-center w-12 h-12 mr-4 rounded-md text-[#FFF9F1] border border-[#FFF9F1]/25 hover:bg-[#FFF9F1]/10 hover:border-[#999B82] transition-colors shrink-0 focus-visible:outline-2 focus-visible:outline-[#FFF9F1]"
            aria-label="Previous kitchen photograph"
          >
            <ChevronLeft className="w-5 h-5" aria-hidden="true" />
          </button>
        )}

        <div className="max-w-5xl max-h-full flex items-center justify-center overflow-hidden rounded-sm">
          <picture className="flex items-center justify-center">
            {responsive && (
              <>
                <source type="image/avif" srcSet={responsive.avifSrcSet} sizes="92vw" />
                <source type="image/webp" srcSet={responsive.webpSrcSet} sizes="92vw" />
              </>
            )}
            <img
              src={activeItem.image}
              alt={activeItem.alt}
              width={responsive?.width}
              height={responsive?.height}
              decoding="async"
              referrerPolicy="no-referrer"
              className="max-h-[68vh] md:max-h-[74vh] w-auto object-contain select-none"
            />
          </picture>
        </div>

        {items.length > 1 && (
          <button
            type="button"
            onClick={handleNext}
            className="hidden md:inline-flex items-center justify-center w-12 h-12 ml-4 rounded-md text-[#FFF9F1] border border-[#FFF9F1]/25 hover:bg-[#FFF9F1]/10 hover:border-[#999B82] transition-colors shrink-0 focus-visible:outline-2 focus-visible:outline-[#FFF9F1]"
            aria-label="Next kitchen photograph"
          >
            <ChevronRight className="w-5 h-5" aria-hidden="true" />
          </button>
        )}
      </div>

      <div
        className="max-w-5xl w-full mx-auto flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-4 border-t border-[#FFF9F1]/18 text-[#FFF9F1]"
        onClick={(e) => e.stopPropagation()}
      >
        <div>
          <p className="text-xs uppercase tracking-[0.12em] text-[#F5EEE4]/80 mb-1">
            {activeItem.category} · {activeItem.finish}
          </p>
          <h3 className="font-serif text-xl md:text-2xl text-[#FFF9F1] font-normal">
            {activeItem.title}
          </h3>
        </div>

        <div className="flex items-center gap-3">
          {items.length > 1 && (
            <div className="flex md:hidden items-center gap-2">
              <button
                type="button"
                onClick={handlePrev}
                className="inline-flex items-center justify-center w-11 h-11 rounded-md border border-[#FFF9F1]/30 text-[#FFF9F1]"
                aria-label="Previous kitchen photograph"
              >
                <ChevronLeft className="w-4 h-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={handleNext}
                className="inline-flex items-center justify-center w-11 h-11 rounded-md border border-[#FFF9F1]/30 text-[#FFF9F1]"
                aria-label="Next kitchen photograph"
              >
                <ChevronRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          )}

          <a
            href={getWhatsAppUrl(
              `Hello Lucknow Modular Kitchen, I liked "${activeItem.title}" in your gallery. Please share design details and pricing.`
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-3 rounded-md bg-[#747653] text-[#FFF9F1] text-xs md:text-sm font-medium whitespace-nowrap shrink-0 hover:bg-[#999B82] hover:text-[#263C32] transition-colors"
          >
            <span>Enquire About This Look</span>
            <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </div>
  );
}
