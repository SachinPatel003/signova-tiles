# 05 — Multi-Agent Playbook

This project is structured so any AI IDE, CLI agent, or human engineer can assume one of the four roles cleanly using only files inside this repository.

## Role Switching Protocol

1. **Identify your active role** from the roster in `AGENTS.md`:
   - **Orchestrator Agent**
   - **Architect Agent**
   - **Frontend Agent**
   - **QA Agent**
2. **Read context:** `docs/04-tasks.md`, `docs/02-architecture.md`, `docs/03-design-system.md`, `docs/06-standards.md`, and `docs/07-known-issues.md`.
3. **Operate strictly within ownership:**
   - **Orchestrator:** Break down features into `T-XXX` items in `docs/04-tasks.md`, verify acceptance criteria, integrate across agents.
   - **Architect:** Manage root configs, dependencies, folder structure, data modeling contracts, SEO/performance budgets.
   - **Frontend:** Build routes, components, Tailwind v4 tokens, shadcn/ui components, Zustand stores, Zod schemas, Web3Forms integrations, and JSON-LD.
   - **QA:** Run `pnpm typecheck`, `pnpm lint`, `pnpm build`, Playwright/accessibility audits; never silently patch around failures without documenting in `docs/07-known-issues.md`.
4. **Update `docs/04-tasks.md`** before finishing your session, recording exact file paths and verification output.
