# Phase 07 — i18n (pt-BR · en · es)

> **Status**: ✅ Done · **Progress**: 6/6 tasks · **Last updated**: 2026-06-05
> **Roadmap phase**: [`docs/plans/landing-page-plan.md` § P7 — i18n-pt-en-es](../plans/landing-page-plan.md#p7--i18n-pt-en-es)
> **Spec source**: [`docs/landing/preview/`](../landing/preview/) (copy to extract) · [`DESIGN.md`](../landing/DESIGN.md)
> **Format**: see [`docs/tasks/README.md`](./README.md) — follow it to the letter.

---

## Context

**Start state (preconditions).** P0–P5 are ✅ done. The full single-page landing exists at
`apps/landing/src/app/page.tsx` (root layout at `apps/landing/src/app/layout.tsx`), composed from the section
components built in P3–P5 (`apps/landing/src/components/sections/*`) and the primitives in
`apps/landing/src/components/ui/*`. **Every visible UI string is currently a hard-coded literal inside a
component** (Portuguese, copied verbatim from the preview). `next-intl` is **not** installed; there is no
`[locale]` route segment, no `messages/`, no middleware. The nav still shows a **static "PT" badge** (decorative,
no switch logic — that was deferred from P3 to here).

**End state (deliverable).** The landing is **trilingual** — `pt-BR` (default, served at `/`), `en` (`/en`),
`es` (`/es`) — wired with `next-intl@4` following the **bymax.one** pattern exactly. All routes live under
`apps/landing/src/app/[locale]/`, each locale is **statically generated** (SSG via `generateStaticParams`), and
**zero hard-coded UI strings remain** in section components — every one reads from `useTranslations` against
section-namespaced catalogs `messages/{pt-BR,en,es}.json`. **The three legal pages built in P6**
(`privacidade` / `termos` / `aviso-medico`) **also move under `[locale]`** (the `(legal)` group is nested under the
locale segment) and **their copy is translated to en/es** under the `legal` namespace with the same key-parity check. The three catalogs have **100 % identical key sets**
(enforced by a parity script wired into `package.json` and the universal gates). A functional
`LanguageSwitcher` replaces the static "PT" badge and **preserves the current path** when switching. en/es copy
is **curated** (reused from the Bymax Bio app's i18n bundles where wording matches landing copy), **never
machine-translated**.

---

## Rules-of-phase

> Numbered, concrete, code-review-enforceable. Lifted from the roadmap (§ Global conventions, § P7,
> § Decisions 2 & 4) and the bymax.one reference wiring.

1. **Middleware file is `src/proxy.ts`** — Next 16 convention, **not** `middleware.ts`. Its `config.matcher`
   excludes `api`, `_next`, `_vercel`, and any path containing a dot (files): mirror bymax.one exactly.
2. **Locale set is single-sourced in `src/i18n/routing.ts`** via `defineRouting`. No other file may hard-code the
   list `['pt-BR','en','es']` — everything (layout, switcher, parity script, generateStaticParams) derives from
   `routing.locales` / `routing.defaultLocale`.
3. **`localePrefix: 'as-needed'`** — `pt-BR` is served at `/` (no prefix); `/en` and `/es` are prefixed. This is
   non-negotiable (matches bymax.one and the roadmap DoD).
4. **Navigation is typed and centralized** — components do navigation via the helpers exported from
   `@/i18n/routing` (`Link`, `useRouter`, `usePathname`, `redirect` from `createNavigation`). Do **not** import
   `next/link` or `next/navigation` for locale-aware links/redirects.
5. **The next-intl plugin wraps the Next config** via `createNextIntlPlugin('./src/i18n/request.ts')` — the path
   argument must point at the request-config file that actually exists (we standardize on `src/i18n/request.ts`,
   bymax-fitness-ai style, because `routing.ts` already lives in `src/i18n/`). Whatever path the plugin names,
   that file must exist and default-export `getRequestConfig(...)`.
6. **Curated copy per language — no machine translation.** Reuse the **already-curated** en/es wording from
   `bymax-bio-mobile/src/shared/i18n/bundles/{en,es}.json` wherever a landing string has an equivalent
   (disclaimers, taglines, privacy notes, onboarding/feature copy). For landing-only marketing strings with no
   app equivalent, write professional native copy in each language (a human-quality translation), **not** a
   word-for-word MT pass. pt-BR is authored first and is the key-shape authority.
7. **100 % key parity, enforced.** `messages/en.json` and `messages/es.json` must have the **exact same nested
   key set** as `messages/pt-BR.json` — no missing keys, no extra keys, identical structure. A
   `scripts/check-i18n-parity` script enforces this and is part of the universal gates for tasks 7.4–7.6.
8. **SSG per locale.** `generateStaticParams` returns one entry per `routing.locales`; no locale may fall back to
   dynamic/runtime rendering. `setRequestLocale` is called where required so Server Components stay static.
9. **`<html lang>` is per-locale** — the locale layout (or the root layout reading the segment) sets
   `<html lang={locale}>`, following the bymax.one pattern (keep `data-scroll-behavior`, font `variable`s,
   `overflow-x-hidden`, `suppressHydrationWarning`). Exactly one `<html>`/`<body>` pair in the tree.
10. **Tokens & effects unaffected.** This phase touches copy, routing, and the switcher **only**. No token,
    keyframe, layout, image, or animation change — pixel/effect parity with `docs/landing/preview/` must be
    byte-for-byte preserved. A locale switch must not alter layout (allow for natural text-length differences).
11. **Namespacing.** Catalogs are namespaced **one top-level key per landing section**, in page order:
    `nav`, `hero`, `marquee`, `problem`, `nivel`, `register`, `heatmap`, `pdf`, `carousel`, `privacy`,
    `compare`, `pricing`, `faq`, `cta`, `footer`, `legal`. Arrays (e.g. FAQ items, compare rows,
    pricing features) are modeled with `t.raw('…')` or numbered keys — consistently across all three locales.
12. **Files < 500 lines; zero suppression.** No `eslint-disable*`, `@ts-ignore`, `@ts-expect-error`, `as any`
    (use `next-intl`'s typed locale via `routing.locales` membership checks, not casts where avoidable). JSDoc on
    every export; English-only comments.

---

## Reference docs (read only these — token economy)

> Do **not** load whole files or whole reference repos. Read exactly the file + section each task names.

- **THE wiring pattern (copy the shape — see the attribution split below):** `bymax.one` —
  `src/i18n/routing.ts`, `src/proxy.ts`,
  `src/app/[locale]/layout.tsx` (the `generateStaticParams` + `NextIntlClientProvider` + `[locale]` layout shape),
  `src/app/layout.tsx` (the root `<html lang>` / fonts / favicons shape),
  `messages/{pt-BR,en,es}.json` (nested-namespace structure).
  Path: `/Users/maximiliano/Documents/MyApps/bymax.one/`.
  **NOTE on the request config:** bymax.one keeps its request config at the **repo root** `i18n.ts` (wired via
  `createNextIntlPlugin('./i18n.ts')`) — we do **not** adopt that location. Our `src/i18n/request.ts` **layout comes
  from bymax-fitness-ai** (below), so it sits next to `routing.ts` in `src/i18n/`.
- **Reference for the `src/i18n/request.ts` layout (request-config-in-`src/i18n` variant + matcher with an extra
  exclusion):** `bymax-fitness-ai/landing-page` — `src/i18n/routing.ts`, `src/i18n/request.ts`, `src/proxy.ts`.
  Path: `/Users/maximiliano/Documents/MyApps/bymax-fitness-ai/landing-page/`.
  **⚠️ The reference files use `locale as any` — do NOT copy that;** use a typed guard /
  `routing.locales.includes(locale as never)` per the zero-suppression rule (Rule #12).
- **Curated copy source (reuse en/es wording — NOT machine translation):**
  `bymax-bio-mobile/src/shared/i18n/bundles/{pt-BR,en,es}.json` (flat-dotted keys; mine for matching
  disclaimer / tagline / privacy / onboarding / feature wording).
  Path: `/Users/maximiliano/Documents/MyApps/bymax-bio-mobile/src/shared/i18n/bundles/`.
- **Copy to extract:** `docs/landing/preview/Bymax Bio Landing.html` (the section markup + visible strings;
  section ids present: `recursos`, `nivel`, `heatmap`, `privacidade`, `precos`, `faq`, `top`). Legal prose:
  `docs/landing/preview/legal/*.html`.
- **Roadmap:** `docs/plans/landing-page-plan.md` § P7 + § Decisions (items 2 & 4) only.
- **Standard:** `docs/tasks/README.md` (format, Specialist-Agents table, Self-update protocol, universal gates).

---

## Task index

| ID | Task | Status | Priority | Size | Depends on |
|---|---|---|---|---|---|
| 7.1 | Install next-intl + routing + request config + `proxy.ts` + plugin wiring | ✅ | P0 | M | P5 |
| 7.2 | Restructure routes under `app/[locale]/` (SSG + provider + `<html lang>`) | ✅ | P0 | M | 7.1 |
| 7.3 | Extract ALL pt-BR UI copy → `messages/pt-BR.json` + refactor sections to `useTranslations` | ✅ | P0 | L | 7.2 |
| 7.4 | `messages/en.json` + `messages/es.json` (curated) + parity script + `package.json` script | ✅ | P0 | L | 7.3 |
| 7.5 | `LanguageSwitcher` (replace static "PT" badge; preserve path; typed helpers) | ✅ | P1 | M | 7.2, 7.3 |
| 7.6 | Verification — all locales render translated + SSG; switcher; parity; no hard-coded strings | ✅ | P0 | M | 7.3, 7.4, 7.5 |

---

## Tasks

### 7.1 — Install next-intl + routing + request config + middleware + plugin wiring

`Status: ✅ Done · Priority: P0 · Size: M · Depends on: P5 · Agent: bymax-quality:architect`

**Description.** Add the `next-intl@4` foundation to `apps/landing`: install the package, create the single
source-of-truth routing definition, the request config the plugin loads, the `proxy.ts` middleware, and wire the
next-intl plugin into the Next config. **No route restructure and no copy extraction yet** — this task only stands
up the plumbing so 7.2 can move the tree under `[locale]`.

**Acceptance criteria.**
- [x] `next-intl@4` (latest `4.x` ≥7 days old) is a dependency of `apps/landing` (`pnpm --filter @bymax/landing add next-intl`); `pnpm-lock.yaml` updated; `pnpm audit` clean for the add.
- [x] `apps/landing/src/i18n/routing.ts` exports `routing = defineRouting({ locales: ['pt-BR','en','es'], defaultLocale: 'pt-BR', localePrefix: 'as-needed' })` **and** `export const { Link, redirect, usePathname, useRouter } = createNavigation(routing)`.
- [x] `apps/landing/src/i18n/request.ts` default-exports `getRequestConfig(...)` that resolves `requestLocale`, falls back to `routing.defaultLocale` when missing/invalid, and returns `{ locale, messages: (await import(\`../../messages/${locale}.json\`)).default }`.
- [x] `apps/landing/src/proxy.ts` default-exports `createMiddleware(routing)` with `config.matcher` excluding `api`, `_next`, `_vercel`, and dotted files (mirror bymax.one): `['/((?!api|_next|_vercel|.*\\..*).*)', '/(pt-BR|en|es)/:path*']`.
- [x] `apps/landing/next.config.*` wraps the exported config with `createNextIntlPlugin('./src/i18n/request.ts')` (the path matches the file that exists); nothing else in the config changes.
- [x] A throwaway `messages/pt-BR.json` containing `{}` (or a single placeholder namespace) exists so `import` resolves and the app boots — it will be filled in 7.3. (`en.json`/`es.json` likewise stubbed empty so the import map is happy if touched.)
- [x] **Universal gates** pass: `turbo run type-check` (0 errors), `turbo run lint` (0 errors / 0 new warnings on touched files), `pnpm --filter @bymax/landing build` succeeds, `pnpm --filter @bymax/landing dev` boots; reviewed by `bymax-quality:code-reviewer`.

**Files to create / modify.**
- ✚ `apps/landing/src/i18n/routing.ts`
- ✚ `apps/landing/src/i18n/request.ts`
- ✚ `apps/landing/src/proxy.ts`
- ✚ `apps/landing/messages/pt-BR.json` (stub) · ✚ `apps/landing/messages/en.json` (stub) · ✚ `apps/landing/messages/es.json` (stub)
- ✎ `apps/landing/next.config.*` (add the `createNextIntlPlugin` wrapper)
- ✎ `apps/landing/package.json` (`next-intl` dependency) · ✎ `pnpm-lock.yaml`

````text
ROLE: senior frontend/i18n engineer (next-intl) on the Bymax Bio landing.
PROJECT: Bymax Bio landing. STACK: Next 16 · React 19 · next-intl 4 · Tailwind v4.
CURRENT PHASE: 7 (i18n pt-en-es) — Task 7.1 of 6 (FIRST).

PRECONDITIONS:
- P0–P5 done. `apps/landing` is a working Next 16 App Router app; the full landing renders at
  apps/landing/src/app/page.tsx (root layout apps/landing/src/app/layout.tsx). No next-intl yet.

REQUIRED READING (only these files/sections — do NOT load whole repos):
- bymax.one (copy the SHAPE of these — routing/proxy/plugin/[locale]; NOT the request-config LOCATION):
    /Users/maximiliano/Documents/MyApps/bymax.one/src/i18n/routing.ts
    /Users/maximiliano/Documents/MyApps/bymax.one/i18n.ts            (getRequestConfig CONTENT only — note bymax.one
                                                                       keeps this at the repo ROOT; we do NOT — ours lives at src/i18n/request.ts)
    /Users/maximiliano/Documents/MyApps/bymax.one/src/proxy.ts       (matcher)
    /Users/maximiliano/Documents/MyApps/bymax.one/next.config.js      (the createNextIntlPlugin line only)
- bymax-fitness-ai (request-config-lives-in-src/i18n variant — THIS is the request.ts layout we adopt):
    /Users/maximiliano/Documents/MyApps/bymax-fitness-ai/landing-page/src/i18n/request.ts  (relative ../../messages import)
    /Users/maximiliano/Documents/MyApps/bymax-fitness-ai/landing-page/src/proxy.ts
  ⚠️ The fitness-ai reference files use `locale as any` — do NOT copy that; use a typed guard /
     routing.locales.includes(locale as never) per the zero-suppression rule.
- docs/tasks/README.md (universal gates + Self-update protocol).
- docs/plans/landing-page-plan.md § P7 (rules-of-phase) only.

TASK: Stand up the next-intl foundation in apps/landing — install the package, author routing.ts (single source
of truth for locales) + request.ts (getRequestConfig) + proxy.ts (middleware) and wire the plugin into next.config.
Do NOT move routes and do NOT extract copy yet (7.2 / 7.3 do that).

DELIVERABLES (exact paths; small skeletons only — bymax.one is the source of truth for the full content):
1. Install: `pnpm --filter @bymax/landing add next-intl` (pin a 4.x ≥7 days old; run `pnpm audit` after).
2. apps/landing/src/i18n/routing.ts — single-source the locale set:
       import { createNavigation } from 'next-intl/navigation'
       import { defineRouting } from 'next-intl/routing'
       export const routing = defineRouting({
         locales: ['pt-BR', 'en', 'es'],
         defaultLocale: 'pt-BR',
         localePrefix: 'as-needed'
       })
       export const { Link, redirect, usePathname, useRouter } = createNavigation(routing)
3. apps/landing/src/i18n/request.ts — getRequestConfig (note the ../../messages relative path because this file
   sits in src/i18n, not the repo root):
       import { getRequestConfig } from 'next-intl/server'
       import { routing } from './routing'
       export default getRequestConfig(async ({ requestLocale }) => {
         let locale = await requestLocale
         if (!locale || !routing.locales.includes(locale as never)) locale = routing.defaultLocale
         return { locale, messages: (await import(`../../messages/${locale}.json`)).default }
       })
   (Membership check must be type-safe with NO `as any` — prefer `routing.locales.includes(locale as never)` or a
    typed guard; zero suppression.)
4. apps/landing/src/proxy.ts — middleware (Next 16 names it proxy.ts, NOT middleware.ts):
       import createMiddleware from 'next-intl/middleware'
       import { routing } from './i18n/routing'
       export default createMiddleware(routing)
       export const config = { matcher: ['/((?!api|_next|_vercel|.*\\..*).*)', '/(pt-BR|en|es)/:path*'] }
5. apps/landing/next.config.* — wrap the existing exported config:
       const createNextIntlPlugin = require('next-intl/plugin')   // or `import` if the config is ESM/TS
       const withNextIntl = createNextIntlPlugin('./src/i18n/request.ts')
       module.exports = withNextIntl(nextConfig)                  // adapt to the file's existing export style
   The plugin path MUST equal the file you created in step 3.
6. apps/landing/messages/{pt-BR,en,es}.json — create as `{}` (empty object) stubs so the dynamic import resolves
   and the app still boots; 7.3/7.4 fill them.

CONSTRAINTS:
- Global constraints from docs/tasks/README.md (strict TS, no `any`, JSDoc on exports, English comments, files
  <500 lines, zero suppression, no inline hex/styling changes).
- Locale list appears in exactly ONE place (routing.ts). Do not duplicate it.
- localePrefix MUST be 'as-needed'. Do NOT change tokens, layout, components, or images in this task.
- Match the repo's Prettier (singleQuote, no semicolons, no trailing comma, arrowParens avoid).

VERIFICATION:
- `pnpm --filter @bymax/landing exec tsc --noEmit` (or `turbo run type-check`) → 0 errors.
- `turbo run lint` → 0 errors / 0 new warnings on touched files.
- `pnpm --filter @bymax/landing build` → succeeds (the empty messages import resolves).
- Manual: `pnpm --filter @bymax/landing dev`, open `/` → the existing (Portuguese) page still renders unchanged;
  `next-intl` is loaded (no runtime error in console).
- Hand off to bymax-quality:code-reviewer before marking ✅.

COMPLETION PROTOCOL (docs/tasks/README.md → Self-update protocol):
1. Set 7.1 Status → ✅ and tick its acceptance boxes.  2. Update its row in the Task index.
3. Bump header Progress (n/6) + Last updated.  4. Update P7 row + Overall % in docs/plans/landing-page-plan.md.
5. Append a Completion-log line here.  6. Commit ONLY if asked: `feat(landing): scaffold next-intl wiring (P7.1)`.
````

---

### 7.2 — Restructure routes under `app/[locale]/` (SSG + provider + `<html lang>`)

`Status: ✅ Done · Priority: P0 · Size: M · Depends on: 7.1 · Agent: bymax-quality:architect`

**Description.** Move the app tree under a `[locale]` dynamic segment following the bymax.one shape: a thin
**root** `app/layout.tsx` (keeps `<html lang>` + fonts + favicons + global wrappers) and a `app/[locale]/layout.tsx`
that wires `generateStaticParams`, validates the locale (`notFound()` on miss), calls `setRequestLocale`, fetches
messages, and wraps `children` in `NextIntlClientProvider`. The landing page moves to `app/[locale]/page.tsx`.
Each locale must be **statically generated**. **Do not extract copy here** — strings stay hard-coded until 7.3;
this task is purely the routing/provider move.

**Acceptance criteria.**
- [x] `apps/landing/src/app/[locale]/layout.tsx` exists with `export function generateStaticParams()` returning `routing.locales.map(locale => ({ locale }))`; validates `routing.locales.includes(locale)` → `notFound()`; calls `setRequestLocale(locale)`; fetches messages (`getMessages()`); wraps children in `<NextIntlClientProvider>`.
- [x] `apps/landing/src/app/[locale]/page.tsx` is the landing page (moved from `app/page.tsx`); the old `app/page.tsx` is deleted.
- [x] The **P6 `(legal)` route group moves under `[locale]`** (e.g. `app/[locale]/(legal)/{privacidade,termos,aviso-medico}/page.tsx` + its `(legal)/layout.tsx`); `/privacidade` etc. resolve under `pt-BR` (no prefix) and `/en/privacidade`, `/es/privacidade` resolve too. Copy stays Portuguese-literal here (7.3/7.4 translate the `legal` namespace).
- [x] `<html lang={locale}>` is set per the bymax.one pattern (locale-aware), preserving `data-scroll-behavior`, the font `variable` classes, `overflow-x-hidden`, `suppressHydrationWarning`; **exactly one** `<html>`/`<body>` pair remains in the rendered tree.
- [x] `/`, `/en`, `/es` all resolve and render the (still Portuguese-literal) page; `/` serves `pt-BR` with **no** prefix (`localePrefix: 'as-needed'`).
- [x] The build output shows the three locale routes as **static** (`generateStaticParams`); no route is forced dynamic.
- [x] No tokens/layout/components/images changed; pixel parity vs preview preserved.
- [x] **Universal gates** pass (type-check, lint, build); reviewed by `bymax-quality:code-reviewer`.

**Files to create / modify.**
- ✚ `apps/landing/src/app/[locale]/layout.tsx`
- ✚ `apps/landing/src/app/[locale]/page.tsx` (moved)
- ✎ `apps/landing/src/app/layout.tsx` (slim root: `<html lang>` + fonts + favicons; no provider)
- ␡ `apps/landing/src/app/page.tsx` (relocated under `[locale]`)
- ✚/␡ `apps/landing/src/app/[locale]/(legal)/**` (the P6 `(legal)` group — `privacidade`/`termos`/`aviso-medico` + its layout — relocated under `[locale]`; old `app/(legal)/**` deleted)

````text
ROLE: senior Next.js App Router / i18n engineer on the Bymax Bio landing.
PROJECT: Bymax Bio landing. STACK: Next 16 · React 19 · next-intl 4 · Tailwind v4.
CURRENT PHASE: 7 — Task 7.2 of 6 (MIDDLE).

PRECONDITIONS:
- 7.1 done: routing.ts / request.ts / proxy.ts exist; next-intl plugin wired; messages stubs in place.

REQUIRED READING (only these):
- bymax.one (THE pattern, copy the shape):
    /Users/maximiliano/Documents/MyApps/bymax.one/src/app/[locale]/layout.tsx  (generateStaticParams +
        NextIntlClientProvider + locale validation)  — IGNORE its big generateMetadata block (that is P8, not P7).
    /Users/maximiliano/Documents/MyApps/bymax.one/src/app/layout.tsx           (root <html lang> / fonts / favicons)
- apps/landing/src/i18n/routing.ts (yours, from 7.1) for routing.locales / defaultLocale.
- docs/tasks/README.md (gates + Self-update).

TASK: Introduce the [locale] segment. Split the current single layout into (a) a thin root layout that owns
<html lang>+fonts+favicons and (b) a [locale] layout that does generateStaticParams + setRequestLocale +
NextIntlClientProvider. Move page.tsx under [locale]. Keep all copy hard-coded (7.3 extracts it).

DELIVERABLES (exact paths; skeletons only):
1. apps/landing/src/app/[locale]/layout.tsx:
       import { notFound } from 'next/navigation'
       import { NextIntlClientProvider } from 'next-intl'
       import { getMessages, setRequestLocale } from 'next-intl/server'
       import { routing } from '@/i18n/routing'
       export function generateStaticParams() {
         return routing.locales.map(locale => ({ locale }))
       }
       export default async function LocaleLayout({ children, params }: {
         children: React.ReactNode; params: Promise<{ locale: string }>
       }) {
         const { locale } = await params
         if (!routing.locales.includes(locale as never)) notFound()
         setRequestLocale(locale)
         const messages = await getMessages()
         return <NextIntlClientProvider messages={messages}>{children}</NextIntlClientProvider>
       }
   (Set <html lang={locale}> per the bymax.one pattern — either here or by keeping <html> in the root layout and
    passing/reading the locale; whichever keeps EXACTLY ONE <html>/<body> pair. Preserve data-scroll-behavior,
    font variable classes, overflow-x-hidden, suppressHydrationWarning.)
2. apps/landing/src/app/[locale]/page.tsx — move the existing landing page here unchanged (still Portuguese
   literals). Delete apps/landing/src/app/page.tsx. ALSO move the P6 (legal) route group under the locale
   segment: app/[locale]/(legal)/{privacidade,termos,aviso-medico}/page.tsx + (legal)/layout.tsx — unchanged
   (still pt-BR literals; 7.3/7.4 translate the `legal` namespace). Verify /privacidade (pt-BR, no prefix) +
   /en/privacidade + /es/privacidade all resolve. Do NOT hardcode a locale prefix in the legal pages' links.
3. apps/landing/src/app/layout.tsx — slim it to the global shell (fonts via next/font, favicons, body wrappers).
   Do not put NextIntlClientProvider here (it belongs in the [locale] layout, which has access to the locale).

CONSTRAINTS:
- DO NOT extract or translate any copy in this task. DO NOT touch tokens, components, images, keyframes.
- localePrefix stays 'as-needed' (/ = pt-BR). All three locales MUST be static (generateStaticParams).
- Zero suppression; no `as any` (use `as never` in the membership check or a typed guard); JSDoc on exports;
  English comments; files <500 lines.
- Respect repo Prettier (singleQuote, no semicolons, no trailing comma, arrowParens avoid).

VERIFICATION:
- `turbo run type-check` → 0 errors; `turbo run lint` → clean; `pnpm --filter @bymax/landing build` → succeeds.
- Build log: the `[locale]` route is statically generated for pt-BR, en, es (look for ● / SSG markers, no ƒ).
- Manual (`dev`): `/` renders the page (pt-BR, no prefix); `/en` and `/es` render the SAME page (copy still
  Portuguese — expected until 7.3); a bad locale like `/xx` 404s.
- Side-by-side vs docs/landing/preview/: layout/pixels unchanged.
- Hand off to bymax-quality:code-reviewer before ✅.

COMPLETION PROTOCOL: per docs/tasks/README.md (set 7.2 ✅, tick boxes, update Task index, bump Progress/Last
updated, update P7 row + Overall % in the roadmap, append Completion-log line). Commit only if asked:
`refactor(landing): move routes under [locale] with SSG + provider (P7.2)`.
````

---

### 7.3 — Extract ALL pt-BR UI copy → `messages/pt-BR.json` + refactor sections to `useTranslations`

`Status: ✅ Done · Priority: P0 · Size: L · Depends on: 7.2 · Agent: general-purpose`

**Description.** Catalog **every** visible UI string in the landing into `messages/pt-BR.json`, namespaced **one
top-level key per section** in page order, then refactor **every** section component (and the nav/footer) to read
its strings via `useTranslations('<namespace>')` instead of literals. pt-BR is the **key-shape authority** — its
nested structure becomes the contract en/es must match in 7.4. After this task, **no hard-coded UI string remains**
in any landing component. Visual output for `/` must be **identical** to before (same words, now sourced from the
catalog).

**Acceptance criteria.**
- [x] `apps/landing/messages/pt-BR.json` contains the full landing copy, namespaced with these top-level keys in page order: `nav`, `hero`, `marquee`, `problem`, `nivel`, `register`, `heatmap`, `pdf`, `carousel`, `privacy`, `compare`, `pricing`, `faq`, `cta`, `footer`, `legal`.
- [x] Repeated/list content (FAQ Q&A, comparison rows, pricing tiers/feature lists, problem cards, marquee items) is modeled as arrays/objects consumed via `t.raw('…')` or numbered keys — a structure that en/es can mirror exactly.
- [x] Every section component under `apps/landing/src/components/sections/*` (plus nav and footer) uses `useTranslations('<namespace>')`; **zero** Portuguese (or any) UI string literals remain in JSX/`aria-label`/`alt`/`title` of these components. (Visually-hidden a11y strings are translated too.)
- [x] The **three legal pages** (`(legal)/{privacidade,termos,aviso-medico}`, now under `[locale]`) and their shared chrome have their pt-BR copy cataloged under the `legal` namespace (sub-namespaced per page, e.g. `legal.privacy.*` / `legal.terms.*` / `legal.disclaimer.*`) and read via `useTranslations('legal')`; no Portuguese legal-page literal remains in those components. (The pt-BR legal wording stays byte-identical — it is relocated, not reworded.)
- [x] Server components use the server `getTranslations`/`useTranslations` correctly; client islands receive translations within the provider — no "missing message"/context errors at runtime.
- [x] `/` renders **byte-identical visible copy** to the pre-refactor page (same Portuguese wording); a grep for the section headlines finds them in `messages/pt-BR.json`, not in `.tsx`.
- [x] No tokens/layout/effects changed; pixel parity vs preview preserved.
- [x] **Universal gates** pass (type-check, lint, build); any logic-bearing helper touched has tests; reviewed by `bymax-quality:code-reviewer`.

**Files to create / modify.**
- ✚/✎ `apps/landing/messages/pt-BR.json` (full pt-BR catalog — replaces the 7.1 stub)
- ✎ `apps/landing/src/components/sections/*.tsx` (every section → `useTranslations`)
- ✎ `apps/landing/src/components/Nav*.tsx` · `apps/landing/src/components/Footer*.tsx` (nav/footer copy → catalog)
- ✎ any sub-component still holding literal UI strings (helix/HUD captions, sticky-CTA, comparison/pricing rows)

````text
ROLE: senior i18n engineer (next-intl) on the Bymax Bio landing.
PROJECT: Bymax Bio landing. STACK: Next 16 · React 19 · next-intl 4 · Tailwind v4.
CURRENT PHASE: 7 — Task 7.3 of 6 (MIDDLE). This is the largest task in the phase.

PRECONDITIONS:
- 7.2 done: routes under app/[locale]/, NextIntlClientProvider in the [locale] layout, all three locales static.
- All landing copy currently lives as Portuguese literals in section components (from P3–P5).

REQUIRED READING (only these — scope to the section you are extracting):
- docs/landing/preview/Bymax Bio Landing.html — the visible strings to catalog. Section ids present:
  recursos (problem/features), nivel (pharmacokinetic pin), heatmap, privacidade, precos (pricing), faq, top.
  Also covers: nav, hero, marquee, register, pdf, carousel, compare, cta, footer.
- bymax.one/messages/pt-BR.json — the NESTED-namespace structure to imitate (top-level section keys, nested
  objects, arrays for repeated content). Path:
  /Users/maximiliano/Documents/MyApps/bymax.one/messages/pt-BR.json
- The actual section components you are refactoring under apps/landing/src/components/sections/* (read each as
  you touch it — do not load all at once).
- docs/tasks/README.md (gates + Self-update).

TASK: Move EVERY visible landing string into apps/landing/messages/pt-BR.json (namespaced per section, page order)
and refactor every section/nav/footer component to read via useTranslations('<namespace>'). pt-BR is the authority
for the key shape that en/es will mirror in 7.4.

DELIVERABLES:
1. apps/landing/messages/pt-BR.json — full catalog. Top-level namespaces, IN THIS ORDER:
   nav, hero, marquee, problem, nivel, register, heatmap, pdf, carousel, privacy, compare, pricing,
   faq, cta, footer, legal.
   - The `legal` namespace holds the THREE legal pages' copy (now under [locale]): sub-namespace per page, e.g.
     legal.privacy / legal.terms / legal.disclaimer (+ shared legal chrome strings). Catalog every card title +
     body, the head/eyebrow/meta, and the footer links — relocating the verbatim pt-BR legal wording, not rewording it.
   - Scalars for single strings (titles, eyebrows, CTAs, subheads).
   - Arrays/objects for repeated content, e.g.:
         "faq": { "title": "...", "items": [ { "q": "...", "a": "..." }, ... ] }
         "compare": { "title": "...", "columns": {...}, "rows": [ { "label": "...", "bymax": true, "others": false }, ... ] }
         "pricing": { "title": "...", "plans": [ { "name": "...", "price": "...", "features": ["...","..."] }, ... ] }
     Pick ONE consistent shape per list and keep it (en/es must mirror it byte-for-key).
   - Include a11y-only strings (aria-label, alt, visually-hidden) under the owning section's namespace.
2. Refactor each component:
       'use client'  // only if it already was a client island
       import { useTranslations } from 'next-intl'
       export function Faq() {
         const t = useTranslations('faq')
         const items = t.raw('items') as { q: string; a: string }[]
         return ( ... t('title') ... items.map(...) ... )
       }
   - Server Components: use `useTranslations` (works in RSC in next-intl 4) or `getTranslations` where async is
     needed. Client islands already sit inside NextIntlClientProvider — `useTranslations` just works.
   - Type t.raw(...) results explicitly (no `as any`; a local interface or `as Foo[]` is fine).
3. Leave the rendered Portuguese output identical — you are relocating strings, not rewording them.

CONSTRAINTS:
- ZERO hard-coded UI strings left in section/nav/footer components (including aria-label / alt / title).
- DO NOT change wording, tokens, layout, effects, images. Pixel/copy parity with the preview is mandatory.
- Keep each file <500 lines (the catalog JSON may exceed 200 lines — that's fine; it is data, but keep it tidy).
- next-intl 4: no `as any`; type raw arrays; JSDoc on exported components; English comments; zero suppression.
- Respect repo Prettier.

VERIFICATION:
- `turbo run type-check` → 0; `turbo run lint` → clean; `pnpm --filter @bymax/landing build` → succeeds.
- Manual (`dev`): `/` is visually identical to before (same Portuguese copy), no "MISSING_MESSAGE" console errors.
- Grep proof: `grep -RIn "<a known headline from the page>" apps/landing/src` returns NOTHING in .tsx but the
  string IS present in messages/pt-BR.json.
- Spot-check a11y: icon-only buttons still have their (now-translated) aria-labels.
- Hand off to bymax-quality:code-reviewer before ✅.

COMPLETION PROTOCOL: per docs/tasks/README.md (7.3 ✅, tick boxes, Task index, Progress/Last updated, roadmap P7
row + Overall %, Completion-log line). Commit only if asked:
`feat(landing): extract pt-BR copy to messages + wire useTranslations (P7.3)`.
````

---

### 7.4 — `messages/en.json` + `messages/es.json` (curated) + parity script

`Status: ✅ Done · Priority: P0 · Size: L · Depends on: 7.3 · Agent: general-purpose`

**Description.** Produce the `en` and `es` catalogs by **mirroring the exact key shape** of `messages/pt-BR.json`
and filling each value with **curated** wording — reusing the already-human-translated en/es strings from the
Bymax Bio app bundles where they match landing copy, and writing professional native copy for landing-only
strings. Then add `scripts/check-i18n-parity` (a Node/TS script) plus a `package.json` script that **fails** when
the three catalogs' key sets differ, and wire it into the verification gates.

**Acceptance criteria.**
- [x] `apps/landing/messages/en.json` and `apps/landing/messages/es.json` exist with the **exact same nested key set and structure** as `messages/pt-BR.json` (same namespaces, same array lengths, same object keys) — only the string values differ.
- [x] en/es values are **curated**: where a landing string has an equivalent in `bymax-bio-mobile/src/shared/i18n/bundles/{en,es}.json` (disclaimers, taglines, privacy notes, onboarding/feature copy), that wording is reused; landing-only marketing strings are professionally translated (native quality), **not** machine-translated word-for-word.
- [x] The **`legal` namespace is translated to en/es too** (privacy/terms/disclaimer pages), reusing the already-curated legal wording from `bymax-bio-mobile/docs/legal/*` / the app i18n bundles where it matches; legal namespaces pass the same key-parity check as every other namespace.
- [x] `apps/landing/scripts/check-i18n-parity.(ts|mjs)` loads all three catalogs, computes the **deep** key set of each, and exits non-zero with a clear diff (missing/extra keys per locale, and list-length mismatches) when they are not identical; exits 0 when parity holds.
- [x] `apps/landing/package.json` has a script (e.g. `"check:i18n": "tsx scripts/check-i18n-parity.ts"` or a node equivalent) and it is invoked by `turbo run` / the phase verification.
- [x] Running the parity script against the three catalogs **passes** (exit 0).
- [x] `/en` and `/es` render the page **fully translated** (no Portuguese leakage) with no "missing message" errors.
- [x] **Universal gates** pass **plus** the parity script; reviewed by `bymax-quality:code-reviewer`.

**Files to create / modify.**
- ✚ `apps/landing/messages/en.json` (full en catalog — replaces the 7.1 stub)
- ✚ `apps/landing/messages/es.json` (full es catalog — replaces the 7.1 stub)
- ✚ `apps/landing/scripts/check-i18n-parity.ts` (or `.mjs`)
- ✎ `apps/landing/package.json` (add the `check:i18n` script; ensure `tsx`/runner available if used)
- ✎ `apps/landing/turbo.json` **or** root `turbo.json` (optional: register the parity check as a pipeline task)

````text
ROLE: senior i18n engineer (next-intl) + localization curator on the Bymax Bio landing.
PROJECT: Bymax Bio landing. STACK: Next 16 · React 19 · next-intl 4 · Tailwind v4.
CURRENT PHASE: 7 — Task 7.4 of 6 (MIDDLE).

PRECONDITIONS:
- 7.3 done: apps/landing/messages/pt-BR.json holds the full namespaced catalog and is the key-shape authority;
  every component reads via useTranslations.

REQUIRED READING (only these):
- apps/landing/messages/pt-BR.json (yours, from 7.3) — the exact key shape en/es must mirror.
- Curated copy source (REUSE, do not MT):
    /Users/maximiliano/Documents/MyApps/bymax-bio-mobile/src/shared/i18n/bundles/en.json
    /Users/maximiliano/Documents/MyApps/bymax-bio-mobile/src/shared/i18n/bundles/es.json
  (flat-dotted keys; search them for matching disclaimer/tagline/privacy/onboarding/feature wording — e.g.
   app.tagline.*, onboarding.disclaimer.*, *.disclaimer, menstrual.calendar.privacyNote.)
- bymax.one/messages/{en,es}.json — only as a reference for tone/style of curated marketing copy. Path:
    /Users/maximiliano/Documents/MyApps/bymax.one/messages/
- docs/plans/landing-page-plan.md § P7 + § Decisions item 4 (curated copy, no auto-translation).
- docs/tasks/README.md (gates + Self-update).

TASK: Create en.json and es.json with the SAME key shape as pt-BR.json and curated values, then add a parity
script that fails on any key-set divergence and wire it into package.json + the gates.

DELIVERABLES:
1. apps/landing/messages/en.json — clone pt-BR.json's structure 1:1 (same namespaces, same nesting, same array
   lengths/order), translate every value to professional English. Reuse en wording from the bio-mobile en bundle
   wherever it matches a landing string (disclaimers, taglines, privacy notes, feature copy). Do NOT add or drop
   any key relative to pt-BR.
2. apps/landing/messages/es.json — same, in professional Spanish, reusing the bio-mobile es bundle wording.
3. apps/landing/scripts/check-i18n-parity.ts — a small, dependency-light script that:
   - reads pt-BR.json, en.json, es.json from ../messages
   - flattens each into the full set of leaf key paths (descending objects AND validating array lengths/positions
     so a missing list item is caught, not just object keys)
   - compares en and es against pt-BR (treat pt-BR as the reference)
   - prints, per locale, the MISSING keys and the EXTRA keys (and any array-length mismatches), then
     process.exit(1) if any divergence, else prints "i18n parity OK" and exits 0.
   Skeleton:
       import { readFileSync } from 'node:fs'
       import { join } from 'node:path'
       const load = (l: string) => JSON.parse(readFileSync(join(__dirname, '..', 'messages', `${l}.json`), 'utf8'))
       const flatten = (o: unknown, p = ''): string[] => /* recurse objects + index arrays */ []
       // build sets, diff en/es vs pt-BR, exit(1) on mismatch
   (No `any`; type the recursion with `unknown` + narrowing. If you use `tsx`, add it as a devDependency ≥7 days
    old, or write it as plain .mjs to avoid a runtime dep — your call, but keep supply-chain minimal.)
4. apps/landing/package.json — add `"check:i18n": "<runner> scripts/check-i18n-parity.<ts|mjs>"`. Optionally
   register it in turbo.json so `turbo run check:i18n` works and can join the gate set.

CONSTRAINTS:
- CURATED copy only — NO machine translation. Reuse the app's curated en/es wording where it fits; write native,
  professional copy otherwise. Match meaning + tone of the pt-BR source.
- en/es MUST be 100% key-parity with pt-BR (the script enforces it; it must pass before you finish).
- Keep array lengths/order identical across locales (FAQ items, compare rows, pricing features, etc.).
- Zero suppression; no `any` in the script; JSDoc on the script's exported/entry function; English comments;
  files <500 lines; respect repo Prettier.

VERIFICATION:
- Run the script: `pnpm --filter @bymax/landing run check:i18n` → "i18n parity OK", exit 0. (Temporarily delete a
  key from en.json to confirm it exits 1 with a clear message, then restore it.)
- `turbo run type-check lint` → clean; `pnpm --filter @bymax/landing build` → succeeds.
- Manual (`dev`): `/en` is fully English, `/es` fully Spanish, `/` still pt-BR; no Portuguese leakage on /en|/es;
  no "MISSING_MESSAGE" console errors anywhere.
- Hand off to bymax-quality:code-reviewer before ✅.

COMPLETION PROTOCOL: per docs/tasks/README.md (7.4 ✅, tick boxes, Task index, Progress/Last updated, roadmap P7
row + Overall %, Completion-log line). Commit only if asked:
`feat(landing): curated en/es catalogs + i18n parity script (P7.4)`.
````

---

### 7.5 — `LanguageSwitcher` (replace the static "PT" badge; preserve path)

`Status: ✅ Done · Priority: P1 · Size: M · Depends on: 7.2, 7.3 · Agent: general-purpose`

**Description.** Replace the decorative static **"PT"** nav badge (from P3) with a functional `LanguageSwitcher`
that lets the user switch between pt-BR / en / es using the **typed `@/i18n/routing` helpers**
(`usePathname` + `useRouter` from `createNavigation`), **preserving the current path** (and query) across the
switch. Labels come from the `nav` namespace; the control is accessible (keyboard-operable, `aria` on the
trigger, current locale indicated).

**Acceptance criteria.**
- [x] `apps/landing/src/components/LanguageSwitcher.tsx` is a `'use client'` component that lists the three locales from `routing.locales` (single-sourced — not a local literal array) and switches via `router.replace(pathname, { locale })` using `usePathname`/`useRouter` from `@/i18n/routing`.
- [x] Switching from any route preserves the path: `/precos` → switch to en → `/en/precos` (or the localized equivalent), `/en/faq` → switch to pt-BR → `/faq`. The current location's content is preserved (only the locale changes).
- [x] The static "PT" badge in the nav is **removed** and the `LanguageSwitcher` is mounted in its place (desktop + mobile nav as applicable), styled with existing tokens (no new hex, matches the preview's badge slot).
- [x] Accessible: keyboard-operable, the trigger has an `aria-label` (from the `nav` namespace), the active locale is visually + programmatically indicated (e.g. `aria-current`); `prefers-reduced-motion` respected for any open/close animation.
- [x] Locale display labels (e.g. "Português", "English", "Español" or "PT/EN/ES") live in `messages/*.json` under `nav`, present in all three catalogs (parity preserved).
- [x] No tokens/layout regressions; switcher visually matches the preview's nav badge area.
- [x] **Universal gates** pass **plus** the parity script still passes; reviewed by `bymax-quality:code-reviewer`.

**Files to create / modify.**
- ✚ `apps/landing/src/components/LanguageSwitcher.tsx`
- ✎ `apps/landing/src/components/Nav*.tsx` (mount the switcher; delete the static "PT" badge)
- ✎ `apps/landing/messages/{pt-BR,en,es}.json` (`nav` locale labels + switcher aria-label — keep parity)

````text
ROLE: senior frontend/i18n engineer (next-intl) on the Bymax Bio landing.
PROJECT: Bymax Bio landing. STACK: Next 16 · React 19 · next-intl 4 · Tailwind v4.
CURRENT PHASE: 7 — Task 7.5 of 6 (MIDDLE).

PRECONDITIONS:
- 7.2 done ([locale] routing + provider). 7.3 done (nav reads from the `nav` namespace; copy extracted).
- The nav currently shows a STATIC decorative "PT" badge (deferred from P3) that must be replaced.

REQUIRED READING (only these):
- apps/landing/src/i18n/routing.ts (yours) — exports usePathname, useRouter, Link from createNavigation; and
  routing.locales / routing.defaultLocale (single source for the locale list).
- next-intl navigation docs pattern for "switch locale, keep path": use usePathname() + useRouter().replace(
  pathname, { locale }). (createNavigation gives locale-aware usePathname/useRouter.)
- The current Nav component under apps/landing/src/components/ (find the "PT" badge slot).
- docs/landing/preview/Bymax Bio Landing.html — the nav badge styling/placement to match.
- docs/tasks/README.md (gates + Self-update).

TASK: Build LanguageSwitcher and mount it where the static "PT" badge was, switching pt-BR/en/es via the typed
@/i18n/routing helpers while preserving the current path; remove the static badge.

DELIVERABLES:
1. apps/landing/src/components/LanguageSwitcher.tsx:
       'use client'
       import { useTranslations } from 'next-intl'
       import { routing, usePathname, useRouter } from '@/i18n/routing'
       export function LanguageSwitcher({ current }: { current: string }) {
         const t = useTranslations('nav')
         const pathname = usePathname()
         const router = useRouter()
         const switchTo = (locale: string) => router.replace(pathname, { locale })
         return ( /* accessible menu/segmented control over routing.locales; aria-current on `current`;
                    labels from t('locale.<code>'); trigger aria-label from t('languageLabel') */ )
       }
   - Iterate routing.locales (do NOT hard-code the array here).
   - Preserve path+query by passing the same `pathname` to router.replace with the new { locale }.
   - Keyboard accessible; aria-label on the trigger; indicate the active locale (aria-current="true").
   - Style with existing tokens only (no new hex); match the preview's badge slot.
2. apps/landing/src/components/Nav*.tsx — delete the static "PT" badge, mount <LanguageSwitcher current={locale} />
   (pass the active locale from params/useLocale). Cover desktop and the mobile nav variant if the preview has one.
3. apps/landing/messages/{pt-BR,en,es}.json — add under `nav`: per-locale display labels
   (e.g. nav.locale.pt-BR, nav.locale.en, nav.locale.es) + nav.languageLabel (aria). Add to ALL THREE catalogs
   to keep parity.

CONSTRAINTS:
- Use ONLY the typed @/i18n/routing helpers for navigation — NOT next/link or next/navigation.
- localePrefix is 'as-needed': switching to pt-BR must drop the prefix; to en/es must add it. Verify both directions.
- No new hex/tokens; match the preview's nav. prefers-reduced-motion parity for any open/close transition.
- Zero suppression; no `as any`; JSDoc on the exported component; English comments; file <500 lines; repo Prettier.

VERIFICATION:
- `turbo run type-check lint` → clean; `pnpm --filter @bymax/landing build` → succeeds; parity script still passes.
- Manual (`dev`): from `/precos` switch to EN → URL `/en/precos`, content English, scroll position/path kept;
  from `/en/faq` switch to PT → URL `/faq` (no prefix). Tab to the switcher and operate it via keyboard; active
  locale is marked. Reduced-motion: no jarring animation.
- Visual: the switcher sits where the "PT" badge was and matches the preview styling.
- Hand off to bymax-quality:code-reviewer before ✅.

COMPLETION PROTOCOL: per docs/tasks/README.md (7.5 ✅, tick boxes, Task index, Progress/Last updated, roadmap P7
row + Overall %, Completion-log line). Commit only if asked:
`feat(landing): functional LanguageSwitcher preserving path (P7.5)`.
````

---

### 7.6 — Verification (all locales translated + SSG; switcher; parity; no hard-coded strings)

`Status: ✅ Done · Priority: P0 · Size: M · Depends on: 7.3, 7.4, 7.5 · Agent: general-purpose`

**Description.** End-to-end gate for the phase. Prove the three locales render **fully translated** and are
**statically generated**, the `LanguageSwitcher` preserves the path in both directions, the parity script passes,
and **no hard-coded UI string remains** anywhere in the landing components. Capture the evidence, then run the
final reviewer pass.

**Acceptance criteria.**
- [x] `/` renders fully in **pt-BR** (no prefix), `/en` fully in **English**, `/es` fully in **Spanish** — top to bottom, every section translated, **no language leakage** in either direction.
- [x] The **legal pages are localized**: `/en/privacidade`, `/en/termos`, `/en/aviso-medico` (and `/es/...`) render translated under `[locale]`, and the `legal` namespaces pass the key-parity check (same nested keys across pt-BR/en/es).
- [x] The build output confirms all three locale routes are **statically generated** (SSG) — no locale falls back to dynamic rendering.
- [x] `LanguageSwitcher` preserves the current path+query on every switch and in both directions (adds the prefix for en/es, drops it for pt-BR); active locale indicated; keyboard-operable.
- [x] `pnpm --filter @bymax/landing run check:i18n` → "i18n parity OK", exit 0 (en/es key sets identical to pt-BR).
- [x] **No hard-coded UI strings** remain: a repo grep over `apps/landing/src/components/**` for known section headlines / CTA labels returns **only** matches in `messages/*.json`, none in `.tsx` (aria-label/alt/title included).
- [x] Pixel/effect parity with `docs/landing/preview/` preserved across all three locales (a locale switch changes only words, not layout/effects); `prefers-reduced-motion` still honored.
- [x] **Universal gates** pass (`turbo run type-check lint`, `pnpm --filter @bymax/landing build`) **plus** the parity script; final `bymax-quality:code-reviewer` pass is clean (zero suppressions, no file >500 lines, English comments).

**Files to create / modify.**
- ✎ (verification only — no new app files) Update statuses/logs per the Self-update protocol; optionally add a
  short `## Verification evidence` note to this file capturing the grep + build-SSG results.

````text
ROLE: senior i18n engineer + release-quality reviewer on the Bymax Bio landing.
PROJECT: Bymax Bio landing. STACK: Next 16 · React 19 · next-intl 4 · Tailwind v4.
CURRENT PHASE: 7 — Task 7.6 of 6 (LAST). Verification gate; no feature work.

PRECONDITIONS:
- 7.1–7.5 done: next-intl wired; [locale] SSG routes; pt-BR/en/es catalogs at 100% parity; LanguageSwitcher live.

REQUIRED READING (only these):
- This file (phase-07) — the acceptance criteria of 7.1–7.5 (audit each).
- docs/tasks/README.md (universal gates + Self-update protocol).
- docs/landing/preview/Bymax Bio Landing.html — for the side-by-side fidelity check per locale.

TASK: Verify the whole phase end-to-end and produce evidence: three locales fully translated + statically
generated, switcher preserves path both ways, parity passes, zero hard-coded UI strings, fidelity intact.

DELIVERABLES (evidence, not new app code):
1. Build + SSG proof: run `pnpm --filter @bymax/landing build`; confirm the [locale] route renders statically for
   pt-BR, en, es (capture the relevant build-output lines).
2. Translation proof: run `dev`; load `/`, `/en`, `/es`; confirm each is fully in its language end-to-end with no
   leakage and no "MISSING_MESSAGE" console errors.
3. Switcher proof: `/precos` → EN → `/en/precos`; `/en/faq` → PT → `/faq`; both directions keep the path; active
   locale indicated; keyboard works.
4. Parity proof: `pnpm --filter @bymax/landing run check:i18n` → exit 0, "i18n parity OK".
5. No-hard-coded-strings proof: grep apps/landing/src/components for ≥3 known headlines/CTA labels and show they
   appear ONLY in messages/*.json, not in .tsx (include an aria-label/alt check).
6. Fidelity proof: side-by-side a couple of sections per locale vs the preview — layout/effects unchanged.
7. Final gates: `turbo run type-check lint` clean; build succeeds; then a clean bymax-quality:code-reviewer pass
   (zero suppressions, no file >500 lines, English comments, JSDoc on exports).

CONSTRAINTS:
- This task changes NO app behavior — it only verifies and records. If a check fails, STOP and route the fix back
  to the owning task (7.1–7.5); do not patch around it here.
- Zero suppression remains banned; do not introduce casts to make a check pass.

VERIFICATION (self-referential — the deliverables above ARE the checks). All must be green:
- 3 locales translated ✓ · SSG for all 3 ✓ · switcher path-preserving both ways ✓ · parity exit 0 ✓ ·
  no hard-coded UI strings ✓ · pixel/effect parity per locale ✓ · type-check+lint+build clean ✓ · reviewer clean ✓.

COMPLETION PROTOCOL (this CLOSES the phase): per docs/tasks/README.md —
1. Set 7.6 ✅ + tick boxes; mark any remaining task rows ✅ in the Task index.
2. Header Progress → 6/6 + Last updated.  3. In docs/plans/landing-page-plan.md: set P7 → ✅ Done, progress 6/6,
   date; recompute Overall progress %; clear/De-activate the Active-phase line; if P8 becomes unblocked, note it.
4. Append the final Completion-log line here.  5. Commit only if asked:
   `test(landing): verify trilingual SSG + switcher + parity (P7.6)`.
````

---

## Verification evidence

- **Build / SSG**: `next build` → all routes `● (SSG)` for `pt-BR` / `en` / `es` (home, the three legal pages, the dev pages); zero `ƒ (Dynamic)`, zero `MISSING_MESSAGE`; `ƒ Proxy (Middleware)` registered.
- **Parity**: `pnpm --filter @bymax/landing run check:i18n` → `i18n parity OK — en, es match pt-BR (433 keys)`, exit 0 (and exits 1 with a clear missing/extra diff when a key is removed — verified).
- **Trilingual render**: `/` is pt-BR, `/en` is English, `/es` is Spanish end-to-end; per-locale `<html lang>` served (`pt-BR` / `en` / `es`); per-locale `<title>` (Política de Privacidade / Privacy Policy / Política de Privacidad); no language leakage (PT-exclusive orthography absent from `/en` and `/es`).
- **No hard-coded strings**: a broad JSX text-node scan over `components/sections` + `components/legal` returns nothing; known headlines/CTAs resolve only in `messages/*.json`, never in `.tsx` (incl. `aria-label`/`alt`/`title`). No Portuguese remains in source outside `messages/` (accent grep empty; comments scrubbed to English, dev-demo strings Englished).
- **Fidelity**: pt-BR rendered text is byte-identical to the pre-i18n build for the home page and all three legal pages — the sole delta is the pricing "GRATUITO AGORA" ribbon, intentionally moved from a CSS `::before` pseudo to a real positioned `<span>` (same placement classes, pixel-faithful) so its text can be translated.
- **Switcher (real browser)**: `/en` → Português → `/` (`lang=pt-BR`); `/` → English → `/en` (`lang=en`) — path preserved, prefix toggled both directions. Enter opens the menu and moves focus to the active option; Escape closes; the active locale carries `aria-current`; the trigger's own `aria-label` localizes.
- **Gates**: `turbo run type-check` 0, `turbo run lint` 0/0, Prettier clean; `/security-review` 0 crit/high/med; `bymax-quality:code-reviewer` findings applied across 7.1–7.5.

---

## Completion log

> Append-only. One line per task completion: `- <N.x> ✅ YYYY-MM-DD — <one-line summary>`.

- 7.1 ✅ 2026-06-05 — next-intl@4.13.0 wired: routing.ts (single-source locales) + request.ts (getRequestConfig/hasLocale) + proxy.ts middleware + createNextIntlPlugin in next.config.ts + message stubs.
- 7.2 ✅ 2026-06-05 — routes moved under app/[locale] (SSG via generateStaticParams + setRequestLocale + NextIntlClientProvider, per-locale `<html lang>`); legal `(legal)` group + dev routes relocated; all three locales static.
- 7.3 ✅ 2026-06-05 — extracted ALL pt-BR UI copy to messages/pt-BR.json (16 namespaces) + refactored every section/nav/footer/legal to useTranslations/t.raw/t.rich; legal `generateMetadata` per-locale; zero hard-coded UI strings; pt-BR render byte-identical (only the pricing ribbon moved CSS-pseudo → real `<span>`).
- 7.4 ✅ 2026-06-05 — curated en.json + es.json at 100% key parity (433 keys); scripts/check-i18n-parity.mjs (+ package.json `check:i18n` + turbo task) gates shape; /en fully English, /es fully Spanish, no leakage.
- 7.5 ✅ 2026-06-05 — LanguageSwitcher island (typed @/i18n/routing helpers) replaces the static "PT" badge, preserves path in both directions; accessible disclosure (focus-on-open, Escape restores focus, aria-current); labels in `nav` namespace.
- 7.6 ✅ 2026-06-05 — verified trilingual SSG + switcher (real-browser walkthrough) + parity + zero hard-coded strings + pt-BR byte-identity; security review clean (0 crit/high/med), code reviews applied.
