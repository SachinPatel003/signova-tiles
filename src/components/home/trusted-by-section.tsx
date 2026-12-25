import { RevealSection } from '@/components/home/reveal-section';
import { homeTrustedPartners } from '@/data/home';
import { cn } from '@/lib/utils';

const partnerVariantClass: Record<(typeof homeTrustedPartners)[number]['variant'], string> = {
  headline: 'font-headline text-title-lg tracking-wide',
  'headline-tight': 'font-headline text-title-lg',
  'body-wider': 'font-body text-title-md font-semibold tracking-wider',
  'body-widest': 'font-body text-title-md font-semibold tracking-widest',
};

export function TrustedBySection() {
  return (
    <RevealSection
      ariaLabel="Trusted by Architects and Developers"
      className="border-b border-light-outline-variant bg-light-surface py-section-md"
    >
      <div className="mx-auto max-w-[1320px] px-gutter-lg lg:px-page-margin">
        <p className="mb-gutter-xl text-center font-body text-label-md uppercase tracking-widest text-light-on-surface-variant">
          Trusted by Leading Architects, Builders &amp; Hospitality Groups
        </p>

        <div className="grid grid-cols-2 items-center gap-gutter-lg md:grid-cols-3 lg:grid-cols-6">
          {homeTrustedPartners.map((partner) => (
            <div
              key={partner.name}
              className="flex items-center justify-center rounded-full border border-light-outline-variant bg-light-surface-container-low px-3 py-4"
            >
              <span className={cn('text-light-on-surface', partnerVariantClass[partner.variant])}>
                {partner.name}
              </span>
            </div>
          ))}
        </div>
      </div>
    </RevealSection>
  );
}
