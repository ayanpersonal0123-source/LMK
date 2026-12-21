import { useState } from 'react';
import { getResponsiveImageMeta } from '../utils/responsiveImage';

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
  containerClassName?: string;
  loading?: 'lazy' | 'eager';
  fetchPriority?: 'high' | 'low' | 'auto';
  decoding?: 'async' | 'sync' | 'auto';
  sizes?: string;
  fallbackTitle?: string;
  /** Skip opacity fade-in for the LCP hero image so it paints immediately. */
  priority?: boolean;
}

export function SafeImage({
  src,
  alt,
  className = '',
  containerClassName = '',
  loading = 'lazy',
  fetchPriority = 'auto',
  decoding,
  sizes = '100vw',
  fallbackTitle,
  priority = false,
}: SafeImageProps) {
  const [failed, setFailed] = useState(false);
  const [loaded, setLoaded] = useState(priority);
  const responsive = getResponsiveImageMeta(src);

  if (failed || !src) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-[#999B82]/18 text-[#747653] p-6 text-center ${containerClassName}`}
        role="img"
        aria-label={alt}
      >
        <svg
          width="32"
          height="32"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.25"
          className="mb-3 opacity-70"
          aria-hidden="true"
        >
          <rect x="3" y="4" width="18" height="16" rx="1" />
          <path d="M3 10h18M9 10v10M15 10v10" />
        </svg>
        <span className="font-serif text-sm tracking-wide text-[#37382F]">
          {fallbackTitle || alt}
        </span>
      </div>
    );
  }

  const effectiveDecoding = decoding ?? (priority ? 'sync' : 'async');
  const imgClass = priority
    ? className
    : `transition-opacity duration-500 ${loaded ? 'opacity-100' : 'opacity-90'} ${className}`;

  return (
    <div className={`relative overflow-hidden bg-[#999B82]/15 ${containerClassName}`}>
      <picture className="block w-full h-full">
        {responsive && (
          <>
            <source type="image/avif" srcSet={responsive.avifSrcSet} sizes={sizes} />
            <source type="image/webp" srcSet={responsive.webpSrcSet} sizes={sizes} />
          </>
        )}
        <img
          src={src}
          alt={alt}
          width={responsive?.width}
          height={responsive?.height}
          loading={loading}
          decoding={effectiveDecoding}
          fetchPriority={fetchPriority}
          referrerPolicy="no-referrer"
          onLoad={priority ? undefined : () => setLoaded(true)}
          onError={() => setFailed(true)}
          className={imgClass}
        />
      </picture>
    </div>
  );
}
