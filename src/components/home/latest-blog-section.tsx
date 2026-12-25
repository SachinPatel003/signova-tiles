import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { RevealSection } from '@/components/home/reveal-section';
import { homeBlogPostsData } from '@/data/home';

export function LatestBlogSection() {
  return (
    <RevealSection className="border-t border-light-outline-variant bg-light-surface-container-low py-section-lg">
      <div className="mx-auto max-w-[1320px] px-gutter-lg lg:px-page-margin">
        <div className="mb-section-sm flex flex-col justify-between gap-gutter-md md:flex-row md:items-end">
          <div className="flex flex-col gap-gutter-sm">
            <p className="font-body text-label-md uppercase tracking-widest text-accent">
              Journal &amp; Guides
            </p>
            <h2 className="text-balance font-headline text-headline-lg-mobile text-light-on-surface lg:text-display-md">
              Latest from Signova Blog
            </h2>
          </div>

          <Link
            href="/blog"
            className="inline-flex items-center gap-gutter-xs font-body text-label-lg text-light-primary transition-colors duration-state-change hover:text-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
          >
            <span>Read All Articles</span>
            <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
          </Link>
        </div>

        <div className="grid grid-cols-1 items-stretch gap-gutter-lg md:grid-cols-3">
          {homeBlogPostsData.map((post) => (
            <article
              key={post.id}
              className="group flex h-full flex-col rounded-lg border border-light-outline-variant bg-light-surface p-gutter-md"
            >
              <div
                className={`aspect-[4/3] w-full overflow-hidden bg-light-surface-container ${
                  post.shape === 'arch' ? 'shape-arch' : 'shape-leaf'
                }`}
              >
                <Image
                  src={post.image}
                  alt={post.alt}
                  width={520}
                  height={390}
                  sizes="(max-width: 768px) 100vw, 410px"
                  className="h-full w-full object-cover transition-transform duration-image-zoom ease-image-zoom group-hover:scale-105"
                />
              </div>

              <div className="flex flex-1 flex-col justify-between gap-gutter-md pt-gutter-md">
                <div className="flex flex-col gap-gutter-xs">
                  <span className="font-body text-label-md text-light-on-surface-variant">
                    {post.category} · {post.date}
                  </span>
                  <h3 className="font-headline text-headline-md text-light-on-surface">
                    {post.title}
                  </h3>
                </div>

                <Link
                  href={post.href}
                  className="inline-flex items-center gap-gutter-xs font-body text-label-lg text-light-primary transition-colors duration-state-change hover:text-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
                >
                  <span>Read Article</span>
                  <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </RevealSection>
  );
}
