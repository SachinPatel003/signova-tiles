import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Download } from 'lucide-react';
import { homeHeroData } from '@/data/home';

export function HeroSection() {
  return (
    <section className="overflow-hidden bg-light-inverse-surface text-light-inverse-on-surface">
      <div className="mx-auto max-w-[1320px] px-gutter-lg py-section-md lg:px-page-margin lg:py-section-lg">
        <div className="grid grid-cols-1 items-center gap-gutter-xl lg:grid-cols-12">
          <div className="flex flex-col gap-gutter-lg lg:col-span-6">
            <div className="inline-flex w-fit items-center gap-gutter-sm rounded-full border border-light-primary-container/30 bg-light-primary/40 px-3.5 py-1.5">
              <span className="h-2 w-2 rounded-full bg-accent" aria-hidden="true" />
              <span className="font-body text-label-md uppercase tracking-widest text-light-inverse-on-surface">
                {homeHeroData.badge}
              </span>
            </div>

            <h1 className="text-balance font-headline text-display-lg-mobile text-light-inverse-on-surface lg:text-display-lg">
              {homeHeroData.headline}
            </h1>

            <p className="max-w-xl text-pretty font-body text-body-lg text-light-inverse-on-surface/90">
              {homeHeroData.description}
            </p>

            <div className="flex flex-wrap items-center gap-gutter-md pt-gutter-xs">
              <Link
                href={homeHeroData.primaryCta.href}
                className="inline-flex items-center justify-center gap-gutter-sm rounded-sm bg-accent px-7 py-3.5 font-body text-label-lg text-on-accent transition-colors duration-state-change hover:bg-on-accent-container focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
              >
                <span>{homeHeroData.primaryCta.label}</span>
                <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </Link>

              <Link
                href={homeHeroData.secondaryCta.href}
                className="inline-flex items-center justify-center gap-gutter-sm rounded-sm border border-light-inverse-on-surface/60 px-7 py-3.5 font-body text-label-lg text-light-inverse-on-surface transition-colors duration-state-change hover:bg-light-inverse-on-surface/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-inverse-on-surface"
              >
                <Download className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{homeHeroData.secondaryCta.label}</span>
              </Link>
            </div>
          </div>

          <div className="relative flex justify-center lg:col-span-6 lg:justify-end">
            <div className="relative w-full max-w-lg">
              <div className="shape-arch aspect-[4/5] w-full overflow-hidden border border-light-primary-container/30 bg-light-surface-container">
                <Image
                  src={homeHeroData.heroImage.src}
                  alt={homeHeroData.heroImage.alt}
                  width={900}
                  height={1125}
                  priority
                  sizes="(max-width: 1024px) 100vw, 512px"
                  className="h-full w-full object-cover transition-transform duration-image-zoom ease-image-zoom hover:scale-105"
                />
              </div>

              <div className="absolute -bottom-6 -left-8 hidden h-40 w-40 overflow-hidden rounded-full border-4 border-light-inverse-surface bg-light-surface-container sm:block">
                <Image
                  src={homeHeroData.medallionImage.src}
                  alt={homeHeroData.medallionImage.alt}
                  width={160}
                  height={160}
                  sizes="160px"
                  className="h-full w-full object-cover"
                />
              </div>

              <div className="absolute top-8 -right-4 hidden flex-col gap-gutter-xs rounded-md border border-light-outline-variant bg-light-surface px-4 py-3 text-light-on-surface sm:flex">
                <span className="font-mono text-mono-sm text-accent">
                  {homeHeroData.specPill.dimensions}
                </span>
                <span className="font-body text-label-md text-light-on-surface">
                  {homeHeroData.specPill.material}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
