# 07 — Known Issues & Technical Debt

> **Owner:** QA Agent

## Open Issues

| ID | Area | Description | Workaround / Next Action |
| :--- | :--- | :--- | :--- |
| `KI-001` | Navigation Links | Secondary routes (`/about`, `/gallery`, `/catalogue`, `/tiles-adhesive`, `/blog`, `/contact`, `/career`, `/visualizer`) are not built yet during the Home-only milestone. | Header, Footer, and Home CTAs already point to the canonical Next.js routes; implement Batch A–C routes next. |
| `KI-002` | Web3Forms Key | Live email delivery requires `NEXT_PUBLIC_WEB3FORMS_KEY` in `.env.local`. | When the env key is unset, the client helper returns a clear validation/configuration message without crashing. |
| `KI-003` | Social Links | Footer social links (`Instagram`, `X`, `LinkedIn`) currently use placeholder `#` anchors from Stitch source. | Replace with verified Signova social profile URLs in `src/data/site.ts` when provided. |

## Resolved Issues

| ID | Area | Description | Resolution |
| :--- | :--- | :--- | :--- |
| `KI-004` | Build Environment | Tailwind `4.3.5` (`@tailwindcss/node@4.3.5`) pulled ESM-only `magic-string@1.5.1`, failing `require()` on Node `20.14.0`, and Turbopack child processes hit `EACCES 127.0.0.1` in restricted environments. | Pinned `tailwindcss` and `@tailwindcss/postcss` to `4.1.18` in `package.json` and enabled `experimental.turbopackPluginRuntimeStrategy: 'workerThreads'` in `next.config.ts`. |
