import { homeStatsData } from '@/data/home';

export function StatsStrip() {
  return (
    <section aria-label="Signova Tiles Key Figures" className="bg-light-primary text-light-on-primary">
      <div className="mx-auto max-w-[1320px] px-gutter-lg py-section-sm lg:px-page-margin">
        <div className="grid grid-cols-2 gap-gutter-lg lg:grid-cols-4 lg:gap-gutter-xl">
          {homeStatsData.map((stat, index) => (
            <div
              key={stat.label}
              className={`flex flex-col gap-gutter-xs ${
                index < homeStatsData.length - 1
                  ? 'lg:border-r lg:border-light-primary-container/30 lg:pr-gutter-lg'
                  : ''
              }`}
            >
              <span className="font-headline text-headline-lg-mobile tabular-nums text-light-on-primary lg:text-headline-lg">
                {stat.value}
              </span>
              <span className="font-body text-body-md text-light-primary-container">
                {stat.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
