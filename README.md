<p align="center">
  <img src="https://img.shields.io/badge/Bymax-Bio%20Web-000000?style=for-the-badge&logo=nextdotjs&logoColor=white" alt="Bymax Bio Web" />
</p>

<h1 align="center">bymax-bio-web</h1>

<p align="center">
  <strong>Web platform for Bymax Bio</strong><br />
  <sub>Next.js 16 · Three Locales · Cloudflare Workers · Zero Animation Libraries</sub>
</p>

<p align="center">
  <a href="https://github.com/bymaxone/bymax-bio-web/actions/workflows/ci.yml"><img src="https://github.com/bymaxone/bymax-bio-web/actions/workflows/ci.yml/badge.svg?branch=main" alt="CI" /></a>
  <a href="https://bymax.bio"><img src="https://img.shields.io/badge/deploy-Cloudflare%20Workers-F38020?style=flat-square&logo=cloudflare&logoColor=white" alt="Cloudflare Workers" /></a>
  <a href="https://nextjs.org/"><img src="https://img.shields.io/badge/Next.js-16-000000?style=flat-square&logo=nextdotjs&logoColor=white" alt="Next.js 16" /></a>
  <a href="https://react.dev/"><img src="https://img.shields.io/badge/React-19-61DAFB?style=flat-square&logo=react&logoColor=black" alt="React 19" /></a>
  <a href="https://www.typescriptlang.org/"><img src="https://img.shields.io/badge/TypeScript-strict-3178C6?style=flat-square&logo=typescript&logoColor=white" alt="TypeScript strict" /></a>
  <a href="https://tailwindcss.com/"><img src="https://img.shields.io/badge/Tailwind-v4-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white" alt="Tailwind v4" /></a>
  <a href="https://nodejs.org/"><img src="https://img.shields.io/badge/Node.js-24-339933?style=flat-square&logo=node.js&logoColor=white" alt="Node.js 24" /></a>
  <a href="#-license"><img src="https://img.shields.io/badge/license-proprietary-000000?style=flat-square" alt="proprietary" /></a>
</p>

<p align="center">
  <a href="https://bymax.bio">Live site</a> ·
  <a href="https://github.com/bymaxone/bymax-bio-web">GitHub</a> ·
  <a href="https://github.com/bymaxone/bymax-bio-web/issues">Issues</a> ·
  <a href="#-quick-start">Quick Start</a> ·
  <a href="#-deploy-cloudflare-workers">Deploy</a>
</p>

---

## ✨ Overview

**Bymax Bio** is a local-first tracker for injectable protocols — GLP-1, peptides, TRT and
vitamins. Every record lives on the user's own device: no account, no sign-up, no server copy.

This repository is the **marketing site** for that app: a statically prerendered landing page
in three languages, plus the legal pages the stores require, served from Cloudflare's edge.

### Why it is built this way

- **📸 The screenshots are the product.** Every phone on the page is a real capture from the
  mobile app, per locale, so an `es` visitor never reads a Portuguese screen. The page makes no
  claim the app does not honour — that fidelity contract is the reason most decisions here look
  the way they do.
- **🌍 Three catalogs, one truth.** Every user-facing string lives in
  `messages/{pt-BR,en,es}.json`, and `check:i18n` fails CI when the three drift apart. It is
  its own task, not part of `build` — a bare `pnpm build` will not catch a missing key, so run
  the full gate. Every string a visitor reads comes from a catalog, the units inside numbers
  included.
- **⚡ Static by default, Worker only where it must be.** Every page is prerendered and every
  asset is static. The Worker runs the locale middleware, the legal-slug redirects, the `/app`
  short link and the localized 404 — nothing else — which is what keeps the site inside the
  Cloudflare Free plan.
- **🎨 Native CSS only.** No animation library, no component library. Reveals are
  `IntersectionObserver`, the marquee and the float are keyframes, and reduced motion neutralises
  both through one global rule.
- **🚫 No honest-looking dead ends.** Every download call to action lands on the one block that
  holds the store badges, which link to the listings; a badge without a listing renders as a
  labelled graphic rather than a link to `#`. `bymax.bio/app` sends a phone to its own store and
  anything else to that block.

---

## 🔥 What's in the box

### 🧬 The page

