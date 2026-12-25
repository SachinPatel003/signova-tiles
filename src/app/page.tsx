import { AboutSection } from '@/components/home/about-section';
import { AdhesiveTeaserSection } from '@/components/home/adhesive-teaser-section';
import { CataloguesSection } from '@/components/home/catalogues-section';
import { CollectionsSection } from '@/components/home/collections-section';
import { EnquirySection } from '@/components/home/enquiry-section';
import { HeroSection } from '@/components/home/hero-section';
import { LatestBlogSection } from '@/components/home/latest-blog-section';
import { StatsStrip } from '@/components/home/stats-strip';
import { TrustedBySection } from '@/components/home/trusted-by-section';
import { VisualizerPromoSection } from '@/components/home/visualizer-promo-section';
import { WhySignovaSection } from '@/components/home/why-signova-section';
import { buildPageMetadata } from '@/lib/seo';
import { siteConfig } from '@/data/site';

export const metadata = buildPageMetadata({
  title: `${siteConfig.name} — ${siteConfig.tagline} | Gujarat, India`,
  description: siteConfig.description,
  path: '/',
});

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <StatsStrip />
      <AboutSection />
      <CollectionsSection />
      <WhySignovaSection />
      <VisualizerPromoSection />
      <TrustedBySection />
      <CataloguesSection />
      <AdhesiveTeaserSection />
      <LatestBlogSection />
      <EnquirySection />
    </>
  );
}
