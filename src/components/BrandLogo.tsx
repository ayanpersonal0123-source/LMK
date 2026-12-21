import { useState } from 'react';
import { siteConfig } from '../config/siteConfig';

interface BrandLogoProps {
  variant?: 'light' | 'dark';
  size?: 'nav' | 'footer';
}

export function BrandLogo({ variant = 'light', size = 'nav' }: BrandLogoProps) {
  const [imgError, setImgError] = useState(false);
  const hasCustomLogo = Boolean(siteConfig.logoPath) && !imgError;

  if (hasCustomLogo) {
    return (
      <span
        className={`inline-flex items-center shrink-0 ${
          variant === 'dark'
            ? 'bg-[#FFF9F1] px-3 py-1.5 rounded-sm'
            : ''
        }`}
      >
        <img
          src={siteConfig.logoPath}
          alt={siteConfig.logoAlt}
          onError={() => setImgError(true)}
          referrerPolicy="no-referrer"
          className={`w-auto object-contain select-none ${
            size === 'footer' ? 'h-10 md:h-12' : 'h-8 md:h-10'
          }`}
        />
      </span>
    );
  }

  return (
    <span
      className={`font-serif tracking-tight font-medium whitespace-nowrap shrink-0 transition-colors ${
        size === 'footer' ? 'text-xl md:text-2xl' : 'text-lg md:text-xl'
      } ${variant === 'dark' ? 'text-[#FFF9F1]' : 'text-[#263C32]'}`}
    >
      {siteConfig.businessName}
    </span>
  );
}
