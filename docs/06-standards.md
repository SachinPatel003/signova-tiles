# 06 — Engineering, UI, SEO & Accessibility Standards

> **Owner:** Architect Agent

## 1. TypeScript & Code Quality
- `strict: true` in `tsconfig.json`. No `any` types unless explicitly justified.
- Keep components focused and single-purpose; reuse shared helpers (`cn`, `submitWeb3Form`, `buildMetadata`).
- Use `src/lib/schemas/*` (Zod) for all form inputs and structured content validation.
- Keep Server Components as the default; add `'use client'` only for interactive islands (Header mobile sheet, Section reveal observer, Enquiry form, Visualizer controls).

## 2. Styling & Design System Fidelity
- Use Tailwind CSS v4 tokens mapped in `src/app/globals.css` (`bg-light-primary`, `text-accent`, `font-headline`, `text-display-lg`, `p-gutter-lg`, `py-section-lg`, etc.).
- Do not introduce arbitrary hex colors or off-system fonts.
- Use `shadcn/ui` primitives (`src/components/ui/`) styled with Signova tokens and `lucide-react` icons.
- Use `tabular-nums` on all numeric KPIs (`25+`, `450+`, `350+`, `18+`) and `×` for tile dimensions (`600×1200 mm`).

## 3. Images & Performance
- Always render images with `next/image` (or explicit width/height + `sizes`) backed by local assets in `public/images/`.
- Mark above-the-fold Hero primary image with `priority`.
- Respect `prefers-reduced-motion: reduce` on all CSS transitions and scroll reveals.

## 4. Accessibility (WCAG AA)
- Maintain semantic landmarks (`<header>`, `<nav>`, `<main>`, `<section>`, `<footer>`).
- Every page has exactly one `<h1>` and logical heading hierarchy (`h1` -> `h2` -> `h3`).
- All form inputs have explicit `<label>` associations, `aria-invalid`, and accessible error/status feedback.
- Interactive elements have visible `focus-visible` outlines.

## 5. SEO & Structured Data
- Every route defines Next.js `Metadata` (`title`, `description`, `alternates.canonical`, `openGraph`).
- Global JSON-LD (`Organization` / `LocalBusiness` / `WebSite`) rendered cleanly via `<JsonLd />` using `schema-dts`.
