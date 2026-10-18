# Roadmap — Bymax Bio Landing Page

> **Source "spec"**: this repo has no `docs/specs/` file. The approved design inputs that act as the
> spec are, in priority order:
>
> 1. [`docs/landing/preview/`](../landing/preview/) — the **finished, hand-built** HTML/CSS/JS page. **This is the
>    pixel-and-effect source of truth. Replicating it exactly is the #1 acceptance criterion.**
> 2. [`docs/landing/DESIGN.md`](../landing/DESIGN.md) — locked design system (tokens, components, animation tiers).
> 3. [`docs/landing/BENCHMARK-E-BLUEPRINT.md`](../landing/BENCHMARK-E-BLUEPRINT.md) — competitive strategy + section rationale.
> 4. [`docs/landing/STACK.md`](../landing/STACK.md) — proposed stack (see **Decisions** — we deviate on animation libs).
>
> **Last updated**: 2026-09-09 · **Status**: 🔄 In Progress (P11 planned; historical P10 status requires reconciliation)
> **Reference projects studied**: `bymax.one` (Next 16 landing — SEO/i18n/lint), `bymax-fitness-ai` (a prior
> pnpm-workspaces example — different layout, **no Turborepo**, droplet deploy; consulted, not a structural/CI precedent).

---

## Status legend

| Emoji | Meaning     |
| ----- | ----------- |
| 📋    | ToDo        |
| 🔄    | In Progress |
| 👀    | Review      |
| ✅    | Done        |
| ⛔    | Blocked     |
| 🟡    | Partial     |

---

## Progress

> Update every time a phase moves status. Recompute % from the table below.

**Overall progress**: 🔄 10 / 12 phases done (83%) · P10 historical partial status retained · P11 planned (0/8 tasks)
**Next workstream**: P11 — store-readiness. The site is already online through Cloudflare/OpenNext;
P10's old Vercel deployment notes require evidence-based reconciliation, not automatic completion.
**Blocked**: —

---

## Phase dashboard

| ID  | Phase                                                                    | Status     | Progress | Size | Last updated |
| --- | ------------------------------------------------------------------------ | ---------- | -------- | ---- | ------------ |
| P0  | monorepo-bootstrap                                                       | ✅ Done    | 8/8      | M    | 2026-06-04   |
| P1  | landing-scaffold-and-tokens                                              | ✅ Done    | 6/6      | M    | 2026-06-04   |
| P2  | design-system-primitives                                                 | ✅ Done    | 9/9      | L    | 2026-06-04   |
| P3  | sections-shell (nav · hero · marquee · problem · footer)                 | ✅ Done    | 7/7      | L    | 2026-06-04   |
| P4  | sections-signature (pharmacokinetic pin · register · heatmap · pdf)      | ✅ Done    | 5/5      | L    | 2026-06-04   |
| P5  | sections-conversion (carousel · privacy · compare · pricing · faq · cta) | ✅ Done    | 6/6      | L    | 2026-06-05   |
| P6  | legal-pages                                                              | ✅ Done    | 5/5      | M    | 2026-06-05   |
| P7  | i18n-pt-en-es                                                            | ✅ Done    | 6/6      | L    | 2026-06-05   |
| P8  | seo-and-ai-discoverability                                               | ✅ Done    | 6/6      | L    | 2026-06-06   |
| P9  | performance-a11y-qa                                                      | ✅ Done    | 5/5      | M    | 2026-06-06   |
| P10 | ci-and-deploy                                                            | 🟡 Partial | 2/4      | M    | 2026-06-06   |
| P11 | [store-readiness](../tasks/phase-11-store-readiness.md)                  | 📋 ToDo    | 0/8      | L    | 2026-09-09   |

---

## Dependency graph

```
P0 ─ P1 ─ P2 ─ P3 ─ P4 ─ P5 ─ P7 ─ P8 ─ P9 ─ P10
                │                      │
                └──── P6 ──────────────┘
                 (legal — parallel to P3–P5, needs P2 chrome)
```

### Parallelization notes

- **P0 → P1 → P2** are strictly sequential (bootstrap → app + tokens → primitives). Everything depends on them.
- **P3, P4, P5** build the single landing page in three coherent slabs. They are sequential _by convention_
  (shared page file), but P4 and P5 are independent in content and could be split across two developers if the
  page composition is stubbed first.
- **P6 (legal)** can run in parallel with P3–P5 as soon as **P2** (shared chrome: nav, footer, section, card) exists.
- **P7 (i18n)** needs **P5** done — all copy must exist before it is extracted into message catalogs.
- **P8 (SEO)** needs **P7** (hreflang/canonical derive from the locale set) and **P5** (the FAQ feeds `FAQPage` JSON-LD).
- **P9 (QA)** gates on P3–P8. **P10 (CI/deploy)**: the CI gate can be scaffolded any time after P0; production
  deploy happens after P9.

---

## Global conventions

> Project-wide rules every phase respects. Adapted from `bymax.one` configs (with `bymax-fitness-ai` consulted only —
> different layout, no Turbo), `/bymax-workflow:standards`, and this repo's `docs/landing/DESIGN.md`. The matching Obsidian standard
> is `03 - Resources/Landing Pages/Bymax Landing Page Standard.md`.

