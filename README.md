# Bymax Bio — Web

Marketing landing page for **Bymax Bio**, a privacy-first tracker for injectable protocols
(GLP-1, peptides, TRT, vitamins).

## Stack

Next.js 16 · React 19 · TypeScript 5.9 (strict) · Tailwind v4 · next-intl ·
pnpm workspaces + Turborepo. Native CSS only — no animation libraries.

## Prerequisites

- Node 24 LTS (`.nvmrc` → `24`)
- pnpm 10.x (pinned via `packageManager`)

## Getting started

```sh
pnpm install
pnpm dev          # turbo run dev across apps
pnpm build        # turbo run build
pnpm lint         # turbo run lint
pnpm type-check   # turbo run type-check
pnpm format       # prettier --write across the repo
pnpm format:check # prettier --check across the repo
pnpm clean        # turbo run clean + remove node_modules/.turbo
```

## Workspace layout

- `apps/*` — applications (the landing app lives in `apps/landing`)
- `packages/*` — shared packages (none yet — components are landing-scoped per the roadmap)
- `docs/` — roadmap (`docs/plans/`), phase tasks (`docs/tasks/`), design inputs (`docs/landing/`)

## Tooling

Quality gates are wired at the repo root and inherited by every package: strict TypeScript
(`tsconfig.base.json`), a strict ESLint flat config (`eslint.config.mjs`, zero suppressions),
Prettier (`.prettierrc`), and Git hooks (Husky + commitlint + lint-staged) that enforce
Conventional Commits and lint/format staged files on every commit.
