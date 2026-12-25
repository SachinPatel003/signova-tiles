import type { ReactNode } from 'react';
import { Playfair, Poppins, Source_Code_Pro } from 'next/font/google';
import { SiteFooter } from '@/components/layout/site-footer';
import { SiteHeader } from '@/components/layout/site-header';
import { JsonLd } from '@/components/seo/json-ld';
import { Toaster } from '@/components/ui/sonner';
import { buildOrganizationJsonLd, buildPageMetadata, buildWebSiteJsonLd } from '@/lib/seo';
import { siteConfig } from '@/data/site';
import './globals.css';

const playfair = Playfair({
  subsets: ['latin'],
  weight: ['500', '600'],
  variable: '--font-playfair',
  display: 'swap',
});

const poppins = Poppins({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-poppins',
  display: 'swap',
});

const sourceCodePro = Source_Code_Pro({
  subsets: ['latin'],
  weight: ['500'],
  variable: '--font-source-code-pro',
  display: 'swap',
});

export const metadata = buildPageMetadata({
  title: `${siteConfig.name} — ${siteConfig.tagline} | Gujarat, India`,
  description: siteConfig.description,
  path: '/',
});

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="en"
      className={`${playfair.variable} ${poppins.variable} ${sourceCodePro.variable} scroll-smooth`}
    >
      <body className="min-h-screen bg-light-surface font-body text-light-on-surface antialiased selection:bg-light-primary selection:text-light-on-primary">
        <JsonLd data={buildOrganizationJsonLd()} />
        <JsonLd data={buildWebSiteJsonLd()} />
        <SiteHeader />
        <main>{children}</main>
        <SiteFooter />
        <Toaster />
      </body>
    </html>
  );
}