| Area            | Rule                                                                                                                                                                                                     |
| --------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Monorepo        | pnpm workspaces + **Turborepo** (task pipeline + caching), `apps/*` + `packages/*`.                                                                                                                      |
| Package manager | `pnpm@10.x` (pinned via `packageManager`). Commit `pnpm-lock.yaml`.                                                                                                                                      |
| Node            | 24 LTS (`engines.node`).                                                                                                                                                                                 |
| Framework       | Next.js 16 (App Router) + React 19 + TypeScript 5.9 strict. **SSG / Server Components by default**; `'use client'` only for the interactive islands.                                                     |
| Styling         | Tailwind v4 (`@theme` tokens in CSS, no `tailwind.config.js`). Tokens mirror `DESIGN.md` 1:1.                                                                                                            |
| Dependencies    | **Minimize for supply-chain safety.** Prefer native Next/Web APIs over libs. 7-day rule (pin a version only if ≥7 days old) + `pnpm audit` before every add. See Decisions for the motion/lenis removal. |
| TypeScript      | `strict: true`, `moduleResolution: bundler`, `@/*` path alias. No `any`.                                                                                                                                 |
| Naming          | Components `PascalCase.tsx` (one major piece per file) · other files `camelCase.ts` · folders lowercase/`camelCase` · hooks `useX`.                                                                      |
| File size       | Small files. Components ideally < 200 lines; hard cap 500 — extract hooks/subcomponents past that.                                                                                                       |
| Comments        | **English only**, professional. JSDoc on every export. Comment the _why_.                                                                                                                                |
| Lint            | ESLint flat config + `@typescript-eslint`, `react`, `react-hooks`, `jsx-a11y`, `import` (ordered+alphabetized), `prettier`, `better-tailwindcss`.                                                        |
| Format          | Prettier — `singleQuote`, no semicolons, `tabWidth 2`, `trailingComma: none`, `printWidth 100`, `arrowParens: avoid` (matches `bymax.one`).                                                              |
| Editor          | `.vscode/settings.json` — format-on-save + `source.fixAll.eslint` + Prettier default formatter + `eslint.workingDirectories: [{mode:auto}]`.                                                             |
| Suppression     | **Banned**: `eslint-disable*`, `@ts-ignore`, `@ts-expect-error`, `as any`. Fix the root cause.                                                                                                           |
| Commits         | Conventional Commits. Never commit without explicit user request; never commit secrets.                                                                                                                  |
| Accessibility   | WCAG AA min. Full `prefers-reduced-motion` parity (the preview already ships it). Keyboard + focus rings + aria on icon-only controls.                                                                   |
| Fidelity        | **Every section, token, and effect must match `docs/landing/preview/`.** Reference the replication spec captured during P-work.                                                                          |

---

## Phase details

### P11 — store-readiness

- **Goal**: Align public disclosures and store-facing URLs with the evidenced mobile release.
- **Execution plan**: [Phase 11 — Store Readiness and Public Disclosure Alignment](../tasks/phase-11-store-readiness.md).
- **Scope**: Release-contract receipt, accurate localized marketing, legal/support pages, aliases and
  locale behavior, Cloudflare access diagnosis, SEO/assets, local QA and a limited production check.
- **Dependencies**: The mobile remediation plan (`bymax-bio-mobile/docs/tasks/phase-24-store-readiness.md`)
  supplies accepted product/data facts and qualified assets. Local scaffolding can proceed while facts
  are pending; final public claims and deployment depend on an accepted contract revision.
- **Ownership boundary**: Native code, store forms and submissions remain mobile/release work.
- **Current-source precedence**: Preserve visual design; replace outdated claims when contradicted by
  the accepted contract. Use the existing Cloudflare/OpenNext runtime, not historical Vercel steps.
- **Exit criteria**: All eight task checklists have evidence; localized disclosures match mobile;
  legal/support URLs have recorded results; any rate-limited verification remains explicitly pending.
  No production crawling, automatic WAF weakening or unapproved deployment/publication.

The phase numbering preserves the original roadmap. This supplemental workstream has its own task
dependencies; it does not require replaying completed phases or completing obsolete Vercel setup.

### P0 — monorepo-bootstrap

- **Goal**: Stand up the empty monorepo skeleton with all tooling green, so any app added later inherits the
  Bymax quality gates on day one.
- **Scope**:
  - In: `pnpm-workspace.yaml` (`apps/*`, `packages/*`); root `package.json` (private, `packageManager`, `engines`,
    scripts via `turbo run …`); `turbo.json` (pipeline `build`/`lint`/`type-check`/`dev`, `dependsOn: ['^build']`);
    root `tsconfig.base.json`; root `eslint.config.mjs` (flat,
    full plugin set); root `.prettierrc`; `.vscode/{settings.json,extensions.json}`; `.npmrc`; `.gitignore`;
    `.browserslistrc`; `.nvmrc`; `README.md` skeleton.
  - Out: any app code, any UI, CI workflow (P10), husky/commitlint (optional, deferred).
