# Phase 01 — landing-scaffold-and-tokens

> **Status**: ✅ Done · **Progress**: 6/6 tasks · **Last updated**: 2026-06-04
> **Roadmap phase**: [`docs/plans/landing-page-plan.md` → P1](../plans/landing-page-plan.md#p1--landing-scaffold-and-tokens)
> **Spec source (pixel/effect truth)**: [`docs/landing/preview/`](../landing/preview/) ·
> [`DESIGN.md`](../landing/DESIGN.md) · [`STACK.md`](../landing/STACK.md)
> **Format**: governed by [`docs/tasks/README.md`](./README.md). Read it before executing any task here.

---

## Context

**Entry state (what must be true before this phase starts):** P0 (`phase-00-monorepo-bootstrap`) is ✅ Done.
The repo is an empty pnpm + Turborepo monorepo with all root tooling green:

- `pnpm-workspace.yaml` (globs `apps/*`, `packages/*`), root `package.json` (private, `packageManager: pnpm@10.x`,
  `engines.node: 24`, scripts that delegate to `turbo run …`), `turbo.json` (pipeline `build`/`lint`/`type-check`/`dev`,
  `dependsOn: ['^build']`), root `tsconfig.base.json`, root `eslint.config.mjs` (flat, full plugin set), root
  `.prettierrc`, `.vscode/`, `.npmrc`, `.gitignore`, `.browserslistrc`, `.nvmrc`.
- `apps/` and `packages/` do **not** exist yet (P0 leaves them empty). `pnpm install` and
  `turbo run lint type-check build` are green across the (empty) workspace.

**Exit state (deliverable when this phase ends):** `apps/landing` exists as a Next 16 App Router app, wired into the
Turbo pipeline, that boots with `pnpm --filter @bymax/landing dev`. The **entire** `DESIGN.md`/preview token system is
encoded as Tailwind v4 `@theme` variables in `globals.css` (zero hex inlined anywhere else, ever). The three brand fonts
are self-hosted via `next/font/google` and exposed as `--font-display` / `--font-body` / `--font-mono` (zero CLS, no
Google CDN request). The global effects layer (5 (`pulse-glow`, `live-pulse`, `gentle-float`, `marquee`, `draw`)
`@keyframes`, `.noise-overlay`, base `html`/`body`, full
`prefers-reduced-motion` reset) is ported. The `cn()` helper exists in `lib/`. A throwaway `/dev/tokens` page renders
swatches + type scale + radii proving every token resolves, and `turbo run --filter @bymax/landing type-check lint build`
is green.

**Out of scope for P1:** real sections, real primitives/components, i18n, SEO — those are P2+.

---

## Rules-of-phase

These are concrete, code-review-enforceable rules for **every** task in this phase (in addition to the
[Global constraints in the README](./README.md#global-constraints-apply-to-every-task--from-the-roadmap-global-conventions--resolved-decisions)).

1. **Tailwind v4 `@theme` only — no `tailwind.config.js`.** All design tokens live in `globals.css` inside
   `@theme { … }`. Tailwind v4 is configured purely in CSS (`@import 'tailwindcss';`).
2. **Tokens mirror `DESIGN.md` / `landing.css :root` 1:1.** The preview `:root` block in
   `docs/landing/preview/landing.css` (lines 7–46) is the **token source of truth**. Port every variable verbatim.
   **NEVER inline a raw hex (or raw lime-rgba) anywhere outside the `@theme` block** — reference tokens via Tailwind
   utilities (`bg-canvas`, `text-ink`, `border-hairline`) or `var(--…)`.
3. **`next/font/google` — no Google Fonts `<link>`.** The preview's `<head>` CDN `<link>`
   (`Bymax Bio Landing.html` line 15) must be replaced by self-hosted `next/font/google`. No `<link rel="preconnect">`
   to `fonts.googleapis.com`/`fonts.gstatic.com` may ship.
4. **Native CSS only — no animation libraries.** Port the preview's `@keyframes` as-is. **No `motion`, no `lenis`,
   no GSAP, no `framer-motion`.** This supersedes `STACK.md` (which still lists motion+lenis). Keep `clsx` +
   `tailwind-merge` only.
5. **SSG / Server Components by default.** Everything in this phase is static. No `'use client'` is needed for P1
   (the `/dev/tokens` page is a Server Component).
6. **TS 5.9 strict, extend root `tsconfig.base.json`.** `apps/landing/tsconfig.json` extends the root base; `strict`
   stays on; `moduleResolution: bundler`; `@/*` path alias → `./src/*`. No `any`.
7. **Zero suppression.** No `eslint-disable*`, `@ts-ignore`, `@ts-expect-error`, `as any` — fix the root cause.
8. **English comments only**, JSDoc on every export, comment the *why*. Files small (< 200 lines ideal, 500 hard cap).
9. **`/dev/tokens` is throwaway/internal.** It exists only to prove tokens render; it is not linked from the site and
   will be removed (or `noindex`'d) before launch. Keep it under `app/dev/tokens/`.

---

## Reference docs (minimum reading per the README token-economy rules)

Read **only** the sections your task's `REQUIRED READING` names — do not load whole files.

| Doc | Sections that matter for P1 |
|---|---|
| [`docs/tasks/README.md`](./README.md) | Status legend · Canonical "Agent prompt (EN)" sections · **Global constraints** · **Self-update protocol** |
| [`docs/landing/preview/landing.css`](../landing/preview/landing.css) | **`:root` token block (lines 7–46)** · `@keyframes` (`pulse-glow` L124, `live-pulse` L161, `gentle-float` L244, `marquee` L297, `draw` L346) · `.noise-overlay` (L485) · base `body`/`html` (L48–65, `scroll-behavior` L506) · `@media (prefers-reduced-motion)` (L497–505) |
| [`docs/landing/preview/Bymax Bio Landing.html`](../landing/preview/Bymax%20Bio%20Landing.html) | `<head>` Google-Fonts `<link>` (L13–16) — the exact families/weights to port |
| [`docs/landing/DESIGN.md`](../landing/DESIGN.md) | § Colors · § Typography (the 3 families + the hierarchy table + `display-*`, `eyebrow`, `mono-counter`) · § Shapes (radius scale) · § Layout (spacing tokens) |
| [`docs/landing/STACK.md`](../landing/STACK.md) | "Como mapear os tokens … pra Tailwind v4?" (the `@theme` example, ~L67–111) · `next/font/google` notes (Performance §) |

> The `@theme` example in `STACK.md` is **illustrative and incomplete** (it omits `primary-faint`, the surface-3/-4,
> `hairline-tertiary`, semantic colors, all spacing, several radii, and the z-index scale). The **authoritative** list
> is `landing.css :root` + `DESIGN.md`. Mirror those, not the STACK snippet.

---

## Task index

| ID | Task | Status | Priority | Size | Depends on |
|---|---|---|---|---|---|
| 1.1 | Scaffold `apps/landing` (Next 16 + TS strict + Tailwind v4 + Turbo wiring) | ✅ Done | P0 | M | P0 done |
| 1.2 | Fonts via `next/font/google` → `--font-display`/`--font-body`/`--font-mono` | ✅ Done | P0 | S | 1.1 |
| 1.3 | `globals.css` Tailwind v4 `@theme` — mirror every token | ✅ Done | P0 | M | 1.1, 1.2 |
| 1.4 | Global effects layer (keyframes · noise · base · reduced-motion) | ✅ Done | P0 | S | 1.3 |
| 1.5 | `lib/cn.ts` helper (clsx + tailwind-merge) + `lib/` structure | ✅ Done | P1 | S | 1.1 |
| 1.6 | `/dev/tokens` verification page + boot/gates verification | ✅ Done | P0 | M | 1.2, 1.3, 1.4, 1.5 |

---

## Tasks

### 1.1 — Scaffold `apps/landing` (Next 16 App Router)

> **Status**: ✅ Done · **Priority**: P0 · **Size**: M · **Depends on**: P0 done · **Agent**: `bymax-quality:architect`

**Description.** Create the `apps/landing` Next.js 16 (App Router, React 19) application inside the existing monorepo,
with TypeScript 5.9 strict extending the root `tsconfig.base.json`, Tailwind v4 wired purely via CSS (no
`tailwind.config.js`), the `@/*` path alias, a minimal App Router shell, and a `package.json` named `@bymax/landing`
with `dev`/`build`/`lint`/`type-check` scripts. Wire the app into the Turbo pipeline so root `turbo run …` picks it up.

**Acceptance criteria.**

- [x] `apps/landing/package.json` exists, `"name": "@bymax/landing"`, `"private": true`, with scripts:
      `dev` (`next dev`), `build` (`next build`), `lint` (`next lint` or root ESLint over `src`), `type-check`
      (`tsc --noEmit`). Next/React/React-DOM pinned (Next `16.x`, React `19.x`) honoring the repo 7-day rule.
- [x] `apps/landing/tsconfig.json` **extends** `../../tsconfig.base.json`, keeps `strict: true`,
      `moduleResolution: "bundler"`, defines `paths: { "@/*": ["./src/*"] }`, and includes `next-env.d.ts` + `src`.
- [x] `apps/landing/next.config.ts` exists (typed `NextConfig`), minimal/clean (no deprecated options).
- [x] Tailwind v4 is active **via `@import 'tailwindcss'` in `globals.css`** + the PostCSS plugin
      (`@tailwindcss/postcss` in `postcss.config.mjs`). **No `tailwind.config.js`/`.ts` file exists.**
- [x] Minimal App Router shell present: `src/app/layout.tsx` (root `<html lang="pt-BR">`/`<body>`, imports
      `./globals.css`) and `src/app/page.tsx` (placeholder). `src/app/globals.css` exists with at least
      `@import 'tailwindcss';` (tokens land in 1.3).
- [x] `apps/landing` is part of the workspace and Turbo pipeline: `pnpm --filter @bymax/landing dev` boots;
      `turbo run type-check lint build --filter @bymax/landing` runs (it may be trivially green at this point).
- [x] **Universal gates** pass (see README): `turbo run type-check` (0 errors), `turbo run lint`
      (0 errors / 0 new warnings on touched files), `pnpm --filter @bymax/landing build` succeeds; manual check below.

**Files to create / modify.**

- ✚ `apps/landing/package.json`
- ✚ `apps/landing/tsconfig.json`
- ✚ `apps/landing/next.config.ts`
- ✚ `apps/landing/postcss.config.mjs`
- ✚ `apps/landing/next-env.d.ts` _(generated by Next on first build; commit it)_
- ✚ `apps/landing/src/app/layout.tsx`
- ✚ `apps/landing/src/app/page.tsx`
- ✚ `apps/landing/src/app/globals.css` _(stub: `@import 'tailwindcss';` — fully populated in 1.3/1.4)_
- ✎ `turbo.json` _(only if P0's pipeline needs an `apps/landing`-specific output/glob; prefer the existing generic pipeline)_
- ✎ `pnpm-workspace.yaml` _(only if `apps/*` is not already globbed — it should be from P0)_

**Agent prompt (EN).**

```
ROLE: senior Next.js + monorepo (Turborepo) engineer on the Bymax Bio landing.
PROJECT: Bymax Bio — privacy-first injectable-protocol tracker; marketing landing.
  STACK: Next 16 App Router · React 19 · TS 5.9 strict · Tailwind v4 (@theme) · pnpm + Turborepo · native CSS only.
CURRENT PHASE: 1 (landing-scaffold-and-tokens) — Task 1.1 of 6 (FIRST).
PRECONDITIONS:
  - P0 done: pnpm + Turborepo monorepo with root tsconfig.base.json, eslint.config.mjs, .prettierrc, turbo.json
    (pipeline build/lint/type-check/dev, dependsOn ['^build']), pnpm-workspace.yaml globbing apps/* + packages/*.
  - `apps/` is empty. `pnpm install` and `turbo run lint type-check build` are green on the empty workspace.
REQUIRED READING (only these, only these sections — token economy):
  - docs/tasks/README.md → "Global constraints" + "Canonical Agent prompt sections" + "Self-update protocol".
  - docs/landing/STACK.md → the Tailwind-v4 "@theme" mapping section (the `@import 'tailwindcss'` example) and the
    "Performance targets" note that Next self-hosts fonts. (Treat STACK's motion/lenis lists as SUPERSEDED — do NOT add them.)
  - Root tsconfig.base.json, eslint.config.mjs, turbo.json, pnpm-workspace.yaml (read to extend, not to duplicate).
TASK: Create apps/landing as a Next 16 App Router + React 19 + TS-strict app, Tailwind v4 via CSS (no tailwind.config),
  @/* alias, minimal shell, package name @bymax/landing, wired into the Turbo pipeline.
DELIVERABLES (exact paths; small skeletons only):
  1. apps/landing/package.json — name "@bymax/landing", private, type "module" optional; deps: next@16.x, react@19.x,
     react-dom@19.x; devDeps: typescript@~5.9, @types/react, @types/react-dom, @types/node, tailwindcss@4.x,
     @tailwindcss/postcss@4.x. Scripts:
       "dev": "next dev", "build": "next build",
       "lint": "next lint",            // or "eslint src --max-warnings 0" if the repo standard is flat-config-at-root
       "type-check": "tsc --noEmit"
     PIN versions honoring the 7-day rule (npm view <pkg> time.modified). Do NOT add motion/lenis/lucide here.
  2. apps/landing/tsconfig.json — extends "../../tsconfig.base.json"; compilerOptions: { strict true (inherited),
     moduleResolution "bundler", jsx "preserve", plugins [{ "name": "next" }], paths { "@/*": ["./src/*"] } };
     include ["next-env.d.ts", "**/*.ts", "**/*.tsx", ".next/types/**/*.ts"]; exclude ["node_modules"].
  3. apps/landing/next.config.ts — `import type { NextConfig } from 'next'; const nextConfig: NextConfig = {};
     export default nextConfig;` (keep minimal; no deprecated flags).
  4. apps/landing/postcss.config.mjs — `export default { plugins: { '@tailwindcss/postcss': {} } };`
  5. apps/landing/src/app/globals.css — STUB for now: first line `@import 'tailwindcss';` (tokens + effects added in 1.3/1.4).
  6. apps/landing/src/app/layout.tsx — Server Component root layout: <html lang="pt-BR"><body>{children}</body></html>,
     `import './globals.css'`. Minimal `export const metadata: Metadata = { title: 'Bymax Bio', description: '…' }`.
     (Fonts are wired in 1.2 — leave a clear TODO comment, do NOT add a Google <link>.)
  7. apps/landing/src/app/page.tsx — trivial placeholder (e.g. returns a single <main> with the brand name). Server Component.
  8. apps/landing/next-env.d.ts — let `next build`/`next dev` generate it, then commit it.
  9. Turbo wiring: confirm pnpm-workspace.yaml already globs apps/* (from P0). If turbo.json needs per-app outputs
     (e.g. `.next/**` in the build task's `outputs`), add them generically (apply to all apps), NOT a one-off.
CONSTRAINTS:
  - Global constraints (README) apply. Tailwind v4 @theme only — create NO tailwind.config.js/.ts.
  - Do NOT scaffold via `create-next-app` into a fresh dir then copy — author the files directly so they fit the
    existing root configs (shared ESLint/Prettier/tsconfig). No per-package eslint/prettier duplication.
  - SSG / Server Components by default. No 'use client' anywhere in this task.
  - Zero suppression. English comments. JSDoc on any export (e.g. metadata is fine without; document next.config if non-trivial).
VERIFICATION:
  - `pnpm install` (root) succeeds; `pnpm --filter @bymax/landing dev` boots and serves the placeholder at localhost:3000.
  - `turbo run type-check lint build --filter @bymax/landing` → all green; `pnpm --filter @bymax/landing build` succeeds.
  - Manual: open the dev server, confirm the placeholder renders on the dark default (will be unstyled until 1.3/1.4 —
    that's expected). Confirm NO request to fonts.googleapis.com in the Network tab.
  - Hand off to `bymax-quality:architect` review (scaffold/pipeline correctness) before marking ✅.
COMPLETION PROTOCOL (README → "Self-update protocol", in order):
  1. Set this task's Status → ✅ Done; tick its acceptance checkboxes.
  2. Update the 1.1 row in the Task index table.
  3. Bump the phase Progress counter (n/6) + Last updated date in the header.
  4. Update the P1 row in docs/plans/landing-page-plan.md (status/progress/date); recompute Overall progress %.
  5. Append a Completion log line at the bottom of this file.
  6. Commit ONLY if the user asked: `feat(landing): scaffold apps/landing Next 16 app (P1.1)`.
```

---

### 1.2 — Fonts via `next/font/google` (Instrument Serif · DM Sans · JetBrains Mono)

> **Status**: ✅ Done · **Priority**: P0 · **Size**: S · **Depends on**: 1.1 · **Agent**: `general-purpose`

**Description.** Self-host the three brand fonts with `next/font/google`, replacing the preview's Google-Fonts CDN
`<link>`. Expose each family as a CSS variable consumed by the `@theme` tokens in 1.3: Instrument Serif →
`--font-display`, DM Sans → `--font-body`, JetBrains Mono → `--font-mono`. Wire the variable classNames onto the
`<html>`/`<body>` in the root layout. Zero CLS, zero Google CDN request at runtime.

**Acceptance criteria.**

- [x] A `src/app/fonts.ts` (or inline in `layout.tsx`) configures three `next/font/google` loaders with the **exact
      weights from the preview** (`Bymax Bio Landing.html` L15): Instrument Serif 400 (incl. italic `ital@0;1`),
      DM Sans 400/500/600/700, JetBrains Mono 400/500/600. Each loader sets `variable`:
      `--font-display` / `--font-body` / `--font-mono`, `display: 'swap'`, and an appropriate `subsets` (`['latin']`)
      and `fallback` chain matching DESIGN.md (serif → New York/Georgia; sans → -apple-system; mono → SF Mono/Menlo).
- [x] The three `.variable` classNames are applied to `<html>` (or `<body>`) in `layout.tsx` so the CSS variables are
      in scope for `globals.css`.
- [x] **No Google Fonts `<link>` / `preconnect` ships** — the preview's `<link href="https://fonts.googleapis.com/…">`
      is gone; fonts are self-hosted by Next.
- [x] In the browser Network tab there are **no requests to `fonts.googleapis.com` or `fonts.gstatic.com`**; font files
      are served from the app origin (`/_next/static/media/…`).
- [x] No layout shift on load attributable to fonts (CLS contribution ~0; `display: swap` + self-host).
- [x] **Universal gates** pass; manual check below.

**Files to create / modify.**

- ✚ `apps/landing/src/app/fonts.ts` _(or fold into `layout.tsx` — keep one canonical location)_
- ✎ `apps/landing/src/app/layout.tsx` _(apply the three `variable` classNames; remove any temp font TODO)_

**Agent prompt (EN).**

```
ROLE: senior Next.js (App Router) + web-typography engineer on the Bymax Bio landing.
PROJECT: Bymax Bio — privacy-first injectable-protocol tracker; marketing landing.
  STACK: Next 16 App Router · React 19 · TS 5.9 strict · Tailwind v4 (@theme) · native CSS only.
CURRENT PHASE: 1 (landing-scaffold-and-tokens) — Task 1.2 of 6 (MIDDLE).
PRECONDITIONS: 1.1 done — apps/landing boots; layout.tsx + globals.css (stub) exist; no fonts wired yet.
REQUIRED READING (only these sections):
  - docs/landing/preview/Bymax Bio Landing.html → the <head> font <link> (line 15) — the EXACT families + weights:
      Instrument Serif (ital@0;1 → 400 upright + 400 italic),
      DM Sans (opsz,wght 9..40 at 400;500;600;700),
      JetBrains Mono (wght 400;500;600).
  - docs/landing/DESIGN.md → § Typography → "Font Family" + "Note on Font Substitutes" (the fallback chains).
  - docs/landing/STACK.md → the note that next/font/google self-hosts fonts (Performance targets / Next optimizations).
TASK: Load Instrument Serif + DM Sans + JetBrains Mono via next/font/google, expose as CSS vars
  --font-display / --font-body / --font-mono, and apply them on the root layout. Delete any Google CDN <link>.
DELIVERABLES (exact paths; skeletons only):
  1. apps/landing/src/app/fonts.ts — three loaders, e.g.:
       import { Instrument_Serif, DM_Sans, JetBrains_Mono } from 'next/font/google'
       export const display = Instrument_Serif({
         subsets: ['latin'], weight: ['400'], style: ['normal', 'italic'],
         display: 'swap', variable: '--font-display',
         fallback: ['New York', 'Georgia', 'serif'],
       })
       export const body = DM_Sans({
         subsets: ['latin'], weight: ['400','500','600','700'],
         display: 'swap', variable: '--font-body',
         fallback: ['-apple-system','BlinkMacSystemFont','sans-serif'],
       })
       export const mono = JetBrains_Mono({
         subsets: ['latin'], weight: ['400','500','600'],
         display: 'swap', variable: '--font-mono',
         fallback: ['SF Mono','Menlo','Monaco','Consolas','monospace'],
       })
     JSDoc each export (which DESIGN.md tier it powers + which @theme var it feeds).
  2. apps/landing/src/app/layout.tsx — import the three loaders; set
       <html lang="pt-BR" className={`${display.variable} ${body.variable} ${mono.variable}`}>
     (or apply on <body>). Ensure NO <link rel="preconnect"> / Google <link> remains.
CONSTRAINTS:
  - The @theme tokens in 1.3 will read these exact var NAMES (--font-display/-body/-mono) — do NOT rename them; they
    must match docs/landing/preview/landing.css :root (lines 34–36) family intent.
  - Weights/styles must match the preview link exactly (no extra weights — keep the bundle lean; Instrument Serif italic
    IS needed because the preview uses `.serif-em { font-style: italic }`).
  - No animation libs. SSG / Server Component layout. Zero suppression. English comments + JSDoc.
VERIFICATION:
  - `turbo run type-check lint build --filter @bymax/landing` green.
  - Manual (dev server): DevTools → Network, hard reload → confirm ZERO requests to fonts.googleapis.com /
    fonts.gstatic.com; font files come from /_next/static/media/*. Performance/Rendering: no font-driven layout shift.
  - Temporarily set `font-family: var(--font-display)` on an element (or wait for /dev/tokens in 1.6) to confirm the var resolves.
COMPLETION PROTOCOL: README "Self-update protocol" steps 1–6 (set ✅, update Task index row 1.2, bump Progress n/6 +
  date, update P1 row in the roadmap + Overall %, append Completion-log line; commit only if asked:
  `feat(landing): self-host brand fonts via next/font (P1.2)`).
```

---

### 1.3 — `globals.css` Tailwind v4 `@theme` (mirror every token)

> **Status**: ✅ Done · **Priority**: P0 · **Size**: M · **Depends on**: 1.1, 1.2 · **Agent**: `bymax-quality:architect`

**Description.** Populate `globals.css` with the Tailwind v4 `@theme` block that mirrors **every** token from
`docs/landing/preview/landing.css :root` (lines 7–46) and `DESIGN.md`, 1:1: the full color palette (brand lime
ladder incl. `primary-faint`; the surface ladder canvas→surface-4; the three hairlines; text inks; semantic
success/warning/danger), the **recurring lime-rgba alpha scale** (the `.05 / .06 / .07 / .08 / .12 / .13 / .15 / .18 /
.2 / .3 / .42 / .68 / .7` alphas that recur across the preview) as named tokens so later phases never inline them, the
spacing scale `xxs→6xl`, the radius scale `xs→pill`, and a z-index scale. This is the single source of truth that every
later phase styles from — **never inline a hex (or raw lime-rgba) outside this block again**.

**Acceptance criteria.**

- [x] `@theme` contains **every** `--color-*` from `landing.css :root`: `primary`, `primary-soft`, `primary-deep`,
      `primary-faint` (`rgba(163,255,60,0.12)`), `on-primary`; `ink`, `ink-strong`, `body`, `mute`, `subtle`;
      `canvas`, `surface-1`, `surface-2`, `surface-3`, `surface-4`; `hairline`, `hairline-strong`, `hairline-tertiary`;
      `success`, `warning`, `danger`. Values match the preview **exactly** (case-insensitive hex OK).
- [x] The **recurring lime-rgba alpha scale** is encoded as named tokens (e.g. `--color-lime-a05 … --color-lime-a70`,
      or an equivalent documented scale) covering at least the alphas the preview actually uses on `rgba(163,255,60,…)`:
      `.05, .06, .07, .08, .12, .13, .15, .18, .2, .3, .42, .68, .7`. A short comment maps each to where it's used
      (spotlight .06, pulse-glow .07, cta glow .08, faint border .12, compare cell .05, heatmap l1 .2 / l2 .42 /
      l3 .68 / l4 = primary, helix drop-shadow .42, dot glow .7, etc.).
- [x] Spacing scale present as `--spacing-*` (or `--space-*` consistent with Tailwind v4 spacing):
      `xxs 2px, xs 4px, sm 8px, md 12px, lg 16px, xl 24px, 2xl 32px, 3xl 48px, 4xl 64px, 5xl 96px, 6xl 128px`,
      plus `--container: 1200px`.
- [x] Radius scale present as `--radius-*`: `xs 4px, sm 6px, md 8px, lg 12px, xl 16px, xxl 24px, pill 9999px`.
- [x] A **z-index scale** is defined as tokens (e.g. `--z-noise: 1`, `--z-spotlight: 0`, `--z-sticky-cta: 90`,
      `--z-nav: 100`, `--z-hud: 5`) covering the layers the preview uses (noise 1, nav 100, sticky-cta 90, hud 5,
      spotlight 0). Names are documented.
- [x] The font tokens reference the 1.2 vars: `--font-display: var(--font-display, 'Instrument Serif', …)` etc., or the
      `@theme` `--font-*` map points at the loader variables so `font-display`/`font-body`/`font-mono` utilities work.
- [x] Tailwind utilities generated from the tokens resolve (e.g. `bg-canvas`, `text-ink`, `border-hairline`,
      `rounded-lg`, `p-3xl`, `font-display`) — proven by 1.6's `/dev/tokens` page.
- [x] **No hex / raw lime-rgba appears anywhere in the codebase outside this `@theme` block** (grep-clean).
- [x] **Universal gates** pass; manual check below.

**Files to create / modify.**

- ✎ `apps/landing/src/app/globals.css` _(add the full `@theme { … }` block after `@import 'tailwindcss';`)_

**Agent prompt (EN).**

```
ROLE: senior design-tokens + Tailwind v4 engineer on the Bymax Bio landing.
PROJECT: Bymax Bio — privacy-first injectable-protocol tracker; marketing landing.
  STACK: Next 16 · React 19 · TS 5.9 strict · Tailwind v4 (@theme, no tailwind.config) · native CSS only.
CURRENT PHASE: 1 (landing-scaffold-and-tokens) — Task 1.3 of 6 (MIDDLE).
PRECONDITIONS: 1.1 (app + globals.css stub with `@import 'tailwindcss';`) and 1.2 (font vars --font-display/-body/-mono) done.
REQUIRED READING (only these sections — these ARE the source of truth):
  - docs/landing/preview/landing.css → the `:root { … }` block, lines 7–46 (EVERY --color-*, --font-*, --space-*,
    --radius-*, --container). Port verbatim.
  - docs/landing/preview/landing.css → scan for every `rgba(163,255,60, X)` and `rgba(8,7,13, X)` usage to derive the
    recurring alpha scale (spotlight .06, pulse-glow .07, cta glow .08, primary-faint .12, compare .05, heatmap
    .2/.42/.68, helix shadow .42, dot glow .7, nav bg rgba(8,7,13,.78), sticky-cta/overlay .85).
  - docs/landing/DESIGN.md → § Colors (names + hexes), § Typography (the three families), § Shapes (radius table),
    § Layout → "Spacing System" (the 11 spacing tokens + 1280/1200 container).
  - docs/landing/STACK.md → the @theme example (illustrative ONLY — it is INCOMPLETE; do not treat as the full list).
TASK: Write the Tailwind v4 `@theme` block in globals.css mirroring every DESIGN.md/preview token 1:1, plus a named
  lime-rgba alpha scale and a z-index scale, so no later phase ever inlines a hex or raw rgba.
DELIVERABLES (one file — apps/landing/src/app/globals.css):
  Structure:
    @import 'tailwindcss';
    @theme {
      /* ── Brand & lime ladder ── */
      --color-primary: #A3FF3C; --color-primary-soft: #C6F36B; --color-primary-deep: #6abf20;
      --color-primary-faint: rgba(163,255,60,0.12); --color-on-primary: #08070D;
      /* ── Text on dark ── */
      --color-ink: #F2F2F2; --color-ink-strong: #FFFFFF; --color-body: #BDBDBD; --color-mute: #8B949E; --color-subtle: #62666D;
      /* ── Surface ladder ── */
      --color-canvas: #08070D; --color-surface-1: #131015; --color-surface-2: #1A1820;
      --color-surface-3: #221F28; --color-surface-4: #2A2733;
      /* ── Hairlines ── */
      --color-hairline: #26252E; --color-hairline-strong: #3D3A47; --color-hairline-tertiary: #48454F;
      /* ── Semantic ── */
      --color-success: #27A644; --color-warning: #FFB800; --color-danger: #F87171;
      /* ── Recurring lime alpha scale (token names so we NEVER inline rgba later) ── */
      --color-lime-a05: rgba(163,255,60,0.05);  /* compare .us cell bg */
      --color-lime-a06: rgba(163,255,60,0.06);  /* spotlight cursor */
      --color-lime-a07: rgba(163,255,60,0.07);  /* pulse-glow CTA */
      --color-lime-a08: rgba(163,255,60,0.08);  /* cta-banner radial / phone glow */
      --color-lime-a12: rgba(163,255,60,0.12);  /* == primary-faint (featured border) */
      --color-lime-a13: rgba(163,255,60,0.13);  /* pk band fill */
      --color-lime-a15: rgba(163,255,60,0.15);  /* (reserve — emphasis tints) */
      --color-lime-a18: rgba(163,255,60,0.18);  /* hud border / pk-legend band */
      --color-lime-a20: rgba(163,255,60,0.2);   /* heatmap l1 */
      --color-lime-a30: rgba(163,255,60,0.3);   /* lime-divider glow */
      --color-lime-a42: rgba(163,255,60,0.42);  /* heatmap l2 / helix drop-shadow */
      --color-lime-a68: rgba(163,255,60,0.68);  /* heatmap l3 */
      --color-lime-a70: rgba(163,255,60,0.7);   /* pk-dot glow */
      /* (also include the success tint rgba(39,166,68,.13/.15/.5) and canvas scrims rgba(8,7,13,.78/.85) as tokens
         if you prefer single-source — at minimum name the lime scale above.) */
      /* ── Fonts (consume 1.2 loader vars) ── */
      --font-display: var(--font-display), 'Instrument Serif', 'New York', Georgia, serif;
      --font-body: var(--font-body), 'DM Sans', -apple-system, BlinkMacSystemFont, sans-serif;
      --font-mono: var(--font-mono), 'JetBrains Mono', 'SF Mono', Menlo, Monaco, Consolas, monospace;
      /* NOTE: if self-referencing a var name confuses Tailwind, name the loader vars distinctly in 1.2
         (e.g. --font-display-face) and reference THOSE here. Keep the utility names font-display/-body/-mono. */
      /* ── Spacing (Tailwind v4 spacing tokens) ── */
      --spacing-xxs: 2px; --spacing-xs: 4px; --spacing-sm: 8px; --spacing-md: 12px; --spacing-lg: 16px;
      --spacing-xl: 24px; --spacing-2xl: 32px; --spacing-3xl: 48px; --spacing-4xl: 64px; --spacing-5xl: 96px; --spacing-6xl: 128px;
      --container: 1200px;
      /* ── Radii ── */
      --radius-xs: 4px; --radius-sm: 6px; --radius-md: 8px; --radius-lg: 12px; --radius-xl: 16px; --radius-xxl: 24px; --radius-pill: 9999px;
      /* ── Z-index scale ── */
      --z-spotlight: 0; --z-noise: 1; --z-hud: 5; --z-sticky-cta: 90; --z-nav: 100;
    }
  Rules:
    - Mirror the preview EXACTLY. If a value differs between DESIGN.md and landing.css, the LANDING.CSS value wins
      (it is the pixel/effect source of truth) — note any such difference in a comment.
    - Verify Tailwind v4 token→utility naming (e.g. --color-X → bg-X/text-X/border-X; --spacing-X → p-X/m-X/gap-X;
      --radius-X → rounded-X; --font-X → font-X; custom --z-* may need a thin utility or var() usage — document it).
    - English comments mapping each non-obvious token to where the preview uses it.
CONSTRAINTS:
  - @theme ONLY — no tailwind.config.js. SSG. No libs. Zero suppression. English comments.
  - This file becomes the ONE place hexes/lime-rgba live. After this task, a grep for `#A3FF3C` / `#08070D` /
    `rgba(163, 255, 60` outside globals.css must return nothing.
VERIFICATION:
  - `turbo run type-check lint build --filter @bymax/landing` green.
  - Grep guard: `rg -n "#A3FF3C|#08070D|rgba\(163, ?255, ?60" apps/landing/src --glob '!**/globals.css'` → no matches.
  - Manual: utilities resolve (bg-canvas, text-ink, border-hairline, rounded-lg, p-3xl, font-display) — verified fully by /dev/tokens in 1.6.
  - Hand off to `bymax-quality:architect` review (tokens architecture) before ✅.
COMPLETION PROTOCOL: README "Self-update protocol" steps 1–6 (✅; Task-index row 1.3; Progress n/6 + date; roadmap P1
  row + Overall %; Completion-log line; commit only if asked: `feat(landing): @theme design tokens from preview :root (P1.3)`).
```

---

### 1.4 — Global effects layer (keyframes · noise · base · reduced-motion)

> **Status**: ✅ Done · **Priority**: P0 · **Size**: S · **Depends on**: 1.3 · **Agent**: `general-purpose`

**Description.** Port the preview's global effects layer into `globals.css` (after the `@theme` block): the five global
`@keyframes` named in this phase (`pulse-glow`, `live-pulse`, `gentle-float`, `marquee`, `draw`), the `.noise-overlay`
(the full SVG fractal-noise data-URI), the base `html`/`body` rules (canvas background via token,
`scroll-behavior: smooth`, and `scroll-margin-top: 66px` on `[id]` so anchor jumps clear the 66px sticky nav), and the
**complete** `@media (prefers-reduced-motion: reduce)` reset. These must use the 1.3 tokens (no inline hex), except the
noise data-URI which is an opaque SVG string and is copied verbatim.

**Acceptance criteria.**

- [x] The five `@keyframes` are present and identical in behavior to the preview:
      `pulse-glow` (landing.css L124–127), `live-pulse` (L161), `gentle-float` (L244), `marquee` (L297), `draw` (L346).
- [x] `.noise-overlay` is ported with the **exact** SVG `data:image/svg+xml;utf8,…<feTurbulence type='fractalNoise'
      baseFrequency='0.9' numOctaves='2' stitchTiles='stitch'/>…` data-URI (landing.css L485), `position: fixed`,
      `inset: 0`, `pointer-events: none`, `mix-blend-mode: overlay`, `opacity: 0.025`, and `z-index: var(--z-noise)`.
- [x] Base `html`/`body` ported (landing.css L48–65 + L506): `body` uses `background: var(--color-canvas)`,
      `color: var(--color-ink)`, `font-family: var(--font-body)`, `font-size: 16px`, `line-height: 1.55`, antialiasing;
      `html { scroll-behavior: smooth; -webkit-text-size-adjust: 100% }`. The box-sizing reset and base element resets
      (`a`, `button`, `ul`, headings, `img`) may be ported too (they're harmless and match the preview) **or** deferred —
      if ported, keep them token-driven.
- [x] `[id] { scroll-margin-top: 66px }` (or applied on the scroll targets) so in-page anchors clear the 66px sticky nav
      (matches `.pin-sticky { top: 66px }` and the nav height). Document the 66px ties to the nav height.
- [x] The **full** `prefers-reduced-motion: reduce` block from the preview (landing.css L497–505) is ported:
      neutralizes `pulse-glow`/`live-pulse`/`marquee` (and any draw/helix), sets `.reveal` to no-transform/opacity 1,
      `.draw-line` dashoffset 0, `html { scroll-behavior: auto }`, and the global `* { animation-duration: 0.01ms
      !important }` clamp. (Reference `.reveal`/`.draw-line`/`.helix-svg` selectors are forward-declared here even though
      those components arrive in P2–P4 — that's intentional so the reset is complete from day one.)
- [x] No inline hex/raw-rgba added (except the opaque noise SVG string); everything else uses 1.3 tokens.
- [x] **Universal gates** pass; manual check below.

**Files to create / modify.**

- ✎ `apps/landing/src/app/globals.css` _(append the effects layer after the `@theme` block from 1.3)_

**Agent prompt (EN).**

```
ROLE: senior CSS / motion-without-libs engineer on the Bymax Bio landing.
PROJECT: Bymax Bio — privacy-first injectable-protocol tracker; marketing landing.
  STACK: Next 16 · React 19 · TS 5.9 strict · Tailwind v4 (@theme) · NATIVE CSS ONLY (no motion/lenis/GSAP).
CURRENT PHASE: 1 (landing-scaffold-and-tokens) — Task 1.4 of 6 (MIDDLE).
PRECONDITIONS: 1.3 done — globals.css has the full @theme token block (colors incl. lime alpha scale, fonts, spacing,
  radii, z-index). Build is green.
REQUIRED READING (only these line ranges of docs/landing/preview/landing.css):
  - @keyframes: pulse-glow (124–127), live-pulse (161), gentle-float (244), marquee (297), draw (346).
  - .noise-overlay (485) — copy the SVG data-URI VERBATIM (it's an opaque string).
  - base html/body + resets (48–65) and `html { scroll-behavior: smooth }` (506).
  - @media (prefers-reduced-motion: reduce) block (497–505) — port in FULL.
  Also note: .nav height is 66px and .pin-sticky uses `top: 66px` → the anchor scroll-offset is 66px.
TASK: Append the global effects layer to globals.css (after the @theme block): the 5 keyframes, .noise-overlay,
  base html/body (smooth scroll + scroll-margin-top:66px on [id]), and the full reduced-motion reset — all token-driven.
DELIVERABLES (apps/landing/src/app/globals.css — appended after @theme):
  /* ── Base ── */
  *, *::before, *::after { box-sizing: border-box; }
  html { -webkit-text-size-adjust: 100%; scroll-behavior: smooth; }
  body { margin: 0; background: var(--color-canvas); color: var(--color-ink);
         font-family: var(--font-body); font-size: 16px; line-height: 1.55;
         -webkit-font-smoothing: antialiased; -moz-osx-font-smoothing: grayscale; }
  [id] { scroll-margin-top: 66px; } /* clears the 66px sticky nav (matches .nav height / .pin-sticky top) */
  /* (optional but matches preview: img/a/button/ul/h1-4 resets — keep token-driven if included) */

  /* ── Keyframes (ported 1:1 from preview) ── */
  @keyframes pulse-glow { 0%,100% { box-shadow: 0 0 0 0 var(--color-lime-a07-ring, rgba(163,255,60,0)); }
                          50% { box-shadow: 0 0 0 8px var(--color-lime-a07); } }
  @keyframes live-pulse { 0%,100% { opacity: 0.45; } 50% { opacity: 1; } }
  @keyframes gentle-float { 0%,100% { transform: translateY(0); } 50% { transform: translateY(-14px); } }
  @keyframes marquee { from { transform: translateX(0); } to { transform: translateX(-50%); } }
  @keyframes draw { to { stroke-dashoffset: 0; } }
  /* NOTE: pulse-glow's 0% uses a fully-transparent lime; express via token (e.g. --color-lime-a00) or keep the
     rgba(163,255,60,0) literal — that single zero-alpha is acceptable as it carries no color. Prefer a token if 1.3 added one. */

  /* ── Noise overlay (opaque SVG string copied verbatim from preview L485) ── */
  .noise-overlay { position: fixed; inset: 0; pointer-events: none; z-index: var(--z-noise);
    mix-blend-mode: overlay; opacity: 0.025;
    background-image: url("data:image/svg+xml;utf8,<svg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' stitchTiles='stitch'/></filter><rect width='100%25' height='100%25' filter='url(%23n)'/></svg>"); }

  /* ── Reduced motion (full reset, ported from preview L497–505) ── */
  @media (prefers-reduced-motion: reduce) {
    .btn-primary, .live-card::before, .marquee-track { animation: none !important; }
    .reveal { opacity: 1; transform: none; transition: none; }
    .helix-svg path { stroke-dashoffset: 0; animation: none; }
    .helix-svg .rung { opacity: 0.7; }
    .draw-line { stroke-dashoffset: 0 !important; }
    html { scroll-behavior: auto; }
    * { animation-duration: 0.01ms !important; }
  }
CONSTRAINTS:
  - Use 1.3 tokens for every color/alpha (lime scale, canvas, ink, hairline). The ONLY literal allowed is the noise
    SVG data-URI (opaque) and, if no zero-alpha token exists, the single rgba(163,255,60,0) in pulse-glow's 0% frame.
  - Native CSS only. SSG. Zero suppression. English comments (explain the 66px offset + that .reveal/.draw-line/.helix
    selectors are forward-declared for P2–P4).
  - Do NOT add .noise-overlay to any layout yet beyond what 1.6/P3 needs — the class just needs to EXIST and be correct.
    (You MAY add the <div class="noise-overlay" aria-hidden="true"> to layout.tsx if you want it visible now; optional.)
VERIFICATION:
  - `turbo run type-check lint build --filter @bymax/landing` green.
  - Manual: in the browser, an element with `animation: pulse-glow 4s …` pulses; toggle OS "Reduce motion" (or DevTools
    Rendering → Emulate prefers-reduced-motion: reduce) → animations stop, smooth-scroll becomes auto. If you mounted
    the noise div, a faint film grain is visible over the canvas.
  - Anchor check: a link to `#foo` lands with ~66px clearance above the target (no nav overlap).
COMPLETION PROTOCOL: README "Self-update protocol" steps 1–6 (✅; Task-index row 1.4; Progress n/6 + date; roadmap P1
  row + Overall %; Completion-log line; commit only if asked: `feat(landing): global keyframes + noise + reduced-motion (P1.4)`).
```

---

### 1.5 — `lib/cn.ts` helper (clsx + tailwind-merge) + `lib/` structure

> **Status**: ✅ Done · **Priority**: P1 · **Size**: S · **Depends on**: 1.1 · **Agent**: `general-purpose` (review: `bymax-quality:typescript-reviewer`)

**Description.** Add the `cn()` class-merging helper (`clsx` for conditional composition + `tailwind-merge` to resolve
Tailwind class conflicts) and establish the `apps/landing/src/lib/` structure that later phases import from via the
`@/*` alias. `cn()` is the single class-composition utility used by every primitive in P2+. **This task also stands up
the repo's unit-test runner** so later phases' required tests have somewhere to run: install & configure **Vitest** (a
`vitest.config.ts` + a `"test"` script in `apps/landing/package.json`) and add a `test` task to the root `turbo.json`
pipeline, then write the `cn()` unit test against that runner. (Today no phase wires a runner — this closes that
circular gap from P1.)

**Acceptance criteria.**

- [x] `clsx` and `tailwind-merge` are added to `apps/landing/package.json` (pinned, 7-day rule honored).
- [x] `src/lib/cn.ts` exports `cn(...inputs: ClassValue[]): string` = `twMerge(clsx(inputs))`, typed with `clsx`'s
      `ClassValue`, JSDoc'd (purpose + a usage example), and importable as `import { cn } from '@/lib/cn'`.
- [x] The generic signature accepts everything `clsx` accepts (strings, arrays, objects, conditionals,
      `false`/`null`/`undefined`) and returns a conflict-resolved string (`cn('px-2', 'px-4')` → `'px-4'`).
- [x] A `bymax-quality:typescript-reviewer` pass confirms the `ClassValue` typing/generics are correct (no `any`, no
      loosened return type).
- [x] **Vitest is installed & configured**: `vitest` (+ any needed config dep) is a pinned devDependency of
      `apps/landing` (7-day rule), a `vitest.config.ts` exists, and `apps/landing/package.json` has a `"test": "vitest run"`
      script. A `test` task is added to the root `turbo.json` pipeline (no `dependsOn: ['^build']` needed for tests).
- [x] A logic-bearing unit test covers `cn()` (conditional truthiness + Tailwind conflict resolution) and **`turbo run test`
      runs and the cn() spec passes** (this is now the canonical runner later phases reuse for their required tests).
- [x] **Universal gates** pass; manual check below.

**Files to create / modify.**

- ✚ `apps/landing/src/lib/cn.ts`
- ✚ `apps/landing/src/lib/cn.test.ts` _(the cn() spec — runs under the Vitest runner stood up by this task)_
- ✚ `apps/landing/vitest.config.ts` _(Vitest config for the landing app)_
- ✎ `apps/landing/package.json` _(add `clsx`, `tailwind-merge`, `vitest` devDep + a `"test": "vitest run"` script)_
- ✎ `turbo.json` _(add a `test` task to the pipeline)_

**Agent prompt (EN).**

```
ROLE: senior TypeScript engineer on the Bymax Bio landing.
PROJECT: Bymax Bio — privacy-first injectable-protocol tracker; marketing landing.
  STACK: Next 16 · React 19 · TS 5.9 strict · Tailwind v4 (@theme) · native CSS only.
CURRENT PHASE: 1 (landing-scaffold-and-tokens) — Task 1.5 of 6 (MIDDLE).
PRECONDITIONS: 1.1 done — apps/landing exists with @/* → ./src/* alias and TS strict.
REQUIRED READING (only these):
  - docs/tasks/README.md → "Global constraints" (banned deps list keeps clsx + tailwind-merge; everything else minimized).
  - docs/plans/landing-page-plan.md → Decision 2 ("keep clsx + tailwind-merge; native only").
TASK: Implement the cn() class-merge helper (clsx + tailwind-merge) and the src/lib/ structure that P2+ imports via @/lib/cn,
  AND stand up the repo's Vitest unit-test runner (config + "test" script + a `test` task in the root turbo.json) so later
  phases' required tests have a runner — then write the cn() spec against it. (Today no phase wires a runner; this closes
  that circular gap from P1.)
DELIVERABLES (exact paths; skeletons only):
  1. apps/landing/package.json — add deps: clsx@2.x, tailwind-merge@3.x (pin, honor 7-day rule). Add devDep vitest@<latest 7-day-old>
     (+ any minimal config dep it needs) and a script "test": "vitest run". Do NOT add anything else.
  2. apps/landing/src/lib/cn.ts:
       import { clsx, type ClassValue } from 'clsx'
       import { twMerge } from 'tailwind-merge'
       /**
        * Compose conditional class names (clsx) and resolve Tailwind conflicts (tailwind-merge).
        * Last conflicting utility wins, e.g. cn('px-2','px-4') === 'px-4'.
        * @example cn('btn', isPrimary && 'btn-primary', className)
        */
       export function cn(...inputs: ClassValue[]): string {
         return twMerge(clsx(inputs))
       }
  3. apps/landing/vitest.config.ts — minimal Vitest config for the landing app (e.g. `import { defineConfig } from 'vitest/config'`
     with the `@/*` → `./src/*` alias mirrored so specs can import via the alias; a Node test environment is fine for cn()).
  4. turbo.json — add a `test` task to the pipeline (a plain task; tests need no `dependsOn: ['^build']`) so `turbo run test`
     discovers the app's `test` script. Keep the rest of the pipeline unchanged.
  5. apps/landing/src/lib/cn.test.ts — assert (this is the canonical runner later phases reuse):
       - conditional truthiness: cn('a', false && 'b', undefined, ['c', { d: true, e: false }]) === 'a c d'
       - Tailwind conflict: cn('px-2','px-4') === 'px-4'; cn('text-ink','text-body') === 'text-body'
CONSTRAINTS:
  - Use clsx's exported ClassValue type — do NOT hand-roll a union or use any. Return type is string.
  - Keep cn.ts tiny and pure (no side effects, no React import). English comments + JSDoc.
  - Vitest is the repo's standard runner from here on — wire it once (config + script + turbo `test` task); later phases
    add specs, not a second runner. Pin vitest honoring the 7-day rule.
  - Zero suppression. SSG-safe (no 'use client').
VERIFICATION:
  - `turbo run type-check lint build --filter @bymax/landing` green.
  - `turbo run test` runs and the cn() spec passes (conditional-truthiness + Tailwind-conflict cases).
  - Hand off to `bymax-quality:typescript-reviewer` to confirm ClassValue/generics correctness (no any, exact return type).
COMPLETION PROTOCOL: README "Self-update protocol" steps 1–6 (✅; Task-index row 1.5; Progress n/6 + date; roadmap P1
  row + Overall %; Completion-log line; commit only if asked: `feat(landing): cn() helper + Vitest runner + turbo test task (P1.5)`).
```

---

### 1.6 — `/dev/tokens` verification page + boot/gates verification

> **Status**: ✅ Done · **Priority**: P0 · **Size**: M · **Depends on**: 1.2, 1.3, 1.4, 1.5 · **Agent**: `general-purpose`

**Description.** Build a throwaway, internal `/dev/tokens` page that visually proves the token system resolves: a
swatch grid for every color token, a type-scale specimen for each display/heading/body/eyebrow/mono tier (using the
self-hosted fonts), and a radii row. Then run the phase's closing verification: the app boots, fonts are self-hosted
(no Google CDN), tokens render on the lime-on-canvas system, reduced-motion neutralizes animation, and
`turbo run --filter @bymax/landing type-check lint build` is green. This page is the phase's Definition-of-Done proof.

**Acceptance criteria.**

- [x] `src/app/dev/tokens/page.tsx` is a **Server Component** rendering three sections:
      (a) **Color swatches** — one chip per `@theme` color token (lime ladder incl. `primary-faint`, surface ladder,
      hairlines, text inks, semantic, **and the lime-alpha scale a05→a70**), each chip labeled with the token name and
      using the Tailwind utility (`bg-…`/`border-…`) — not an inline hex.
      (b) **Type scale** — a specimen line for `display-xxl/xl/lg/md`, `headline`, `card-title`, `subhead`, `body-lg/
      body/body-sm`, `caption`, `eyebrow`, `mono`, `mono-counter`, each in the correct family (`font-display`/`-body`/
      `-mono`) so the three self-hosted fonts are visibly exercised.
      (c) **Radii** — a box per radius token `xs→pill` using `rounded-…`.
- [x] The page uses `cn()` from `@/lib/cn` at least once (smoke-proves the helper + alias).
- [x] The page imports/derives values **from the tokens only** — no hardcoded hex in the page; chips/labels are driven
      by the token utility classes (a small typed array of token names is fine; the colors come from CSS).
- [x] Visiting `/dev/tokens` in dev shows: lime `#A3FF3C` chips on the `#08070D` canvas, the surface ladder visibly
      stepping canvas→surface-4, Instrument Serif on the display tiers, JetBrains Mono on the eyebrow/mono tiers — i.e.
      it **matches the preview's token intent**.
- [x] Boot/gates verification recorded in the Completion log:
      `pnpm --filter @bymax/landing dev` boots; DevTools Network shows **no** `fonts.googleapis.com`/`fonts.gstatic.com`
      requests; toggling reduced-motion neutralizes the `pulse-glow` demo; `turbo run --filter @bymax/landing
      type-check lint build` is green.
- [x] The page is clearly marked internal/throwaway (a comment + ideally `export const metadata = { robots: { index:
      false } }` or equivalent) so it never ships indexed.
- [x] **Universal gates** pass; manual check below (this task's manual check IS the phase DoD).

**Files to create / modify.**

- ✚ `apps/landing/src/app/dev/tokens/page.tsx`
- ✚ `apps/landing/src/app/dev/tokens/tokens.data.ts` _(optional: typed arrays of token names for the swatch/type/radii lists)_

**Agent prompt (EN).**

```
ROLE: senior Next.js (App Router) engineer on the Bymax Bio landing.
PROJECT: Bymax Bio — privacy-first injectable-protocol tracker; marketing landing.
  STACK: Next 16 App Router · React 19 · TS 5.9 strict · Tailwind v4 (@theme) · native CSS only.
CURRENT PHASE: 1 (landing-scaffold-and-tokens) — Task 1.6 of 6 (LAST — this is the phase Definition-of-Done proof).
PRECONDITIONS: 1.2 (fonts), 1.3 (@theme tokens), 1.4 (effects layer), 1.5 (cn helper) all done.
REQUIRED READING (only these):
  - docs/landing/DESIGN.md → § Colors (token names) + § Typography (the hierarchy table: the tier names + sizes) +
    § Shapes (radius scale). Use these as the LIST of what to render — values come from the @theme tokens, not hardcoded.
  - apps/landing/src/app/globals.css → the @theme block from 1.3 (to know the exact token/utility names available).
  - apps/landing/src/lib/cn.ts → import cn for the smoke usage.
TASK: Build an internal /dev/tokens Server-Component page (color swatches + type scale + radii) proving every token
  resolves with the self-hosted fonts, then run + record the phase's boot/gates verification.
DELIVERABLES (exact paths; skeletons only):
  1. apps/landing/src/app/dev/tokens/page.tsx — default-exported Server Component. Three labeled sections:
     (a) Colors: map a typed list of color-token names → a chip <div className={cn('h-12 w-full rounded-md border border-hairline', bgClass)} />
         + a <span className="font-mono text-mute"> token label. Cover the lime ladder, surfaces, hairlines, inks,
         semantics, AND the lime-alpha scale (bg-lime-a05 … bg-lime-a70).
     (b) Type scale: one row per tier using the matching family + size utility, e.g.
         <p className="font-display text-[110px] leading-none tracking-[-0.035em]">Display XXL</p> … down to
         <p className="font-mono tracking-[2.5px] uppercase">Eyebrow</p> and a 52px font-mono mono-counter.
         (Use the @theme spacing/radius utilities where natural; the point is to EXERCISE font-display/-body/-mono.)
     (c) Radii: map radius-token names → <div className={cn('h-16 w-16 bg-surface-2 border border-hairline', roundedClass)} /> + label.
     Add `export const metadata = { robots: { index: false } }` (or a clear "// INTERNAL — not for production" header) so it never indexes.
     Use cn() from '@/lib/cn' for at least the chip className (smoke-proves helper + @/* alias).
  2. (optional) apps/landing/src/app/dev/tokens/tokens.data.ts — typed `const COLOR_TOKENS = [...] as const`,
     `TYPE_TIERS`, `RADII` arrays so page.tsx stays declarative and < 200 lines.
CONSTRAINTS:
  - NO hardcoded hex in the page — every color/ radius comes from a Tailwind utility backed by a 1.3 token. A typed
    array of token *names* (strings) is fine; the actual colors resolve from CSS.
  - Server Component (no 'use client'). SSG. Zero suppression. English comments. Keep page < 200 lines (extract the
    data file if needed).
  - This page is throwaway/internal — do not link it from any real nav.
VERIFICATION (this is the PHASE Definition-of-Done — perform and RECORD results in the Completion log):
  - `turbo run --filter @bymax/landing type-check lint build` → all green (0 type errors, 0 lint errors/new warnings, build succeeds).
  - `pnpm --filter @bymax/landing dev` → open http://localhost:3000/dev/tokens:
      • lime #A3FF3C chips render on the #08070D canvas; surface ladder visibly steps canvas→surface-4.
      • display tiers render in Instrument Serif; eyebrow/mono tiers in JetBrains Mono; body in DM Sans.
      • radii row shows 4px→pill correctly.
  - DevTools → Network, hard reload: ZERO requests to fonts.googleapis.com / fonts.gstatic.com (fonts from /_next/static/media/*).
  - DevTools → Rendering → "Emulate CSS prefers-reduced-motion: reduce": a pulse-glow demo element stops animating;
    smooth-scroll becomes auto. (Add a tiny demo button with `animation: pulse-glow 4s ease-in-out infinite` to show it.)
  - Confirm the four P1 Definition-of-Done bullets from the roadmap are met (app boots; tokens as utilities; fonts
    self-hosted zero-CLS; lime-on-canvas + reduced-motion).
COMPLETION PROTOCOL: README "Self-update protocol" steps 1–6 (✅; Task-index row 1.6; Progress 6/6 + date; update the
  P1 row in docs/plans/landing-page-plan.md to ✅ Done + recompute Overall %; append the Completion-log line with the
  recorded gate results; commit only if asked: `feat(landing): /dev/tokens proof + P1 verification (P1.6)`).
```

---

## Completion log

> Append-only. One line per task completion: `- <N.x> ✅ YYYY-MM-DD — <one-line summary>`.

- 1.1 ✅ 2026-06-04 — scaffolded apps/landing (Next 16.2.6 App Router, React 19, TS strict extending the base, Tailwind v4 via PostCSS, no tailwind.config); build/type-check/lint green.
- 1.2 ✅ 2026-06-04 — fonts via next/font/google (Instrument Serif 400+italic; DM Sans/JetBrains Mono variable) → --font-display/body/mono on <html>; verified self-hosted, zero Google CDN.
- 1.3 ✅ 2026-06-04 — globals.css Tailwind v4 @theme mirrors landing.css :root 1:1 (colors, fonts, radii) + plain --space-*/--container; review-confirmed token fidelity exact.
- 1.4 ✅ 2026-06-04 — effects layer: 5 keyframes (glow stops tokenized), .noise-overlay (byte-identical), base body/html + smooth scroll, universal prefers-reduced-motion reset.
- 1.5 ✅ 2026-06-04 — lib/cn.ts (clsx + tailwind-merge) + Vitest runner (vitest.config.ts, test/test:coverage scripts, root turbo test task); 6 tests, 100% coverage with enforced thresholds.
- 1.6 ✅ 2026-06-04 — /dev/tokens proof page (noindex + dev-only 404 guard) renders swatches/type/radii/spacing. Boot/gates verified: `next dev` serves / and /dev/tokens (200), build SSG green (4 routes), type-check/lint/format/audit clean, turbo pipeline 4/4.
