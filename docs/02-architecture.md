# 02 — Architecture & Tech Stack

> **Owner:** Architect Agent

## Approved Tech Stack

| Layer | Choice | Usage |
| :--- | :--- | :--- |
| **Framework** | Next.js 16 (App Router) + React 19 | Routing, SSR/SSG, `next/image`, `next/font/google`, Metadata API |
| **Language** | TypeScript (`strict: true`) | End-to-end type safety |
| **Styling** | Tailwind CSS v4 + `tw-animate-css` | `@theme` tokens in `globals.css`, responsive layout, CSS transitions |
| **UI Components** | shadcn/ui (Radix UI primitives) + Lucide React | Accessible primitives in `src/components/ui/` and crisp SVG icons |
| **Global State** | Zustand | Tile Visualizer selections, saved sample shortlist, shared UI state |
| **Forms & Validation** | React Hook Form + Zod (`src/lib/schemas/*`) | Client validation & typed form contracts |
| **Submissions & Toasts** | Web3Forms + Sonner | Serverless form delivery + toast feedback |
| **Content / Data** | Repo-local typed TS/JSON (`src/data/*`) + MDX | Collections, catalogues, adhesives, careers, and blog posts |
| **SEO / Structured Data** | Next.js Metadata API + `schema-dts` | `sitemap.ts`, `robots.ts`, OpenGraph, JSON-LD |
| **Quality & QA** | ESLint + Prettier + Playwright | `typecheck`, `lint`, `build`, E2E & accessibility audits |
| **Package Manager** | pnpm | Dependency management & scripts |

---

## Directory Structure

```text
Signova-web/
├── AGENTS.md                     # Universal AI/developer entry point
├── README.md                     # Quick start & doc index
├── docs/                         # Project memory (01–08)
├── design-reference/             # Cleaned Stitch HTML snapshots for reference
├── public/
│   └── images/
│       ├── brand/                # Brand logos
│       ├── home/                 # Home editorial & feature images
│       └── tiles/                # Tile surface collection images
├── src/
│   ├── app/
│   │   ├── globals.css           # Tailwind v4 @import + @theme Signova tokens
│   │   ├── layout.tsx            # Root layout, Google Fonts, Header, Footer, Toaster
│   │   ├── page.tsx              # Home page (/)
│   │   ├── robots.ts             # Crawler directives
│   │   └── sitemap.ts            # Dynamic XML sitemap
│   ├── components/
│   │   ├── ui/                   # shadcn/ui primitives (Button, Card, Input, Select, Textarea, Sheet, Sonner)
│   │   ├── layout/               # SiteHeader, SiteFooter
│   │   ├── home/                 # Home page section components
│   │   └── seo/                  # JsonLd component
│   ├── data/                     # Repo-local typed data (site, navigation, home, collections, catalogues, blog)
│   ├── lib/
│   │   ├── utils.ts              # cn() helper
│   │   ├── env.ts                # Validated public environment variables
│   │   ├── web3forms.ts          # Reusable Web3Forms client submission helper
│   │   ├── seo.ts                # Metadata & JSON-LD builders
│   │   └── schemas/              # Zod schemas (enquiry, career, collection, etc.)
│   └── store/                    # Zustand stores (e.g., useShortlistStore, useVisualizerStore)
├── package.json
├── next.config.ts
├── tsconfig.json
├── eslint.config.mjs
├── components.json               # shadcn/ui config
└── .env.example
```

---

## Environment Variables

| Variable | Required | Scope | Purpose |
| :--- | :--- | :--- | :--- |
| `NEXT_PUBLIC_SITE_URL` | Optional (defaults to `https://signovatiles.com`) | Public | Canonical URLs, OpenGraph, `sitemap.xml`, JSON-LD |
| `NEXT_PUBLIC_WEB3FORMS_KEY` | Yes (for live email delivery) | Public | Web3Forms access key for Contact, Trade, and Career forms |

---

## SEO & Performance Budgets

- **LCP (Largest Contentful Paint):** `< 2.5s` (Hero interior image uses `priority` and `sizes`; fonts self-hosted via `next/font/google`).
- **CLS (Cumulative Layout Shift):** `< 0.05` (explicit aspect ratios / dimensions on all image containers).
- **INP (Interaction to Next Paint):** `< 200ms` (Home sections remain Server Components wherever static; only Header drawer, Reveal wrapper, and Enquiry form are Client Components).
- **SEO Coverage:** Every route exports explicit `Metadata` (title, description, canonical, OpenGraph) and relevant JSON-LD (`Organization`, `LocalBusiness`, `WebSite`, `BreadcrumbList`).
