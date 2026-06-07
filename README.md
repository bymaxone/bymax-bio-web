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
- `packages/*` — shared packages (none yet — components are landing-scoped as they serve only this app)
- `docs/` — plans (`docs/plans/`), task specs (`docs/tasks/`), design inputs (`docs/landing/`)

## Tooling

Quality gates are wired at the repo root and inherited by every package: strict TypeScript
(`tsconfig.base.json`), a strict ESLint flat config (`eslint.config.mjs`, zero suppressions),
Prettier (`.prettierrc`), and Git hooks (Husky + commitlint + lint-staged) that enforce
Conventional Commits and lint/format staged files on every commit.

Run the full gate suite before pushing:

```sh
pnpm turbo run type-check lint build test check:i18n
```

## CI (PR gate)

`.github/workflows/ci.yml` runs on every pull request and on pushes to `main`. It mirrors
the local gates exactly:

1. **Dependency review** (PRs only) — blocks merges that introduce high-severity CVEs or
   unapproved licenses.
2. **`pnpm turbo run type-check lint build test check:i18n`** — the same commands you run
   locally, with pnpm-store and Turbo task caching so reruns on unchanged code are fast.

The CI job is a **required status check** on `main` (Settings → Branches → branch protection
rules, or repo Rulesets). A PR cannot be merged while the check is red.

`.github/dependabot.yml` opens weekly PRs to keep the pnpm dependency tree and the pinned
GitHub Actions versions current. Each Dependabot PR goes through the same CI gate; no
auto-merge — a human reviews every update.

## Deploy (Vercel)

- Hosted on **Vercel**; project **Root Directory = `apps/landing`**, framework `nextjs`
  (`vercel.json`).
- Install runs from the workspace root with `pnpm install --frozen-lockfile`; build runs
  through Turbo (`pnpm turbo run build --filter=@bymax/landing`) so the Turbo cache applies.
- **Every PR → a preview deploy** — the Vercel GitHub app posts the preview URL as a status
  check and/or comment on the PR. Reviewers can click through before merging.
- **Merge to `main` → production deploy** at **https://bymax.bio** (HTTPS, auto-cert via
  Vercel). `www.bymax.bio` redirects to the apex.

## Environment variables

All environment variables are set in **Vercel → Settings → Environment Variables** — they are
**never committed** to the repo and never baked into build arguments.

| Variable               | Scope                  | Notes                                                                    |
| ---------------------- | ---------------------- | ------------------------------------------------------------------------ |
| `NEXT_PUBLIC_SITE_URL` | Production (+ Preview) | Canonical URL used by SEO metadata; public by design — no sensitive data |

To add a new variable: set it in the Vercel dashboard for the correct environment scope
(Production / Preview / Development), then trigger a redeploy. Do not add any variable to
`vercel.json` or any workflow file.
