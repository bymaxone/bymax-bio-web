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
the local gates exactly: **`pnpm turbo run type-check lint build test check:i18n`** — the
same commands you run locally, with pnpm-store and Turbo task caching so reruns on
unchanged code are fast. Supply-chain safety is covered by Socket Security, which runs
as a separate status check on every PR.

The CI job is a **required status check** on `main` (Settings → Branches → branch protection
rules, or repo Rulesets). A PR cannot be merged while the check is red.

`.github/dependabot.yml` opens weekly PRs to keep the pnpm dependency tree and the pinned
GitHub Actions versions current. Each Dependabot PR goes through the same CI gate; no
auto-merge — a human reviews every update.

## Deploy (Cloudflare Workers)

The site runs on **Cloudflare Workers** through the OpenNext adapter
(`@opennextjs/cloudflare`), on the **Free plan**. Every prerendered page and every file under
`public/` is served as a static asset; the Worker itself only runs the locale middleware, the
legal-slug redirects and the localized 404. Adapter config lives in `apps/landing/`:
`wrangler.jsonc` (Worker name, bindings, compatibility flags) and `open-next.config.ts`
(read-only static-assets cache — no R2, KV or Durable Objects).

### Local preview on the real runtime

```sh
cd apps/landing
pnpm preview      # opennextjs-cloudflare build → populate cache → wrangler dev (workerd)
```

`wrangler dev` alone skips the cache population step and every page then logs a
`StaticAssetsIncrementalCache` error; use `pnpm preview`, or run
`opennextjs-cloudflare populateCache local` after a build.

### Workers Builds (Git integration)

Deploys mirror the former Vercel flow: connect the GitHub repo in **Workers & Pages → Create →
Import a repository**, then set:

| Setting                         | Value                                    |
| ------------------------------- | ---------------------------------------- |
| Root directory                  | `apps/landing`                           |
| Build command                   | `pnpm exec opennextjs-cloudflare build`  |
| Deploy command (production)     | `pnpm exec opennextjs-cloudflare deploy` |
| Deploy command (other branches) | `pnpm exec opennextjs-cloudflare upload` |
| Build variable `NODE_VERSION`   | `24` (matches `.nvmrc`)                  |

`deploy` and `upload` both populate the static-assets cache before handing off to Wrangler;
a bare `wrangler deploy` / `wrangler versions upload` would ship the Worker without it. The
Worker's name in the dashboard must equal `name` in `wrangler.jsonc` (`bymax-bio-web`) or
builds fail. Pull-request branches produce preview versions; `main` promotes to production.

Production is bound to `bymax.bio` by the `routes` entry in `wrangler.jsonc`, so a deploy
attaches the domain on its own. `workers_dev` is off, which keeps a second crawlable copy
of the site from appearing on a workers.dev hostname. Preview URLs default to whatever
`workers_dev` is, so `preview_urls` is set back to `true` explicitly — and because preview
URLs are only ever served on workers.dev, the account needs its **workers.dev subdomain
created** (open Workers & Pages in the dashboard once) before a PR preview will resolve.

### Custom domain

`bymax.bio` must be a zone on the Cloudflare account before it can be attached — a Custom
Domain cannot be created on a zone the account does not own. Once the zone is active, add it
under **Settings → Domains & Routes** or as a `routes` entry with `custom_domain: true` in
`wrangler.jsonc`.

### Images

`next/image` is backed by the `IMAGES` binding (Cloudflare Images transformations). The Free
plan includes 5,000 unique transformations per month and does not bill past that — new
variants fail instead. A landing with a fixed set of images stays well under the ceiling. The
local preview does **not** transform: `wrangler dev` serves the original file, so sizes and
formats are only verifiable on a deployed version.

### Limits that matter (Free plan)

100,000 requests/day · 10 ms CPU per request · 64 MiB Worker (uncompressed) · 20,000 static
files of 25 MiB each. The current bundle uploads at ~6.3 MiB (1.4 MiB gzip) with ~85 assets.

## Environment variables

Runtime and build variables are set in **Workers & Pages → the Worker → Settings** (build
variables under _Builds_, runtime ones under _Variables and Secrets_) — never committed,
never written into `wrangler.jsonc`. `apps/landing/.dev.vars` holds only `NEXTJS_ENV`, which
tells the local preview which `.env` file to load; it carries no secret.

| Variable               | Scope               | Notes                                                                    |
| ---------------------- | ------------------- | ------------------------------------------------------------------------ |
| `NEXT_PUBLIC_SITE_URL` | Build (prod + prev) | Canonical URL used by SEO metadata; public by design — no sensitive data |
| `NODE_VERSION`         | Build               | `24`, so Workers Builds matches `.nvmrc`                                 |