- ✅ **Hero with a live device stage** — three CSS-drawn iPhone frames, the front one showing the
  greeting that matches the visitor's clock
- ✅ **Protocol marquee** — the medications the app's catalog actually ships, scrolling on a pure
  CSS keyframe that pauses on hover
- ✅ **Pharmacokinetic explainer** — a scroll-pinned illustration of estimated activity over time
- ✅ **Adherence heatmap** — a 90-cell grid whose filled cells are exactly the days-logged
  counter beside it; the adherence percentage is a second measure, weighed against the doses
  each day expected, and is read off the app rather than derived from the grid
- ✅ **Doctor-ready report mock** — an excerpt of the PDF the app really exports, in the app's own
  print palette
- ✅ **App tour carousel** — an accessible `tablist` of cross-fading screenshots, arrow-key
  navigable
- ✅ **Privacy and onboarding gallery** — the seven real first-run screens, per locale
- ✅ **Comparison, pricing, FAQ** and a sticky mobile CTA

### 🌐 Internationalisation

- ✅ **Three locales** — `pt-BR` (default, unprefixed), `en`, `es`, routed as `/[locale]`
- ✅ **Cookie-free negotiation** in the Edge middleware
- ✅ **Localized legal slugs** with redirects from the old paths
- ✅ **Parity gate** — `check:i18n` fails when a key exists in one catalog and not the others
- ✅ **Per-locale SEO** — title, description, keywords and hreflang alternates per language

### ♿ Accessibility and SEO

- ✅ **Skip link, landmark roles, `aria-current`** on the active legal page
- ✅ **Keyboard-complete carousel** — arrows, `Home`/`End`, native button semantics
- ✅ **`prefers-reduced-motion`** honoured globally, not per component
- ✅ **Structured data** — `SoftwareApplication` and `FAQPage` JSON-LD
- ✅ **`sitemap.xml` and `robots.txt`** generated from the locale list, so adding a language
  needs no edit here
- ✅ **`llms.txt`** generated from the message catalogs, so it cannot describe a product the
  page does not
- ✅ **IndexNow** submission script, for the engines that accept a push instead of waiting
  for a crawl

### 🧩 Developer experience

- ✅ **Strict TypeScript, zero suppressions** — no `any`, no `@ts-ignore`, no `eslint-disable`
- ✅ **One command runs every gate**, and CI runs exactly that command
- ✅ **Design-token pages** at `/dev/tokens` and `/dev/kitchen-sink` for visual review
- ✅ **Conventional Commits** — commitlint checks the shape on every commit

---

## 🧱 Tech Stack

- **Framework:** Next.js 16 (App Router, Turbopack) with React 19
- **Language:** TypeScript 6, `strict` everywhere, no suppressions
- **Styling:** Tailwind CSS v4 with a token-first `@theme`; native CSS for motion
- **i18n:** next-intl 4, three catalogs plus an Edge middleware for negotiation
- **Testing:** Vitest, with coverage held at 100% over `apps/landing/src/lib`
- **Monorepo:** pnpm workspaces + Turborepo
- **Runtime:** Node 24 (`.nvmrc`), pnpm 10 (pinned via `packageManager`)
- **Hosting:** Cloudflare Workers via `@opennextjs/cloudflare`, Free plan

---

## 🚀 Quick Start

### 1. Prerequisites

- **Node 24** — `.nvmrc` pins it; `fnm use` or `nvm use` picks it up
- **pnpm 10** — pinned by `packageManager`; `corepack enable` is enough

### 2. Install and run

```bash
git clone https://github.com/bymaxone/bymax-bio-web.git
cd bymax-bio-web

pnpm install
pnpm dev          # turbo run dev — http://localhost:3000
```

### 3. Root scripts

| Script              | What it does                                           |
| ------------------- | ------------------------------------------------------ |
| `pnpm dev`          | `turbo run dev` across apps                            |
| `pnpm build`        | `turbo run build`                                      |
| `pnpm lint`         | `turbo run lint`                                       |
| `pnpm lint:fix`     | the same, with `--fix`                                 |
| `pnpm type-check`   | `turbo run type-check`                                 |
| `pnpm format`       | Prettier across the repo                               |
| `pnpm format:check` | Prettier in check mode                                 |
| `pnpm clean`        | `turbo run clean` + remove `node_modules` and `.turbo` |

