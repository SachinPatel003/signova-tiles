import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { RevealSection } from '@/components/home/reveal-section';
import { homeAboutData } from '@/data/home';

export function AboutSection() {
  return (
    <RevealSection className="bg-light-surface py-section-lg">
      <div className="mx-auto max-w-[1320px] px-gutter-lg lg:px-page-margin">
        <div className="grid grid-cols-1 items-center gap-gutter-xl lg:grid-cols-12">
          <div className="lg:col-span-6">
            <div className="shape-leaf aspect-[4/3] overflow-hidden border border-light-outline-variant bg-light-surface-container">
              <Image
                src={homeAboutData.image.src}
                alt={homeAboutData.image.alt}
                width={800}
                height={600}
                sizes="(max-width: 1024px) 100vw, 620px"
                className="h-full w-full object-cover transition-transform duration-image-zoom ease-image-zoom hover:scale-105"
              />
            </div>
          </div>

          <div className="flex flex-col gap-gutter-lg lg:col-span-6">
            <p className="font-body text-label-md uppercase tracking-widest text-accent">
              {homeAboutData.eyebrow}
            </p>
            <h2 className="text-balance font-headline text-headline-lg-mobile text-light-on-surface lg:text-display-md">
              {homeAboutData.headline}
            </h2>
            <p className="max-w-prose text-pretty font-body text-body-lg text-light-on-surface-variant">
              {homeAboutData.description}
            </p>
            <div>
              <Link
                href={homeAboutData.ctaHref}
                className="inline-flex items-center gap-gutter-sm rounded-sm border border-light-primary px-6 py-3 font-body text-label-lg text-light-primary transition-colors duration-state-change hover:bg-light-primary hover:text-light-on-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
              >
                <span>{homeAboutData.ctaLabel}</span>
                <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </RevealSection>
  );
}
