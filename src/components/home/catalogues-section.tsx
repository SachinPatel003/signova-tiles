import Link from 'next/link';
import { ArrowRight, Download } from 'lucide-react';
import { RevealSection } from '@/components/home/reveal-section';
import { homeCataloguesData } from '@/data/home';

export function CataloguesSection() {
  return (
    <RevealSection className="bg-light-surface-container-low py-section-lg">
      <div className="mx-auto max-w-[1320px] px-gutter-lg lg:px-page-margin">
        <div className="mb-section-sm flex flex-col justify-between gap-gutter-md md:flex-row md:items-end">
          <div className="flex max-w-2xl flex-col gap-gutter-sm">
            <p className="font-body text-label-md uppercase tracking-widest text-accent">
              Technical Library
            </p>
            <h2 className="text-balance font-headline text-headline-lg-mobile text-light-on-surface lg:text-display-md">
              Product Catalogues
            </h2>
          </div>

          <Link
            href="/catalogue"
            className="inline-flex items-center gap-gutter-xs font-body text-label-lg text-light-primary transition-colors duration-state-change hover:text-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
          >
            <span>View All Catalogues</span>
            <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
          </Link>
        </div>

        <div className="grid grid-cols-1 items-stretch gap-gutter-lg md:grid-cols-2 lg:grid-cols-4">
          {homeCataloguesData.map((item) => (
            <article
              key={item.id}
              className="flex h-full flex-col justify-between gap-gutter-lg rounded-lg border border-light-outline-variant bg-light-surface p-gutter-lg"
            >
              <div className="flex flex-col gap-gutter-sm">
                <span className="font-mono text-mono-sm text-accent">{item.specTag}</span>
                <h3 className="font-body text-title-lg text-light-on-surface">{item.title}</h3>
                <p className="font-body text-body-md text-light-on-surface-variant">
                  {item.description}
                </p>
              </div>

              <footer className="border-t border-light-outline-variant pt-gutter-md">
                <Link
                  href={item.href}
                  className="inline-flex items-center gap-gutter-sm font-body text-label-lg text-light-primary transition-colors duration-state-change hover:text-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
                >
                  <Download className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{item.sizeLabel}</span>
                </Link>
              </footer>
            </article>
          ))}
        </div>
      </div>
    </RevealSection>
  );
}
