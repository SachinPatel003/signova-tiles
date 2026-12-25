import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { RevealSection } from '@/components/home/reveal-section';
import { homeCollectionsData } from '@/data/home';
import type { TileCollection } from '@/lib/schemas/content';
import { cn } from '@/lib/utils';

const shapeClasses: Record<TileCollection['shape'], string> = {
  angle: 'shape-angle',
  leaf: 'shape-leaf',
  arch: 'shape-arch',
  circle: 'rounded-full border border-light-outline-variant',
};

export function CollectionsSection() {
  return (
    <RevealSection className="border-y border-light-outline-variant bg-light-surface-container-low py-section-lg">
      <div className="mx-auto max-w-[1320px] px-gutter-lg lg:px-page-margin">
        <div className="mb-section-sm flex flex-col justify-between gap-gutter-md md:flex-row md:items-end">
          <div className="flex max-w-2xl flex-col gap-gutter-sm">
            <p className="font-body text-label-md uppercase tracking-widest text-accent">
              Surface Collections
            </p>
            <h2 className="text-balance font-headline text-headline-lg-mobile text-light-on-surface lg:text-display-md">
              Seven Signature Finishes
            </h2>
          </div>

          <Link
            href="/gallery"
            className="inline-flex items-center gap-gutter-xs font-body text-label-lg text-light-primary transition-colors duration-state-change hover:text-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
          >
            <span>Open Full Gallery</span>
            <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
          </Link>
        </div>

        <div className="grid grid-cols-1 items-stretch gap-gutter-lg md:grid-cols-2 lg:grid-cols-4">
          {homeCollectionsData.map((collection) => {
            const isCircle = collection.shape === 'circle';
            const isFeatured = collection.featured;

            return (
              <Link
                key={collection.id}
                href={collection.href}
                className={cn(
                  'group flex flex-col rounded-lg border border-light-outline-variant bg-light-surface p-gutter-md transition-colors duration-state-change hover:border-light-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary',
                  isFeatured && 'md:col-span-2',
                  isCircle && 'items-center text-center'
                )}
              >
                <div
                  className={cn(
                    'overflow-hidden bg-light-surface-container',
                    shapeClasses[collection.shape],
                    isFeatured
                      ? 'aspect-[16/9] w-full lg:aspect-[2/1]'
                      : isCircle
                        ? 'h-44 w-44'
                        : 'aspect-[4/3] w-full'
                  )}
                >
                  <Image
                    src={collection.image}
                    alt={collection.alt}
                    width={isFeatured ? 900 : 520}
                    height={isFeatured ? 450 : 390}
                    sizes={
                      isFeatured
                        ? '(max-width: 768px) 100vw, 640px'
                        : '(max-width: 768px) 100vw, 310px'
                    }
                    className="h-full w-full object-cover transition-transform duration-image-zoom ease-image-zoom group-hover:scale-105"
                  />
                </div>

                <div
                  className={cn(
                    'mt-auto flex items-center justify-between pt-gutter-md',
                    isFeatured ? 'gap-gutter-md px-gutter-sm' : 'w-full gap-gutter-sm text-left'
                  )}
                >
                  <div>
                    <h3
                      className={cn(
                        'text-light-on-surface',
                        isFeatured ? 'font-headline text-headline-md' : 'font-body text-title-lg'
                      )}
                    >
                      {collection.name}
                    </h3>
                    <p className="text-balance font-body text-body-md text-light-on-surface-variant">
                      {collection.description}
                    </p>
                  </div>
                  <ArrowRight
                    className="h-5 w-5 shrink-0 text-light-primary transition-transform duration-state-change group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </RevealSection>
  );
}
