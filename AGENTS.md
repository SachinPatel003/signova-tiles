# AGENTS.md — Signova Tiles Web Platform

> Universal, tool-agnostic repository instructions for any AI IDE, CLI, or human developer.
> **Never rely on chat history.** All project context, decisions, design tokens, tasks, and known issues live in this repository under `docs/`.

---

## Mandatory Onboarding (Read First)

Before modifying any file, read in this order:
1. `docs/04-tasks.md` — Active tasks, current status, and handoff notes.
2. `docs/02-architecture.md` — Tech stack, folder structure, routing, and data flow.
3. `docs/03-design-system.md` — Signova Tiles colors, typography, spacing, radii, and motion tokens.
4. `docs/06-standards.md` — Coding, TypeScript, Tailwind v4, shadcn/ui, SEO, and accessibility rules.
5. `docs/07-known-issues.md` — Open issues, workarounds, and constraints.

---

## Active Agent Roster & Ownership Boundaries

| Agent | Primary Ownership |
| :--- | :--- |
| **Orchestrator Agent** | Coordinates tasks, maintains `docs/04-tasks.md`, integrates agent deliverables |
| **Architect Agent** | Owns `docs/02-architecture.md`, `docs/06-standards.md`, root configuration (`package.json`, `next.config.ts`, `tsconfig.json`, `eslint.config.mjs`), SEO/perf budgets |
| **Frontend Agent** | Owns `src/` (Next.js 16 App Router, Tailwind v4, shadcn/ui, Zustand, `src/lib/schemas/*`, Web3Forms client integration, SEO/JSON-LD) |
| **QA Agent** | Owns verification (`typecheck`, `lint`, `build`, Playwright audits), SEO/accessibility audits, `docs/07-known-issues.md`, `docs/08-testing-and-deployment.md` |

### Rules of Engagement
- Respect file ownership: do not silently change root configs when acting as Frontend, or rewrite `src/` features when acting as QA without logging it in `docs/04-tasks.md`.
- Every completed task **must** update `docs/04-tasks.md` with what changed, files touched, and verification output.
- All design values must match `docs/03-design-system.md` (derived from Google Stitch project `8750578613481282318`).
- Run `pnpm typecheck`, `pnpm lint`, and `pnpm build` before marking any implementation task complete.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