- **Definition of Done**:
  - [ ] `pnpm install` succeeds on a clean clone.
  - [ ] `turbo run lint type-check build` runs cleanly across the workspace.
  - [ ] Format-on-save + ESLint-fix-on-save verified in VS Code from the committed `.vscode/`.
  - [ ] Root configs match the documented Bymax landing standard (Obsidian).
- **Context / preconditions**: repo currently holds only `docs/` and `.git`. Fresh start.
- **Rules-of-phase**: root-level shared configs (not per-package duplication — improves on `bymax-fitness-ai`).
  Turborepo task pipeline (`dependsOn: ['^build']`). Pin every tool version (7-day rule).
- **References**: `bymax.one` (`eslint.config.mjs`, `.prettierrc`, `.vscode`), `bymax-fitness-ai`
  (`pnpm-workspace.yaml`, root scripts), `DESIGN.md`.
- **Size**: M
- **Tasks**: `/bymax-workflow:phase-tasks landing-page P0` → `docs/tasks/phase-00-monorepo-bootstrap.md`

---

### P1 — landing-scaffold-and-tokens

- **Goal**: Create `apps/landing` (Next 16) and encode the entire `DESIGN.md`/preview token system + fonts +
  global keyframes so every later phase styles from tokens, never hex.
- **Scope**:
  - In: `apps/landing` Next 16 App Router app; `next/font/google` self-hosting Instrument Serif + DM Sans +
    JetBrains Mono wired to `--font-*`; `globals.css` with Tailwind v4 `@theme` mirroring all colors, spacing,
    radii, the recurring lime-rgba scale, z-index scale; base `body`/`html` (smooth scroll + `scroll-margin-top`);
    the 5 global `@keyframes` (`pulse-glow`, `live-pulse`, `gentle-float`, `marquee`, `draw`); the `noise-overlay`; the `prefers-reduced-motion` base block; `cn()` helper
    (`clsx` + `tailwind-merge`) in `lib/`; a throwaway `/dev/tokens` page proving tokens render.
  - Out: real sections, real components (P2+).
- **Definition of Done**:
  - [ ] App boots with `pnpm --filter @bymax/landing dev`.
  - [ ] All `DESIGN.md` tokens available as Tailwind utilities; `/dev/tokens` shows swatches/type scale matching preview.
  - [ ] Fonts self-hosted (no Google CDN request), zero CLS on the font load.
  - [ ] `lime #A3FF3C` on `canvas #08070D` renders; reduced-motion neutralizes animations.
- **Context / preconditions**: P0 done.
- **Rules-of-phase**: tokens are the single source of truth — **never inline a hex**. Replace the preview's
  Google-Fonts `<link>` with `next/font`. Port `landing.css` token/keyframe layers largely as-is into the global layer.
- **References**: `docs/landing/preview/landing.css` (`:root`), `DESIGN.md` (Colors/Typography/Animation), `STACK.md` (`@theme` mapping).
- **Size**: M
- **Tasks**: `docs/tasks/phase-01-landing-scaffold-and-tokens.md`

---

### P2 — design-system-primitives

- **Goal**: Build the reusable, token-driven primitives the whole page composes from, so sections are assembly,
  not bespoke CSS.
- **Scope**:
  - In: `Button` (primary/secondary/ghost + `-lg`, pulse-glow), `Pill` (eyebrow/success/tag), `Card`
    (feature/emphasized), `Section` + `Container` + `Eyebrow` + `LimeDivider`, `Reveal` (IntersectionObserver
    fade-up client wrapper + stagger), `MetricCounter` (rAF count-up client), `PhoneFrame`, `GlassHud` (frosted
    HUD card), `LiveCard`, inline-SVG icon set (no icon-font; consider dropping `lucide-react` — preview uses
    inline SVG). Each primitive: typed props, JSDoc, < 200 lines.
  - Out: page sections (P3–P5).
- **Definition of Done**:
  - [ ] Every primitive renders on a `/dev/kitchen-sink` page, visually matching the preview's equivalents.
  - [ ] Client primitives respect `prefers-reduced-motion`.
  - [ ] Primitives live in `apps/landing/src/components/ui` and are reused across every section (shared **within the landing only** — no `packages/ui`).
- **Context / preconditions**: P1 tokens exist.
- **Rules-of-phase**: Server Component unless interactivity forces `'use client'`. One IntersectionObserver/rAF
  utility hook reused across primitives — no per-component observers duplicated. No animation library.
- **References**: `DESIGN.md` (Components), preview replication spec (effects §3).
- **Size**: L
- **Tasks**: `docs/tasks/phase-02-design-system-primitives.md`

---

### P3 — sections-shell (nav · hero · marquee · problem · footer)

- **Goal**: Establish the page shell and the most important screen — the hero — pixel-matching the preview.
- **Scope**:
  - In: sticky frosted `Nav`; `Hero` (eyebrow, serif headline, subhead, CTA pair, trust strip; 3 fanned
    `PhoneFrame`s; 3 `GlassHud` cards; floating helix backdrop; spotlight-cursor client layer); `Marquee`
    (CSS-only duplicated track, brand pills); `Problem` 6-card grid with bridge card; `Footer` (5 columns +
    disclaimer + bottom). Optimized assets (phone PNGs + logo via `next/image` AVIF/WebP).
  - Out: interactive data sections (P4), conversion sections (P5), real locale switching (P7).
