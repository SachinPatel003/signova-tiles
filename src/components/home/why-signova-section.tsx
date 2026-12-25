import { BadgeCheck, Compass, Droplets, Factory } from 'lucide-react';
import { RevealSection } from '@/components/home/reveal-section';
import { homeWhySignovaData } from '@/data/home';

function PillarIcon({
  icon,
}: {
  icon: (typeof homeWhySignovaData.pillars)[number]['icon'];
}) {
  switch (icon) {
    case 'droplets':
      return <Droplets className="h-5 w-5" aria-hidden="true" />;
    case 'factory':
      return <Factory className="h-5 w-5" aria-hidden="true" />;
    case 'compass':
      return <Compass className="h-5 w-5" aria-hidden="true" />;
    case 'badge-check':
      return <BadgeCheck className="h-5 w-5" aria-hidden="true" />;
  }
}

export function WhySignovaSection() {
  return (
    <RevealSection className="bg-light-surface py-section-lg">
      <div className="mx-auto max-w-[1320px] px-gutter-lg lg:px-page-margin">
        <div className="mb-section-sm flex max-w-2xl flex-col gap-gutter-sm">
          <p className="font-body text-label-md uppercase tracking-widest text-accent">
            {homeWhySignovaData.eyebrow}
          </p>
          <h2 className="text-balance font-headline text-headline-lg-mobile text-light-on-surface lg:text-display-md">
            {homeWhySignovaData.headline}
          </h2>
        </div>

        <div className="grid grid-cols-1 items-stretch gap-gutter-lg md:grid-cols-2 lg:grid-cols-4">
          {homeWhySignovaData.pillars.map((pillar) => (
            <article
              key={pillar.id}
              className="flex h-full flex-col gap-gutter-md rounded-lg border border-light-outline-variant bg-light-surface-container-low p-gutter-lg"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-light-primary text-light-on-primary">
                <PillarIcon icon={pillar.icon} />
              </div>
              <h3 className="font-body text-title-lg text-light-on-surface">{pillar.title}</h3>
              <p className="text-pretty font-body text-body-md text-light-on-surface-variant">
                {pillar.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </RevealSection>
  );
}
