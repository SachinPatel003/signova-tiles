# 08 — Testing & Deployment

> **Owner:** QA Agent

## Verification Gates

Every change must pass all three gates before being marked complete in `docs/04-tasks.md`:

```bash
pnpm typecheck   # tsc --noEmit
pnpm lint        # eslint .
pnpm build       # next build (App Router production bundle & route check)
```

## Home Page QA Checklist

- [x] `pnpm typecheck` passes with 0 errors
- [x] `pnpm lint` passes with 0 errors
- [x] `pnpm build` succeeds cleanly and generates `/` static output, `/_not-found`, `/robots.txt`, `/sitemap.xml`
- [x] All 14 local images present in `public/images/` and wired via `next/image`
- [x] Sticky header + mobile navigation drawer built with keyboard focus & `Escape` handling
- [x] Enquiry form wired with React Hook Form + Zod (`src/lib/schemas/enquiry.ts`), Radix Select, Web3Forms client helper, and Sonner toasts
- [x] `<h1>` and heading hierarchy (`h1` -> `h2` -> `h3`) structured across all sections
- [x] JSON-LD (`Organization` & `WebSite`) wired in `src/app/layout.tsx`
- [ ] Runtime visual & browser check in live dev/preview server (pending Playwright or browser session)

## Deployment Notes

1. Set `NEXT_PUBLIC_SITE_URL` and `NEXT_PUBLIC_WEB3FORMS_KEY` in hosting environment variables (Vercel).
2. Deploy via `vercel` or standard `pnpm build && pnpm start`.
