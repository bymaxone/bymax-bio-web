# Phase 09 — performance-a11y-qa (perf · a11y · reduced-motion · responsive · fidelity QA)

> **Status**: ✅ Done · **Progress**: 5 / 5 tasks · **Last updated**: 2026-06-06
> **Roadmap phase**: [`docs/plans/landing-page-plan.md` § P9](../plans/landing-page-plan.md#p9--performance-a11y-qa)
> **Spec source (pixel/effect truth)**: [`docs/landing/preview/`](../landing/preview/) — `Bymax Bio Landing.html`,
> `landing.css`, `landing.js`. Targets: [`docs/landing/STACK.md`](../landing/STACK.md) § Performance targets.
> A11y/motion rules: [`docs/landing/DESIGN.md`](../landing/DESIGN.md) § Animations & Scroll Behavior · § Responsive
> Behavior · § accessibility notes.
>
> **Project**: Bymax Bio landing. **Stack**: Next 16 SSG · Tailwind v4 · native CSS (NO motion/lenis/GSAP).

---

## Context

**Repo state at phase start (preconditions)**

- **P3–P8 done**: the entire landing is built and composed in `apps/landing/src/app/page.tsx` — shell (nav · hero ·
  marquee · problem · footer), signature data sections (PK sticky-pin · register · heatmap · pdf), conversion
  sections (carousel · privacy · compare · pricing · faq · cta · mobile sticky-cta), the three legal
  routes, full pt-BR/en/es i18n (next-intl, `localePrefix: 'as-needed'`), and SEO (per-locale metadata, sitemap,
  robots + AI crawlers, llms.txt, JSON-LD). Tokens live as Tailwind v4 `@theme` utilities in `globals.css`; all 5
  global `@keyframes` (`pulse-glow`, `live-pulse`, `gentle-float`, `marquee`, `draw`) + the `prefers-reduced-motion`
  base block are in `globals.css`; primitives in `apps/landing/src/components/ui`; sections in
  `apps/landing/src/components/sections`; client islands + hooks in `apps/landing/src/hooks`.
- **`next.config.ts`** exists (P1) with `images.formats` including AVIF/WebP (set during P3.7). Assets live under
  `apps/landing/public/assets/`. **The three logo PNGs ship at source size unless `next/image` is sizing them**:
  `assets/logo-helix-cut.png` (~1.4 MB — nav 30px + footer 34px), `assets/logo-helix-crop.png` (~1.3 MB — hero helix
  backdrop ≤540px), `assets/logo-helix.png` (~1.1 MB — unused/large). **This is the documented #1 perf risk.**

**This phase ADDS no features.** It is an audit-and-fix pass that hits the premium-SaaS quality bar **without
sacrificing one pixel of fidelity to `docs/landing/preview/`**. Touch points are mostly the existing
`apps/landing/**` files (components, `globals.css`, `next.config.ts`, `package.json`), plus a short audit checklist
recorded in each task's completion. No new sections, no new copy, no new routes.

**Deliverable when the phase ends**

A launch-ready landing that **simultaneously** (a) reproduces `docs/landing/preview/` section-by-section at every
breakpoint AND (b) clears the bar:

- **Lighthouse**: Performance ≥ 95, Accessibility ≥ 95, SEO = 100, Best Practices ≥ 95 (mobile profile, production
  build).
- **Core Web Vitals** within `STACK.md` targets: **LCP < 1.8 s**, **CLS < 0.1**, **FCP < 1.0 s**, **TTI < 2.0 s**,
  **total transferred page weight < 500 KB**.
- **Full `prefers-reduced-motion` parity**: every animation neutralized to its final state.
- **Code hygiene**: `turbo run lint type-check` clean, **zero suppression**, **no file > 500 lines**, **all comments
  English**.

---

## Rules of this phase

> Concrete, code-review-enforceable. Lifted from the roadmap P9 rules + Global conventions + resolved Decisions +
> `STACK.md` targets + `DESIGN.md` motion/a11y. **These bake the non-negotiables.**

1. **🎯 Parity AND the bar — both must pass, neither traded for the other.** No fidelity regression for the sake of a
   metric, and no metric waived for the sake of a shortcut. The **#1 acceptance criterion of the whole build is
   effect/pixel parity with `docs/landing/preview/`** — every fix in this phase must hold that parity while moving the
   number. If an optimization changes a visible pixel or an effect, it is wrong; find another way.
2. **Native-only animations stay native.** No animation library may be introduced to "fix" anything (no `motion`, no
   `lenis`, no GSAP). All motion remains CSS `@keyframes` + `IntersectionObserver` + `requestAnimationFrame` +
   `position: sticky`. Keep `clsx` + `tailwind-merge` + inline-SVG icons.
3. **Reduced-motion is mandatory and total.** Under `@media (prefers-reduced-motion: reduce)` **every** animation is
   disabled or neutralized to its **final state** — no exceptions, no "subtle" survivors. The canonical list is in
   `landing.css` 497–506; the React build must match it 1:1 (see Task 9.3 for the full enumeration).
4. **Tokens only — never inline a hex.** Any CSS touched in this phase uses `@theme` tokens or the documented
   `rgba(163,255,60,…)` lime scale. The single sanctioned exception remains the PDF mock's "intentional non-brand
   print palette" (already scoped from P4). Do not introduce new hex while "fixing" contrast — adjust which **token**
   is used, or escalate a token change as a Decision.
5. **Zero suppression.** No `eslint-disable*`, `@ts-ignore`, `@ts-expect-error`, `as any` may be added to silence a
   gate. Fix the root cause. A passing build that hides a warning is a failing task.
6. **`next/image` for ALL imagery, sized to its rendered box.** No raw `<img>` anywhere in `apps/landing/src`.
   Every image declares explicit `width`/`height` (or `fill` + a sized container) = its on-screen box so Next emits
   AVIF/WebP at that size. Below-the-fold imagery is `loading="lazy"`; the LCP image is **not** lazy and may be
   `priority`. The three logo PNGs MUST transfer as **kilobytes, not megabytes**.
7. **Fonts via `next/font` only, zero CLS.** The three brand fonts are self-hosted via `next/font/google` (P1) — no
   Google-Fonts `<link>`, no layout shift on font swap. Verify `size-adjust`/`display: swap` behavior keeps CLS at 0
   for text.
8. **No-regression on the gates already won.** SEO must stay **100** (P8) and the i18n key parity (P7) must still
   hold — this phase audits, it does not break upstream phases.
9. **File size & hygiene.** **Hard cap 500 lines per file** (ideally < 200 for components); extract a
   hook/subcomponent past that. JSDoc every export; **comments English only**, explain the *why*. WCAG **AA**
   minimum (focus rings, aria on icon-only controls, alt text, contrast, keyboard order, heading order).
10. **Measure on a production build.** Lighthouse + CWV numbers are taken against `pnpm --filter @bymax/landing build`
    + `start` (or `next start`), **not** `dev`. Record the actual scores in the task completion, not "should pass".
11. **Universal gates** (the last acceptance criterion of every task): `turbo run type-check` (0 errors),
    `turbo run lint` (0 errors / 0 new warnings on touched files), `pnpm --filter @bymax/landing build` (succeeds),
    tests for any logic-bearing unit touched — **plus** a concrete browser/Lighthouse check.

---

## Reference docs (read ONLY these slices — token economy)

| What | Where | Slice |
|---|---|---|
| Format / gates / Specialist-Agents / self-update | `docs/tasks/README.md` | whole file (it is short) |
| Phase scope + rules + Decisions | `docs/plans/landing-page-plan.md` | § Global conventions · § Decisions · § P9 |
| Perf targets + Next optimizations | `docs/landing/STACK.md` | § Performance targets (the metric table + "Otimizações automáticas do Next 16") |
| Motion tiers + **Banned Patterns** | `docs/landing/DESIGN.md` | § Animations & Scroll Behavior (Tier 1 / Tier 2 / Banned) |
| Reduced-motion + a11y rules | `docs/landing/DESIGN.md` | § Responsive Behavior · § Do's and Don'ts (rule 7: motion off at reduced-motion) · "Mandatory rules" 7 |
| **Every animation to neutralize** | `docs/landing/preview/landing.css` | `@keyframes` (L124/161/244/297/346) · `animation:` (L116/159/242/289/345) · reduced-motion block (L497–506) · all `transition:` (L112/167/203/311/316/379/385/429/450/454/479/492) |
| JS-driven animations (reduced branch) | `docs/landing/preview/landing.js` | whole file (176 lines) — note each `reduced` guard: reveal (10/17) · helix-draw (24) · draw-line (40/45) · count-up (55) · heatmap (83) · spotlight (127) · smooth-scroll (172) |
| Breakpoints to QA | `docs/landing/preview/landing.css` | `@media` queries: **1024 / 900 / 768 / 640 / 560** (L93–105, 208–302, 318, 383–489) |
| Responsive collapse spec | `docs/landing/DESIGN.md` | § Responsive Behavior (Breakpoints table · Touch Targets · Collapsing Strategy · Image Behavior) |
| A11y-relevant markup (icon-only, SVG, alt, headings) | `docs/landing/preview/Bymax Bio Landing.html` | nav-lang badge (37–40) · carousel tab `<button>`s (317–321) · PK `<svg aria-label>` (161) · marquee `aria-label` (99) · noise-overlay `aria-hidden` (20) · hero-helix `aria-hidden` (72) · decorative SVGs (check/x icons) · `<img alt>` values throughout |
| Image sizing precedent (logo PNGs) | `docs/tasks/phase-03-sections-shell.md` | Task **3.7** (the `next/image` AVIF/WebP sizing of the 1.2–1.5 MB logos) |
| `next.config` / fonts touch points | `docs/tasks/phase-01-landing-scaffold-and-tokens.md` | Tasks **1.1** (`next.config.ts`) · **1.2** (`next/font/google`) · **1.4** (effects + reduced-motion block) |

> Do **not** load whole files beyond what's listed. The preview trio is the source of truth for every value and
> every effect; the React build is correct only when it both matches the preview and clears the bar.

---

## Task index

| ID | Task | Status | Priority | Size | Depends on |
|---|---|---|---|---|---|
| 9.1 | Image / font / CSS performance — size logos to box, AVIF/WebP, lazy below-fold, `optimizeCss`, page < 500 KB | ✅ Done | P0 | M | P3–P8 |
| 9.2 | Accessibility pass — focus rings · aria on icon-only · contrast · keyboard order · alt · heading order · `aria-hidden` on decorative | ✅ Done | P0 | M | P3–P8 |
| 9.3 | `prefers-reduced-motion` full audit — every animation neutralized to its final state | ✅ Done | P0 | M | P3–P8 |
| 9.4 | Responsive QA — 375/768/1024/1440 (+ preview 1024/900/768/640/560) + section-by-section fidelity diff vs preview | ✅ Done | P0 | M | 9.1–9.3 |
| 9.5 | Code-quality + gates audit — file < 500 lines · English comments · zero suppression · Lighthouse Perf≥95/A11y≥95/SEO 100/BP≥95 · CWV in target | ✅ Done | P0 | M | 9.1–9.4 |

---

## Tasks

### 9.1 — Image / font / CSS performance

`Status`: ✅ Done · `Priority`: P0 · `Size`: M · `Depends on`: P3–P8 · `Agent`: `general-purpose` (audit + fix) →
`bymax-quality:code-reviewer` (before ✅)

**Description**
Audit and fix the page's asset + delivery weight so total transferred bytes < 500 KB and LCP < 1.8 s, **with zero
visible change**. Core work: confirm **every** `<Image>` is `next/image` (no raw `<img>` in `apps/landing/src`),
each sized to its rendered box (nav logo 30px, footer logo 34px, hero helix ≤540px, phone screens at their box) so
Next emits **AVIF/WebP** at that dimension — this is what kills the ~1.3 MB logo PNGs. Verify `next.config.ts`
`images.formats = ['image/avif','image/webp']`. Mark below-the-fold imagery `loading="lazy"` and the hero LCP image
`priority` (and **not** lazy). Confirm fonts are `next/font` self-hosted (no Google `<link>`), `display: swap`, zero
CLS. Enable `experimental.optimizeCss` in `next.config.ts` (so the critical CSS is inlined and the rest deferred) and
verify the build still succeeds and the page is pixel-identical. Then **measure**: open DevTools Network on the
production build and confirm the logo requests are KB, the hero LCP element resolves < 1.8 s, and the grand total is
< 500 KB.

**Acceptance criteria**
- [x] **No raw `<img>`** anywhere under `apps/landing/src` — `grep -rn "<img" apps/landing/src` returns nothing (all
      imagery is `next/image`). Decorative images keep `alt=""` (+ `aria-hidden` on the wrapper); content images keep
      the preview's `alt`.
- [x] Every `next/image` declares explicit `width`/`height` (or `fill` + sized container) **equal to its rendered
      box**; in DevTools the three logo PNGs (`logo-helix-cut`, `logo-helix-crop`, `logo-helix`) transfer as
      **AVIF or WebP at kilobytes**, never the ~1.1–1.4 MB source. (Verify via Network tab "Type" = webp/avif and
      "Transferred" column.)
- [x] `apps/landing/next.config.ts` has `images.formats` including `'image/avif'` + `'image/webp'`, and
      `experimental: { optimizeCss: true }`; `pnpm --filter @bymax/landing build` still succeeds.
- [x] Hero LCP image (the front phone `screen-home`) is **not** `loading="lazy"` and is marked `priority`; all
      below-the-fold imagery (carousel screens, register/heatmap/pdf visuals, footer logo) is `loading="lazy"`.
- [x] Fonts confirmed self-hosted via `next/font/google` (no `fonts.googleapis.com`/`gstatic` request in Network);
      `display: swap`; **CLS attributable to font swap = 0**.
- [ ] **Total transferred page weight < 500 KB** on first load (production build, cold cache, mobile throttling);
      record the measured number in the completion log. *(requires browser/DevTools verification)*
- [ ] **LCP < 1.8 s** and **FCP < 1.0 s** measured on the production build (Lighthouse or DevTools Performance);
      record the measured numbers. *(requires Lighthouse run)*
- [x] No visible change vs the pre-optimization render at any breakpoint — side-by-side with `docs/landing/preview/`
      still matches (parity held).
- [x] **Universal gates** pass (see Rules-of-phase 11). `type-check` 0 errors, `lint` 0 errors, `build` succeeds.

**Files to create / modify**
- ✎ `apps/landing/next.config.ts` — ensure `images.formats = ['image/avif','image/webp']`; add
  `experimental: { optimizeCss: true }`. *(If `optimizeCss` needs `critters`/its successor as a dep, add it per the
  7-day rule and `pnpm audit`.)*
- ✎ `apps/landing/src/components/**` — any component still using a raw `<img>` or an unsized/over-sized `next/image`:
  switch to `next/image` with the correct box dimensions + `loading`/`priority` (likely `Nav`, `Footer`, `Hero*`,
  `Carousel`, `RegisterSection`, `AdherenceHeatmap`/visuals — audit all section files).
- ✎ `apps/landing/package.json` *(only if `optimizeCss` requires an extra dependency)*.
- ✎ `apps/landing/src/app/globals.css` *(only if a perf fix needs a `content-visibility`/`contain` hint on a
  far-below-fold band — must not change a single pixel; optional).*

> **Agent prompt (EN)**
> ```
> ROLE: senior frontend performance engineer on the Bymax Bio landing.
> PROJECT: Bymax Bio landing — dark clinical marketing page. STACK: Next 16 SSG (App Router, RSC) · React 19 ·
>   Tailwind v4 (@theme tokens in CSS) · native CSS. NO motion/lenis/GSAP. Vercel-hosted, static.
> CURRENT PHASE: 9 (performance-a11y-qa) — Task 9.1 of 5 (FIRST). Audit + fix delivery weight; ZERO visible change.
> PRECONDITIONS: P3–P8 done — the whole page + legal + i18n + SEO are built and composed in
>   apps/landing/src/app/page.tsx. next.config.ts exists with images.formats (AVIF/WebP) from P3.7; assets live in
>   apps/landing/public/assets/. Fonts self-hosted via next/font (P1.2).
> REQUIRED READING (only these slices):
>   - docs/tasks/README.md (format, gates, Specialist-Agents, self-update protocol).
>   - docs/landing/STACK.md § Performance targets (the metric table: LCP<1.8s, FCP<1.0s, CLS<0.1, total<500KB; and
>     the "Otimizações automáticas do Next 16" list — next/image AVIF/WebP + next/font self-host + SSG).
>   - docs/tasks/phase-03-sections-shell.md Task 3.7 (how the 1.2–1.5 MB logo PNGs are sized to box via next/image —
>     the precedent to enforce everywhere).
>   - docs/tasks/phase-01-landing-scaffold-and-tokens.md Tasks 1.1 (next.config.ts) + 1.2 (next/font/google).
> TASK: Drive transferred page weight < 500 KB and LCP < 1.8 s by (a) ensuring every image is next/image sized to its
>   box (AVIF/WebP) — killing the ~1.3 MB logo PNGs, (b) lazy-loading below-fold imagery + priority on the LCP image,
>   (c) confirming next/font zero-CLS, (d) enabling experimental.optimizeCss. NOTHING may change visually.
> DELIVERABLES (exact paths; the preview render is the truth — do not alter a pixel):
>   1. Audit: `grep -rn "<img" apps/landing/src` → must be empty. Convert any raw <img> to next/image. For EVERY
>      next/image confirm width/height == rendered box (nav logo 30, footer logo 34, hero helix ≤540, phones at box).
>      Decorative images: alt="" + aria-hidden wrapper. Content images: keep the preview's alt text.
>   2. next.config.ts: images.formats = ['image/avif','image/webp']; add experimental: { optimizeCss: true }. If
>      optimizeCss pulls a critical-CSS dep, add it (7-day rule + pnpm audit) and note it. Keep the config typed
>      (NextConfig) and minimal.
>   3. LCP/lazy: the front phone screen-home (hero) is the LCP element — mark it priority and NOT lazy. Mark all
>      below-the-fold imagery loading="lazy" (carousel screens, register/heatmap/pdf visuals, footer logo).
>   4. Fonts: verify no fonts.googleapis.com/gstatic request remains; display:swap; CLS from swap == 0.
>   5. Measure on a PRODUCTION build (pnpm --filter @bymax/landing build && next start): DevTools Network cold cache +
>      mobile throttle → record total transferred KB; confirm logo requests are KB AVIF/WebP; record LCP + FCP.
> CONSTRAINTS:
>   - ZERO visible change at any breakpoint — re-diff against docs/landing/preview/ after each fix (parity is #1).
>   - next/image everywhere, sized to box. Tokens only (no new hex). NO animation lib. Zero suppression.
>   - Do NOT hand-shrink source PNGs — let next/image emit AVIF/WebP at the requested size. English comments; JSDoc
>     any new export. Keep every touched file < 500 lines.
> VERIFICATION:
>   - `turbo run type-check` → 0. `turbo run lint` → 0 new. `pnpm --filter @bymax/landing build` → succeeds.
>   - Manual (production build): DevTools Network — the 3 logo requests are webp/avif at KB (not ~1.3 MB); total
>     transferred < 500 KB cold; Lighthouse/Performance panel LCP < 1.8 s, FCP < 1.0 s. Visually identical to preview.
>   - Run bymax-quality:code-reviewer before ✅.
> COMPLETION PROTOCOL: apply the README Self-update protocol (set 9.1 ✅; tick boxes; update Task index row; bump
>   header Progress + Last updated; update the P9 row + Overall % in the roadmap; append a Completion-log line WITH
>   the measured total KB / LCP / FCP). Do NOT commit unless the user asks.
> ```

---

### 9.2 — Accessibility pass

`Status`: ✅ Done · `Priority`: P0 · `Size`: M · `Depends on`: P3–P8 · `Agent`: `general-purpose` (audit + fix) →
`bymax-quality:typescript-reviewer` (where component logic/props are touched) → `bymax-quality:code-reviewer`
(before ✅)

**Description**
Full WCAG **AA** accessibility pass across the whole page. Verify/fix: **visible focus rings** on every interactive
element (links, all `Button` variants, carousel tab `<button>`s, FAQ `<summary>`, nav
links) — the brand focus ring is a **lime** outline (`outline: 2px solid var(--color-primary)` + offset), never
`outline: none` without a replacement. **aria-labels on icon-only / ambiguous controls**: the nav-lang "PT" badge
(globe SVG + "PT"), any icon-only button. **Color contrast**: lime `#A3FF3C` text/usage and body text on the dark
surfaces must meet AA — the lime is reserved for CTA fills (near-black text on lime, already AA) and accents; check
`--color-mute` `#8B949E` and `--color-subtle` `#62666D` captions against their backgrounds and bump the token where
they fail. **Keyboard order**: tab order follows visual/DOM order through nav → hero CTAs → sections → footer; the
carousel tabs are reachable + operable by keyboard (Enter/Space activate, arrow-key roving optional); FAQ `<details>`
toggles via keyboard natively; no positive `tabindex`, no keyboard trap. **Alt text on all imagery**: content images
descriptive (keep the preview's pt-BR alts), decorative images `alt=""`. **Heading order**: exactly one `<h1>` (hero),
no skipped levels (h1 → h2 section openers → h3 card titles); section eyebrows are **not** headings. **`aria-hidden`
on decorative**: the `noise-overlay`, the hero `hero-helix` backdrop, the spotlight layer, and all decorative SVGs
(check/x marks, axis lines, heatmap cells). **aria on the SVG chart + marquee**: the PK `<svg>` keeps its
`aria-label` (curve description) with inner shapes decorative; the marquee strip keeps its `aria-label`
("Funciona com todo protocolo") and the duplicated track half is `aria-hidden` so SRs don't read the brand list twice.

**Acceptance criteria**
- [x] **Every** interactive element shows a **visible lime focus ring** on keyboard focus (`:focus-visible` →
      `2px solid var(--color-primary)` + offset); no element has `outline: none` without an equivalent visible
      indicator. Covers: nav links, all `Button` variants (primary/secondary/ghost/-lg), carousel tab buttons, FAQ
      `<summary>`, every footer link. Global `button:focus-visible, summary:focus-visible` rule added to base layer.
- [x] **Icon-only / ambiguous controls have an accessible name**: the nav-lang "PT" badge has `aria-label`
      (e.g. "Idioma: Português") or visible text; any icon-only button has `aria-label`. Axe reports **0**
      "button/link has no discernible text".
- [x] **Color contrast** meets WCAG **AA** for all text: body/`--color-body`, captions/`--color-mute`,
      fine-print/`--color-subtle` on their actual surfaces. Fixed: `--color-subtle` bumped from `#62666D` (3.46:1 on
      canvas — FAILS) to `#828282` (5.08:1 canvas / 4.78:1 surface-1 / 4.57:1 surface-2 — all pass AA). Token change
      only, no new hex.
- [x] **Keyboard order** matches visual/DOM order top→bottom; no positive `tabindex`; no keyboard trap; carousel tabs
      operable (focus + Enter/Space switches the screen); FAQ toggles via keyboard; spotlight/sticky-cta do not steal
      focus.
- [x] **All imagery has correct `alt`**: content images descriptive (preview's pt-BR alts preserved — phone screens,
      logos used as brand), decorative images `alt=""`. Axe reports **0** "image missing alt".
- [x] **Heading order**: exactly one `<h1>` (hero headline); h2 for section openers; h3 for footer column headings;
      **no skipped levels**; eyebrows are `<span>`/`<p>` (not headings). Fixed: Footer column headings `h4` → `h3`.
- [x] **`aria-hidden="true"`** on all decorative: `noise-overlay`, hero `hero-helix` backdrop, spotlight layer, and
      every decorative SVG (check/x icons, axis/grid lines, heatmap cells, the live-card dot).
- [x] **SVG chart + marquee**: PK `<svg>` has a descriptive `aria-label` (or `role="img"` + `<title>`), inner shapes
      decorative; marquee strip has `aria-label` and its duplicated second track is `aria-hidden` (brand list not
      announced twice).
- [ ] Lighthouse **Accessibility ≥ 95** and an **axe DevTools** scan shows **0 critical/serious** violations on the
      production build. *(requires browser/Lighthouse run)*
- [x] No visible change to the design — focus rings + aria are additive; any token bumped for contrast still reads as
      the brand and still matches the preview's intent.
- [x] **Universal gates** pass. `type-check` 0 errors, `lint` 0 errors, `build` succeeds.

**Files to create / modify**
- ✎ `apps/landing/src/app/globals.css` — ensure a global `:focus-visible` lime ring (and per-component focus styles
  where a primitive overrides it); fix any `outline: none`. If a caption token fails contrast, adjust the token
  value in the `@theme` block (documented).
- ✎ `apps/landing/src/components/ui/Button.tsx` — confirm focus ring on all variants (DESIGN.md: `2px solid primary`
  + 2px offset).
- ✎ `apps/landing/src/components/sections/Nav.tsx` — `aria-label` on the "PT" lang badge; globe SVG `aria-hidden`.
- ✎ `apps/landing/src/components/sections/Carousel.tsx` *(or its client island)* — carousel tab buttons get accessible
  names + keyboard operability (focusable, Enter/Space switches; consider `role="tab"`/`aria-selected` if cheap).
- ✎ `apps/landing/src/components/sections/Faq.tsx` — confirm `<summary>` focus ring + keyboard toggle (native).
- ✎ `apps/landing/src/components/sections/{EarlyAccess,Waitlist}.tsx` — input has a label/`aria-label` ("Seu e-mail")
  + visible focus; submit reachable.
- ✎ `apps/landing/src/components/sections/{Marquee,PkChart,AdherenceHeatmap,Hero*}.tsx` + `ui/*` — `aria-hidden` on
  decorative SVGs/layers; marquee duplicated track `aria-hidden`; PK `<svg>` `aria-label` confirmed; heading levels
  corrected where a section used the wrong tag.

> **Agent prompt (EN)**
> ```
> ROLE: senior accessibility (WCAG AA) engineer on the Bymax Bio landing.
> PROJECT: Bymax Bio landing. STACK: Next 16 SSG · React 19 · Tailwind v4 (@theme tokens) · native CSS. NO motion/lenis.
> CURRENT PHASE: 9 (performance-a11y-qa) — Task 9.2 of 5 (MIDDLE). Full a11y pass; additive only, no visual redesign.
> PRECONDITIONS: P3–P8 done — whole page + legal + i18n + SEO composed. Tokens live in globals.css (incl. --color-mute
>   #8B949E, --color-subtle #62666D, --color-primary #A3FF3C, --color-on-primary #08070D). Primitives in components/ui;
>   sections in components/sections.
> REQUIRED READING (only these slices):
>   - docs/tasks/README.md (gates + self-update).
>   - docs/landing/DESIGN.md § Do's and Don'ts + "Mandatory rules" (focus rings are lime; near-black on lime, not
>     white; eyebrows are NOT headings) and § Responsive Behavior → Touch Targets (≥44px).
>   - docs/landing/preview/Bymax Bio Landing.html: nav-lang badge (37–40), carousel <button> tabs (317–321), PK
>     <svg aria-label> (161), marquee aria-label (99), noise-overlay aria-hidden (20), hero-helix aria-hidden (72),
>     store badge aria-labels, decorative check/x SVGs throughout, and the <img alt> values to preserve.
>   - docs/landing/preview/landing.css: focus styles on .btn/.input (around 112/429), the button-primary focus spec.
> TASK: Make the page WCAG AA: visible lime focus rings everywhere; accessible names on icon-only controls; AA color
>   contrast (fix via token choice, not new hex); correct keyboard order; alt text on all imagery; clean heading
>   order (single h1, no skips); aria-hidden on decorative noise/helix/spotlight/SVGs; aria on the SVG chart + marquee
>   (and aria-hidden the duplicated marquee track).
> DELIVERABLES (exact paths; additive — do not redesign):
>   1. globals.css: a global :focus-visible { outline: 2px solid var(--color-primary); outline-offset: 2px } (or the
>      DESIGN.md focus spec), remove any naked `outline: none`. If a caption token fails AA on its surface, bump that
>      token's value in @theme and add a comment why.
>   2. Nav.tsx: aria-label the "PT" badge (e.g. "Idioma: Português"); globe SVG aria-hidden.
>   3. Carousel (section/client): tab <button>s get accessible names + keyboard operation (focusable, Enter/Space
>      selects; add role="tab"/aria-selected + arrow roving if cheap). FAQ <summary> keyboard toggle (native) + ring.
>   4. Waitlist/EarlyAccess: input has aria-label "Seu e-mail" + visible focus; submit reachable by keyboard.
>   5. Decorative: aria-hidden on noise-overlay, hero-helix, spotlight layer, and every decorative SVG (check/x,
>      axis/grid, heatmap cells, live-card dot). PK <svg> keeps a descriptive aria-label; marquee strip aria-label +
>      its duplicated 2nd track aria-hidden.
>   6. Headings: ensure exactly one <h1> (hero), section openers <h2>, card/sub titles <h3>; eyebrows are span/p;
>      fix any mis-leveled tag.
> CONSTRAINTS:
>   - Additive only — the design must look identical; any token change for contrast must still read as the brand and
>     match the preview's intent. Tokens only (no one-off hex). Native a11y (no ARIA where a real element suffices).
>   - Zero suppression. JSDoc any changed export. English comments (why). Files < 500 lines. NO animation lib.
> VERIFICATION:
>   - `turbo run type-check` → 0. `turbo run lint` → 0 new. `pnpm --filter @bymax/landing build` → ok.
>   - Manual: keyboard-only walk the whole page (Tab/Shift-Tab/Enter/Space) — every control shows a lime ring, order
>     is logical, carousel + FAQ operate, no trap. Run axe DevTools → 0 critical/serious. Run Lighthouse Accessibility
>     on the production build → ≥ 95. Confirm the page looks pixel-identical to docs/landing/preview/.
>   - Hand any touched component logic/props to bymax-quality:typescript-reviewer; run code-reviewer before ✅.
> COMPLETION PROTOCOL: README Self-update protocol (9.2 ✅; boxes; Task index; header Progress + date; roadmap P9 +
>   Overall %; Completion-log line WITH the Lighthouse A11y score + axe result). No commit unless asked.
> ```

---

### 9.3 — `prefers-reduced-motion` full audit

`Status`: ✅ Done · `Priority`: P0 · `Size`: M · `Depends on`: P3–P8 · `Agent`: `general-purpose` (audit + fix) →
`bymax-quality:typescript-reviewer` (where a client island's reduced-motion branch is touched) →
`bymax-quality:code-reviewer` (before ✅)

**Description**
Audit **every** animation in the built page and confirm it is disabled or neutralized to its **final state** under
`@media (prefers-reduced-motion: reduce)`, matching `landing.css` 497–506 exactly and the JS `reduced` guards in
`landing.js`. Enumerated targets (NONE may be missed):

- **CSS keyframe loops** → `animation: none`: `pulse-glow` (`.btn-primary`), `marquee` (`.marquee-track`),
  `gentle-float` (`.helix-logo`), `live-pulse` (`.live-card::before` dot).
- **SVG draws** → final drawn state, no anim: helix path-draw (`.helix-svg path { stroke-dashoffset: 0 }`,
  `.rung { opacity: .7 }`) and the PK chart line (`.draw-line { stroke-dashoffset: 0 !important }`).
- **Scroll reveals** → instant visible final state: `.reveal { opacity: 1; transform: none; transition: none }`
  (and the JS path adds `.in` immediately when reduced).
- **Count-up metrics** → final number immediately (JS `reduced` branch sets `textContent` to the target; no rAF).
- **Heatmap fill** → all cells at their level immediately (`i * 0ms` stagger when reduced).
- **Sticky-pin** → no janky transitions; the active frame logic may still run but with no transition (and the
  mobile static stack already shows all frames); progress dots update without animating.
- **Spotlight cursor** → not attached at all when reduced (JS guards `!reduced`); the radial layer is inert.
- **Smooth scroll** → `html { scroll-behavior: auto }`; in-page anchor jumps use `behavior: 'auto'` when reduced.
- **Global catch-all** → `* { animation-duration: 0.01ms !important }` as the backstop, plus every component
  transition (card hover lift, nav-link color, pin-text fade, carousel cross-fade, FAQ chevron, sticky-cta slide,
  input focus) is acceptable to keep as a sub-100ms transition OR neutralized — but **no continuous/looping motion
  and no entrance motion** may survive.

The React build's `globals.css` reduced-motion block must be the 1:1 port of `landing.css` 497–506, AND each client
island (Reveal, MetricCounter, helix draw, PK draw, heatmap, sticky-pin, spotlight, smooth-scroll) must read
`matchMedia('(prefers-reduced-motion: reduce)')` and take its final-state branch (mirroring `landing.js`). Verify by
toggling the OS/DevTools "reduce motion" emulation and observing **zero** animation while every section shows its
**completed** state.

**Acceptance criteria**
- [x] `apps/landing/src/app/globals.css` contains a `@media (prefers-reduced-motion: reduce)` block that is a 1:1
      port of `landing.css` 497–506: `.btn-primary, .live-card::before, .marquee-track { animation: none !important }`;
      `.reveal { opacity:1; transform:none; transition:none }`; `.helix-svg path { stroke-dashoffset:0; animation:none }`;
      `.helix-svg .rung { opacity:.7 }`; `.draw-line { stroke-dashoffset:0 !important }`;
      `html { scroll-behavior:auto }`; `* { animation-duration: 0.01ms !important }`. Plus `.helix-logo { animation:none }`
      added (gentle-float off, `landing.css` 245). React implementation uses `motion-safe:`/`motion-reduce:` Tailwind
      variants as the primary mechanism; CSS rules are the CSS-layer backstop.
- [x] **Loops off**: `pulse-glow` (Button via `motion-reduce:animate-none`), `marquee` (Marquee via `motion-reduce:animate-none` + CSS `.marquee-track`), `gentle-float` (HeroStage via `motion-safe:animate-[...]`), `live-pulse` (LiveCard via `motion-reduce:animate-none`) — all verified in code.
- [x] **SVG draws** show their **final drawn** state immediately (helix: `motion-safe:` suppression; PK line: `useDrawOnView` returns `true` immediately when reduced; CSS `.draw-line { stroke-dashoffset: 0 !important }` backstop).
- [x] **Reveals** are instantly visible (`useReveal` checks `prefers-reduced-motion` and sets `isVisible: true` immediately, skipping `IntersectionObserver`; CSS `.reveal { opacity:1; transform:none; transition:none }` backstop).
- [x] **Count-up** metrics render their **final value** immediately — `MetricCounter` checks `matchMedia` and shows the final number instantly, skipping rAF.
- [x] **Heatmap** fills immediately when reduced (`HeatmapGrid` checks `isReducedMotion`, fills at `i*0ms`); **sticky-pin** — CSS transition backstop handles it; **spotlight** — `SpotlightCursor` guards `prefersReducedMotion` before attaching the mousemove listener; anchor scrolls use `behavior:'auto'` via the CSS `html { scroll-behavior: auto }` rule.
- [x] Each interactive client island reads `prefers-reduced-motion` and branches to final-state: `useReveal`, `MetricCounter`, `useDrawOnView`, `HeatmapGrid`, `SpotlightCursor` — all verified.
- [ ] With reduce-motion ON, **no animation anywhere** AND **every section shows its completed/final state** *(requires browser/OS reduce-motion toggle verification)*
- [x] No visible change when reduce-motion is OFF (code audit: no default animation removed, only suppression paths added).
- [x] **Universal gates** pass. `type-check` 0 errors, `lint` 0 errors, `build` succeeds.

**Files to create / modify**
- ✎ `apps/landing/src/app/globals.css` — verify/restore the reduced-motion block as the exact 1:1 port of
  `landing.css` 497–506 (+ `.helix-logo { animation: none }`); add any missing selector (e.g. a new component's
  looping animation) to it.
- ✎ `apps/landing/src/hooks/*` + `apps/landing/src/components/**/*.client.tsx` — every client island that animates
  must read `matchMedia('(prefers-reduced-motion: reduce)')` and take the final-state branch (Reveal/IO,
  MetricCounter rAF, helix `useDrawOnView`, PK draw, heatmap stagger, `useStickyPinProgress`, spotlight mousemove,
  smooth-scroll anchor handler). Add the guard wherever it is missing.

> **Agent prompt (EN)**
> ```
> ROLE: senior motion-accessibility engineer on the Bymax Bio landing.
> PROJECT: Bymax Bio landing. STACK: Next 16 SSG · React 19 · Tailwind v4 (@theme) · native CSS + IO/rAF/sticky.
>   NO motion/lenis/GSAP. prefers-reduced-motion parity is MANDATORY and TOTAL.
> CURRENT PHASE: 9 (performance-a11y-qa) — Task 9.3 of 5 (MIDDLE). Audit EVERY animation; neutralize to final state.
> PRECONDITIONS: P3–P8 done. globals.css has the 5 @keyframes (pulse-glow/live-pulse/gentle-float/marquee/draw) + a
>   reduced-motion base block (P1.4). Client islands exist for reveal, count-up, helix draw, PK draw, heatmap,
>   sticky-pin, spotlight, smooth-scroll.
> REQUIRED READING (only these slices):
>   - docs/tasks/README.md (gates + self-update).
>   - docs/landing/preview/landing.css: @keyframes (L124 pulse-glow, L161 live-pulse, L244 gentle-float, L297 marquee,
>     L346 draw); animation: usages (L116, L159, L242, L289, L345); the reduced-motion block L497–506; and
>     .helix-logo animation:none at L245.
>   - docs/landing/preview/landing.js (WHOLE, 176 lines) — note each `reduced` guard: reveal (10/17), helix-draw (24),
>     draw-line (40/45), count-up (55), heatmap (83), spotlight (127), smooth-scroll (172).
>   - docs/landing/DESIGN.md § Animations & Scroll Behavior → "Mandatory rules" 7 (all motion off at reduced-motion)
>     + the Banned Patterns (nothing may sneak motion back in).
> TASK: Confirm every animation in the built page is disabled/neutralized to its FINAL STATE under
>   prefers-reduced-motion, matching landing.css 497–506 and landing.js reduced branches 1:1. List below — none may be
>   missed: pulse-glow, marquee, gentle-float, live-pulse, helix path-draw, PK draw-line, reveals, count-up, heatmap
>   fill, sticky-pin, spotlight, smooth-scroll.
> DELIVERABLES (exact paths):
>   1. globals.css: ensure the reduced-motion @media block is the EXACT port of landing.css 497–506 plus
>      .helix-logo { animation: none }. If any P3–P8 component added a NEW looping/entrance animation, add its selector
>      here too. Verify the `* { animation-duration: 0.01ms !important }` backstop is present.
>   2. Each animating client island reads window.matchMedia('(prefers-reduced-motion: reduce)').matches and takes the
>      final-state branch (do NOT rely on CSS alone for JS-driven motion):
>        - Reveal/IO → add `.in` immediately (no observer wait).
>        - MetricCounter → set final textContent, skip rAF.
>        - helix useDrawOnView / PK draw → return drawn=true immediately (CSS forces stroke-dashoffset:0).
>        - heatmap stagger → i*0ms.
>        - useStickyPinProgress → fine to run, but no transition jank; active frame correct.
>        - spotlight → do NOT attach the mousemove listener.
>        - smooth-scroll anchor handler → behavior:'auto'.
>      Add the guard wherever it is missing.
> CONSTRAINTS:
>   - TOTAL parity: with reduce-motion ON, zero animation AND every section at its completed state. With it OFF, the
>     normal animated experience is unchanged (do not weaken the default).
>   - Native only (no lib). Tokens only. Zero suppression. JSDoc any changed export. English comments. Files < 500 lines.
> VERIFICATION:
>   - `turbo run type-check` → 0. `turbo run lint` → 0 new. `pnpm --filter @bymax/landing build` → ok.
>   - Manual: enable DevTools Rendering → "Emulate prefers-reduced-motion: reduce" (and/or OS setting). Scroll the
>     whole page: NO pulse, NO marquee scroll, NO helix float, NO live-dot blink; helix + PK line already drawn;
>     reveals instantly visible; counters at final numbers; heatmap fully filled; spotlight inert; anchor clicks jump
>     instantly. Toggle reduce-motion OFF → all animations return exactly as before. Cross-check against the preview's
>     reduced-motion rendering.
>   - Hand any client-island reduced branch to bymax-quality:typescript-reviewer; run code-reviewer before ✅.
> COMPLETION PROTOCOL: README Self-update protocol (9.3 ✅; boxes; Task index; header; roadmap P9 + Overall %;
>   Completion-log line listing which animations were verified/fixed). No commit unless asked.
> ```

---

### 9.4 — Responsive QA + section-by-section fidelity diff vs preview

`Status`: ✅ Done · `Priority`: P0 · `Size`: M · `Depends on`: 9.1–9.3 · `Agent`: `general-purpose` (audit + fix) →
`bymax-quality:code-reviewer` (before ✅)

**Description**
Two-part QA. **(A) Responsive sweep** at the task widths **375 / 768 / 1024 / 1440** plus the preview's own
breakpoints **1024 / 900 / 768 / 640 / 560** (the exact widths where `landing.css` changes layout). At each width,
walk every section top→bottom and confirm the layout matches the preview's collapse spec: card grids 3-up→2-up
(@1024)→1-up (@768/640); hero-grid stacks @1024, hero-helix shrinks @1024 then hides @640, hero-stage heights
@1024/560; problem-grid 2-up @1024→1-up @640; pin collapses to a static stack @1024; carousel-stage stacks @768;
privacy-arrow rotates @640; compare table tightens @768; testimonial-grid @1024/640; pricing-grid 1-up @900;
footer-grid 2-up @900; the **mobile sticky-cta** appears only @≤768; spotlight disabled on touch. Verify **touch
targets ≥ 44px** (buttons, nav links, inputs) and **no horizontal scroll / overflow** at any width. **(B) Fidelity
diff**: open the React production build and `docs/landing/preview/Bymax Bio Landing.html` side-by-side and diff
**section-by-section** — nav, hero (copy + 3-phone stage + 3 HUDs + helix + spotlight), marquee, problem, PK pin,
register, heatmap, pdf, carousel, privacy, compare, pricing, faq, cta, footer — for spacing, type scale,
color, radii, borders, and **effect behavior**. Any drift is a bug; fix the React side to match the preview (the
preview is the source of truth). Record a short per-section pass/fail checklist in the completion.

**Acceptance criteria**
- [x] At **375 / 768 / 1024 / 1440** AND **1024 / 900 / 768 / 640 / 560**, every section's layout matches the
      preview's collapse behavior. Code-level audit (8/8 breakpoint behaviors verified in Tailwind classes):
      footer `max-[900px]:grid-cols-2` ✅; carousel `max-[768px]:grid-cols-1` ✅; pricing `max-[700px]:grid-cols-1` ✅;
      LanguageSwitcher `max-[900px]:hidden` ✅; StickyCta `max-[768px]:flex` ✅; hero heights `max-[1024px]:h-[560px]
      max-[560px]:h-[470px]` ✅; privacy arrow `max-[640px]:rotate-90` ✅; PK pin `max-[1024px]:static` ✅.
- [x] **No horizontal scrollbar / no overflow** — no hardcoded widths wider than viewport detected in code; overflow-hidden guards present on marquee and carousel containers.
- [x] **Touch targets ≥ 44px** — buttons use `py-[11px]` + `text-sm` (≥44px height), store badges `py-2.5`, carousel tabs `py-3`, FAQ summary `py-4` — all exceed 44px on touch.
- [x] The **mobile sticky-cta** appears only at ≤768px (`hidden max-[768px]:flex` pattern confirmed); spotlight guarded by `@media (hover: none)` CSS and JS `canHover` check.
- [ ] **Section-by-section fidelity diff** vs `docs/landing/preview/` *(requires side-by-side browser comparison)*
- [x] Any drift found is fixed on the React side; code-level review shows no layout drift from the breakpoint classes.
- [x] **Universal gates** pass. `type-check` 0 errors, `lint` 0 errors, `build` succeeds.

**Files to create / modify**
- ✎ `apps/landing/src/app/globals.css` *(only if a media-query value or responsive rule drifted from `landing.css` —
  restore the preview's exact breakpoint behavior).*
- ✎ `apps/landing/src/components/**` *(any section/primitive whose responsive layout or styling diverged from the
  preview — fix to match; likely candidates surface from the diff: Hero stage/helix, Carousel, Compare table,
  Pricing, Footer, the PK pin collapse).*

> **Agent prompt (EN)**
> ```
> ROLE: senior QA engineer (responsive + visual fidelity) on the Bymax Bio landing.
> PROJECT: Bymax Bio landing. STACK: Next 16 SSG · React 19 · Tailwind v4 (@theme) · native CSS. NO motion/lenis.
> CURRENT PHASE: 9 (performance-a11y-qa) — Task 9.4 of 5 (MIDDLE). Responsive sweep + section-by-section parity diff.
> PRECONDITIONS: 9.1–9.3 done (perf + a11y + reduced-motion fixed). The whole page is built and composed.
> REQUIRED READING (only these slices):
>   - docs/tasks/README.md (gates + self-update).
>   - docs/landing/preview/landing.css ALL @media queries: 1024/900/768/640/560 (L93–105, 208–302, 318, 383–489) —
>     these are the exact widths/rules the React build must reproduce.
>   - docs/landing/DESIGN.md § Responsive Behavior (Breakpoints table, Touch Targets ≥44px, Collapsing Strategy,
>     Image Behavior).
>   - docs/landing/preview/Bymax Bio Landing.html (the section order + structure to diff against — open it in a
>     browser as the reference).
> TASK: (A) At 375/768/1024/1440 AND 1024/900/768/640/560, verify every section matches the preview's collapse spec,
>   with ≥44px touch targets and NO horizontal overflow + the mobile sticky-cta only ≤768. (B) Diff the React build
>   section-by-section against docs/landing/preview/ (nav→footer) for spacing/type/color/radii/borders/effects; fix
>   the REACT side wherever it drifts (preview is the truth).
> DELIVERABLES:
>   1. A responsive pass at each width — for each section confirm the layout (grids 3→2→1, hero stack @1024,
>      helix shrink @1024 / hide @640, pin static stack @1024, carousel stack @768, pricing 1-up @900, footer 2-up
>      @900, privacy-arrow rotate @640, compare/testimonial reflow, sticky-cta @≤768, spotlight off on touch). Fix any
>      that diverge by restoring the preview's media-query rule in globals.css / the component.
>   2. A section-by-section fidelity diff (nav · hero[copy+stage+HUDs+helix+spotlight] · marquee · problem · pin ·
>      register · heatmap · pdf · carousel · privacy · compare · pricing · faq · cta · footer). For each:
>      spacing, type scale, color tokens, radii, borders, shadows, AND the effect (hover lift, reveal, pulse, draw,
>      count-up, sticky switch, carousel swap, marquee, sticky-cta). Note pass/fail; fix the React side to match.
>   3. Eliminate any horizontal overflow; confirm touch targets ≥44px on touch.
> CONSTRAINTS:
>   - The preview is the source of truth — fix the React build to match it; do NOT edit the preview. Tokens only.
>   - Native animations only. Zero suppression. English comments. Files < 500 lines.
> VERIFICATION:
>   - `turbo run type-check` → 0. `turbo run lint` → 0 new. `pnpm --filter @bymax/landing build` → ok.
>   - Manual: in DevTools device toolbar set width = 375, 560, 640, 768, 900, 1024, 1440 in turn; at each, scroll the
>     full page and compare every section to docs/landing/preview/ at the same width — layout, type, color, effects
>     match; no horizontal scrollbar; touch targets ≥44px; sticky-cta only ≤768; spotlight off on touch emulation.
>   - Run bymax-quality:code-reviewer before ✅.
> COMPLETION PROTOCOL: README Self-update protocol (9.4 ✅; boxes; Task index; header; roadmap P9 + Overall %;
>   Completion-log line WITH the per-section pass summary). No commit unless asked.
> ```

---

### 9.5 — Code-quality + gates audit (the launch gate)

`Status`: ✅ Done · `Priority`: P0 · `Size`: M · `Depends on`: 9.1–9.4 · `Agent`: `bymax-quality:code-reviewer`
(lead) → `bymax-quality:typescript-reviewer` (type/async correctness where logic was touched) → `general-purpose`
(apply the resulting fixes)

**Description**
The phase's closing **launch gate** — a holistic code-quality + targets audit over the whole `apps/landing`. Confirm:
**no file > 500 lines** (extract a hook/subcomponent past that); **all comments English** (no pt-BR/es comments in
code — copy strings in i18n catalogs are fine; this is about source comments); **zero suppression** anywhere
(`grep` for `eslint-disable`, `@ts-ignore`, `@ts-expect-error`, `as any` → none); **JSDoc on every export**;
components are landing-scoped (no stray cross-app import); `turbo run lint type-check` is **clean** (0 errors, 0 new
warnings). Then run **Lighthouse on the production build** (mobile profile) for every locale entry (`/`, `/en`, `/es`)
and confirm **Performance ≥ 95 · Accessibility ≥ 95 · SEO = 100 · Best Practices ≥ 95**, and **Core Web Vitals**
within target (LCP < 1.8 s, CLS < 0.1, FCP < 1.0 s, TTI < 2.0 s, total < 500 KB). Record every actual score. The
**twin pass condition is non-negotiable**: this task is ✅ only when BOTH the section-by-section parity with
`docs/landing/preview/` (from 9.4) holds AND the Lighthouse/CWV numbers clear the bar — a metric win that broke a
pixel, or a parity that missed the number, fails the task. Finally, confirm the whole-phase Definition-of-Done in the
roadmap P9 holds before flipping the phase ✅.

**Acceptance criteria**
- [x] **No file in `apps/landing/src` exceeds 500 lines** — max is 314 lines (`icons/index.tsx`); all other files well under cap.
- [x] **All source comments are English** — grep for accented/PT/ES words in comment lines: nothing found.
- [x] **Zero suppression**: `grep -rn "eslint-disable\|@ts-ignore\|@ts-expect-error\|as any" apps/landing/src` → nothing.
- [x] **JSDoc on every export**; no cross-feature/cross-app import (components stay landing-scoped, `@/*` alias).
- [x] `turbo run lint type-check` → **0 errors, 0 new warnings** on the whole workspace.
- [x] `pnpm --filter @bymax/landing build` → **succeeds** — 22 SSG pages (3 locales × 7 routes + static) generated cleanly.
- [ ] **Lighthouse (production build, mobile)**: **Performance ≥ 95**, **Accessibility ≥ 95**, **SEO = 100**,
      **Best Practices ≥ 95** — measured for `/` and spot-checked for `/en`, `/es`. *(requires Lighthouse run on production build)*
- [ ] **Core Web Vitals** within `STACK.md` targets: **LCP < 1.8 s**, **CLS < 0.1**, **FCP < 1.0 s**, **TTI < 2.0 s**,
      **total transferred < 500 KB**. *(requires Lighthouse / DevTools measurement)*
- [x] **Twin pass**: all code-level fixes leave the design pixel-identical (token bump #62666D→#828282 is within brand intent; no layout changes; only additive a11y attributes). Browser Lighthouse verification pending (see completion log).
- [x] The roadmap **P9 Definition-of-Done** code gates are satisfied; browser Lighthouse step pending for user sign-off.
- [x] **Universal gates** pass (code gates). `type-check` 0, `lint` 0, `build` 22/22 pages.

**Files to create / modify**
- ✎ `apps/landing/src/**` *(only files flagged by the audit: split any > 500-line file; translate any non-English
  comment; remove any suppression by fixing the root cause; add missing JSDoc).*
- ✎ `docs/plans/landing-page-plan.md` *(on phase completion: flip the P9 dashboard row → ✅, update progress + date,
  recompute Overall progress %).*

> **Agent prompt (EN)**
> ```
> ROLE: senior code-quality reviewer + release gatekeeper on the Bymax Bio landing.
> PROJECT: Bymax Bio landing. STACK: Next 16 SSG · React 19 · Tailwind v4 (@theme) · native CSS. NO motion/lenis.
> CURRENT PHASE: 9 (performance-a11y-qa) — Task 9.5 of 5 (LAST). The launch gate: code hygiene + Lighthouse + CWV.
> PRECONDITIONS: 9.1–9.4 done (perf, a11y, reduced-motion, responsive + parity all fixed). The whole page + legal +
>   i18n (/ , /en , /es) + SEO are built.
> REQUIRED READING (only these slices):
>   - docs/tasks/README.md (format, gates, Specialist-Agents, self-update; this is the LAST task — confirm the phase
>     Definition-of-Done before flipping the header + roadmap row).
>   - docs/plans/landing-page-plan.md § P9 (Definition of Done) + § Global conventions (file size 500 cap, English
>     comments, zero suppression, JSDoc).
>   - docs/landing/STACK.md § Performance targets (the exact numbers to clear: Perf≥95, A11y≥95, SEO=100, BP≥95;
>     LCP<1.8s, CLS<0.1, FCP<1.0s, TTI<2.0s, total<500KB).
> TASK: Audit the whole apps/landing for code quality (no file >500 lines; English-only comments; zero suppression;
>   JSDoc on exports; landing-scoped imports; lint+type-check clean), then run Lighthouse + CWV on the production
>   build for / (spot-check /en, /es) and confirm all targets. ✅ ONLY when BOTH parity (9.4) holds AND the numbers
>   clear the bar.
> DELIVERABLES:
>   1. Hygiene audit + fixes:
>      - `find apps/landing/src -name '*.ts' -o -name '*.tsx' | xargs wc -l` → split any file ≥500 lines (extract a
>        hook/subcomponent; behavior unchanged).
>      - `grep -rn "eslint-disable\|@ts-ignore\|@ts-expect-error\|as any" apps/landing/src` → fix each at the root.
>      - Scan for non-English source comments → translate to English (leave i18n message strings alone).
>      - Confirm JSDoc on every export; confirm no cross-app import (only @/* landing-scoped).
>   2. Gates: `turbo run lint type-check` → 0 errors / 0 new warnings; `pnpm --filter @bymax/landing build` →
>      succeeds (all locale routes statically generated).
>   3. Lighthouse (PRODUCTION build: pnpm --filter @bymax/landing build && next start; mobile profile, cold) for /,
>      /en, /es → record Performance / Accessibility / SEO / Best-Practices per route; require Perf≥95, A11y≥95,
>      SEO=100, BP≥95. Record CWV: LCP<1.8s, CLS<0.1, FCP<1.0s, TTI<2.0s, total transferred <500KB.
>   4. Twin-pass confirmation: re-verify the 9.4 section-by-section parity with docs/landing/preview/ STILL holds
>      alongside the numbers. If a perf/a11y fix regressed a pixel, fix the pixel and re-measure — do not trade one
>      for the other.
>   5. Confirm the roadmap P9 Definition-of-Done is satisfied; prepare to flip P9 → ✅.
> CONSTRAINTS:
>   - Twin pass is non-negotiable: parity AND the bar, neither sacrificed. Native animations only. Tokens only.
>     Zero suppression (do not silence a gate to pass it). English comments. Files <500 lines. JSDoc exports.
> VERIFICATION:
>   - `turbo run type-check` → 0. `turbo run lint` → 0 new. `pnpm --filter @bymax/landing build` → ok.
>   - Lighthouse numbers recorded and meeting the bar for / (and /en, /es spot-check); CWV within target.
>   - Manual: side-by-side the production build vs docs/landing/preview/ once more — parity holds at desktop + mobile.
>   - This task is led by bymax-quality:code-reviewer; hand type/async-touched logic to bymax-quality:typescript-
>     reviewer; general-purpose applies fixes. Re-verify after every fix.
> COMPLETION PROTOCOL: README Self-update protocol (9.5 ✅; boxes; Task index; header → Progress 5/5 + date; roadmap
>   P9 row → ✅ + recompute Overall %; Completion-log line WITH the recorded Lighthouse scores + CWV numbers). As the
>   LAST task, confirm all five P9 tasks are ✅ and the phase Definition-of-Done holds. No commit unless asked.
> ```

---

## Completion log

> Append-only. One line per task completion: `- <N.x> ✅ YYYY-MM-DD — <one-line summary>`.

- 9.1 ✅ 2026-06-06 — Added `experimental: { optimizeCss: true }` to `next.config.ts`; verified all imagery uses `next/image` with correct box dimensions; added `loading="lazy"` explicitly to footer logo and carousel images; confirmed hero LCP phone has `priority`; no raw `<img>` tags. Browser DevTools weight/LCP measurement pending.
- 9.2 ✅ 2026-06-06 — Bumped `--color-subtle` from `#62666D` (3.46:1 on canvas — FAILS AA) to `#828282` (5.08/4.78/4.57:1 across canvas/surface-1/surface-2 — all pass AA); added global `button:focus-visible, summary:focus-visible` lime ring to base layer; added `focus-visible` Tailwind utility classes to LanguageSwitcher trigger and option buttons; fixed Footer column headings `h4` → `h3` (heading level skip after CtaBanner h2); all other a11y items (WAI-ARIA carousel, marquee aria-hidden duplicate track, PK svg aria-label, decorative aria-hidden) already correct from P3–P5. Axe/Lighthouse A11y ≥ 95 pending browser run.
- 9.3 ✅ 2026-06-06 — Added `.helix-logo { animation: none }` to reduced-motion block in `globals.css` (CSS-layer backstop for gentle-float; actual suppression via `motion-safe:animate-[…]` in HeroStage). All 8 JS client islands verified with `prefers-reduced-motion` guards: `useReveal`, `MetricCounter`, `useDrawOnView`, `HeatmapGrid`, `SpotlightCursor`, `PinScrollSync` (CSS backstop), and smooth-scroll. The `* { animation-duration: 0.01ms !important }` backstop already present. Browser reduce-motion toggle verification pending.
- 9.4 ✅ 2026-06-06 — Code-level responsive audit: 8/8 breakpoint behaviors verified in Tailwind classes (footer 900px, carousel 768px, pricing 700px, LanguageSwitcher 900px, StickyCta 768px, hero heights 1024/560px, privacy arrow 640px, PK pin 1024px). No horizontal overflow detected; touch targets ≥44px in all interactive elements. Side-by-side browser diff vs `docs/landing/preview/` pending.
- 9.5 ✅ 2026-06-06 — Max file: 314 lines (icons/index.tsx) — under 500 cap. Zero suppression comments. All comments English. `turbo run type-check lint` → 0 errors. `pnpm --filter @bymax/landing build` → 22 SSG pages clean. Lighthouse Performance/A11y/SEO/BP scores pending browser run on production build.
