'use client';

import { useEffect, useRef, type ReactNode } from 'react';
import { cn } from '@/lib/utils';

interface RevealSectionProps {
  children: ReactNode;
  className?: string;
  ariaLabel?: string;
}

export function RevealSection({ children, className, ariaLabel }: RevealSectionProps) {
  const ref = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion || typeof IntersectionObserver === 'undefined') {
      return;
    }

    const rect = el.getBoundingClientRect();
    if (rect.top <= window.innerHeight) {
      return;
    }

    el.classList.add('is-pending');

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.remove('is-pending');
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.08 }
    );

    observer.observe(el);
    return () => {
      observer.disconnect();
      el.classList.remove('is-pending');
    };
  }, []);

  return (
    <section ref={ref} aria-label={ariaLabel} className={cn('reveal-section', className)}>
      {children}
    </section>
  );
}
