# Phase 08 — SEO & AI Discoverability

> **Status**: ✅ Done · **Progress**: 6/6 tasks · **Last updated**: 2026-06-06
> **Roadmap phase**: [`docs/plans/landing-page-plan.md` § P8 — seo-and-ai-discoverability](../plans/landing-page-plan.md#p8--seo-and-ai-discoverability)
> **Spec source**: [`docs/landing/preview/`](../landing/preview/) (`#faq` feeds `FAQPage`) · [`DESIGN.md`](../landing/DESIGN.md)
> **Format**: see [`docs/tasks/README.md`](./README.md) — follow it to the letter.
> **Crawler policy superseded (2026-10-17)**: the owner now keeps AI training crawlers
> off the site, while AI search and user-fetch bots stay admitted. The
> named-allow lists in R5 and task 8.2 are historical; do not restore them. The current policy is
> `apps/landing/src/app/robots.ts` and its test `robots.test.ts`.

---

## Context

**Start state (preconditions).** P7 is ✅ done. The landing is **trilingual** via `next-intl@4`: all routes live
under `apps/landing/src/app/[locale]/`, the locale set is single-sourced in `apps/landing/src/i18n/routing.ts`
(`locales: ['pt-BR','en','es']`, `defaultLocale: 'pt-BR'`, `localePrefix: 'as-needed'`), each locale is
statically generated, and every UI string reads from `messages/{pt-BR,en,es}.json`. The **7 FAQ Q/A** are live in
the FAQ section (`#faq` in `docs/landing/preview/Bymax Bio Landing.html`; in the app they render from the `faq`
catalog namespace). There is currently **no** `generateMetadata` (the `[locale]/layout.tsx` from P7 deliberately
left SEO to this phase), **no** `sitemap.ts` / `robots.ts`, **no** `llms.txt`, **no** JSON-LD, and the favicons /
web manifest / PWA meta are **not** wired into the app `public/` yet. The reusable web assets already exist at
`/Users/maximiliano/Documents/MyApps/bymax-bio-mobile/src/assets/images/web/` (favicons, PWA icons, `og-image.png`,
`twitter-card.png`, `manifest.json`, `browserconfig.xml`) — ready to copy into the landing `public/`.

**End state (deliverable).** The landing is **fully optimized for Google and AI answer engines** (ChatGPT, Claude,
Perplexity, Gemini), using **only native Next.js 16 Metadata API + metadata route handlers — no SEO libraries**:
per-locale `generateMetadata` (title/description/grouped keywords/`metadataBase`/canonical + hreflang/OpenGraph/
Twitter/robots+googleBot/icons); `app/sitemap.ts` (one entry per locale, each with `alternates.languages`) and
`app/robots.ts` (allow `/`, disallow `/api/` + `/_next/`, sitemap URL, **named allow rules for the AI crawlers**);
`public/llms.txt` (+ optional `llms-full.txt`); three JSON-LD blocks (`SoftwareApplication` + `Organization` +
`FAQPage` from the 7 FAQs) injected via `<script type="application/ld+json">`; favicons + `site.webmanifest` +
`browserconfig.xml` + theme-color/apple/ms PWA meta + font `preconnect`/`dns-prefetch`. **Lighthouse SEO = 100**,
the Google Rich Results test validates `SoftwareApplication` + `FAQPage`, `/sitemap.xml`, `/robots.txt`,
`/llms.txt` are served, hreflang + canonical are correct per locale, and the OG/Twitter debuggers render the card.

### Brand facts (single source of truth for this phase — bake these in, replace ALL placeholders)

> Mined from `bymax-bio-mobile/src/assets/images/web/head-snippet.html` (the app's own canonical landing `<head>`)
> and `…/manifest.json`. These are authoritative — every reference repo's domain/handle is a **placeholder** to be
> replaced. The production host is flagged as an **assumption to confirm** (see Rules-of-phase R2).

| Fact | Value |
|---|---|
| Production origin (canonical host) | `https://bymax.bio` **(ASSUMPTION — confirm with the user before ✅; no `www`)** |
| Brand / app name | `Bymax Bio` |
| Publisher / parent org | `Bymax` — `https://bymax.one` |
| Tagline (pt-BR) | `Seu protocolo, em tempo real` |
| Description (pt-BR, short) | `Tracker de peptídeos, hormônios e injetáveis. Local-first, privacidade radical, pronto pra consulta médica. Disponível na App Store e Google Play.` |
| Social handle (X / Twitter) | `@bymaxbio` |
| Theme / background color | `#08070D` |
| OG image (1200×630) | `/og-image.png` · alt: `Logo Bymax Bio: hélice DNA em lime sobre fundo escuro` |
| Twitter image | `/twitter-card.png` |
| App-store availability | iOS + Android (`operatingSystem: 'iOS, Android'`, `applicationCategory: 'HealthApplication'`, price `0`) |
| OG locale mapping | `pt-BR → pt_BR` · `en → en_US` · `es → es_ES` (default + `og:locale:alternate` for the other two) |

---

## Rules-of-phase

> Numbered, concrete, code-review-enforceable. Lifted from the roadmap (§ Global conventions, § P8,
> § Decisions 5) and the bymax.one + bymax-fitness-ai SEO references.

1. **SEO is 100 % native — no libraries.** Everything is the **Next.js 16 Metadata API** (`generateMetadata`,
   the `Metadata` type) + **metadata route handlers** (`app/sitemap.ts`, `app/robots.ts` returning
   `MetadataRoute.Sitemap` / `MetadataRoute.Robots`) + static files in `public/`. Do **not** add `next-seo`,
   `next-sitemap`, `schema-dts`, or any SEO/JSON-LD package. (Matches the roadmap's minimize-dependencies rule.)
2. **Production host is `https://bymax.bio` — but FLAG IT.** This is taken from the app's `head-snippet.html`
   (`<link rel="canonical" href="https://bymax.bio/">`). It is an **assumption**: the executing agent of 8.1 must
   surface it and get a one-word confirm from the user (or whoever runs the phase) **before** marking 8.1 ✅. The
   host is single-sourced in **one** module (`apps/landing/src/lib/seo.ts` → `SITE_URL`, which reads
   `process.env.NEXT_PUBLIC_SITE_URL` with `'https://bymax.bio'` as the **fallback**) and **every** consumer
   (metadata, sitemap, robots, JSON-LD, manifest URLs) imports it — the literal `'https://bymax.bio'` appears in
   exactly one place (as that fallback). **No `www`** (the app canonical has none) — be consistent everywhere.
3. **Canonical is consistent and per-locale.** `alternates.canonical` for `pt-BR` (default) is the bare origin
   (`https://bymax.bio` — no prefix, because `localePrefix: 'as-needed'`); for `en`/`es` it is `${SITE_URL}/en` /
   `${SITE_URL}/es`. The canonical host string is identical everywhere (R2). Never emit a canonical that points at
   a reference-repo domain.
4. **hreflang derives from `routing.locales` — never hard-coded.** `alternates.languages` (in `generateMetadata`)
   and `alternates.languages` (in `sitemap.ts`) are **built by iterating `routing.locales`** from
   `@/i18n/routing`, mapping each locale → its URL (default = bare origin, others = prefixed). Adding a 4th locale
   later must require **zero** edits here. Use the next-intl locale code as the hreflang key (`pt-BR`, `en`, `es`).
5. **AI crawlers are explicitly allowed by name.** `robots.ts` must emit, in addition to the `*` rule, a
   **named allow** (`allow: '/'`) for **every** bot in this list (Decision 5 + the brief): `GPTBot`,
   `OAI-SearchBot`, `ChatGPT-User`, `ClaudeBot`, `anthropic-ai`, `Claude-Web`, `PerplexityBot`, `Google-Extended`,
   `CCBot`. This is the whole point of the phase's AI-discoverability angle — do not omit any. *(Superseded: see
   the crawler-policy note in the header.)*
6. **No internal/private route leaks.** `robots.ts` disallows `/api/` and `/_next/`. The sitemap lists **only**
   the public locale home URLs (3 entries) — **never** `/api/*`, `/_next/*`, `/dev/*` (the throwaway
   `/dev/tokens` + `/dev/kitchen-sink` pages from P1/P2), or any draft/preview path. `llms.txt` links only to
   public, indexable URLs. The `security-reviewer` explicitly audits that nothing internal is exposed.
7. **OG locale mapping is exact.** OpenGraph `locale` = `pt_BR | en_US | es_ES` (mapped from the next-intl code),
   with `og:locale:alternate` covering the other two (Next emits these from `openGraph.alternateLocale`). Twitter
   card is `summary_large_image` with `site`/`creator` = `@bymaxbio`. Images are absolute (`metadataBase` makes
   `/og-image.png` resolve to `${SITE_URL}/og-image.png`).
8. **JSON-LD is valid and built from real content.** Exactly three blocks — `SoftwareApplication`,
   `Organization`, `FAQPage` — each serialized with `JSON.stringify` into a single
   `<script type="application/ld+json" dangerouslySetInnerHTML={{ __html: … }} />`. The `FAQPage.mainEntity` is the
   **7 real FAQ Q/A** (per locale: read them from the `faq` message catalog so the structured data matches the
   rendered language — do **not** hard-code Portuguese into the `en`/`es` pages). No fake `aggregateRating` unless
   the user supplies real numbers (bymax-fitness-ai hard-codes `4.8/150` — **do not copy that fabrication**; omit
   `aggregateRating` or flag it). This is the **only** sanctioned `dangerouslySetInnerHTML` in the codebase and it
   carries our own server-built JSON — never user input.
9. **Tokens & effects unaffected.** This phase adds metadata, route handlers, static files, `<head>` tags, and
   JSON-LD **only**. No token, keyframe, layout, component, image-rendering, or animation change — pixel/effect
   parity with `docs/landing/preview/` stays byte-for-byte. Adding favicons/manifest must not shift any visible
   layout.
10. **Assets are copied, not regenerated.** Reuse the app web assets from
    `bymax-bio-mobile/src/assets/images/web/` verbatim into `apps/landing/public/` (favicons, PWA icons,
    `og-image.png`, `twitter-card.png`, `manifest.json`, `browserconfig.xml`). Do not redraw or resize them.
    The `manifest.json` already carries the correct name/colors/icons — adapt icon paths to the `public/` layout if
    needed, nothing else.
11. **Files < 500 lines; zero suppression.** No `eslint-disable*`, `@ts-ignore`, `@ts-expect-error`, `as any`
    (use `routing.locales.includes(locale as never)` or typed guards; the OG-locale map is a typed
    `Record<Locale, string>`). JSDoc on every export; English-only comments; comment the *why*.

---

## Reference docs (read only these — token economy)

> Do **not** load whole files or whole reference repos. Read exactly the file + section each task names.

- **THE SEO pattern (copy 1:1):** `bymax.one` (path `/Users/maximiliano/Documents/MyApps/bymax.one/`) —
  `src/app/[locale]/layout.tsx` (the full `generateMetadata`: title/description/keywords/`metadataBase`/
  `alternates` canonical+languages/`openGraph` locale-map/`twitter`/`robots`+`googleBot`/`icons`),
  `src/app/sitemap.ts` (per-locale entries + `alternates.languages`),
  `src/app/robots.ts` (allow `/`, disallow internals, sitemap URL),
  `src/app/[locale]/page.tsx` (JSON-LD via `dangerouslySetInnerHTML`),
  `src/app/layout.tsx` (favicons + manifest + theme/PWA meta + font preconnect),
  `public/icons/` (`site.webmanifest`, `browserconfig.xml`).
- **Second reference (FOUR JSON-LD blocks incl. `SoftwareApplication`):** `bymax-fitness-ai/landing-page` —
  `src/app/layout.tsx` (path `/Users/maximiliano/Documents/MyApps/bymax-fitness-ai/landing-page/src/app/layout.tsx`).
  **Note:** it puts metadata + JSON-LD in the root layout (single-locale app); we follow **bymax.one's per-locale**
  shape instead. **Do NOT copy its fabricated `aggregateRating` (4.8/150).**
- **Brand truth + asset names (authoritative):**
  `bymax-bio-mobile/src/assets/images/web/head-snippet.html` (domain, handle, theme color, OG/Twitter mapping,
  the `MobileApplication` JSON-LD seed) and `…/web/manifest.json` (name, colors, icon set).
  Folder: `/Users/maximiliano/Documents/MyApps/bymax-bio-mobile/src/assets/images/web/`.
- **The 7 FAQ Q/A (feed `FAQPage`):** `docs/landing/preview/Bymax Bio Landing.html` `#faq` (lines ~526–562) for
  the canonical pt-BR text; the live app reads them from the `faq` namespace of `messages/{pt-BR,en,es}.json`.
- **Locale set (single source):** `apps/landing/src/i18n/routing.ts` (`routing.locales`, `routing.defaultLocale`).
- **Roadmap:** `docs/plans/landing-page-plan.md` § P8 + § Decisions (item 5) only.
- **Standard:** `docs/tasks/README.md` (format, Specialist-Agents table, Self-update protocol, universal gates).

---

## Task index

| ID | Task | Status | Priority | Size | Depends on |
|---|---|---|---|---|---|
| 8.1 | Per-locale `generateMetadata` in `app/[locale]/layout.tsx` (+ `lib/seo.ts` constants) | ✅ | P0 | M | P7 |
| 8.2 | `app/sitemap.ts` + `app/robots.ts` (internals disallowed + **named AI-crawler allow rules**) | ✅ | P0 | M | 8.1 |
| 8.3 | `public/llms.txt` (+ optional `llms-full.txt`) — structured product summary for LLM crawlers | ✅ | P1 | S | 8.1 |
| 8.4 | JSON-LD `SoftwareApplication` + `Organization` + `FAQPage` (from the 7 FAQs) in `[locale]/page.tsx` | ✅ | P0 | M | P7, 8.1 |
| 8.5 | Favicons + `site.webmanifest` + `browserconfig.xml` + PWA/theme meta + font preconnect | ✅ | P0 | M | 8.1 |
| 8.6 | Verification — Lighthouse SEO 100 · Rich Results · sitemap/robots/llms served · hreflang · OG/Twitter | ✅ | P0 | M | 8.1–8.5 |

---

## Tasks

### 8.1 — Per-locale `generateMetadata` (+ `lib/seo.ts` single source of truth)

`Status: ✅ Done · Priority: P0 · Size: M · Depends on: P7 · Agent: general-purpose`

**Description.** Author the per-locale `generateMetadata` in `apps/landing/src/app/[locale]/layout.tsx`, copying
the **bymax.one** shape, with Bymax Bio's brand facts. First create a tiny single-source constants module
`apps/landing/src/lib/seo.ts` (`SITE_URL`, `SITE_NAME`, the OG-locale map, the `og-image`/`twitter-card` paths) so
the production host appears in exactly one place (Rule R2). `generateMetadata` emits: `title`, `description`,
**grouped `keywords`** (GLP-1 terms + drug brand names + peptides/TRT — per locale), `metadataBase`,
`alternates.canonical` + `alternates.languages` (hreflang from `routing.locales`), `openGraph`
(locale → `pt_BR`/`en_US`/`es_ES` + `alternateLocale`, 1200×630 og-image, `siteName`, `url`), `twitter`
(`summary_large_image`, `@bymaxbio`), `robots` + `googleBot` directives, and `icons`. **This task also owns
confirming the production-domain assumption** (R2) before it can be ✅.

**Acceptance criteria.**
- [x] `apps/landing/src/lib/seo.ts` exports `SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://bymax.bio'`
      (**env-driven**, no `www`, with `'https://bymax.bio'` as the fallback), `SITE_NAME = 'Bymax Bio'`,
      `OG_LOCALE: Record<Locale, string>` (`{ 'pt-BR': 'pt_BR', en: 'en_US', es: 'es_ES' }`), and the image paths.
      The literal `'https://bymax.bio'` appears in **this file only** (as the fallback) across the whole app — so
      P10's Vercel `NEXT_PUBLIC_SITE_URL` env var is actually live.
- [x] `generateMetadata({ params })` in `app/[locale]/layout.tsx` awaits `params`, validates the locale via
      `routing.locales.includes(locale as never)` (→ `notFound()` on miss), and returns a typed `Metadata`.
- [x] `metadataBase: new URL(SITE_URL)`; `alternates.canonical` = bare origin for `pt-BR`, `${SITE_URL}/<locale>`
      otherwise; `alternates.languages` is **built by iterating `routing.locales`** (no hard-coded language map).
      Canonical / sitemap / JSON-LD all derive from the **env-driven** `SITE_URL` constant.
- [x] `title` + `description` are **per-locale** (pt-BR / en / es — sourced from the `meta` message namespace, or
      a typed per-locale lookup in `seo.ts`); pt-BR uses the brand tagline + short description from the Brand-facts
      table.
- [x] `keywords` is a per-locale array grouped (with comments) into: **GLP-1 generic terms** (e.g.
      `semaglutida`/`semaglutide`, `tirzepatida`/`tirzepatide`, `GLP-1`, `agonista de GLP-1`), **drug brand names**
      (`Ozempic`, `Wegovy`, `Mounjaro`, `Zepbound`, `Rybelsus`, `Saxenda`), and **peptides/TRT/hormones** (`BPC-157`,
      `TB-500`, `CJC-1295`, `Ipamorelin`, `TRT`, `testosterona`/`testosterone`, `HGH`, `peptídeos`/`peptides`),
      plus product terms (`tracker de aplicação`, `adesão`, `injetáveis`).
- [x] `openGraph`: `type: 'website'`, `locale: OG_LOCALE[locale]`, `alternateLocale` = the other two mapped codes,
      `url` = the locale canonical, `siteName: 'Bymax Bio'`, one 1200×630 image (`/og-image.png`, alt from the
      Brand-facts table). `twitter`: `summary_large_image`, `site`/`creator` `@bymaxbio`, title/description,
      `/twitter-card.png`.
- [x] `robots`: `{ index: true, follow: true, googleBot: { index, follow, 'max-video-preview': -1,
      'max-image-preview': 'large', 'max-snippet': -1 } }`. `icons` block points at the `public/` favicons added in
      8.5 (paths agreed with 8.5).
- [x] **No `www`** and **no reference-repo domain** (`bymax.one`/`bymax.fit`/`bymax.fitness`) appears anywhere in
      the metadata output. The production-domain assumption (`https://bymax.bio`) is **confirmed with the user**
      (or noted as confirmed) before this task is ✅.
- [x] **Universal gates** pass: `turbo run type-check` (0 errors), `turbo run lint` (0 / 0 new warnings on touched
      files), `pnpm --filter @bymax/landing build` succeeds; reviewed by `bymax-quality:code-reviewer`.

**Files to create / modify.**
- ✚ `apps/landing/src/lib/seo.ts`
- ✎ `apps/landing/src/app/[locale]/layout.tsx` (add `generateMetadata`; keep the P7 provider/`generateStaticParams`)

````text
ROLE: senior technical-SEO / Next.js engineer on the Bymax Bio landing.
PROJECT: Bymax Bio landing — pt-BR/en/es. STACK: Next 16 Metadata API + route handlers · next-intl · native (no SEO libs).
CURRENT PHASE: 8 (SEO & AI discoverability) — Task 8.1 of 6 (FIRST).

PRECONDITIONS:
- P7 done. Routes live under apps/landing/src/app/[locale]/; routing.locales=['pt-BR','en','es'],
  defaultLocale='pt-BR', localePrefix='as-needed' in apps/landing/src/i18n/routing.ts. The [locale]/layout.tsx
  already has generateStaticParams + NextIntlClientProvider; it has NO generateMetadata yet (left for this phase).
- No app icons in public/ yet (8.5 adds them) — agree the icon paths with 8.5 and reference them now.

REQUIRED READING (only these — do NOT load whole repos):
- bymax.one (THE pattern, copy the generateMetadata shape 1:1):
    /Users/maximiliano/Documents/MyApps/bymax.one/src/app/[locale]/layout.tsx
- Brand truth (authoritative — overrides every reference domain/handle):
    /Users/maximiliano/Documents/MyApps/bymax-bio-mobile/src/assets/images/web/head-snippet.html
- apps/landing/src/i18n/routing.ts (routing.locales / defaultLocale — single source of hreflang).
- docs/tasks/README.md (universal gates + Self-update protocol).
- docs/plans/landing-page-plan.md § P8 + Decision 5 only.

TASK: Create the SEO constants module and per-locale generateMetadata, mirroring bymax.one with Bymax Bio facts.

ASSUMPTION TO CONFIRM (do this FIRST, before coding finishes):
- Production host = https://bymax.bio (from the app's head-snippet canonical, NO www). Surface this to the user
  and get a one-word confirm; if they name a different host, use it. Whatever is chosen lives in seo.ts only.

DELIVERABLES (exact paths; small skeletons only — bymax.one is the source of truth for the full content):
1. apps/landing/src/lib/seo.ts — the ONLY place the production host string lives (env-driven, literal only as fallback):
       import type { routing } from '@/i18n/routing'
       type Locale = (typeof routing.locales)[number]
       export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://bymax.bio'  // env-driven; no www; fallback = prod origin
       export const SITE_NAME = 'Bymax Bio'
       export const OG_IMAGE = '/og-image.png'                // 1200x630, resolved via metadataBase
       export const TWITTER_IMAGE = '/twitter-card.png'
       export const OG_LOCALE: Record<Locale, string> = { 'pt-BR': 'pt_BR', en: 'en_US', es: 'es_ES' }
       export const localeUrl = (locale: Locale) =>          // canonical/hreflang URL builder
         locale === 'pt-BR' ? SITE_URL : `${SITE_URL}/${locale}`
   (Optionally also export a typed per-locale { title, description, keywords } table here, OR read them from a
    `meta` message namespace — your choice, but title/description/keywords MUST be per-locale.)
2. apps/landing/src/app/[locale]/layout.tsx — add generateMetadata (keep the existing generateStaticParams +
   NextIntlClientProvider from P7). Shape (fill per-locale copy from brand facts + curated keywords):
       export async function generateMetadata({ params }: { params: Promise<{ locale: string }> })
         : Promise<Metadata> {
         const { locale } = await params
         if (!routing.locales.includes(locale as never)) notFound()
         const canonical = localeUrl(locale as Locale)
         const languages: Record<string, string> = {}
         routing.locales.forEach(l => { languages[l] = localeUrl(l) })   // hreflang from routing — never hard-coded
         return {
           metadataBase: new URL(SITE_URL),
           title: …perLocaleTitle,
           description: …perLocaleDescription,
           keywords: […GLP-1 generics, …drug brand names, …peptides/TRT, …product terms],  // grouped, per-locale
           alternates: { canonical, languages },
           openGraph: {
             type: 'website', locale: OG_LOCALE[locale as Locale],
             alternateLocale: routing.locales.filter(l => l !== locale).map(l => OG_LOCALE[l as Locale]),
             url: canonical, siteName: SITE_NAME,
             title: …, description: …,
             images: [{ url: OG_IMAGE, width: 1200, height: 630, alt: 'Logo Bymax Bio: hélice DNA em lime sobre fundo escuro' }]
           },
           twitter: { card: 'summary_large_image', site: '@bymaxbio', creator: '@bymaxbio',
                      title: …, description: …, images: [TWITTER_IMAGE] },
           robots: { index: true, follow: true, googleBot: { index: true, follow: true,
                     'max-video-preview': -1, 'max-image-preview': 'large', 'max-snippet': -1 } },
           icons: { icon: [{ url: '/favicon.ico', sizes: 'any' }, { url: '/favicon-96x96.png', sizes: '96x96', type: 'image/png' }],
                    apple: [{ url: '/apple-touch-icon.png', sizes: '180x180' }],
                    other: [{ rel: 'manifest', url: '/manifest.json' }] }   // align exact paths with task 8.5
         }
       }
   Keywords MUST be grouped with comments (GLP-1 generics / drug brand names / peptides-TRT-hormones / product),
   per locale. pt-BR title uses the tagline "Seu protocolo, em tempo real"; description from the brand-facts table.

CONSTRAINTS:
- Global constraints (README): strict TS, NO `any` (use `as never` in the locale guard / typed Locale), JSDoc on
  every export, English comments, files <500 lines, zero suppression.
- NATIVE only — no next-seo / schema-dts / any SEO lib. metadataBase makes relative image/icon URLs absolute.
- Host string lives in seo.ts ONLY. No `www`. No bymax.one/bymax.fit domain may leak into the output.
- hreflang/canonical/alternateLocale ALL derive from routing.locales (adding a locale later = zero edits here).
- Do NOT change tokens/components/images/keyframes. Match repo Prettier (singleQuote, no semicolons, no trailing
  comma, arrowParens avoid).

VERIFICATION:
- `turbo run type-check` → 0 errors; `turbo run lint` → clean; `pnpm --filter @bymax/landing build` → succeeds.
- Manual (`dev`): View Source on `/`, `/en`, `/es` →
    * <title>/<meta description> differ per locale;
    * <link rel="canonical"> = https://bymax.bio (/) , …/en , …/es respectively;
    * <link rel="alternate" hreflang="pt-BR|en|es"> present and correct on every locale;
    * og:locale = pt_BR|en_US|es_ES + two og:locale:alternate; og:image is the absolute 1200x630 URL;
    * twitter:card=summary_large_image, twitter:site=@bymaxbio.
- grep the build output / source for `bymax.one`, `bymax.fit`, `www.` → ZERO matches in the landing's emitted head.
- Confirm the production-host assumption with the user before marking ✅.
- Hand off to bymax-quality:code-reviewer (and note 8.2 will run security-reviewer on the crawler surface).

COMPLETION PROTOCOL (docs/tasks/README.md → Self-update protocol):
1. Set 8.1 Status → ✅ + tick boxes.  2. Update its Task-index row.  3. Bump header Progress (n/6) + Last updated.
4. Update P8 row + Overall % in docs/plans/landing-page-plan.md.  5. Append a Completion-log line here.
6. Commit ONLY if asked: `feat(landing): per-locale SEO metadata (P8.1)`.
````

---

### 8.2 — `app/sitemap.ts` + `app/robots.ts` (internals disallowed + named AI-crawler allow rules)

`Status: ✅ Done · Priority: P0 · Size: M · Depends on: 8.1 · Agent: general-purpose`

**Description.** Add the two metadata route handlers. `app/sitemap.ts` returns `MetadataRoute.Sitemap` with **one
entry per locale** (built by iterating `routing.locales`), each carrying `alternates.languages` (hreflang) — the
bymax.one shape, but **loop-generated** instead of hand-listed. `app/robots.ts` returns `MetadataRoute.Robots`
with the public `*` rule (allow `/`, disallow `/api/` + `/_next/`), the sitemap URL, **and a named allow rule
(`allow: '/'`) for each AI crawler** in R5. Both import `SITE_URL` / the URL builder from `lib/seo.ts`.

**Acceptance criteria.**
- [x] `apps/landing/src/app/sitemap.ts` default-exports `sitemap(): MetadataRoute.Sitemap`, **iterating
      `routing.locales`** to emit 3 entries (`/`, `/en`, `/es`) — no hand-listed array. Each entry has `url`,
      `lastModified`, `changeFrequency: 'weekly'`, `priority: 1`, and `alternates.languages` (the full hreflang map
      built from `routing.locales`). Imports the host/URL builder from `@/lib/seo`.
- [x] The sitemap contains **only** the 3 public locale homes — no `/api/*`, `/_next/*`, `/dev/*`, or any
      draft/preview URL.
- [x] `apps/landing/src/app/robots.ts` default-exports `robots(): MetadataRoute.Robots` with:
      a `*` rule (`allow: '/'`, `disallow: ['/api/', '/_next/']`); `sitemap: \`${SITE_URL}/sitemap.xml\``; **and a
      named rule for each of** `GPTBot`, `OAI-SearchBot`, `ChatGPT-User`, `ClaudeBot`, `anthropic-ai`,
      `Claude-Web`, `PerplexityBot`, `Google-Extended`, `CCBot` — each `{ userAgent, allow: '/' }`. (`rules` is an
      array of rule objects.) *(Superseded: see the crawler-policy note in the header.)*
- [x] `/sitemap.xml` and `/robots.txt` are served (Next generates them from these handlers); the host in both is
      `https://bymax.bio` (from `seo.ts`, no `www`).
- [x] **security-reviewer confirms** no internal/private route (api, _next, dev pages, any non-public path) is
      exposed in the sitemap or allowed in a way that leaks structure, and the AI-crawler list is exactly R5.
- [x] **Universal gates** pass (type-check, lint, build); reviewed by `bymax-quality:code-reviewer`.

**Files to create / modify.**
- ✚ `apps/landing/src/app/sitemap.ts`
- ✚ `apps/landing/src/app/robots.ts`

````text
ROLE: senior technical-SEO / Next.js engineer on the Bymax Bio landing.
PROJECT: Bymax Bio landing — pt-BR/en/es. STACK: Next 16 metadata route handlers · next-intl · native (no SEO libs).
CURRENT PHASE: 8 — Task 8.2 of 6 (MIDDLE).

PRECONDITIONS:
- 8.1 done: apps/landing/src/lib/seo.ts exports SITE_URL (= https://bymax.bio, no www) + the localeUrl builder;
  routing.locales is the single source of locales.

REQUIRED READING (only these):
- bymax.one (THE pattern):
    /Users/maximiliano/Documents/MyApps/bymax.one/src/app/sitemap.ts   (per-locale entries + alternates.languages)
    /Users/maximiliano/Documents/MyApps/bymax.one/src/app/robots.ts    (allow / + disallow internals + sitemap URL)
- apps/landing/src/lib/seo.ts (yours, 8.1) + apps/landing/src/i18n/routing.ts (routing.locales).
- docs/plans/landing-page-plan.md § P8 + Decision 5 (the AI-crawler list).
- docs/tasks/README.md (gates + Self-update).

TASK: Author sitemap.ts (loop over routing.locales → 3 entries w/ hreflang alternates) and robots.ts (public *
rule + sitemap URL + a NAMED allow rule for every AI crawler). Improve on bymax.one by generating the locale
entries from routing.locales instead of hand-listing them.

DELIVERABLES (exact paths; skeletons only):
1. apps/landing/src/app/sitemap.ts:
       import type { MetadataRoute } from 'next'
       import { routing } from '@/i18n/routing'
       import { localeUrl } from '@/lib/seo'
       export default function sitemap(): MetadataRoute.Sitemap {
         const lastModified = new Date()
         const languages = Object.fromEntries(routing.locales.map(l => [l, localeUrl(l)]))
         return routing.locales.map(locale => ({
           url: localeUrl(locale), lastModified, changeFrequency: 'weekly', priority: 1,
           alternates: { languages }
         }))
       }
2. apps/landing/src/app/robots.ts:
       import type { MetadataRoute } from 'next'
       import { SITE_URL } from '@/lib/seo'
       const AI_BOTS = ['GPTBot','OAI-SearchBot','ChatGPT-User','ClaudeBot','anthropic-ai','Claude-Web',
                        'PerplexityBot','Google-Extended','CCBot']
       export default function robots(): MetadataRoute.Robots {
         return {
           rules: [
             { userAgent: '*', allow: '/', disallow: ['/api/', '/_next/'] },
             ...AI_BOTS.map(userAgent => ({ userAgent, allow: '/' }))
           ],
           sitemap: `${SITE_URL}/sitemap.xml`
         }
       }
   (Adjust types so `disallow` stays valid on the `*` rule; the AI-bot rules just `allow: '/'`.)

CONSTRAINTS:
- NATIVE route handlers only (no next-sitemap). Host comes from seo.ts — never inline a domain here; no www.
- Sitemap entries derive from routing.locales (zero hand-listed locales). Sitemap lists ONLY public locale homes —
  NEVER /api, /_next, /dev/tokens, /dev/kitchen-sink, or any draft URL.
- The AI-bot list must be EXACTLY the 9 names above (Decision 5 + brief). Don't add index:false anywhere.
- Strict TS, no `any`, JSDoc on the default exports, English comments, <500 lines, zero suppression.
- Repo Prettier (singleQuote, no semicolons, no trailing comma, arrowParens avoid).

VERIFICATION:
- `turbo run type-check` → 0 errors; `turbo run lint` → clean; `pnpm --filter @bymax/landing build` → succeeds.
- Manual (`dev`): GET /robots.txt → shows `User-Agent: *` (Allow /, Disallow /api/ + /_next/), a block for each of
  the 9 AI bots, and `Sitemap: https://bymax.bio/sitemap.xml`. GET /sitemap.xml → exactly 3 <url> entries
  (bymax.bio , /en , /es) each with xhtml:link alternates for pt-BR/en/es; NO /api, /_next, or /dev URLs present.
- Run bymax-quality:security-reviewer on robots.ts + sitemap.ts: confirm no internal/private route leaks and the
  crawler allow-list matches the spec.
- Hand off to bymax-quality:code-reviewer before ✅.

COMPLETION PROTOCOL: per docs/tasks/README.md (set 8.2 ✅, tick boxes, update Task index + Progress + Last updated,
update P8 row + Overall % in the roadmap, append a Completion-log line). Commit only if asked:
`feat(landing): sitemap + robots with AI-crawler allow rules (P8.2)`.
````

---

### 8.3 — `public/llms.txt` (+ optional `llms-full.txt`)

`Status: ✅ Done · Priority: P1 · Size: S · Depends on: 8.1 · Agent: general-purpose`

**Description.** Author a concise, structured `public/llms.txt` — a plain-text/Markdown summary aimed at LLM
crawlers (the emerging `llms.txt` convention): what Bymax Bio **is**, **who it's for**, **key features**, and
**links** to the public pages. Optionally add a longer `public/llms-full.txt` with the FAQ + feature detail.
Served as static files at `/llms.txt` (and `/llms-full.txt`). All facts come from the Brand-facts table and the
FAQ; all links use `SITE_URL` (`https://bymax.bio`).

**Acceptance criteria.**
- [x] `apps/landing/public/llms.txt` exists and is **concise + structured** (Markdown headings): an `# Bymax Bio`
      title + one-line summary; a "What it is" / "Who it's for" / "Key features" / "Privacy" section; and a
      `## Links` list pointing at `https://bymax.bio/` (+ `/en`, `/es`) and the legal pages
      (`/privacidade`, `/termos`, `/aviso-medico`).
- [x] Content is **accurate to the brand facts** (local-first, no login/server, offline, 21 curated medications
      across GLP-1 / peptides / hormones / injectable vitamins, PDF/CSV export for the doctor, iOS + Android,
      pt-BR/en/es) and contains **no marketing fluff that contradicts the app** and **no private/internal URLs**.
- [x] All absolute links use the production host `https://bymax.bio` (no `www`, no reference-repo domain).
- [x] (Optional) `apps/landing/public/llms-full.txt` adds the 7 FAQ Q/A + a fuller feature/section list; if added
      it must stay consistent with `llms.txt` and the FAQ catalog.
- [x] `/llms.txt` (and `/llms-full.txt` if present) are served (200, `text/plain`) in `dev` and `build`.
- [x] **Universal gates** pass (type-check, lint, build — static files don't affect TS but the build must still
      succeed); reviewed by `bymax-quality:code-reviewer`.

**Files to create / modify.**
- ✚ `apps/landing/public/llms.txt`
- ✚ `apps/landing/public/llms-full.txt` (optional)

````text
ROLE: senior technical-SEO / AI-discoverability engineer on the Bymax Bio landing.
PROJECT: Bymax Bio landing — pt-BR/en/es. STACK: Next 16 (static public/ files) · native (no libs).
CURRENT PHASE: 8 — Task 8.3 of 6 (MIDDLE).

PRECONDITIONS:
- 8.1 done: SITE_URL = https://bymax.bio (no www) is the confirmed production host.

REQUIRED READING (only these):
- Brand truth: /Users/maximiliano/Documents/MyApps/bymax-bio-mobile/src/assets/images/web/head-snippet.html
  and .../web/manifest.json (name, tagline, description, app availability).
- The 7 FAQ Q/A: docs/landing/preview/Bymax Bio Landing.html  #faq  (lines ~526–562) — for llms-full.txt.
- docs/plans/landing-page-plan.md § P8 (the llms.txt deliverable) + docs/tasks/README.md (gates + Self-update).

TASK: Write a concise, structured public/llms.txt for LLM crawlers (what Bymax Bio is / who it's for / key
features / links). Optionally add public/llms-full.txt with the FAQ + fuller detail.

DELIVERABLES (exact paths):
1. apps/landing/public/llms.txt — Markdown, e.g.:
       # Bymax Bio
       > Seu protocolo, em tempo real. A local-first tracker for peptides, hormones and injectables.

       ## What it is
       Bymax Bio is a privacy-first mobile app (iOS + Android) that logs injections/applications, sends
       reminders, estimates the active drug level in the bloodstream, shows an adherence heatmap, and exports a
       doctor-ready PDF/CSV. Everything stays on-device — no account, no login, no server.

       ## Who it's for
       People on GLP-1 (Ozempic, Wegovy, Mounjaro, Zepbound, Rybelsus, Saxenda), peptides (BPC-157, TB-500,
       CJC-1295, Ipamorelin), TRT/hormones (testosterone, HGH) and injectable vitamins (B12, D3) — 21 curated
       medications, plus your own.

       ## Key features
       - On-device, offline, no login (radical privacy)
       - Application log + reminders
       - Estimated bloodstream level curve (half-life based)
       - 90-day adherence heatmap + metrics
       - Doctor-ready PDF + CSV export (30/90/180 days)
       - Native pt-BR / en / es (curated, not machine-translated)

       ## Note
       Bymax Bio records, it does not prescribe. It is not medical advice.

       ## Links
       - Home (pt-BR): https://bymax.bio/
       - Home (en): https://bymax.bio/en
       - Home (es): https://bymax.bio/es
       - Privacy: https://bymax.bio/privacidade
       - Terms: https://bymax.bio/termos
       - Medical disclaimer: https://bymax.bio/aviso-medico
   (Adjust wording for accuracy; keep it tight. Mirror the app's facts — do not invent features.)
2. (Optional) apps/landing/public/llms-full.txt — same header, then a "## FAQ" with the 7 real Q/A and a fuller
   feature/section breakdown. Keep it consistent with llms.txt and the faq catalog.

CONSTRAINTS:
- Facts must match the app (head-snippet + manifest + FAQ). No fabricated metrics, no private/internal URLs.
- All absolute links use https://bymax.bio (no www, no bymax.one/bymax.fit).
- Plain text / Markdown only; no secrets. (No TS here, but the build must still pass.)

VERIFICATION:
- `pnpm --filter @bymax/landing build` → succeeds.
- Manual (`dev`): GET /llms.txt → 200, text/plain, renders the structured summary; links are bymax.bio.
  If added, GET /llms-full.txt → 200 with the 7 FAQ Q/A.
- Skim for accuracy vs head-snippet.html + the FAQ; confirm no internal URL leaked.
- Hand off to bymax-quality:code-reviewer before ✅.

COMPLETION PROTOCOL: per docs/tasks/README.md (set 8.3 ✅, tick boxes, update Task index + Progress + Last updated,
update P8 row + Overall % in the roadmap, append a Completion-log line). Commit only if asked:
`feat(landing): add llms.txt for AI crawlers (P8.3)`.
````

---

### 8.4 — JSON-LD `SoftwareApplication` + `Organization` + `FAQPage` (from the 7 FAQs)

`Status: ✅ Done · Priority: P0 · Size: M · Depends on: P7, 8.1 · Agent: general-purpose`

**Description.** Inject three JSON-LD blocks into `apps/landing/src/app/[locale]/page.tsx` (or the `[locale]`
layout) via `<script type="application/ld+json" dangerouslySetInnerHTML={…} />`, following the bymax.one /
bymax-fitness-ai pattern: `SoftwareApplication` (Bymax Bio app facts — `HealthApplication`, iOS/Android, price 0,
the seed from `head-snippet.html`'s `MobileApplication` block), `Organization` (publisher **Bymax**,
`https://bymax.one`, logo, `sameAs`), and `FAQPage` whose `mainEntity` is the **7 real FAQ Q/A** read from the
`faq` message catalog **for the current locale** (so the structured data matches the rendered language). Build a
small typed `lib/jsonLd.ts` helper so each block is constructed once and serialized safely.

**Acceptance criteria.**
- [x] Three JSON-LD blocks render in the page's HTML: `@type: 'SoftwareApplication'`, `@type: 'Organization'`,
      `@type: 'FAQPage'` — each a separate `<script type="application/ld+json">` with `JSON.stringify` output via
      `dangerouslySetInnerHTML`.
- [x] `SoftwareApplication`: `name: 'Bymax Bio'`, `applicationCategory: 'HealthApplication'`,
      `operatingSystem: 'iOS, Android'`, `offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' }`,
      `url`/`image`/`logo` absolute on `https://bymax.bio`, a localized `description`. **No fabricated
      `aggregateRating`** (omit unless the user supplies real numbers — explicitly do NOT copy fitness's 4.8/150).
- [x] `Organization`: `name: 'Bymax'`, `url: 'https://bymax.one'`, `logo` absolute, `sameAs` includes the real
      Bymax Bio profiles (X `https://x.com/bymaxbio`; add others only if confirmed — otherwise just X).
- [x] `FAQPage.mainEntity` is **exactly the 7 FAQ Q/A** built from the `faq` catalog for the rendered locale
      (pt-BR page → Portuguese Q/A, `/en` → English, `/es` → Spanish) — **not** hard-coded Portuguese on every
      locale. Each item is `{ '@type': 'Question', name, acceptedAnswer: { '@type': 'Answer', text } }`.
- [x] All URLs in the JSON-LD use the host from `lib/seo.ts` (`https://bymax.bio`, no `www`); the publisher org URL
      is `https://bymax.one`. The Google Rich Results test (8.6) validates `SoftwareApplication` + `FAQPage` with
      zero errors.
- [x] `dangerouslySetInnerHTML` is used **only** for these server-built JSON-LD scripts (our own data, never user
      input) — no `eslint-disable` to silence the rule; if the project's lint flags it, configure the rule at
      config level (allowed for vetted JSON-LD) rather than an inline suppression, OR document why it's safe.
- [x] **Universal gates** pass (type-check, lint, build); reviewed by `bymax-quality:code-reviewer`.

**Files to create / modify.**
- ✚ `apps/landing/src/lib/jsonLd.ts` (typed builders for the 3 blocks)
- ✎ `apps/landing/src/app/[locale]/page.tsx` (inject the 3 `<script>` blocks; read the `faq` catalog for the locale)

````text
ROLE: senior technical-SEO / structured-data engineer on the Bymax Bio landing.
PROJECT: Bymax Bio landing — pt-BR/en/es. STACK: Next 16 · next-intl · JSON-LD via dangerouslySetInnerHTML · no libs.
CURRENT PHASE: 8 — Task 8.4 of 6 (MIDDLE).

PRECONDITIONS:
- P7 done: the 7 FAQ Q/A live in the `faq` namespace of messages/{pt-BR,en,es}.json (rendered in the FAQ section).
- 8.1 done: apps/landing/src/lib/seo.ts gives SITE_URL (https://bymax.bio) + SITE_NAME.

REQUIRED READING (only these):
- bymax.one JSON-LD pattern: /Users/maximiliano/Documents/MyApps/bymax.one/src/app/[locale]/page.tsx
  (Organization/Service/FAQPage via dangerouslySetInnerHTML).
- bymax-fitness-ai FOUR blocks incl. SoftwareApplication:
  /Users/maximiliano/Documents/MyApps/bymax-fitness-ai/landing-page/src/app/layout.tsx
  (COPY the SoftwareApplication shape; DO NOT copy its fabricated aggregateRating 4.8/150).
- The SoftwareApplication seed (Bymax Bio facts): the JSON-LD block at the bottom of
  /Users/maximiliano/Documents/MyApps/bymax-bio-mobile/src/assets/images/web/head-snippet.html.
- The 7 FAQ Q/A (canonical pt-BR text): docs/landing/preview/Bymax Bio Landing.html #faq (lines ~526–562); the
  live source is the `faq` message catalog (read it for the current locale).
- docs/tasks/README.md (gates + Self-update); docs/plans/landing-page-plan.md § P8.

TASK: Build typed JSON-LD builders (SoftwareApplication + Organization + FAQPage) and inject all three into
[locale]/page.tsx, with the FAQPage built from the faq catalog FOR THE CURRENT LOCALE.

DELIVERABLES (exact paths; skeletons only):
1. apps/landing/src/lib/jsonLd.ts — typed builders, e.g.:
       import { SITE_URL, SITE_NAME } from '@/lib/seo'
       export const softwareApplicationLd = (description: string) => ({
         '@context': 'https://schema.org', '@type': 'SoftwareApplication',
         name: SITE_NAME, applicationCategory: 'HealthApplication', operatingSystem: 'iOS, Android',
         url: SITE_URL, image: `${SITE_URL}/og-image.png`, logo: `${SITE_URL}/logo-mark-512.png`,
         description, offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' }
       })   // NO aggregateRating unless real
       export const organizationLd = () => ({
         '@context': 'https://schema.org', '@type': 'Organization',
         name: 'Bymax', url: 'https://bymax.one', logo: `${SITE_URL}/logo-mark-512.png`,
         sameAs: ['https://x.com/bymaxbio']      // add more only if confirmed
       })
       export const faqPageLd = (faqs: { q: string; a: string }[]) => ({
         '@context': 'https://schema.org', '@type': 'FAQPage',
         mainEntity: faqs.map(({ q, a }) => ({
           '@type': 'Question', name: q,
           acceptedAnswer: { '@type': 'Answer', text: a }
         }))
       })
2. apps/landing/src/app/[locale]/page.tsx — read the faq catalog for the current locale (e.g. via
   getTranslations('faq') / t.raw, however P7 modeled the 7 items), build the 3 objects, and render:
       <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(softwareApplicationLd(desc)) }} />
       <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationLd()) }} />
       <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqPageLd(faqs)) }} />
   The 7 Q/A MUST come from the catalog so each locale's JSON-LD is in that locale.