- **Definition of Done**:
  - [ ] Nav/Hero/Marquee/Problem/Footer match the preview at desktop, tablet, mobile.
  - [ ] Hero glass HUD cards + spotlight + helix float behave as in preview; reduced-motion safe.
  - [ ] Marquee loops seamlessly with edge fades, pauses on hover, CSS-only.
  - [ ] Large logo PNGs replaced with optimized, correctly-sized images (no 1.3 MB payloads).
- **Context / preconditions**: P2 primitives.
- **Rules-of-phase**: hero is the page's argument — fidelity first. The "PT" badge is decorative until P7 (no
  switch logic yet). Mobile nav: match preview behavior (links hide < 900px — decide hamburger vs minimal in tasks).
- **References**: replication spec §1.1–1.4, §1.16–1.17; `DESIGN.md` hero/nav/footer.
- **Size**: L
- **Tasks**: `docs/tasks/phase-03-sections-shell.md`

---

### P4 — sections-signature (pharmacokinetic pin · register · heatmap · pdf)

- **Goal**: Reproduce the four signature, JS-driven sections that carry the product's "wow" — the differentiators.
- **Scope**:
  - In: **Pharmacokinetic sticky-pin** (300vh container, sticky frame, scroll-progress frame switcher, SVG
    chart with `getTotalLength()` path-draw, confidence band, dashed projection); **Register in 4 taps** (2D
    body-map screen + floating reminder HUDs); **Adherence heatmap** (90 cells from the pattern array, staggered
    fill-in on scroll, count-up metrics); **PDF-for-doctor** mock (rotated light card). All effects ported to
    small `'use client'` components using IntersectionObserver / `requestAnimationFrame` / scroll listeners.
  - Out: carousel/pricing/etc (P5).
- **Definition of Done**:
  - [ ] Sticky-pin: text frames cross-fade and progress dots advance with scroll exactly as preview; collapses to
        static stack < 1024px.
  - [ ] PK chart line draws on scroll; heatmap cells fill staggered; counters count up — all once, reduced-motion off.
  - [ ] All four sections match preview at every breakpoint.
  - [ ] Zero animation library used (native APIs only).
- **Context / preconditions**: P3 page composition exists.
- **Rules-of-phase**: keep the `66px` nav-offset in sync. rAF-throttle scroll handlers. Heatmap cells render in
  JSX (no inline `<script>`). Prefer precomputing path length to drop runtime reads where clean.
- **References**: replication spec §1.5–1.8 and §3–4 (effects + JS), `DESIGN.md` Tier-2 animations.
- **Size**: L
- **Tasks**: `docs/tasks/phase-04-sections-signature.md`

---

### P5 — sections-conversion (carousel · privacy · compare · pricing · faq · cta)

- **Goal**: Complete the page — the conversion and content half — so the full landing matches the preview end-to-end.
- **Scope**:
  - In: `Carousel` (5 tabs swapping phone + caption); `Privacy` (3 cards + onboarding-flow strip); `Comparison`
    table (Bymax vs others, ✓/✗ SVGs, highlighted column); `Pricing` (**2 cards** — featured "GRATUITO AGORA" +
    coming ghost; no waitlist/email — decisão 2026-06-04); `FAQ` (7 native `<details>`); closing `CtaBanner`;
    mobile `StickyCta` (appears after hero).
  - Out: i18n extraction (P7), JSON-LD/SEO (P8).
- **Definition of Done**:
  - [ ] All remaining sections render and behave per preview (carousel tabs, accordion, sticky CTA, ribbon).
  - [ ] Pricing shows 2 cards: featured with "GRATUITO AGORA" ribbon + coming ghost with inert "Em breve" span.
  - [ ] Full page top-to-bottom is a faithful reproduction of `docs/landing/preview/`.
- **Context / preconditions**: P3, P4.
- **Rules-of-phase**: FAQ uses native `<details>` (no JS). Comparison/pricing copy stays in component until P7 extraction. No email collection in this phase (waitlist removed — decisão 2026-06-04).
- **References**: replication spec §1.9–1.15, §1.18; `BENCHMARK-E-BLUEPRINT.md` (pricing/compare rationale).
- **Size**: L
- **Tasks**: `docs/tasks/phase-05-sections-conversion.md`

---

### P6 — legal-pages

- **Goal**: Ship the three legal pages with shared chrome, matching the preview's `legal/` prose.
- **Scope**:
  - In: `/privacidade`, `/termos`, `/aviso-medico` routes; shared legal layout (minimal nav "← Voltar ao site" +
    legal footer); card-based prose; "última atualização" meta. Source canonical text from the app's i18n bundles
    where they exist, else from the preview's `legal/*.html`.
  - Out: `/support` page (named in DESIGN.md/STACK.md but has no preview source — `/aviso-medico` is the third legal route). **Legal-page translations are IN scope for P7** (decided 2026-06-03: translate privacy/terms/disclaimer to en/es).
