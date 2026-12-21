import { type ReactNode, useEffect, useRef, useState } from 'react';

type RevealTag = 'div' | 'article' | 'figure' | 'a';

interface RevealProps {
  as?: RevealTag;
  children: ReactNode;
  className?: string;
  delayMs?: number;
  rootMargin?: string;
  href?: string;
  target?: string;
  rel?: string;
  ariaLabel?: string;
}

const prefersReducedMotion = () =>
  typeof window !== 'undefined' &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

export function Reveal({
  as = 'div',
  children,
  className = '',
  delayMs = 0,
  rootMargin = '-40px 0px',
  href,
  target,
  rel,
  ariaLabel,
}: RevealProps) {
  const ref = useRef<HTMLElement | null>(null);
  const [visible, setVisible] = useState(prefersReducedMotion);

  useEffect(() => {
    if (visible) return;
    const node = ref.current;
    if (!node || typeof IntersectionObserver === 'undefined') {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { rootMargin, threshold: 0.01 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [visible, rootMargin]);

  const revealClasses = `reveal ${visible ? 'reveal-visible' : ''} ${className}`;
  const style = delayMs > 0 ? { transitionDelay: `${delayMs}ms` } : undefined;

  if (as === 'a') {
    return (
      <a
        ref={ref as React.RefObject<HTMLAnchorElement>}
        href={href}
        target={target}
        rel={rel}
        aria-label={ariaLabel}
        style={style}
        className={revealClasses}
      >
        {children}
      </a>
    );
  }

  if (as === 'article') {
    return (
      <article
        ref={ref as React.RefObject<HTMLElement>}
        style={style}
        className={revealClasses}
      >
        {children}
      </article>
    );
  }

  if (as === 'figure') {
    return (
      <figure
        ref={ref as React.RefObject<HTMLElement>}
        style={style}
        className={revealClasses}
      >
        {children}
      </figure>
    );
  }

  return (
    <div
      ref={ref as React.RefObject<HTMLDivElement>}
      style={style}
      className={revealClasses}
    >
      {children}
    </div>
  );
}
