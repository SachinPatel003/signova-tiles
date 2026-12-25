# 04 — Task Board & Handoff Log

> **Owner:** Orchestrator Agent
> Every agent must read this before starting and update it upon completing any task.

---

## Active Sprint: Foundation + Home Page (`/`)

| ID | Task | Owner | Status | Notes |
| :--- | :--- | :--- | :--- | :--- |
| `T-001` | Extract Stitch Home HTML & 14 unique image assets into `public/images/` | Orchestrator | `done` | Assets stored in `public/images/{brand,home,tiles}`; reference snapshot in `design-reference/home.html` |
| `T-002` | Author `AGENTS.md`, `README.md`, and `docs/01`–`08` | Orchestrator + Architect | `done` | Repo-only memory, agent ownership, design tokens, and standards established |
| `T-003` | Initialize Next.js 16, TypeScript, Tailwind CSS v4, shadcn/ui, Zustand, RHF, Zod, Lucide, Sonner | Architect | `done` | Root configs (`package.json`, `next.config.ts`, `tsconfig.json`, `eslint.config.mjs`, `postcss.config.mjs`, `components.json`, `.env.example`) |
| `T-004` | Configure `globals.css` `@theme` tokens, Google Fonts (`Playfair`, `Poppins`, `Source Code Pro`), Root Layout, `SiteHeader`, `SiteFooter` | Frontend | `done` | Matches Stitch design tokens and sticky navigation |
| `T-005` | Create Zod schemas (`src/lib/schemas/*`), Web3Forms client helper (`src/lib/web3forms.ts`), Zustand shortlist store (`src/store/`), SEO/JSON-LD helpers | Frontend | `done` | Type-safe contracts for enquiry form, content data, and Schema.org JSON-LD |
| `T-006` | Implement Home page (`/`) with all Stitch editorial sections | Frontend | `done` | Hero, Stats, About, 7 Signature Finishes, Why Signova, Visualizer Promo, Trusted By, Catalogues, Adhesive Teaser, Blog, Dealer/Enquiry Form |
| `T-007` | Run `pnpm typecheck`, `pnpm lint`, `pnpm build`, and QA checks | QA | `done` | `typecheck`, `lint`, and production `next build` passed; static routes `/`, `/_not-found`, `/robots.txt`, `/sitemap.xml` verified |

---

## Upcoming Backlog (Next Pages)

- **Batch A:** `/about`, `/contact`
- **Batch B:** `/gallery`, `/catalogue`, `/tiles-adhesive`
- **Batch C:** `/visualizer`, `/blog`, `/career`

---

## Handoff Log

- **2026-12-18 (Phase 0 + Home Complete):**
  - Extracted 14 unique image assets from Google Stitch (`projects/8750578613481282318`) into `public/images/{brand,home,tiles}`.
  - Created `AGENTS.md`, `README.md`, and `docs/01`–`08`.
  - Scaffolded Next.js `16.5.3` (App Router, Turbopack), React `19.3.1`, TypeScript `5.9.3`, Tailwind CSS `4.1.18`, shadcn/ui (Radix UI), Zustand `5.1.0`, React Hook Form `7.93.0`, Zod `4.6.7`, Lucide React `1.94.0`, and Sonner `2.0.8`.
  - Implemented `src/app/layout.tsx`, `src/app/page.tsx`, `src/app/globals.css`, `src/app/robots.ts`, `src/app/sitemap.ts`, `src/components/{layout,home,seo,ui}/*`, `src/data/*`, `src/lib/*`, and `src/store/*`.
  - Verified `pnpm typecheck`, `pnpm lint`, and `pnpm build` pass cleanly.
