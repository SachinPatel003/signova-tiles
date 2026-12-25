import Image from 'next/image';
import Link from 'next/link';
import { Box } from 'lucide-react';
import { RevealSection } from '@/components/home/reveal-section';
import { homeVisualizerData } from '@/data/home';

export function VisualizerPromoSection() {
  return (
    <RevealSection className="bg-light-primary py-section-lg text-light-on-primary">
      <div className="mx-auto max-w-[1320px] px-gutter-lg lg:px-page-margin">
        <div className="grid grid-cols-1 items-center gap-gutter-xl lg:grid-cols-12">
          <div className="flex flex-col gap-gutter-lg lg:col-span-5">
            <p className="font-body text-label-md uppercase tracking-widest text-light-primary-container">
              {homeVisualizerData.eyebrow}
            </p>
            <h2 className="text-balance font-headline text-headline-lg-mobile text-light-on-primary lg:text-display-md">
              {homeVisualizerData.headline}
            </h2>
            <p className="text-pretty font-body text-body-lg text-light-primary-container">
              {homeVisualizerData.description}
            </p>
            <div>
              <Link
                href={homeVisualizerData.ctaHref}
                className="inline-flex items-center justify-center gap-gutter-sm rounded-sm bg-accent px-7 py-3.5 font-body text-label-lg text-on-accent transition-colors duration-state-change hover:bg-on-accent-container focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-on-accent"
              >
                <Box className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{homeVisualizerData.ctaLabel}</span>
              </Link>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="shape-angle aspect-[16/9] w-full overflow-hidden border border-light-primary-container/30 bg-light-inverse-surface">
              <Image
                src={homeVisualizerData.image.src}
                alt={homeVisualizerData.image.alt}
                width={960}
                height={540}
                sizes="(max-width: 1024px) 100vw, 720px"
                className="h-full w-full object-cover transition-transform duration-image-zoom ease-image-zoom hover:scale-105"
              />
            </div>
          </div>
        </div>
      </div>
    </RevealSection>
  );
}