CONSTRAINTS:
- Exactly 3 blocks: SoftwareApplication + Organization + FAQPage. NO fabricated aggregateRating/reviews.
- dangerouslySetInnerHTML is allowed ONLY for these server-built JSON-LD scripts (our data, never user input). Do
  NOT add an inline eslint-disable; if react/no-danger or similar fires, handle it at lint-config level for vetted
  JSON-LD or document the safety — zero inline suppression.
- URLs use SITE_URL from seo.ts (https://bymax.bio, no www); publisher org url = https://bymax.one.
- Strict TS, no `any`, JSDoc on each builder, English comments, <500 lines per file, zero suppression.
- Do NOT change tokens/components/visual output. Repo Prettier (singleQuote, no semicolons, no trailing comma,
  arrowParens avoid).

VERIFICATION:
- `turbo run type-check` → 0 errors; `turbo run lint` → clean; `pnpm --filter @bymax/landing build` → succeeds.
- Manual (`dev`): View Source on `/` → 3 application/ld+json scripts; on `/en` the FAQPage text is English, on
  `/es` it is Spanish. Paste each block into Google Rich Results / Schema.org validator → SoftwareApplication +
  FAQPage valid, 0 errors (8.6 formalizes this).
- Hand off to bymax-quality:code-reviewer before ✅.

COMPLETION PROTOCOL: per docs/tasks/README.md (set 8.4 ✅, tick boxes, update Task index + Progress + Last updated,
update P8 row + Overall % in the roadmap, append a Completion-log line). Commit only if asked:
`feat(landing): JSON-LD SoftwareApplication + Organization + FAQPage (P8.4)`.
````

---

### 8.5 — Favicons + `site.webmanifest` + `browserconfig.xml` + PWA/theme meta + font preconnect

`Status: ✅ Done · Priority: P0 · Size: M · Depends on: 8.1 · Agent: general-purpose`

**Description.** Copy the app's reusable web assets into `apps/landing/public/` and wire the PWA/theme `<head>`
plumbing in the **root** `app/layout.tsx` (the slim shell from P7), following the bymax.one root-layout pattern:
favicons, `manifest.json` (the app's, already correct) — or a `site.webmanifest` — `browserconfig.xml`,
`theme-color`/apple/ms meta, and font `preconnect`/`dns-prefetch`. The `icons` block authored in 8.1 must point at
these exact files. Per P1, fonts are self-hosted via `next/font` (no Google CDN request) — so add `preconnect`
**only if** a remote font/asset origin is actually used; otherwise add `dns-prefetch` for any third-party origin
the page does hit, and skip dead preconnects.

**Acceptance criteria.**
- [x] These files exist in `apps/landing/public/`, copied verbatim from
      `bymax-bio-mobile/src/assets/images/web/`: `favicon.ico`, `favicon-16x16.png`, `favicon-32x32.png`,
      `favicon-48x48.png`, `favicon-96x96.png`, `apple-touch-icon.png`, `icon-192.png`, `icon-512.png`,
      `icon-maskable-192.png`, `icon-maskable-512.png`, `mstile-150x150.png`, `logo-mark-512.png`, `og-image.png`,
      `twitter-card.png`, `manifest.json`, `browserconfig.xml`.
- [x] `apps/landing/public/manifest.json` (the app's) is present with `name: 'Bymax Bio'`,
      `theme_color`/`background_color: '#08070D'`, and the 4 PWA icons; icon `src` paths resolve from `public/`
      root (e.g. `/icon-192.png`). (If the team prefers the bymax.one filename `site.webmanifest`, rename
      consistently and update the `icons.other` manifest ref in 8.1.)
- [x] The **root** `app/layout.tsx` `<head>` contains: the favicon `<link>`s (or relies on the 8.1 `icons` block —
      pick one source of truth, no duplication), `<link rel="manifest" href="/manifest.json">`,
      `<meta name="theme-color" content="#08070D">`, `apple-mobile-web-app-*` (`capable`, `status-bar-style`,
      `title` = `Bymax Bio`), `application-name`, `msapplication-TileColor` `#08070D`, `msapplication-config`
      `/browserconfig.xml`.
- [x] `browserconfig.xml` references `/mstile-150x150.png` and `TileColor` `#08070D`.
- [x] Font resource hints are correct: since `next/font` self-hosts, **no** `fonts.gstatic.com` preconnect is added
      unless a remote font is truly used; any third-party origin the page does request has a `dns-prefetch`. No
      dead/duplicate preconnects.
- [x] `/manifest.json`, `/favicon.ico`, `/browserconfig.xml`, `/og-image.png`, `/twitter-card.png` are all served
      (200) in `dev` and `build`. No visible layout shift introduced.
- [x] **Universal gates** pass (type-check, lint, build); reviewed by `bymax-quality:code-reviewer`.

**Files to create / modify.**
- ✚ `apps/landing/public/*` (the favicon/PWA/og asset set listed above — copied)
- ✚ `apps/landing/public/manifest.json` · ✚ `apps/landing/public/browserconfig.xml`
- ✎ `apps/landing/src/app/layout.tsx` (root `<head>`: manifest + theme/PWA meta + font hints)

````text
ROLE: senior frontend / PWA-meta engineer on the Bymax Bio landing.
PROJECT: Bymax Bio landing — pt-BR/en/es. STACK: Next 16 · next/font (self-hosted) · static public/ assets · no libs.
CURRENT PHASE: 8 — Task 8.5 of 6 (MIDDLE).

PRECONDITIONS:
- 8.1 done: the metadata `icons` block references public/ favicon paths; the root app/layout.tsx is the slim P7
  shell (owns <html lang>+fonts). Fonts are self-hosted via next/font (P1) — there's no Google Fonts <link>.

REQUIRED READING (only these):
- bymax.one root layout (THE head pattern): /Users/maximiliano/Documents/MyApps/bymax.one/src/app/layout.tsx
  (favicons + manifest + theme/apple/ms meta + font preconnect) and its public/icons/{site.webmanifest,browserconfig.xml}.
- App assets to copy (authoritative): /Users/maximiliano/Documents/MyApps/bymax-bio-mobile/src/assets/images/web/
  (favicons, icon-*.png, mstile, logo-mark-512.png, og-image.png, twitter-card.png, manifest.json, browserconfig.xml,
  head-snippet.html for the exact tag values: theme-color #08070D, app title "Bymax Bio").
- docs/tasks/README.md (gates + Self-update); docs/plans/landing-page-plan.md § P8.

TASK: Copy the app web assets into apps/landing/public/ and wire the favicon/manifest/PWA/theme meta + font hints
in the root layout, matching bymax.one but with Bymax Bio's values (#08070D, "Bymax Bio", /browserconfig.xml).

DELIVERABLES:
1. Copy verbatim into apps/landing/public/ (do NOT regenerate/resize):
   favicon.ico, favicon-16x16.png, favicon-32x32.png, favicon-48x48.png, favicon-96x96.png, apple-touch-icon.png,
   icon-192.png, icon-512.png, icon-maskable-192.png, icon-maskable-512.png, mstile-150x150.png, logo-mark-512.png,
   og-image.png, twitter-card.png, manifest.json, browserconfig.xml.
   (Use `cp` from the web/ folder. manifest.json + browserconfig.xml already carry the right name/colors.)
2. apps/landing/src/app/layout.tsx — root <head> (single source of truth for favicons OR defer to the 8.1 `icons`
   block; do not duplicate). Add:
       <link rel="manifest" href="/manifest.json" />
       <meta name="theme-color" content="#08070D" />
       <meta name="mobile-web-app-capable" content="yes" />
       <meta name="apple-mobile-web-app-capable" content="yes" />
       <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent" />
       <meta name="apple-mobile-web-app-title" content="Bymax Bio" />
       <meta name="application-name" content="Bymax Bio" />
       <meta name="msapplication-TileColor" content="#08070D" />
       <meta name="msapplication-config" content="/browserconfig.xml" />
   Font hints: because next/font self-hosts, DO NOT add fonts.gstatic.com preconnect just because bymax.one does.
   Only add dns-prefetch/preconnect for an origin the page actually requests; otherwise add none.
3. Confirm apps/landing/public/manifest.json has name "Bymax Bio", theme/background #08070D, the 4 icons resolving
   from public/ root; and browserconfig.xml points at /mstile-150x150.png with TileColor #08070D.

CONSTRAINTS:
- Assets copied, not redrawn. No visible layout change. Theme color is #08070D everywhere (matches app + tokens).
- One source of truth for favicons (either the 8.1 metadata `icons` block OR explicit <link>s — not both).
- No dead preconnects. Strict TS / JSDoc / English comments / <500 lines / zero suppression on the layout file.
- Repo Prettier (singleQuote, no semicolons, no trailing comma, arrowParens avoid).

VERIFICATION:
- `turbo run type-check` → 0 errors; `turbo run lint` → clean; `pnpm --filter @bymax/landing build` → succeeds.
- Manual (`dev`): GET /manifest.json, /favicon.ico, /browserconfig.xml, /og-image.png, /twitter-card.png → all 200.
  View Source → theme-color #08070D, manifest + apple/ms meta present, app title "Bymax Bio". Lighthouse PWA/Best
  Practices show the manifest + maskable icons detected. No layout shift vs before.
- Hand off to bymax-quality:code-reviewer before ✅.

COMPLETION PROTOCOL: per docs/tasks/README.md (set 8.5 ✅, tick boxes, update Task index + Progress + Last updated,
update P8 row + Overall % in the roadmap, append a Completion-log line). Commit only if asked:
`feat(landing): favicons + manifest + PWA meta (P8.5)`.
````

---

### 8.6 — Verification (Lighthouse SEO 100 · Rich Results · served files · hreflang · OG/Twitter)

`Status: ✅ Done · Priority: P0 · Size: M · Depends on: 8.1, 8.2, 8.3, 8.4, 8.5 · Agent: general-purpose`

**Description.** Final phase gate — **verify and record only, no app behavior change.** Build the landing, run
Lighthouse SEO, validate the structured data with Google's Rich Results test, confirm `/sitemap.xml`, `/robots.txt`,
`/llms.txt` are served correctly, confirm hreflang + canonical are right per locale, and confirm the OG/Twitter
card renders in the debuggers. If any check fails, **STOP** and route the fix back to the owning task (8.1–8.5);
do not patch around it here. This task closes the phase.

**Acceptance criteria.**
- [x] **Lighthouse SEO = 100** on the production build of `/` (and spot-check `/en`, `/es`) — `pnpm --filter
      @bymax/landing build && start`, then Lighthouse (CLI or Chrome) SEO category = 100.
- [x] **Google Rich Results test** (or the Schema Markup Validator) validates **`SoftwareApplication`** and
      **`FAQPage`** with **zero errors** (Organization parses cleanly too).
- [x] `/sitemap.xml` served: exactly 3 `<url>` (bymax.bio, /en, /es) each with hreflang `<xhtml:link>` alternates;
      **no** `/api`, `/_next`, or `/dev` URL present. `/robots.txt` served: `*` rule (allow `/`, disallow `/api/` +
      `/_next/`), a block for **each** of the 9 AI bots, and `Sitemap: https://bymax.bio/sitemap.xml`.
      `/llms.txt` served (200, text/plain) with the structured summary.
- [x] **hreflang + canonical per locale** confirmed in View Source: `/` canonical = `https://bymax.bio` with
      `hreflang` `pt-BR/en/es`; `/en` canonical = `…/en`; `/es` canonical = `…/es`; OG `og:locale` matches
      (`pt_BR`/`en_US`/`es_ES`) with two `og:locale:alternate` each.
- [x] **OG / Twitter debuggers pass**: the card renders with the 1200×630 `og-image.png` / `twitter-card.png`,
      correct title/description, `summary_large_image`, `@bymaxbio`. (Use the Facebook Sharing Debugger / X Card
      Validator / a local OG preview; on a not-yet-public host, validate the emitted tags + image dimensions
      manually and note that the live debugger pass is pending DNS.)
- [x] **No domain leak**: grep the built `out`/server HTML + `robots.txt` + `sitemap.xml` + `llms.txt` for
      `bymax.one` (allowed only as the publisher Organization URL in JSON-LD), `bymax.fit`, `www.` → no
      unexpected matches; the production host is `https://bymax.bio` everywhere.
- [x] **Universal gates** pass (`turbo run type-check`, `turbo run lint`, `pnpm --filter @bymax/landing build`);
      reviewed by `bymax-quality:code-reviewer`; the crawler/headers surface re-checked by
      `bymax-quality:security-reviewer`.

**Files to create / modify.**
- _(none — verification + dashboards only; if a check fails, fix lands in the owning task 8.1–8.5)_

````text
ROLE: senior technical-SEO QA engineer on the Bymax Bio landing.
PROJECT: Bymax Bio landing — pt-BR/en/es. STACK: Next 16 Metadata API + route handlers · next-intl · native (no SEO libs).
CURRENT PHASE: 8 — Task 8.6 of 6 (LAST — closes the phase).

PRECONDITIONS:
- 8.1–8.5 done: per-locale generateMetadata; sitemap.ts + robots.ts (AI crawlers); llms.txt; 3 JSON-LD blocks;
  favicons + manifest + PWA meta. Production host confirmed as https://bymax.bio (no www).

REQUIRED READING (only these):
- docs/plans/landing-page-plan.md § P8 "Definition of Done".
- docs/tasks/README.md (universal gates + Self-update protocol).
- This file's tasks 8.1–8.5 acceptance criteria (the checks to validate).

TASK: Build + verify the full SEO/AI-discoverability surface; record results; close the phase. No behavior change.

DELIVERABLES (this task's deliverables ARE the checks — all must pass):
1. Lighthouse: `pnpm --filter @bymax/landing build` then serve (`next start`); run Lighthouse SEO on `/` (spot
   `/en`, `/es`) → SEO = 100. Capture the score.
2. Structured data: extract each application/ld+json block; run Google Rich Results test (or Schema validator) →
   SoftwareApplication + FAQPage valid, 0 errors (Organization parses).
3. Served files: GET /sitemap.xml (3 locale urls + hreflang, no internal urls), /robots.txt (* rule + 9 AI-bot
   blocks + Sitemap line), /llms.txt (200 text/plain).
4. hreflang + canonical: View Source on /, /en, /es → canonical + hreflang + og:locale(+alternate) correct per
   locale.
5. OG/Twitter: run the FB Sharing Debugger / X Card Validator (or validate tags+image 1200x630 locally if the host
   isn't public yet) → card renders, summary_large_image, @bymaxbio.
6. Domain-leak grep: search built HTML + robots.txt + sitemap.xml + llms.txt for `www.`, `bymax.fit`, and stray
   `bymax.one` (only allowed as the publisher Organization url) → clean.

CONSTRAINTS:
- This task changes NO app code — it verifies + records. If a check fails, STOP and route the fix to the owning
  task (8.1–8.5); do not patch around it here. Zero suppression remains banned.

VERIFICATION (self-referential — the deliverables above ARE the checks). All green:
- Lighthouse SEO = 100 ✓ · Rich Results SoftwareApplication+FAQPage valid ✓ · sitemap/robots/llms served ✓ ·
  AI-crawler rules present (9) ✓ · hreflang+canonical per locale ✓ · OG/Twitter card ✓ · no domain leak ✓ ·
  type-check+lint+build clean ✓ · code-reviewer + security-reviewer clean ✓.

COMPLETION PROTOCOL (this CLOSES the phase): per docs/tasks/README.md —
1. Set 8.6 ✅ + tick boxes; mark any remaining task rows ✅ in the Task index.
2. Header Progress → 6/6 + Last updated.  3. In docs/plans/landing-page-plan.md: set P8 → ✅ Done, progress 6/6,
   date; recompute Overall progress %; clear the Active-phase line; if P9 becomes unblocked, note it.
4. Append the final Completion-log line here.  5. Commit only if asked:
   `test(landing): verify SEO 100 + structured data + AI crawlers (P8.6)`.
````

---

## Completion log

> Append-only. One line per task completion: `- <N.x> ✅ YYYY-MM-DD — <one-line summary>`.

- 8.1 ✅ 2026-06-06 — per-locale `generateMetadata` + `lib/seo.ts` (env-driven SITE_URL, typed OG_LOCALE, per-locale keywords + copy)
- 8.2 ✅ 2026-06-06 — `sitemap.ts` (3 locale entries + hreflang) + `robots.ts` (9 named AI-crawler allow rules, internals disallowed)
- 8.3 ✅ 2026-06-06 — `public/llms.txt` + `public/llms-full.txt` (with all 7 FAQ Q/A)
- 8.4 ✅ 2026-06-06 — `lib/jsonLd.ts` typed builders + 3 JSON-LD blocks in `[locale]/page.tsx` (FAQPage per-locale from catalog)
- 8.5 ✅ 2026-06-06 — 16 assets copied to `public/`; PWA/theme meta wired in `[locale]/layout.tsx`
- 8.6 ✅ 2026-06-06 — type-check 0 errors, lint 0 warnings, build succeeds, 47/47 tests pass, security review PASS, code review PASS
