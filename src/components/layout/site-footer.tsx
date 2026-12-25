import Image from 'next/image';
import Link from 'next/link';
import { MessageCircle } from 'lucide-react';
import { siteConfig } from '@/data/site';

function SocialIcon({ id }: { id: 'instagram' | 'x' | 'linkedin' }) {
  if (id === 'instagram') {
    return (
      <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M7.8 2h8.4C19.4 2 22 4.6 22 7.8v8.4a5.8 5.8 0 0 1-5.8 5.8H7.8C4.6 22 2 19.4 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2m-.2 2A3.6 3.6 0 0 0 4 7.6v8.8C4 18.39 5.61 20 7.6 20h8.8a3.6 3.6 0 0 0 3.6-3.6V7.6C20 5.61 18.39 4 16.4 4H7.6m9.65 1.5a1.25 1.25 0 0 1 1.25 1.25A1.25 1.25 0 0 1 17.25 8 1.25 1.25 0 0 1 16 6.75a1.25 1.25 0 0 1 1.25-1.25M12 7a5 5 0 0 1 5 5 5 5 0 0 1-5 5 5 5 0 0 1-5-5 5 5 0 0 1 5-5m0 2a3 3 0 0 0-3 3 3 3 0 0 0 3 3 3 3 0 0 0 3-3 3 3 0 0 0-3-3Z" />
      </svg>
    );
  }

  if (id === 'x') {
    return (
      <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
      </svg>
    );
  }

  return (
    <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77Z" />
    </svg>
  );
}

export function SiteFooter() {
  return (
    <footer className="bg-light-primary pt-section-md pb-gutter-xl text-light-on-primary">
      <div className="mx-auto max-w-[1320px] px-gutter-lg lg:px-page-margin">
        <div className="grid grid-cols-1 gap-gutter-xl border-b border-light-primary-container/25 pb-section-sm md:grid-cols-2 lg:grid-cols-12">
          <div className="flex flex-col gap-gutter-md lg:col-span-4">
            <Link href="/" className="w-fit" aria-label="Signova Tiles Home">
              <Image
                src={siteConfig.logo.src}
                alt={siteConfig.logo.alt}
                width={165}
                height={40}
                className="h-10 w-auto object-contain"
              />
            </Link>
            <p className="max-w-xs text-pretty font-body text-body-md text-light-primary-container">
              Leading Ceramic Tile Experts with 25 years of manufacturing excellence in Gujarat,
              India.
            </p>
            <div className="pt-gutter-xs">
              <a
                href={siteConfig.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-gutter-sm rounded-sm bg-accent px-4 py-2.5 font-body text-label-md text-on-accent transition-colors duration-state-change hover:bg-on-accent-container focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-on-accent"
              >
                <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>WhatsApp Us</span>
              </a>
            </div>
          </div>

          <div className="flex flex-col gap-gutter-sm lg:col-span-3">
            <h3 className="font-body text-label-lg uppercase tracking-wider text-light-on-primary">
              Call &amp; Email
            </h3>
            <div className="flex flex-col gap-gutter-xs font-body text-body-md text-light-primary-container">
              {siteConfig.phones.map((phone) => (
                <a
                  key={phone}
                  href={`tel:${phone.replace(/\s+/g, '')}`}
                  className="transition-colors hover:text-light-on-primary"
                >
                  {phone}
                </a>
              ))}
              {siteConfig.emails.map((email, index) => (
                <a
                  key={email}
                  href={`mailto:${email}`}
                  className={`transition-colors hover:text-light-on-primary ${index === 0 ? 'pt-gutter-xs' : ''}`}
                >
                  {email}
                </a>
              ))}
            </div>
          </div>

          <div className="flex flex-col gap-gutter-sm lg:col-span-3">
            <h3 className="font-body text-label-lg uppercase tracking-wider text-light-on-primary">
              Factory &amp; Office
            </h3>
            <address className="not-italic text-pretty font-body text-body-md text-light-primary-container">
              {siteConfig.address}
            </address>
          </div>

          <div className="flex flex-col gap-gutter-sm lg:col-span-2">
            <h3 className="font-body text-label-lg uppercase tracking-wider text-light-on-primary">
              Follow Us
            </h3>
            <div className="flex items-center gap-gutter-sm">
              {siteConfig.socials.map((social) => (
                <a
                  key={social.id}
                  href={social.href}
                  aria-label={social.label}
                  className="flex h-10 w-10 items-center justify-center rounded-sm border border-light-primary-container/35 text-light-on-primary transition-colors hover:bg-light-on-primary/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-on-primary"
                >
                  <SocialIcon id={social.id} />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="flex flex-col items-center justify-between gap-gutter-sm pt-gutter-lg font-body text-label-md text-light-primary-container sm:flex-row">
          <span>{siteConfig.copyright}</span>
          <span>{siteConfig.locationShort}</span>
        </div>
      </div>
    </footer>
  );
}