### 4. App scripts (`apps/landing`)

| Script                 | What it does                                                  |
| ---------------------- | ------------------------------------------------------------- |
| `pnpm test`            | Vitest, single run                                            |
| `pnpm test:coverage`   | Vitest with the 100% threshold over `src/lib`                 |
| `pnpm check:i18n`      | fails when the three catalogs disagree on keys                |
| `pnpm preview`         | OpenNext build → cache populate → `wrangler dev` (`workerd`)  |
| `pnpm build:worker`    | OpenNext build only                                           |
| `pnpm deploy`          | OpenNext build + deploy                                       |
| `pnpm submit:indexnow` | tells Bing, Yandex, Naver and Seznam the sitemap URLs changed |

---

## 🗂️ Workspace Layout

```
bymax-bio-web/
├── apps/
│   └── landing/                  the site
│       ├── messages/             pt-BR · en · es catalogs (the only source of copy)
│       ├── public/assets/
│       │   ├── screens/<locale>/     app screenshots, one set per language
│       │   └── onboarding/<locale>/  the seven first-run screens
│       ├── scripts/              the i18n parity gate
│       └── src/
│           ├── app/[locale]/     routes — landing, legal pages, dev token pages
│           ├── components/
│           │   ├── sections/     one file per page section
│           │   └── ui/           primitives (device frame, buttons, cards)
│           ├── i18n/             locale list, routing, negotiation
│           └── lib/              pure helpers + their tests (100% under test:coverage)
├── packages/                     shared packages — none yet, by design
├── docs/                         plans, task specs, and design inputs (docs/landing/, in Portuguese)
└── .github/workflows/            CI
```

> [!NOTE]
> `packages/` is empty on purpose. Components stay landing-scoped while they serve only this
> app; a package appears when a second consumer does, not before.

---

## 🧪 Testing & Quality

The gates are strict because the failure mode here is a page that claims something the app does
not do — and no type checker catches that. What the gates _can_ catch, they catch completely.

- ✅ **Type check** — `tsc --noEmit`, strict, zero suppressions tolerated
- ✅ **Lint** — ESLint flat config with `import`, `jsx-a11y`, `react-hooks` and
  `better-tailwindcss`
- ✅ **Tests** — Vitest over the pure helpers, coverage held at **100%** on `src/lib`
- ✅ **i18n parity** — the three catalogs must agree, key for key
- ✅ **Build** — a real production build, including every prerendered page

Run all of it exactly the way CI does:

```bash
pnpm turbo run type-check lint build test check:i18n
```

Coverage, which CI does not gate on but the standard expects:

```bash
pnpm --filter @bymax/landing test:coverage
```

> [!IMPORTANT]
> Gates are necessary, not sufficient. Before any push, run `/bymax-quality:code-review` and
> resolve every finding — the gates do not check JSDoc on exports, comment language, reinvented
> wheels, or whether a comment narrates history instead of stating a constraint.

---

## 🔄 CI

`.github/workflows/ci.yml` runs on every pull request and on pushes to `main`, and it mirrors
the local gate exactly — **`pnpm turbo run type-check lint build test check:i18n`** — with
pnpm-store and Turbo caching so unchanged code reruns fast. **Socket Security** runs as a
separate status check for supply-chain review.

The CI badge is GitHub's own, not shields.io: shields reads GitHub anonymously and cannot
see a private repository's runs, so it renders "repo or workflow not found" however green
they are.

The CI job is a **required status check** on `main`, so a red PR cannot merge.
`.github/dependabot.yml` opens weekly PRs for the pnpm tree and the pinned GitHub Actions; each
goes through the same gate, and no update auto-merges — a human reviews every one.

---

## 🚢 Deploy (Cloudflare Workers)

The site runs on **Cloudflare Workers** through the OpenNext adapter
(`@opennextjs/cloudflare`), on the **Free plan**. Every prerendered page and every file under
`public/` is served as a static asset; the Worker itself only runs the locale middleware, the
legal-slug redirects and the localized 404. Config lives in `apps/landing/`: `wrangler.jsonc`
(Worker name, bindings, compatibility flags) and `open-next.config.ts` (read-only static-assets
cache — no R2, KV or Durable Objects).

### Local preview on the real runtime

```bash
cd apps/landing
pnpm preview      # opennextjs-cloudflare build → populate cache → wrangler dev (workerd)
```