- **Definition of Done**:
  - [ ] Three legal routes render with shared chrome, linked from the footer.
  - [ ] Content matches the preview's privacy (14 cards), terms (16 cards), disclaimer (13 cards).
  - [ ] Real integrations named in privacy (PostHog, Sentry, RevenueCat) verified against the app before publishing.
- **Context / preconditions**: P2 chrome (nav/footer/section/card).
- **Rules-of-phase**: legal copy is authoritative — do not paraphrase; pull verbatim. Static, no JS.
- **References**: `docs/landing/preview/legal/*.html`, app `docs/legal/*` if present.
- **Size**: M
- **Tasks**: `docs/tasks/phase-06-legal-pages.md`

---

### P7 — i18n-pt-en-es

- **Goal**: Make the landing trilingual (pt-BR default, en, es) with next-intl, matching the Bymax i18n standard.
- **Scope**:
  - In: `next-intl` (`i18n/routing.ts`, request config, `proxy.ts` middleware, `[locale]` segment,
    `generateStaticParams`); extract **all** UI copy into `messages/{pt-BR,en,es}.json` (key parity enforced);
    functional `LanguageSwitcher`; `localePrefix: 'as-needed'` (pt-BR at `/`, `/en`, `/es`); source en/es copy from
    the app's curated i18n bundles (not machine translation).
    Legal pages (`privacidade`/`termos`/`aviso-medico`) move under the `[locale]` segment and are translated to en/es (curated, not machine); their copy joins the message catalogs with the same key-parity check.
  - Out: per-drug landing pages / comparison pages (future scope, not this roadmap).
- **Definition of Done**:
  - [ ] `/`, `/en`, `/es` render fully translated; switcher preserves the current path.
  - [ ] All three message catalogs have identical key sets (parity check passes).
  - [ ] Each locale statically generated (SSG); no hard-coded UI strings remain in components.
- **Context / preconditions**: P5 (all copy exists to extract).
- **Rules-of-phase**: middleware file is `proxy.ts` (Next 16 convention). Locale set is the single source of truth
  in `routing.ts`. Curated copy per language — no auto-translation.
- **References**: `bymax.one` (`i18n.ts`, `src/i18n/routing.ts`, `proxy.ts`, `messages/`), app i18n bundles
  (`src/shared/i18n/bundles/*`).
- **Size**: L
- **Tasks**: `docs/tasks/phase-07-i18n-pt-en-es.md`

---

### P8 — seo-and-ai-discoverability

- **Goal**: Professional SEO for Google **and** AI answer engines (ChatGPT, Claude, Perplexity, Gemini).
- **Scope**:
  - In: per-locale `generateMetadata` (title/description/keywords/canonical + hreflang/OpenGraph/Twitter);
    `sitemap.ts` + `robots.ts` (allow `/`, disallow internals, **named allow rules for the 9 AI crawlers `GPTBot`,
    `OAI-SearchBot`, `ChatGPT-User`, `ClaudeBot`, `Claude-Web`, `anthropic-ai`, `Google-Extended`, `PerplexityBot`,
    `CCBot`**, superseded on 2026-10-17: training crawlers are now disallowed and AI search/user-fetch bots
    admitted, see `apps/landing/src/app/robots.ts` and its test `robots.test.ts`); `llms.txt` (+ optionally `llms-full.txt`);
    JSON-LD (`SoftwareApplication` + `Organization` + `FAQPage` built from the 7 FAQs); favicons + web manifest
    (reuse `src/assets/images/web/` from the app); resource hints; `metadataBase`.
  - Out: backlink/off-page SEO; the `theglp1list` community-vote funnel (product/ops, not the landing build).
- **Definition of Done**:
  - [ ] Lighthouse SEO = 100; Rich Results test validates `SoftwareApplication` + `FAQPage`.
  - [ ] `/sitemap.xml`, `/robots.txt`, `/llms.txt` served correctly; hreflang+canonical present per locale.
  - [ ] Named AI search and user-fetch crawlers explicitly allowed (training crawlers disallowed, see Scope); OG/Twitter
    preview renders correctly (debuggers pass).
- **Context / preconditions**: P7 (locales) and P5 (FAQ).
- **Rules-of-phase**: SEO via Next Metadata API + metadata route handlers (native, no libs). Replace all
  placeholder domain/brand/social handles. Keep canonical on the production host consistently.
- **References**: `bymax.one` SEO playbook (`generateMetadata`, `sitemap.ts`, `robots.ts`, JSON-LD),
  `bymax-fitness-ai` landing (4 JSON-LD blocks incl. `SoftwareApplication`).
- **Size**: L
- **Tasks**: `docs/tasks/phase-08-seo-and-ai-discoverability.md`

---

### P9 — performance-a11y-qa

- **Goal**: Hit the premium-SaaS quality bar and lock fidelity before launch.
- **Scope**:
  - In: image optimization audit (AVIF/WebP, correct sizes, lazy below-fold); `next/font` + `optimizeCss`;
    full `prefers-reduced-motion` audit; accessibility pass (focus rings, aria-labels on icon buttons, color
    contrast, keyboard order, alt text); responsive QA at 375/768/1024/1440; cross-section fidelity diff vs preview;
    file-size (<500 lines) + English-comment + zero-suppression audit.
  - Out: new features.
