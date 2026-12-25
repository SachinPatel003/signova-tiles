import type { Metadata } from 'next';
import type { Organization, WebSite, WithContext } from 'schema-dts';
import { publicEnv } from '@/lib/env';
import { siteConfig } from '@/data/site';

interface PageMetadataOptions {
  title: string;
  description: string;
  path?: string;
  image?: string;
}

export function buildPageMetadata({
  title,
  description,
  path = '/',
  image = '/images/home/hero-interior.jpg',
}: PageMetadataOptions): Metadata {
  const baseUrl = publicEnv.NEXT_PUBLIC_SITE_URL.replace(/\/$/, '');
  const canonicalUrl = path === '/' ? baseUrl : `${baseUrl}${path}`;

  return {
    title,
    description,
    metadataBase: new URL(baseUrl),
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title,
      description,
      url: canonicalUrl,
      siteName: siteConfig.name,
      locale: 'en_IN',
      type: 'website',
      images: [
        {
          url: image,
          width: 1200,
          height: 900,
          alt: `${siteConfig.name} — ${siteConfig.tagline}`,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [image],
    },
  };
}

export function buildOrganizationJsonLd(): WithContext<Organization> {
  const baseUrl = publicEnv.NEXT_PUBLIC_SITE_URL.replace(/\/$/, '');

  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: siteConfig.name,
    url: baseUrl,
    logo: `${baseUrl}/images/brand/signova-logo.png`,
    email: siteConfig.emails[0],
    telephone: siteConfig.phones[0],
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Ceramic City, Dalpur, Katwad Road, Near Ahmedabad, Ta. Prantij',
      addressLocality: 'Sabarkantha',
      addressRegion: 'Gujarat',
      postalCode: '383120',
      addressCountry: 'IN',
    },
  };
}

export function buildWebSiteJsonLd(): WithContext<WebSite> {
  const baseUrl = publicEnv.NEXT_PUBLIC_SITE_URL.replace(/\/$/, '');

  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: siteConfig.name,
    url: baseUrl,
    description: siteConfig.description,
  };
}
