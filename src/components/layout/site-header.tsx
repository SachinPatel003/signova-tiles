'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Box, Menu, X } from 'lucide-react';
import { siteConfig } from '@/data/site';
import { cn } from '@/lib/utils';

export function SiteHeader() {
  const pathname = usePathname();
  const [openPath, setOpenPath] = useState<string | null>(null);
  const mobileOpen = openPath === pathname;

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpenPath(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  return (
    <header className="sticky top-0 z-50 border-b border-light-outline-variant bg-light-surface">
      <div className="mx-auto flex h-20 max-w-[1320px] items-center justify-between gap-gutter-md px-gutter-lg lg:px-page-margin">
        <Link
          href="/"
          className="inline-flex shrink-0 items-center rounded-sm bg-light-primary px-3 py-1.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
          aria-label="Signova Tiles Home"
        >
          <Image
            src={siteConfig.logo.src}
            alt={siteConfig.logo.alt}
            width={132}
            height={32}
            className="h-8 w-auto object-contain"
            priority
          />
        </Link>

        <nav aria-label="Primary Navigation" className="hidden items-center gap-gutter-md xl:flex">
          {siteConfig.navItems.map((item) => {
            const isActive =
              item.href === '/' ? pathname === '/' : pathname.startsWith(item.href);

            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={isActive ? 'page' : undefined}
                className={cn(
                  'whitespace-nowrap font-body text-label-lg transition-colors duration-state-change',
                  isActive
                    ? 'border-b-2 border-accent pb-1 text-light-primary'
                    : 'text-light-on-surface-variant hover:text-light-primary'
                )}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex shrink-0 items-center gap-gutter-sm">
          <Link
            href={siteConfig.visualizerCta.href}
            className="inline-flex items-center justify-center gap-gutter-sm whitespace-nowrap rounded-sm bg-accent px-4 py-2.5 font-body text-label-lg text-on-accent transition-colors duration-state-change ease-state-change hover:bg-on-accent-container focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent lg:px-5"
          >
            <Box className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{siteConfig.visualizerCta.label}</span>
          </Link>

          <button
            id="mobile-menu-toggle"
            type="button"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            onClick={() => setOpenPath((prev) => (prev === pathname ? null : pathname))}
            className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-sm border border-light-outline-variant bg-light-surface text-light-on-surface transition-colors duration-state-change hover:bg-light-surface-container-low focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary xl:hidden"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div
          id="mobile-nav-drawer"
          className="border-t border-light-outline-variant bg-light-surface px-gutter-lg py-gutter-md xl:hidden"
        >
          <nav
            aria-label="Mobile Navigation"
            className="grid grid-cols-2 gap-gutter-md sm:grid-cols-4"
          >
            {siteConfig.navItems.map((item) => {
              const isActive =
                item.href === '/' ? pathname === '/' : pathname.startsWith(item.href);

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={isActive ? 'page' : undefined}
                  onClick={() => setOpenPath(null)}
                  className={cn(
                    'py-1 font-body text-label-lg transition-colors duration-state-change',
                    isActive
                      ? 'font-semibold text-light-primary'
                      : 'text-light-on-surface-variant hover:text-light-primary'
                  )}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>
        </div>
      )}
    </header>
  );
}