- **Definition of Done**:
  - [ ] Lighthouse: Performance ≥ 95, Accessibility ≥ 95, SEO = 100, Best Practices ≥ 95.
  - [ ] Core Web Vitals within `STACK.md` targets (LCP < 1.8s, CLS < 0.1, total page < 500 KB).
  - [ ] `turbo run lint type-check` clean, zero suppressions; no file > 500 lines; all comments English.
  - [ ] Side-by-side review confirms effect parity with `docs/landing/preview/`.
- **Context / preconditions**: P3–P8.
- **Rules-of-phase**: no regressions to fidelity for the sake of a metric — both must pass.
- **References**: `STACK.md` performance targets, `DESIGN.md` accessibility/reduced-motion.
- **Size**: M
- **Tasks**: `docs/tasks/phase-09-performance-a11y-qa.md`

---

### P10 — ci-and-deploy

- **Goal**: Gate every PR and ship to production.
- **Scope**:
  - In: `.github/workflows/ci.yml` (PR gate: `dependency-review` → `type-check` → `lint` → `build`); Vercel
    project + `vercel.json` + custom domain + per-PR preview deploys; production env vars (`NEXT_PUBLIC_SITE_URL`)
    set in Vercel; optional `dependabot.yml`.
  - Out: published npm packages / lib-grade CI (only relevant if `packages/ui` is ever published).
- **Definition of Done**:
  - [ ] CI runs on PRs and blocks on lint/type/build/dependency-review failures.
  - [ ] Production deploy is live on the chosen domain with HTTPS; preview deploys post per PR.
  - [ ] No secret committed; env configured in Vercel.
- **Context / preconditions**: P9 green.
- **Rules-of-phase**: CI mirrors local gates exactly. `--frozen-lockfile` in CI.
- **References**: `bymax-fitness-ai` `.github/workflows` (deploy precedent) + vault `GitHub-Actions/Bymax-Conventions`.
- **Size**: M
- **Tasks**: `docs/tasks/phase-10-ci-and-deploy.md`

---

## Decisions & open questions

> Items 1–9 were **resolved with the user on 2026-06-03**.

1. **Monorepo = pnpm workspaces + Turborepo, `apps/*` + `packages/*`.** ✅ _Decided: Turborepo from the start._
   `turbo.json` declares the `build`/`lint`/`type-check`/`dev` pipeline (`dependsOn: ['^build']`); root scripts run
   via `turbo run …` (task caching now + clean orchestration as future `apps/*`/`packages/*` are added). Note: with a single app today this is a deliberate bet on the planned `apps/web` + `apps/api`; until `packages/*` exist the `dependsOn: ['^build']` pipeline is a thin task-runner — accepted overhead for future-proofing.
2. **No `motion`/`lenis` — native only.** ✅ _Decided: replicate the preview with native CSS +
   IntersectionObserver/`requestAnimationFrame`._ The preview uses **zero** animation libraries, so this matches it
   exactly **and** minimizes supply-chain surface. Keep `clsx` + `tailwind-merge`; prefer inline-SVG icons over
   `lucide-react`. Supersedes `STACK.md` (which listed motion+lenis) on this point.
3. **Shared components are landing-scoped.** ✅ _Decided: components are shared only within the landing_ —
   co-located in `apps/landing/src/components` (a `ui/` subfolder for primitives). No `packages/ui` is planned;
   they lift out cleanly if a future app ever needs them.