> [!WARNING]
> A bare `wrangler dev` skips the cache-population step, and every page then logs a
> `StaticAssetsIncrementalCache` error. Use `pnpm preview`, or run
> `opennextjs-cloudflare populateCache local` after a build.

### Workers Builds (Git integration)

**Import a repository** creates a _new_ Worker, so it is the wrong door once `bymax-bio-web`
exists. Connect the existing one from its own page: **Workers & Pages → bymax-bio-web →
Settings → Build**, or the _Automate your CI_ card on its Overview tab.

The dialog's defaults are all wrong for this project, and three of them fail quietly rather
than loudly. Its field names differ from Cloudflare's docs, so they are given here verbatim:

| Field (as the dialog labels it)      | Default                        | Set to                                   |
| ------------------------------------ | ------------------------------ | ---------------------------------------- |
| Production branch                    | `main`                         | `main`                                   |
| Enable Preview builds                | checked                        | checked                                  |
| Build command                        | `pnpm run build`               | `pnpm exec opennextjs-cloudflare build`  |
| Deploy command                       | `npx wrangler deploy`          | `pnpm exec opennextjs-cloudflare deploy` |
| Non-production branch deploy command | `npx wrangler versions upload` | `pnpm exec opennextjs-cloudflare upload` |
| Path _(under Advanced settings)_     | `/`                            | `/apps/landing`                          |
| Variable name / value                | empty                          | `NODE_VERSION` / `24` (matches `.nvmrc`) |
| Build caching                        | off                            | off                                      |

`deploy` and `upload` populate the static-assets cache before handing off to Wrangler, which is
why the `wrangler` defaults must go: a bare `wrangler deploy` ships the Worker without that
cache, and the site then serves every page from the server while logging a
`StaticAssetsIncrementalCache` error — it looks deployed and is not. `pnpm run build` produces
`.next` but no Worker bundle. Build caching stays off because a stale `.next` between runs
surfaces as `TS2307: Cannot find module './routes.js'`, which reads as a code error and is not.

The Worker's name in the dashboard must equal `name` in `wrangler.jsonc` (`bymax-bio-web`) or
builds fail — connecting an existing Worker satisfies this by construction. Pull-request
branches produce preview versions; `main` promotes to production.

A build triggers on the next push to the production branch, not on connecting.

A version's metadata does not record what triggered it. `source` reads `wrangler` for every
version, because Workers Builds shells out to Wrangler; `workers/triggered_by` reads
`version_upload` for both. `author_email` and `author_id` identify whoever authenticated —
which separates a build from a hand-run deploy here only because the manual path uses an API
token, and would stop separating them the moment someone deploys after `wrangler login`.

The authoritative answer is the Worker's **Builds** tab, which lists each build against the
commit that caused it. What the version metadata does tell you is which kind of build made
it: `workers/alias` carries the branch on a preview and is absent on production.

```bash
curl -s -H "Authorization: Bearer $CLOUDFLARE_API_TOKEN" \
  "https://api.cloudflare.com/client/v4/accounts/$ACCOUNT/workers/scripts/bymax-bio-web/versions" \
  | jq '.result.items[] | {n: .number, alias: .annotations["workers/alias"]}'
```

Once builds are connected, stop running `opennextjs-cloudflare deploy` by hand: two paths
publishing to one Worker is how uncommitted local work reaches production without passing CI.

Production is bound to **`bymax.bio`** by the `routes` entry in `wrangler.jsonc`, so a deploy
attaches the domain on its own. `workers_dev` is off, which keeps a second crawlable copy of the
site off a workers.dev hostname. Preview URLs default to whatever `workers_dev` is, so
`preview_urls` is set back to `true` explicitly — and because preview URLs are only ever served
on workers.dev, the account needs its **workers.dev subdomain created** (open Workers & Pages
once) before a PR preview resolves.

### Custom domain

`bymax.bio` must be an active zone on the Cloudflare account before it can be attached — a
Custom Domain cannot be created on a zone the account does not own. Once it is, add it under
**Settings → Domains & Routes**, or as a `routes` entry with `custom_domain: true`.

### Telling the engines a deploy happened

IndexNow pushes a URL set to Bing, Yandex, Naver and Seznam instead of waiting for them to
re-crawl. Google does not participate; it reads the sitemap on its own schedule. Bing matters
twice over here, because it is one of the search providers behind ChatGPT.

