import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { RevealSection } from '@/components/home/reveal-section';
import { homeAdhesiveData } from '@/data/home';

export function AdhesiveTeaserSection() {
  return (
    <RevealSection className="border-t border-light-outline-variant bg-light-surface py-section-lg">
      <div className="mx-auto max-w-[1320px] px-gutter-lg lg:px-page-margin">
        <div className="grid grid-cols-1 items-center gap-gutter-xl lg:grid-cols-12">
          <div className="flex justify-center lg:col-span-5">
            <div className="h-80 w-80 overflow-hidden rounded-full border-4 border-light-surface-container-high bg-light-surface-container sm:h-96 sm:w-96">
              <Image
                src={homeAdhesiveData.image.src}
                alt={homeAdhesiveData.image.alt}
                width={384}
                height={384}
                sizes="(max-width: 640px) 320px, 384px"
                className="h-full w-full object-cover transition-transform duration-image-zoom ease-image-zoom hover:scale-105"
              />
            </div>
          </div>

          <div className="flex flex-col gap-gutter-md lg:col-span-7">
            <p className="font-body text-label-md uppercase tracking-widest text-accent">
              {homeAdhesiveData.eyebrow}
            </p>
            <h2 className="text-balance font-headline text-headline-lg-mobile text-light-on-surface lg:text-display-md">
              {homeAdhesiveData.headline}
            </h2>
            <p className="max-w-prose text-pretty font-body text-body-lg text-light-on-surface-variant">
              {homeAdhesiveData.description}
            </p>
            <div className="pt-gutter-sm">
              <Link
                href={homeAdhesiveData.ctaHref}
                className="inline-flex items-center justify-center gap-gutter-sm rounded-sm bg-light-primary px-6 py-3 font-body text-label-lg text-light-on-primary transition-colors duration-state-change hover:bg-light-on-primary-container focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
              >
                <span>{homeAdhesiveData.ctaLabel}</span>
                <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </RevealSection>
  );
}