4. **i18n pt-BR/en/es now (P7).** ✅ _Decided: all three locales at launch_ via next-intl, curated copy per
   language (sourced from the app's i18n bundles), `localePrefix: 'as-needed'` (pt-BR at `/`).
5. **AI-engine SEO additions (P8).** `bymax.one` has no `llms.txt` and no named AI-crawler rules; we add both plus
   `SoftwareApplication` + `FAQPage` JSON-LD to court ChatGPT/Claude/Perplexity. _✅ Decided 2026-06-03 — additive; the named allow-list was the 9-bot set defined in P8 (superseded 2026-10-17, see P8 Scope)._
6. **Tailwind v4 + Node 24 LTS.** v4 per `STACK.md`/fitness landing (`bymax.one` is still v3). Node 24 LTS
   (Active LTS; matches `bymax.one`'s 24.x — fitness is 20.x — we standardize on **24** across `.nvmrc`/`engines.node`/CI). _✅ Decided 2026-06-03 (Node 24, aligning with `bymax.one`)._
7. **App folder name.** Landing lives at `apps/landing` (leaving `apps/web` for a future authenticated app and
   `apps/api` for a future backend). _✅ Decided 2026-06-03._
8. **Analytics on the landing = none (site does not track).** ✅ _Decided 2026-06-03._ The privacy page's PostHog/Sentry telemetry disclosures refer to the **mobile app**; the marketing site ships no product analytics (at most Vercel Analytics). The privacy copy must carry a scope note to that effect (handled in P6).
9. **License = proprietary.** ✅ _Decided 2026-06-03._ No OSS LICENSE file; this is a private marketing repo (P0 must not invent one).

---

## Update protocol

When a phase moves status:

1. Edit its row in the **Phase dashboard** — status emoji + progress + last-updated.
2. Update the **Overall progress** counter and percentage.
3. Update **Active phase** and **Blocked** at the top.
4. If ✅ Done, append a one-line entry to the **Completion log** below.
5. If a downstream phase becomes unblocked, flip it 📋 → 🔄 (or just notify).
6. Commit with `chore(roadmap): landing-page phase <N> → <status>`.

---

## Completion log

> Append-only. One line per phase completion.

- 2026-06-04 — Phase 0 ✅ monorepo-bootstrap: pnpm workspaces + Turborepo, strict tsconfig base, zero-suppression ESLint flat config, Prettier, VS Code settings, Husky/commitlint/lint-staged. Empty-workspace `turbo run lint type-check build` green; all tooling pinned exact, `pnpm audit` clean.
- 2026-06-04 — Phase 1 ✅ landing-scaffold-and-tokens: `apps/landing` Next 16 App Router app (Tailwind v4 `@theme` mirroring the preview tokens 1:1, self-hosted next/font, 5 keyframes + reduced-motion, `cn()` + Vitest at 100%, `/dev/tokens` proof page). Build SSG green, `next dev` boots, fonts self-hosted (no Google CDN), audit clean after a postcss security override.
- 2026-06-04 — Phase 2 ✅ design-system-primitives: the token-driven primitive library under `apps/landing/src/components/ui` (`Button`, `Pill`, `Eyebrow`, `LimeDivider`, `Card`+`CardNum`/`CardTitle`, `Section`+`Container`+`SectionHead`, `Reveal`, `MetricCounter`, `LiveCard`, `PhoneFrame`, `GlassHud`, inline-SVG icon set) + the shared `useReveal` hook and `lib/countUp` math, all proven on `/dev/kitchen-sink`. `globals.css` gained the named lime-alpha token ladder (`--color-lime-a05..a70`) and the base `.reveal` classes (P1 gap). No new deps (no `lucide`). Gates: `type-check` 0, `lint` 0/0, `vitest` 11 passing @ 100% lib coverage, `next build` green; security/code/typescript reviews applied (incl. scrubbing plan refs, `MetricCounter` start-time sentinel + `aria-label`, icon `aria-label`, phone-left `opacity-[0.92]`).
- 2026-06-04 — Phase 4 ✅ sections-signature: the four signature data sections composed into `app/page.tsx` between the problem grid and the P5 slot — the pharmacokinetic sticky-pin (`#nivel`, 300vh Server Component with a behavior-only `PinScrollSync` client island for rAF-throttled scroll + pure `computePinIndex`, `PkChart` SVG with the `useDrawOnView` line-draw), the register section (PhoneFrame + two reminder GlassHuds), the adherence heatmap (90 JSX cells from a typed pattern + staggered IO fill + two MetricCounters), and the rotated PDF-for-doctor mock (scoped non-brand print palette). globals.css gained the `.draw-line` base rules and the documented `.pdf-mock` print block; `GlassHud` gained an optional `valueClassName`. Native APIs only (no motion/lenis). Gates: type-check 0, lint 0/0, vitest 19 passing @ 100% lib coverage (incl. `pinProgress`), `next build` SSG green, Prettier clean, zero suppression / zero plan-refs; security + typescript + code reviews applied.
- 2026-06-04 — Phase 3 ✅ sections-shell: the page shell + hero composed in `app/page.tsx` — `Nav`, `Hero` (`HeroCopy` + `HeroStage` + `SpotlightCursor` island), `Marquee`, `Problem` (`#recursos`), `Footer`, mobile `StickyCta`, plus placeholder anchors so every nav/CTA hash resolves. Server Components by default; only the cursor glow and the sticky-CTA IO toggle are `'use client'`. `globals.css` gained the `.spotlight` cursor-glow rules + a base `a:focus-visible` ring; `PhoneFrame` extended with a `sizes` hint; `next.config.ts` set `images.formats` (AVIF/WebP) + baseline security headers; the noise-overlay moved into the layout. All imagery via `next/image` — the ~1.3 MB logo PNGs now serve as KB AVIF/WebP sized to box. Gates: `type-check` 0, `lint` 0/0, `next build` SSG green, Prettier clean, zero suppression / zero plan-refs; security + code reviews applied (nav `aria-label`, focus rings, image `sizes`, security headers, inert legal links).
- 2026-06-05 — Phase 6 ✅ legal-pages: three static, zero-JS legal routes under an `(legal)` route group — `/privacidade` (14 shield cards + `Privacy-first` success pill), `/termos` (16 document-glyph cards + inline `/privacidade` link), `/aviso-medico` (13 `alert` info-circle cards, SAMU 192 preserved) — all verbatim to `docs/landing/preview/legal/`. Shared chrome: `LegalNav` (sticky frosted bar + "← Voltar ao site"), `LegalFooter` (3 cross-links, current highlighted via `aria-current`), and a `LegalCard` prose primitive whose `.legal-card` styling is ported 1:1 to tokens as arrayed arbitrary Tailwind descendant variants (no `globals.css` change); 4 legal glyphs (`ArrowLeftIcon`/`ShieldIcon`/`FileTextIcon`/`InfoCircleIcon`) added to the shared icon set. The landing `Footer` legal column now points at the routes (Next `<Link>`). PostHog/Sentry/RevenueCat verified against the canonical `privacy-policy.md`; a required analytics-scope note clarifies those are mobile-app-only and the site ships no product analytics (roadmap Decision #8). Discovery: the preview defines **no** `.alert` surface — the disclaimer's `alert` variant differs only by the info-circle glyph (all glyphs lime, same surface). Gates: type-check 0, lint 0/0, Prettier clean, `next build` SSG green with all three routes `○ (Static, zero client JS)`; card counts 14/16/13 verified at the prerendered-HTML level, compiled CSS carries the prose rules (no silent-no-compile), browser parity vs the preview confirmed; security + code + TypeScript reviews applied (scrubbed a plan-stage comment ref, tightened the variant→icon map type, clarified an icon JSDoc).
- 2026-06-05 — Phase 5 ✅ sections-conversion: the conversion half composed into `app/page.tsx` after the PDF mock in preview order — `Carousel` (app-tour client tablist over a unit-tested `nextTabIndex` helper: 5 tabs, cross-fading `next/image` stage, verbatim caption panels, WAI-ARIA roving `tabIndex` + Arrow/Home/End), `Privacy` (`#privacidade`: 3 icon cards + the 5-step `.privacy-flow`), the single `LimeDivider`, `Comparison` (7-row typed table, highlighted lime `us` column, price row), `Pricing` (`#precos`: 2 cards — featured CSS `::before` "GRATUITO AGORA" ribbon + dimmed inert-`Em breve` coming card), `Faq` (`#faq`: 7 native `<details>`, first open, CSS-only `+`→`×` via an `aria-hidden` span + `group-open`, copy reused by the future `FAQPage` JSON-LD), and the closing `CtaBanner` (CSS `::after` radial glow). One client island (the carousel); everything else is a static Server Component. No `globals.css` changes (all effects are token-driven Tailwind utilities); native APIs only. Gates: `type-check` 0, `lint` 0/0, Prettier clean, `vitest` 28 passing @ 100% lib coverage (incl. `tablist`), `next build` SSG green, zero suppression / zero plan-refs; an adversarial multi-agent review (parity / a11y+TS / quality / security) applied the confirmed findings (FAQ marker moved to an `aria-hidden` span; plan-stage refs scrubbed). A follow-up fix-all pass then aligned the shared `IconBase` to the preview's sharp (butt/miter) default caps app-wide — a fidelity fix that also sharpens the already-shipped P3/P4 icons (the preview only rounds the chart line, reproduced by `PkLine`, and the helix, which is a PNG asset) — corrected the coming-card dim to the canonical `opacity-55` token (the arbitrary `opacity-[0.55]` compiled to no rule in Tailwind v4.3, so the card had been rendering un-dimmed — a silent parity bug), and `z-[1]`→`z-1`; a second adversarial verification pass confirmed all three faithful at the compiled-CSS level with zero regressions.
- 2026-06-05 — Phase 7 ✅ i18n-pt-en-es: trilingual landing via **next-intl@4.13.0** (pt-BR default served at `/`, `/en` + `/es` prefixed, `localePrefix: as-needed`). Routes moved under `app/[locale]` with per-locale `<html lang>` and `setRequestLocale` — all three locales **SSG** (zero dynamic). Every visible UI string (16 page-ordered namespaces) plus the three legal pages was extracted to `messages/pt-BR.json` and read via `useTranslations`/`t.raw`/`t.rich`; the legal pages gained per-locale `generateMetadata`. Curated **en.json + es.json** at **100% key parity (433 keys)** — reusing the `bymax-bio-mobile` app bundles for legal/disclaimer wording — enforced by `scripts/check-i18n-parity.mjs` (wired into `package.json check:i18n` + `turbo`). A functional, accessible `LanguageSwitcher` (typed `@/i18n/routing` helpers) replaced the static "PT" badge and preserves the path on switch in both directions. **Zero** hard-coded UI strings; **zero** Portuguese in source outside `messages/` (comments scrubbed to English, dev-demo strings Englished). Gates: type-check 0, lint 0/0, Prettier clean, i18n parity OK, `next build` SSG green for all three locales (zero `MISSING_MESSAGE`); pt-BR render **byte-identical** to pre-i18n (only the pricing ribbon moved CSS-pseudo → a real translatable `<span>`, pixel-faithful); a **real-browser** switcher walkthrough (both directions + keyboard open/close/focus) confirmed; security review clean (0 crit/high/med — locale validated before the dynamic catalog import, switcher locale type-constrained, `t.rich` injection-safe), code reviews applied (switcher migrated to an accessible disclosure pattern with focus-on-open + Escape).

---

## Sign-off

When this roadmap is approved, scaffold the first phase's task file:

```
/bymax-workflow:phase-tasks landing-page P0
```

Then repeat per phase (`P1`, `P2`, …) — **one phase at a time**, waiting for approval between each.