```bash
pnpm --filter @bymax/landing submit:indexnow          # https://bymax.bio
pnpm --filter @bymax/landing submit:indexnow https://staging.example
```

The script reads `/sitemap.xml` from the deployed origin and submits exactly what it lists, so
there is no second URL list to keep in step. It therefore runs **after** a deploy, never in the
build.

Authentication is a file, not a secret: `apps/landing/public/<key>.txt` contains its own name,
the endpoint fetches it to prove the submission came from someone who controls the host, and
both are in the repository on purpose. Rotating the key means replacing that one file — the
script reads it from `public/` rather than holding a copy.

### Images

`next/image` is backed by the `IMAGES` binding (Cloudflare Images transformations). The Free
plan includes 5,000 unique transformations per month and does not bill past that — new variants
fail instead. A landing with a fixed set of images stays well under the ceiling. The local
preview does **not** transform: `wrangler dev` serves the original file, so sizes and formats
are only verifiable on a deployed version.

In practice no image on the landing takes that path. A transformation is a Worker invocation
whose response is not cached — the adapter sets `Cache-Control` on it only when the source asset
already says `immutable` — which measured at 371–856 ms of TTFB to deliver 78 KB that downloads
in ~6 ms. Every image therefore ships pre-sized and served from the static-asset store, in the
format that suits it: the localized app screenshots stay PNG, already 16–82 KB at their delivery
size, while the brand marks are re-encoded to AVIF with a WebP behind them, because their sources
run to megabytes. The binding stays configured so that an image added without `unoptimized` is
still negotiated rather than silently served at full size.
`apps/landing/AGENTS.md` §3 states the rule, the criterion for when a transform would pay, and
the measurements behind both.

### Limits that matter (Free plan)

100,000 requests/day · 10 ms CPU per request · 64 MiB Worker (uncompressed) · 20,000 static
files of 25 MiB each. The current build uploads at **6,846 KiB (1,452 KiB gzip)** across **113
static files** — measured with `wrangler deploy --dry-run`, so re-measure rather than trust
this line after a change that adds assets.

The upload is larger than what any page fetches: the multi-megabyte source PNGs stay in
`public/` as the masters the delivery assets are cut from, and `logo-helix-cut.png` is also the
input `build:social-cards` reads. Neither is requested by a page, so neither is on any critical
path.

---

## 🔑 Environment Variables

Runtime and build variables are set in **Workers & Pages → the Worker → Settings** (build
variables under _Builds_, runtime ones under _Variables and Secrets_) — never committed, never
written into `wrangler.jsonc`. `apps/landing/.dev.vars` holds only `NEXTJS_ENV`, which tells the
local preview which `.env` file to load; it carries no secret.

| Variable               | Scope               | Notes                                                                    |
| ---------------------- | ------------------- | ------------------------------------------------------------------------ |
| `NEXT_PUBLIC_SITE_URL` | Build (prod + prev) | Canonical URL used by SEO metadata; public by design — no sensitive data |
| `NODE_VERSION`         | Build               | `24`, so Workers Builds matches `.nvmrc`                                 |

---

## 🤝 Contributing

- **Read the spec first** — `apps/landing/CLAUDE.md` for the short rules, `AGENTS.md` for the
  full convention set. Both are enforced in review, not just documented.
- **Pass the gate** — `pnpm turbo run type-check lint build test check:i18n`, then
  `/bymax-quality:code-review` with every finding resolved, before any push.
- **Conventional Commits**, in English, with a real body. Commitlint enforces the shape on
  the `commit-msg` hook — type, subject and header length — and nothing more: a header-only
  commit and a non-English one both pass it. The English and the body are policy, held in
  review. Everything published to the repository is English; the design inputs under
  `docs/landing/` are the one deliberate exception.

---

## 🔒 Security Policy

If you find a security issue, please **do not** open a public issue. Email
**support@bymax.one** with the details and we will respond promptly.

---

## 📄 License

**Proprietary.** © Bymax One. All rights reserved. This repository is private and is not
licensed for redistribution or reuse.

---

<p align="center">
  <sub>Built with ❤️ by <a href="https://github.com/bymaxone">Bymax One</a></sub>
</p>
