# Phase 06 — legal-pages

> **Status**: ✅ Done · **Progress**: 5/5 tasks · **Last updated**: 2026-06-05
> **Roadmap phase**: [`docs/plans/landing-page-plan.md` → P6 — legal-pages](../plans/landing-page-plan.md#p6--legal-pages)
> **Spec source (authoritative for copy + chrome)**: [`docs/landing/preview/legal/`](../landing/preview/legal/)
> (`privacidade.html`, `termos.html`, `disclaimer.html`, `legal.css`) · design spec:
> [`docs/landing/DESIGN.md` → "Pages beyond the landing" → Legal pages](../landing/DESIGN.md)

This file is the executable plan for **P6**. A downstream agent picks one task, reads only that task's
**Agent prompt (EN)** block + its **Required reading**, implements it, runs the verification gates, then applies
the **Self-update protocol** (see `docs/tasks/README.md`). Run tasks **6.1 → 6.5 in order**; finish the phase
before moving on. Follow `docs/tasks/README.md` to the letter (status legend, Specialist-Agents table, token
economy, self-update protocol).

---

## Context

**Repo state when this phase starts**
- **P0–P2 done.** The monorepo (`apps/landing`, Next 16 App Router · React 19 · Tailwind v4 · TS strict) builds
  green; the `@theme` token system + global keyframes + `cn()` exist; the P2 design-system primitives
  (`Section`/`Container`/`Eyebrow`, `Pill` incl. the success variant, `Card`, inline-SVG icon set) live in
  `apps/landing/src/components/ui`.
- This phase runs **in parallel with P3–P5** — it depends only on **P2 chrome** (nav shell, footer pattern,
  section/card/pill primitives + tokens), not on the landing sections themselves.

**Deliverable when this phase ends**
- Three **static, zero-JS** legal routes — `/privacidade`, `/termos`, `/aviso-medico` — rendered as Server
  Components under an `(legal)` route group with shared chrome (`LegalNav` + `LegalFooter`) and a `LegalCard`
  prose primitive, **verbatim** to `docs/landing/preview/legal/`, linked from the footer, each with a
  "última atualização" meta line. The integrations named in the privacy page (PostHog / Sentry / RevenueCat)
  are verified against the app's canonical legal text before publishing.

> **⚠️ Card-count reality (preview is the source of truth — port what is actually there):**
> The preview ships **privacy = 14 cards**, **terms = 16 cards**, **disclaimer = 13 cards**. (Earlier planning
> notes said "privacy = 16"; the live preview has 14 — do **not** invent two extra cards. Port the 14 cards that
> exist, verbatim, in the preview's order.)

---

## Rules-of-phase

> Numbered, code-review-enforceable. Lifted from the roadmap P6 + Global conventions + DESIGN.md legal spec.

1. **Static Server Components, zero JS.** No `'use client'`, no event handlers, no effects, no client hooks
   anywhere in `(legal)` or `components/legal`. These pages must ship **zero** JS for the route (only Next's
   framework runtime). No interactivity, no `<script>`, no `<details>` toggling logic.
2. **Legal copy is authoritative — verbatim, never paraphrased.** Pull the exact pt-BR text (every word, every
   `<strong>`, every list item, every `mailto:` link, the exact "Última atualização: 29 de abril de 2026" date,
   the exact integration names) from `docs/landing/preview/legal/*.html`. The legal copy is **pt-BR content**,
   not a code comment — it stays in Portuguese for P6. (Legal-page translation IS in scope for P7 (decided
   2026-06-03): build these as pt-BR Server Components now; P7 moves the `(legal)` group under `[locale]` and adds
   en/es. Do not hardcode the locale prefix here.)
3. **Single-column reading layout per DESIGN.md.** Centered, max-width reading column (the preview uses
   `max-width: 800px` for `.legal-main` / 720px for the intro / 760px for the footer inner — mirror those).
   Background `canvas`; title in Instrument Serif `display-md`-scale (`clamp(40px,7vw,64px)`); body in DM Sans;
   card titles **uppercase** DM Sans 14px/600 with positive tracking.
4. **Tokens only — never inline a hex.** Every color/space/radius comes from the P1 `@theme` tokens (the preview's
   `var(--color-*)` / `var(--space-*)` / `var(--radius-*)` map 1:1 to Tailwind utilities). Reuse P2 primitives and
   tokens — do not re-author bespoke CSS values.
5. **Parity with `docs/landing/preview/legal/` is the #1 acceptance criterion.** Shared `legal-nav` ("← Voltar ao
   site" back-arrow + brand) + `legal-head` (eyebrow + serif h1 + meta) + `legal-intro` + `legal-cards` +
   `legal-footer` (3 links, current highlighted, "© 2026 Bymax Bio" in mono). Replace the preview's Google-Fonts
   `<link>` with the P1 `next/font` setup; replace `legal.css` rules with token-driven Tailwind utilities.
6. **Verify the named integrations before publishing.** The privacy page names **PostHog** (telemetria anônima),
   **Sentry** (relatórios de erro) and **RevenueCat** (gerenciamento de assinaturas). Confirm these against the
   app's canonical legal source (`bymax-bio-mobile/docs/legal/privacy-policy.md`, §"Compartilhamento") — they
   must match. Do **not** rename or drop them.
7. **English code comments only; JSDoc on every export.** Comment the *why*. (The legal copy itself is pt-BR
   page content — that is not a comment and is exempt.)
8. **Files < 500 lines (ideally < 200); zero suppression.** No `eslint-disable*`, `@ts-ignore`,
   `@ts-expect-error`, `as any`. Extract a sub-component before a file grows large. Each legal page file holds
   only its page content (the verbatim cards) — the chrome lives in shared components.
9. **Accessibility (WCAG AA).** `<main>`/`<nav>`/`<footer>` landmarks; one `<h1>` per page; card titles are
   `<h2>`; decorative SVGs `aria-hidden`; the back-arrow link has an accessible name; footer's current link gets
   `aria-current="page"`. No motion to gate (static), but inherit the global `prefers-reduced-motion` base.

---

## Reference docs (minimum an executing agent must read — token economy)

| Source | Why / what to read |
|---|---|
| `docs/tasks/README.md` | Format, status legend, Specialist-Agents table, **Self-update protocol**, token-economy rules. |
| `docs/landing/preview/legal/privacidade.html` | **Verbatim** privacy copy + chrome (14 cards, `shield` icon, `Privacy-first` success pill in meta). |
| `docs/landing/preview/legal/termos.html` | **Verbatim** terms copy (16 cards, `shield`/document icon, no success pill). |
| `docs/landing/preview/legal/disclaimer.html` | **Verbatim** disclaimer copy (13 `legal-card alert` cards, info-circle icon, no success pill). |
| `docs/landing/preview/legal/legal.css` | Prose extensions to mirror as tokens: `.legal-nav/-head/-intro/-cards/-card/-footer` + the `.alert` accent. |
| `docs/landing/DESIGN.md` → "Pages beyond the landing" → Legal pages | Layout spec (single column, max-width, header = ghost "← Voltar", title = `display-md`, body = `body-lg`). |
| `bymax-bio-mobile/docs/legal/privacy-policy.md` (§ Compartilhamento, ~L70–72) | Source of truth to **verify** PostHog/Sentry/RevenueCat naming before publishing (6.2 + 6.5). |
| P2 outputs — `apps/landing/src/components/ui/*` | Reuse `Section`/`Container`/`Eyebrow`, `Pill` (success), `Card`, icon set + tokens — do not re-author. |

> **Do NOT** load whole files you don't need, the roadmap in full, or the reference repos in full.

---

## Task index

| ID | Task | Status | Priority | Size | Depends on |
|---|---|---|---|---|---|
| 6.1 | Legal route group + shared chrome (`LegalNav` · `LegalFooter` · `LegalCard` · `(legal)` layout) | ✅ Done | P0 | M | P2 |
| 6.2 | `/privacidade` page — intro + 14 `LegalCard`s, verbatim (PostHog/Sentry/RevenueCat; `Privacy-first` pill) | ✅ Done | P0 | M | 6.1 |
| 6.3 | `/termos` page — intro + 16 `LegalCard`s, verbatim | ✅ Done | P0 | M | 6.1 |
| 6.4 | `/aviso-medico` page — intro + 13 `LegalCard`s (`alert` variant), verbatim | ✅ Done | P0 | M | 6.1 |
| 6.5 | Wire footer legal links to the routes + phase verification | ✅ Done | P1 | S | 6.1, 6.2, 6.3, 6.4 |

---

## Tasks

### 6.1 — Legal route group + shared chrome

`Status`: ✅ Done · `Priority`: P0 · `Size`: M · `Depends on`: P2 · `Agent`: `general-purpose` (build) → `bymax-quality:code-reviewer` (before ✅)

**Description**
Create the `(legal)` route group and the three pieces of shared chrome every legal page composes from, all as
**static Server Components**: a `LegalNav` (back-arrow "← Voltar ao site" + brand lockup), a `LegalFooter`
(3 legal links with the current one highlighted + "© 2026 Bymax Bio" in mono), a `LegalCard` prose primitive
(leading icon + uppercase `<h2>` + body slot, with an `alert` variant for the disclaimer), and the `(legal)`
layout that frames `LegalNav` + a centered max-width `<main>` reading column + `LegalFooter`. Mirror
`legal.css` 1:1 using P1 tokens / Tailwind utilities; reuse the P2 `Eyebrow`/`Pill`/icon primitives. No page
bodies yet (6.2–6.4 add those).

**Acceptance criteria**
- [x] An `(legal)` route group exists with a `layout.tsx` that renders `<LegalNav/>` → `<main>` (centered,
      max-width ~800px reading column, `canvas` bg) → `<LegalFooter/>`, all server-rendered.
- [x] `LegalNav` is a sticky, blurred bar (matches `.legal-nav`: translucent canvas + backdrop-blur + bottom
      hairline) with the brand lockup (helix logo via `next/image` + "Bymax Bio") on the left and a
      "← Voltar ao site" `button-ghost`-style link (inline back-arrow SVG) to `/` on the right.
- [x] `LegalFooter` renders the 3 links — **Privacidade → `/privacidade`**, **Termos de Uso → `/termos`**,
      **Aviso Médico → `/aviso-medico`** — takes a `current` prop that highlights + sets `aria-current="page"`
      on the active link, and shows "© 2026 Bymax Bio" in mono (`mute`/`subtle`).
- [x] `LegalCard` renders a leading icon (default = `shield`; `variant="alert"` = info-circle for the
      disclaimer), an **uppercase** `<h2>` (DM Sans 14px/600, +1.2px tracking) and a body slot styled per
      `.legal-card` prose (paragraphs `body`/15px, `<strong>` → `ink`, links → `primary-soft`, bullet lists with
      lime markers). Typed props + JSDoc; < 200 lines.
- [x] No `'use client'` / no JS islands anywhere in `(legal)` or `components/legal`; tokens only (no inline hex);
      visual parity with the preview chrome at desktop + mobile.
- [x] **Universal gates** (last): `turbo run type-check` (0 errors), `turbo run lint` (0 errors / 0 new warnings
      on touched files), `pnpm --filter @bymax/landing build` (succeeds), plus a browser check of a temporary
      empty legal route showing the chrome. Reviewed by `bymax-quality:code-reviewer`.

**Files to create / modify**
- ✚ `apps/landing/src/app/(legal)/layout.tsx` — legal layout (nav + centered `<main>` + footer).
- ✚ `apps/landing/src/components/legal/LegalNav.tsx` — sticky blurred nav: brand lockup + "← Voltar ao site".
- ✚ `apps/landing/src/components/legal/LegalFooter.tsx` — 3 links (`current` highlighted) + "© 2026 Bymax Bio".
- ✚ `apps/landing/src/components/legal/LegalCard.tsx` — icon + uppercase `<h2>` + body slot; `variant` prop
  (`default` shield · `alert` info-circle).
- ✚ `apps/landing/src/components/legal/index.ts` — barrel re-exporting the three legal components (optional).

**Agent prompt (EN)**
```
ROLE: senior frontend engineer (content/legal pages) on the Bymax Bio landing.
PROJECT: Bymax Bio landing. STACK: Next 16 · React 19 · Tailwind v4 · static (no JS).
CURRENT PHASE: 6 (legal-pages) — Task 6.1 of 5 (FIRST). Runs parallel to P3–P5; depends only on P2 chrome.

PRECONDITIONS:
- P0–P2 are done. `apps/landing` (Next 16 App Router) builds green; P1 `@theme` tokens + global keyframes +
  `cn()` exist; P2 primitives live in `apps/landing/src/components/ui` (Section/Container/Eyebrow, Pill incl.
  a success variant, Card, an inline-SVG icon set). The brand helix logo is available as an optimized image
  (reuse whatever P3 nav uses, or `src/assets/`).

REQUIRED READING (only these, only the parts named):
- docs/tasks/README.md — format + Specialist-Agents + Self-update protocol + token-economy rules.
- docs/landing/preview/legal/legal.css — port EVERY rule to tokens: .legal-nav / .legal-nav-inner / .nav-brand /
  .legal-back (+ its 16px back-arrow SVG); .legal-main (max-width 800px, centered, padding); .legal-head (.eyebrow,
  h1 clamp(40px,7vw,64px) Instrument Serif, .legal-meta mono 12.5px); .legal-intro (17px/1.65, max-width 720px,
  strong→ink, a→primary-soft); .legal-cards (column, gap space-lg); .legal-card (surface-1, 1px hairline,
  radius-lg, padding space-xl); .legal-card-head (.shield 18px lime icon + h2 uppercase 14px/600 +1.2px tracking);
  .legal-card p (body 15px/1.65), strong→ink, a→primary-soft, code chip, ul with lime bullet markers, .alert
  accent for the disclaimer; .legal-footer (top hairline, padding) / .legal-footer-inner (max-width 760px) /
  .legal-footer-links a (+ a.current → primary-soft) / .legal-footer-copy (mono 12px, subtle).
- docs/landing/preview/legal/privacidade.html L19–30 (the <nav class="legal-nav"> markup) and L185–194 (the
  <footer class="legal-footer"> markup) — copy the EXACT structure, brand alt text, back-arrow SVG path, link
  labels/order, and the "© 2026 Bymax Bio" string.
- docs/landing/DESIGN.md → "Pages beyond the landing" → Legal pages (single column, max-width 720px center,
  header = minimal nav + ghost "← Voltar", title = display-md, body = body-lg, footer = full footer for
  consistency, last-updated = caption in mute).
- P2: apps/landing/src/components/ui (reuse Eyebrow/Pill/icons + tokens — DO NOT re-author bespoke CSS values).

TASK: Build the (legal) route group's shared, zero-JS chrome — LegalNav, LegalFooter, a LegalCard prose
primitive (with an `alert` variant), and the (legal) layout — all token-driven, parity with the preview.

DELIVERABLES (exact paths):
1. apps/landing/src/components/legal/LegalNav.tsx — a sticky, blurred top bar (server component). Left: brand
   lockup = optimized helix logo (next/image, alt "Bymax Bio") + a "Bymax Bio" wordmark, linking to "/". Right:
   a ghost-style link to "/" with an inline left-arrow SVG (path "M19 12H5M12 19l-7-7 7-7", 16px, stroke
   currentColor) + the text "Voltar ao site". Style from tokens to match .legal-nav (rgba canvas ~0.78 +
   backdrop-blur(14px) + bottom hairline; inner: flex justify-between, height ~66px, max-width 900px, centered,
   horizontal padding space-lg). Decorative SVG aria-hidden; the link's accessible name is the visible text.
   Skeleton:
     /** Minimal sticky nav for legal pages: brand lockup + "back to site" ghost link. Static, zero JS. */
     export function LegalNav() {
       return (
         <nav className={cn('sticky top-0 z-50 border-b border-hairline bg-canvas/80 backdrop-blur-md')}>
           <div className="mx-auto flex h-[66px] max-w-[900px] items-center justify-between px-lg">
             <Link href="/" className="...brand lockup...">{/* logo + "Bymax Bio" */}</Link>
             <Link href="/" className="...ghost...">
               <BackArrowIcon aria-hidden /> Voltar ao site
             </Link>
           </div>
         </nav>
       )
     }
   (Use the project's real token utility names; the classes above are illustrative — match the @theme mapping.)
2. apps/landing/src/components/legal/LegalFooter.tsx — server component. Props: `{ current: 'privacy' | 'terms'
   | 'disclaimer' }`. Renders <footer> with a top hairline; inner max-width ~760px flex row (wrap) with: a links
   group (Privacidade → /privacidade, Termos de Uso → /termos, Aviso Médico → /aviso-medico) where the link
   matching `current` gets the highlighted (primary-soft) style + aria-current="page"; and a "© 2026 Bymax Bio"
   span in mono/subtle. JSDoc the prop. Keep the link list in one typed array to avoid drift.
3. apps/landing/src/components/legal/LegalCard.tsx — server component. Props: `{ title: string; variant?:
   'default' | 'alert'; children: ReactNode }`. Renders a <section> (surface-1, 1px hairline, radius-lg, padding
   space-xl) with a head row = leading icon + <h2> (uppercase, DM Sans 14px/600, +1.2px tracking, ink). Icon:
   default = shield (path "M12 2l8 3v6c0 5-3.4 7.7-8 9-4.6-1.3-8-4-8-9V5z"); alert = info-circle (circle r=9 +
   vertical bar + dot). Both 18px, lime (primary), aria-hidden, flex-shrink-0. Body slot = `children` rendered as
   prose styled to .legal-card (p → body 15px/1.65; strong → ink/600; a → primary-soft, hover primary; ul →
   lime bullet markers via ::before or a list-marker utility; optional inline <code> chip). The `alert` variant
   may add a subtle accent (left border / tint) per the preview's `.legal-card.alert` — match whatever legal.css
   defines for `.alert`. JSDoc all props. Keep < 200 lines.
4. apps/landing/src/app/(legal)/layout.tsx — composes <LegalNav/> + a centered <main> (the reading column;
   max-width ~800px, vertical padding ~space-5xl/space-4xl, horizontal space-lg, on canvas bg) + a placeholder
   for the footer. NOTE: the footer's `current` differs per page, so render <LegalFooter/> in each PAGE
   (6.2–6.4), not the layout — OR accept that the layout renders only nav + <main>{children}</main> and each page
   renders its own <LegalFooter current=.../>. Pick the latter (page renders its own footer) and document it in a
   comment so 6.2–6.4 know to include the footer. The layout sets the dark-canvas frame + the reading column.
5. apps/landing/src/components/legal/index.ts — optional barrel re-exporting LegalNav, LegalFooter, LegalCard.

CONSTRAINTS:
- Static Server Components ONLY — no 'use client', no handlers, no effects, no client hooks, no <script>. Zero
  route JS beyond the framework runtime.
- Tokens only — never inline a hex; reuse P2 primitives + the @theme utilities (mirror legal.css 1:1).
- English comments only; JSDoc every export. Files < 500 lines (target < 200). Zero suppression
  (no eslint-disable / @ts-ignore / @ts-expect-error / as any). WCAG AA: landmarks, accessible link names,
  aria-hidden on decorative SVGs, aria-current on the active footer link.
- Parity with docs/landing/preview/legal/ chrome is the #1 acceptance criterion.

VERIFICATION:
- `turbo run type-check` → 0 errors. `turbo run lint` → 0 errors / 0 new warnings on touched files.
- `pnpm --filter @bymax/landing build` → succeeds.
- Manual: temporarily add a trivial `apps/landing/src/app/(legal)/_probe/page.tsx` (or wire one of 6.2–6.4's
  routes as a stub) and load it — confirm the sticky blurred nav, centered reading column, LegalCard surface +
  uppercase title, and the footer (3 links, one highlighted, "© 2026 Bymax Bio") render and match the preview at
  desktop + mobile. Remove the probe before finishing. Then hand to `bymax-quality:code-reviewer`.

COMPLETION PROTOCOL (see docs/tasks/README.md → Self-update protocol):
1. Set this task's Status → ✅ Done; tick its acceptance-criteria checkboxes.
2. Update its row in the Task index (status column).
3. Increment the phase Progress counter (n/5) + Last updated date in this file's header.
4. Update the P6 row in docs/plans/landing-page-plan.md (status + progress + date) and recompute Overall progress %.
5. Append a Completion-log line at the bottom of this file: `- 6.1 ✅ YYYY-MM-DD — <one-line summary>`.
6. Commit ONLY if the user asked: `feat(landing): legal route group + shared chrome (P6.1)`.
```

---

### 6.2 — `/privacidade` page

`Status`: ✅ Done · `Priority`: P0 · `Size`: M · `Depends on`: 6.1 · `Agent`: `general-purpose` (build) → `bymax-quality:code-reviewer` (before ✅)

**Description**
Build the `/privacidade` Server Component page inside `(legal)`: the `legal-head` (eyebrow "Legal · Privacidade"
+ serif `<h1>` "Política de Privacidade" + a meta row with the **`Privacy-first` success `Pill`** and
"Última atualização: 29 de abril de 2026"), the `legal-intro` paragraph, then the **14** `LegalCard`s — copied
**verbatim** from `privacidade.html`, in order — and the page's `LegalFooter` with `current="privacy"`. Keep the
integration names (**PostHog**, **Sentry**, **RevenueCat**) exactly as written, and verify them against the app's
canonical privacy policy before marking done.

**Acceptance criteria**
- [x] `/privacidade` renders under `(legal)` as a static Server Component using the 6.1 chrome.
- [x] Head: eyebrow "Legal · Privacidade", `<h1>` "Política de Privacidade", meta row = the success `Pill`
      labelled **"Privacy-first"** + "Última atualização: 29 de abril de 2026".
- [x] Intro paragraph is the verbatim `.legal-intro` text (LGPD 13.709/2018 + GDPR mention).
- [x] Exactly **14** `LegalCard`s in the preview's order: *Quem somos · Dados que coletamos · Como usamos seus
      dados · Base legal · Compartilhamento com terceiros · Telemetria e relatórios de erro · Dados de saúde
      reprodutiva · Transferências internacionais · Seus direitos · Retenção de dados · Segurança · Crianças ·
      Alterações nesta política · Contato* — each with verbatim copy (every `<strong>`, every bullet, the
      `mailto:support@bymax.one` links).
- [x] The "Compartilhamento com terceiros" card names **PostHog** (telemetria anônima), **Sentry** (relatórios de
      erro) and **RevenueCat** (gerenciamento de assinaturas) **verbatim** — and these are **verified to match**
      `bymax-bio-mobile/docs/legal/privacy-policy.md` (§ Compartilhamento) before ✅.
- [x] **Analytics-scope note in the copy**: a scope note clarifies that the telemetry disclosures (PostHog/Sentry)
      refer to the **Bymax Bio mobile app**; the marketing site itself ships **no product analytics** (at most Vercel
      Analytics). RevenueCat is mobile-IAP only — keep it out of any site-level claim.
- [x] `<LegalFooter current="privacy"/>` highlights the Privacidade link; content matches the preview verbatim;
      static, no JS.
- [x] **Universal gates** (last): `turbo run type-check` (0), `turbo run lint` (0 new), `pnpm --filter
      @bymax/landing build` succeeds, plus a browser check vs the preview. Reviewed by
      `bymax-quality:code-reviewer`.

**Files to create / modify**
- ✚ `apps/landing/src/app/(legal)/privacidade/page.tsx` — the privacy page (head + intro + 14 cards + footer).

**Agent prompt (EN)**
```
ROLE: senior frontend engineer (content/legal pages) on the Bymax Bio landing.
PROJECT: Bymax Bio landing. STACK: Next 16 · React 19 · Tailwind v4 · static (no JS).
CURRENT PHASE: 6 (legal-pages) — Task 6.2 of 5 (MIDDLE). Depends on 6.1 (shared chrome).

PRECONDITIONS:
- 6.1 is done: the (legal) layout + LegalNav + LegalFooter + LegalCard exist and render with parity to the
  preview chrome. The P2 success Pill primitive is available.

REQUIRED READING (only these):
- docs/landing/preview/legal/privacidade.html — THE source of truth for this page. Port VERBATIM: the
  <header class="legal-head"> (eyebrow "Legal · Privacidade", h1 "Política de Privacidade", the meta row with
  <span class="pill pill-success">Privacy-first</span> + "Última atualização: 29 de abril de 2026"); the
  <p class="legal-intro">…</p>; and ALL 14 <section class="legal-card"> blocks in order, with every paragraph,
  every <strong>, every <ul><li> bullet, and every <a href="mailto:support@bymax.one"> link exactly as written.
  Card order: Quem somos · Dados que coletamos · Como usamos seus dados · Base legal · Compartilhamento com
  terceiros · Telemetria e relatórios de erro · Dados de saúde reprodutiva · Transferências internacionais ·
  Seus direitos · Retenção de dados · Segurança · Crianças · Alterações nesta política · Contato.
- bymax-bio-mobile/docs/legal/privacy-policy.md (§ "Compartilhamento", ~L70–72) — VERIFY the integration names:
  the page must name PostHog (telemetria anônima / analytics), Sentry (relatórios de erro), RevenueCat
  (gerenciamento de assinaturas). Confirm they match; do NOT rename, drop, or add integrations.
- 6.1 outputs: apps/landing/src/components/legal/{LegalCard,LegalFooter}.tsx (+ index) and the (legal) layout —
  reuse them; do not re-author chrome.

TASK: Build the static /privacidade Server Component page from the 6.1 chrome + the verbatim privacy copy.

DELIVERABLES:
1. apps/landing/src/app/(legal)/privacidade/page.tsx — a Server Component default export. Structure:
   - A legal-head block: <Eyebrow>Legal · Privacidade</Eyebrow> (or the chrome's eyebrow), <h1>Política de
     Privacidade</h1> (serif display, centered), and a meta row = <Pill variant="success">Privacy-first</Pill> +
     a <span> "Última atualização: 29 de abril de 2026" (mono, mute). Match .legal-head/.legal-meta layout.
   - The intro <p> with the verbatim .legal-intro text.
   - A .legal-cards column rendering the 14 <LegalCard title="…">…</LegalCard> in order. Inside each card, render
     the verbatim paragraphs / lists / links as JSX children (e.g. <strong>…</strong>, <ul><li>…</li></ul>,
     <a href="mailto:support@bymax.one">support@bymax.one</a>). Use the default (shield) variant.
   - <LegalFooter current="privacy" /> at the end.
   - Export Next route metadata (title "Política de Privacidade — Bymax Bio", description from the preview's
     <meta name="description">) via `export const metadata` — static, no generateMetadata needed here.
   Skeleton (illustrative — fill with the VERBATIM copy from the preview):
     export const metadata = { title: 'Política de Privacidade — Bymax Bio', description: '…' }
     export default function PrivacidadePage() {
       return (
         <>
           <header className="...legal-head...">
             <Eyebrow>Legal · Privacidade</Eyebrow>
             <h1 className="...serif display...">Política de Privacidade</h1>
             <div className="...legal-meta...">
               <Pill variant="success">Privacy-first</Pill>
               <span>Última atualização: 29 de abril de 2026</span>
             </div>
           </header>
           <p className="...legal-intro...">A Bymax Bio é um aplicativo de acompanhamento…</p>
           <div className="...legal-cards...">
             <LegalCard title="Quem somos">…verbatim…</LegalCard>
             {/* …13 more, in order, the last is "Contato" … */}
           </div>
           <LegalFooter current="privacy" />
         </>
       )
     }

CONSTRAINTS:
- Static Server Component — no 'use client', no JS. Tokens only; reuse 6.1 chrome + P2 Pill. English comments
  only; JSDoc the export. File < 500 lines (the 14 cards of verbatim copy may approach this — if it exceeds 500,
  extract the card bodies into a co-located `privacidade.content.tsx` of pt-BR JSX fragments, still server-only,
  and keep page.tsx as the composition). Zero suppression. Verbatim copy — do NOT paraphrase, summarize, or
  "improve" the legal text; keep it pt-BR. Parity with the preview is the #1 criterion.
- ANALYTICS SCOPE NOTE: add a scope note to the privacy copy clarifying that the telemetry disclosures
  (PostHog/Sentry) refer to the **Bymax Bio mobile app**; the marketing site itself ships no product analytics
  (at most Vercel Analytics). RevenueCat is mobile-IAP only — keep it out of any site-level claim.

VERIFICATION:
- `turbo run type-check` → 0. `turbo run lint` → 0 new. `pnpm --filter @bymax/landing build` → succeeds.
- Manual: open /privacidade and diff against docs/landing/preview/legal/privacidade.html — same head, same intro,
  same 14 cards in the same order with identical text, the "Privacy-first" success pill present, the footer
  Privacidade link highlighted. Confirm PostHog/Sentry/RevenueCat naming matches the app privacy-policy.md.
  Hand to `bymax-quality:code-reviewer`.

COMPLETION PROTOCOL: same 6 steps as 6.1 (mark ✅, update Task-index row, bump Progress n/5 + date, update P6 in
docs/plans/landing-page-plan.md, append `- 6.2 ✅ YYYY-MM-DD — …` to the Completion log; commit only if asked:
`feat(landing): /privacidade page (P6.2)`).
```

---

### 6.3 — `/termos` page

`Status`: ✅ Done · `Priority`: P0 · `Size`: M · `Depends on`: 6.1 · `Agent`: `general-purpose` (build) → `bymax-quality:code-reviewer` (before ✅)

**Description**
Build the `/termos` Server Component page inside `(legal)`: the `legal-head` (eyebrow "Legal · Termos" + serif
`<h1>` "Termos de Uso" + a meta row with just "Última atualização: 29 de abril de 2026" — **no** success pill),
the `legal-intro` (with the inline link to the privacy page), then the **16** `LegalCard`s copied **verbatim**
from `termos.html`, in order, and `<LegalFooter current="terms"/>`.

**Acceptance criteria**
- [x] `/termos` renders under `(legal)` as a static Server Component using the 6.1 chrome.
- [x] Head: eyebrow "Legal · Termos", `<h1>` "Termos de Uso", meta row = "Última atualização: 29 de abril de
      2026" only (no success pill).
- [x] Intro is the verbatim `.legal-intro` text, including the inline `<a href="/privacidade">Política de
      Privacidade</a>` link (point it at the Next route `/privacidade`, not the `.html` file).
- [x] Exactly **16** `LegalCard`s in the preview's order: *Natureza do serviço · Elegibilidade · Conta e acesso ·
      Responsabilidade do usuário · Conduta proibida · Propriedade intelectual · Conteúdo de terceiros ·
      Assinaturas · Modificações · Isenções de garantia · Limitação de responsabilidade · Indenização · Rescisão ·
      Lei aplicável e foro · Disposições gerais · Contato* — each verbatim (every `<strong>`, every bullet, every
      link).
- [x] `<LegalFooter current="terms"/>` highlights the Termos de Uso link; content matches the preview verbatim;
      static, no JS.
- [x] **Universal gates** (last): `turbo run type-check` (0), `turbo run lint` (0 new), `pnpm --filter
      @bymax/landing build` succeeds, plus a browser check vs the preview. Reviewed by
      `bymax-quality:code-reviewer`.

**Files to create / modify**
- ✚ `apps/landing/src/app/(legal)/termos/page.tsx` — the terms page (head + intro + 16 cards + footer).

**Agent prompt (EN)**
```
ROLE: senior frontend engineer (content/legal pages) on the Bymax Bio landing.
PROJECT: Bymax Bio landing. STACK: Next 16 · React 19 · Tailwind v4 · static (no JS).
CURRENT PHASE: 6 (legal-pages) — Task 6.3 of 5 (MIDDLE). Depends on 6.1 (shared chrome).

PRECONDITIONS:
- 6.1 is done: (legal) layout + LegalNav + LegalFooter + LegalCard exist with parity to the preview chrome.

REQUIRED READING (only these):
- docs/landing/preview/legal/termos.html — THE source of truth. Port VERBATIM: the <header class="legal-head">
  (eyebrow "Legal · Termos", h1 "Termos de Uso", meta row = ONLY "Última atualização: 29 de abril de 2026", NO
  pill); the <p class="legal-intro"> including its inline <a href="privacidade.html">Política de Privacidade</a>
  (re-point to the Next route "/privacidade"); and ALL 16 <section class="legal-card"> blocks in order, with
  every paragraph, <strong>, <ul><li>, and link exactly as written. Card order: Natureza do serviço ·
  Elegibilidade · Conta e acesso · Responsabilidade do usuário · Conduta proibida · Propriedade intelectual ·
  Conteúdo de terceiros · Assinaturas · Modificações · Isenções de garantia · Limitação de responsabilidade ·
  Indenização · Rescisão · Lei aplicável e foro · Disposições gerais · Contato.
- 6.1 outputs: apps/landing/src/components/legal/{LegalCard,LegalFooter}.tsx + the (legal) layout — reuse them.

TASK: Build the static /termos Server Component page from the 6.1 chrome + the verbatim terms copy.

DELIVERABLES:
1. apps/landing/src/app/(legal)/termos/page.tsx — Server Component default export. Structure: legal-head
   (<Eyebrow>Legal · Termos</Eyebrow>, <h1>Termos de Uso</h1>, meta = <span>Última atualização: 29 de abril de
   2026</span>, NO pill) → intro <p> (verbatim, with the inline <Link href="/privacidade">Política de
   Privacidade</Link>) → .legal-cards column of the 16 <LegalCard title="…">…verbatim…</LegalCard> in order,
   default (shield) variant → <LegalFooter current="terms" />. Export `const metadata` (title "Termos de Uso —
   Bymax Bio" + the preview's description if present, else a faithful one-liner).
   (Illustrative skeleton: same shape as 6.2's page, swapping copy + current="terms" + no Pill.)

CONSTRAINTS:
- Static Server Component — no 'use client', no JS. Tokens only; reuse 6.1 chrome. English comments only; JSDoc
  the export. File < 500 lines (if the 16 cards exceed it, extract bodies into a co-located
  `termos.content.tsx`). Zero suppression. Verbatim pt-BR copy — never paraphrase. Parity with the preview is the
  #1 criterion. The intro's privacy link targets the Next route "/privacidade".

VERIFICATION:
- `turbo run type-check` → 0. `turbo run lint` → 0 new. `pnpm --filter @bymax/landing build` → succeeds.
- Manual: open /termos and diff against the preview — same head (no pill), same intro (with working link to
  /privacidade), same 16 cards in order with identical text, footer Termos link highlighted. Hand to
  `bymax-quality:code-reviewer`.

COMPLETION PROTOCOL: same 6 steps as 6.1 (mark ✅, update Task-index row, bump Progress n/5 + date, update P6 in
docs/plans/landing-page-plan.md, append `- 6.3 ✅ YYYY-MM-DD — …`; commit only if asked:
`feat(landing): /termos page (P6.3)`).
```

---

### 6.4 — `/aviso-medico` page

`Status`: ✅ Done · `Priority`: P0 · `Size`: M · `Depends on`: 6.1 · `Agent`: `general-purpose` (build) → `bymax-quality:code-reviewer` (before ✅)

**Description**
Build the `/aviso-medico` Server Component page inside `(legal)`: the `legal-head` (eyebrow "Legal · Aviso
Médico" + serif `<h1>` "Aviso médico" + a meta row with just "Última atualização: 29 de abril de 2026"), the
`legal-intro`, then the **13** `LegalCard`s using the **`alert` variant** (info-circle icon) copied **verbatim**
from `disclaimer.html`, in order, and `<LegalFooter current="disclaimer"/>`. Note the page lives at the route
`/aviso-medico` even though the preview file is named `disclaimer.html`.

**Acceptance criteria**
- [x] `/aviso-medico` renders under `(legal)` as a static Server Component using the 6.1 chrome.
- [x] Head: eyebrow "Legal · Aviso Médico", `<h1>` "Aviso médico", meta row = "Última atualização: 29 de abril de
      2026" only.
- [x] Intro is the verbatim `.legal-intro` text ("…finalidade exclusivamente informativa e organizacional, e não
      constituem aconselhamento médico, diagnóstico ou tratamento.").
- [x] Exactly **13** `LegalCard`s with `variant="alert"` (info-circle icon) in the preview's order: *Função do
      aplicativo · Sempre consulte seu médico · Em caso de emergência · Decisões clínicas · Dose e prescrição ·
      Calculadoras educacionais · Riscos dos medicamentos rastreados · Saúde feminina e ciclo menstrual ·
      Gestação e amamentação · Limitações dos registros · Notificações e lembretes · Sua responsabilidade ·
      Dúvidas* — each verbatim (preserve the SAMU 192 emergency line exactly).
- [x] `<LegalFooter current="disclaimer"/>` highlights the Aviso Médico link; content matches the preview
      verbatim; static, no JS.
- [x] **Universal gates** (last): `turbo run type-check` (0), `turbo run lint` (0 new), `pnpm --filter
      @bymax/landing build` succeeds, plus a browser check vs the preview. Reviewed by
      `bymax-quality:code-reviewer`.

**Files to create / modify**
- ✚ `apps/landing/src/app/(legal)/aviso-medico/page.tsx` — the disclaimer page (head + intro + 13 alert cards +
  footer).

**Agent prompt (EN)**
```
ROLE: senior frontend engineer (content/legal pages) on the Bymax Bio landing.
PROJECT: Bymax Bio landing. STACK: Next 16 · React 19 · Tailwind v4 · static (no JS).
CURRENT PHASE: 6 (legal-pages) — Task 6.4 of 5 (MIDDLE). Depends on 6.1 (shared chrome).

PRECONDITIONS:
- 6.1 is done: (legal) layout + LegalNav + LegalFooter + LegalCard (with an `alert` variant = info-circle icon)
  exist with parity to the preview chrome.

REQUIRED READING (only these):
- docs/landing/preview/legal/disclaimer.html — THE source of truth (route is /aviso-medico; the preview FILE is
  named disclaimer.html — do not be confused). Port VERBATIM: the <header class="legal-head"> (eyebrow "Legal ·
  Aviso Médico", h1 "Aviso médico", meta = ONLY "Última atualização: 29 de abril de 2026"); the
  <p class="legal-intro">; and ALL 13 <section class="legal-card alert"> blocks in order, with every paragraph
  and <strong> exactly as written — including the emergency card's exact "SAMU 192" line. Card order: Função do
  aplicativo · Sempre consulte seu médico · Em caso de emergência · Decisões clínicas · Dose e prescrição ·
  Calculadoras educacionais · Riscos dos medicamentos rastreados · Saúde feminina e ciclo menstrual · Gestação e
  amamentação · Limitações dos registros · Notificações e lembretes · Sua responsabilidade · Dúvidas.
- 6.1 outputs: apps/landing/src/components/legal/{LegalCard,LegalFooter}.tsx + the (legal) layout — reuse them;
  render LegalCard with variant="alert" for every card here.

TASK: Build the static /aviso-medico Server Component page from the 6.1 chrome + the verbatim disclaimer copy,
using the `alert` LegalCard variant.

DELIVERABLES:
1. apps/landing/src/app/(legal)/aviso-medico/page.tsx — Server Component default export. Structure: legal-head
   (<Eyebrow>Legal · Aviso Médico</Eyebrow>, <h1>Aviso médico</h1>, meta = <span>Última atualização: 29 de abril
   de 2026</span>) → intro <p> (verbatim) → .legal-cards column of the 13 <LegalCard variant="alert"
   title="…">…verbatim…</LegalCard> in order → <LegalFooter current="disclaimer" />. Export `const metadata`
   (title "Aviso Médico — Bymax Bio" + the preview's <meta name="description"> text).
   (Illustrative skeleton: same shape as 6.2's page, swapping copy + variant="alert" + current="disclaimer".)

CONSTRAINTS:
- Static Server Component — no 'use client', no JS. Tokens only; reuse 6.1 chrome (alert variant). English
  comments only; JSDoc the export. File < 500 lines (if the 13 cards exceed it, extract bodies into a co-located
  `aviso-medico.content.tsx`). Zero suppression. Verbatim pt-BR copy — never paraphrase (the SAMU 192 / emergency
  wording is safety-critical). Parity with the preview is the #1 criterion.

VERIFICATION:
- `turbo run type-check` → 0. `turbo run lint` → 0 new. `pnpm --filter @bymax/landing build` → succeeds.
- Manual: open /aviso-medico and diff against the preview — same head, same intro, same 13 alert cards in order
  with identical text (incl. the SAMU 192 line), footer Aviso Médico link highlighted. Hand to
  `bymax-quality:code-reviewer`.

COMPLETION PROTOCOL: same 6 steps as 6.1 (mark ✅, update Task-index row, bump Progress n/5 + date, update P6 in
docs/plans/landing-page-plan.md, append `- 6.4 ✅ YYYY-MM-DD — …`; commit only if asked:
`feat(landing): /aviso-medico page (P6.4)`).
```

---

### 6.5 — Wire footer legal links to the routes + phase verification

`Status`: ✅ Done · `Priority`: P1 · `Size`: S · `Depends on`: 6.1, 6.2, 6.3, 6.4 · `Agent`: `general-purpose` (build) → `bymax-quality:code-reviewer` (before ✅)

**Description**
Point the **landing page's** main `Footer` legal links (built in P3) at the three new routes — `/privacidade`,
`/termos`, `/aviso-medico` — and run the cross-page verification pass: all three routes render with consistent
chrome, are reachable from the landing footer, each carries its "última atualização" meta, and every page is a
verbatim, zero-JS match of the preview. If the landing `Footer` does not yet exist (P3 still in flight),
internally cross-link the legal pages to one another (already done via `LegalFooter`) and leave a clearly-marked
TODO + a follow-up note so P3 wires the landing footer — do not block.

**Acceptance criteria**
- [x] The landing `Footer` (P3) legal links resolve to `/privacidade`, `/termos`, `/aviso-medico` (Next `<Link>`,
      no `.html`). If P3's `Footer` is not present yet, the legal routes still inter-link via `LegalFooter` and a
      tracked TODO documents the pending landing-footer wiring.
- [x] All three routes render with **consistent shared chrome** (same `LegalNav`, same footer, same reading
      column) and each shows a correct "Última atualização: 29 de abril de 2026" meta.
- [x] Each page's `LegalFooter` highlights the correct current link, and every legal link (footer + intro
      cross-links) navigates correctly (privacy↔terms intro link works).
- [x] Final parity spot-check: privacy = 14 cards, terms = 16 cards, disclaimer = 13 alert cards, all verbatim;
      PostHog/Sentry/RevenueCat naming confirmed; **static, no JS** on all three routes (verify the route ships no
      client bundle).
- [x] **Universal gates** (last): `turbo run type-check` (0), `turbo run lint` (0 new), `pnpm --filter
      @bymax/landing build` succeeds, plus a full click-through browser check. Reviewed by
      `bymax-quality:code-reviewer`.

**Files to create / modify**
- ✎ `apps/landing/src/components/sections/Footer.tsx` *(P3 — exact path may differ; the landing footer with the
  legal-links column)* — set the 3 legal `<Link>` hrefs to `/privacidade`, `/termos`, `/aviso-medico`.
- ✎ *(verification only — no other code edits expected; touch the three `(legal)` pages only if a parity defect
  is found.)*

**Agent prompt (EN)**
```
ROLE: senior frontend engineer (content/legal pages) on the Bymax Bio landing.
PROJECT: Bymax Bio landing. STACK: Next 16 · React 19 · Tailwind v4 · static (no JS).
CURRENT PHASE: 6 (legal-pages) — Task 6.5 of 5 (LAST). Depends on 6.1–6.4.

PRECONDITIONS:
- 6.1–6.4 are done: the (legal) chrome + the three pages (/privacidade, /termos, /aviso-medico) render with
  parity to the preview. P3's landing Footer MAY or MAY NOT exist yet (this phase runs parallel to P3–P5).

REQUIRED READING (only these):
- The landing Footer from P3, if present (likely apps/landing/src/components/sections/Footer.tsx — confirm the
  real path via the repo). Find its legal-links column (Privacidade / Termos de Uso / Aviso Médico) and the
  bottom disclaimer/legal row.
- docs/landing/preview/legal/{privacidade,termos,disclaimer}.html — re-confirm the head/intro/card counts and the
  footer link set during the verification diff (do NOT reload them fully — scan the head + card count + footer).
- bymax-bio-mobile/docs/legal/privacy-policy.md (§ Compartilhamento) — re-confirm PostHog/Sentry/RevenueCat.

TASK: Wire the landing footer's legal links to the three new routes and run the phase-wide verification.

DELIVERABLES:
1. Edit the landing Footer (P3) so its legal links use Next <Link> to "/privacidade", "/termos",
   "/aviso-medico" (NOT the preview's .html filenames). Keep labels exactly: "Privacidade", "Termos de Uso",
   "Aviso Médico".
   - IF the landing Footer does not exist yet (P3 in flight): do NOT create it here. Instead, leave a tracked
     `// TODO(P3): wire landing footer legal links → /privacidade, /termos, /aviso-medico` where P3 will build
     the footer (or in this phase's Completion log as a follow-up), and rely on LegalFooter for inter-page
     navigation. Do not block the phase on P3.
2. Run the verification pass (below) and FIX any parity defect found in the three (legal) pages (verbatim text,
   card counts 14/16/13, head/meta, highlighted current link). Touch only what a defect requires.

CONSTRAINTS:
- No new JS — everything stays static Server Components. Tokens only. English comments only; JSDoc any new
  export. Zero suppression. Verbatim legal copy. Parity with the preview is the #1 criterion.

VERIFICATION:
- `turbo run type-check` → 0. `turbo run lint` → 0 new. `pnpm --filter @bymax/landing build` → succeeds.
- Manual click-through:
  * From the landing (or its footer once it exists), the 3 legal links open /privacidade, /termos,
    /aviso-medico.
  * Each route shows the shared LegalNav (sticky, "← Voltar ao site" → /), the reading column, the correct
    head + "Última atualização: 29 de abril de 2026" meta, and a LegalFooter with the correct current link
    highlighted.
  * Cross-links work: /termos intro → /privacidade; each LegalFooter's 3 links navigate.
  * Parity spot-check: privacy = 14 cards (with the Privacy-first success pill), terms = 16 cards, disclaimer =
    13 alert cards; all verbatim; PostHog/Sentry/RevenueCat present and matching the app policy.
  * Static check: confirm the legal routes ship NO client JS bundle (e.g. inspect the build output / network tab
    — no 'use client' chunk for these routes).
- Hand to `bymax-quality:code-reviewer`.

COMPLETION PROTOCOL: same 6 steps as 6.1 (mark ✅, update Task-index row, bump Progress to 5/5 + date, flip the
P6 row in docs/plans/landing-page-plan.md to ✅ + recompute Overall progress %, append `- 6.5 ✅ YYYY-MM-DD — …`;
commit only if asked: `feat(landing): wire footer legal links + P6 verification (P6.5)`). If the landing Footer
was not yet present, record the pending P3 wiring as a follow-up note rather than blocking.
```

---

## Completion log

> Append-only. One line per task completion: `- <N.x> ✅ YYYY-MM-DD — <one-line summary>`.

- 6.1 ✅ 2026-06-05 — `(legal)` route group + shared zero-JS chrome: `LegalNav` (sticky frosted bar, brand → `/`, "← Voltar ao site" ghost link), `LegalFooter` (3 cross-links, current highlighted + `aria-current`, "© 2026 Bymax Bio" mono), `LegalCard` prose primitive (`shield`/`document`/`alert` glyph variants, token-driven `.legal-card` prose via arbitrary descendant variants — no `globals.css` change), and the layout (nav + page-owned `<main>`/footer for correct landmarks). 4 legal glyphs added to the shared icon set. legal.css ported 1:1 to tokens.
- 6.2 ✅ 2026-06-05 — `/privacidade`: static Server Component, head (eyebrow + serif h1 + `Privacy-first` success pill + last-updated) + intro + the 14 verbatim cards (shield) + `LegalFooter current="privacy"`. PostHog/Sentry/RevenueCat verified against the canonical `privacy-policy.md`; added the required analytics-scope note (mobile-app-only / site ships no product analytics).
- 6.3 ✅ 2026-06-05 — `/termos`: static Server Component, head (no pill) + intro with the inline `<Link href="/privacidade">` + the 16 verbatim cards (document glyph) + `LegalFooter current="terms"`.
- 6.4 ✅ 2026-06-05 — `/aviso-medico`: static Server Component, head + intro + the 13 verbatim `alert` cards (info-circle glyph, SAMU 192 line preserved) + `LegalFooter current="disclaimer"`.
- 6.5 ✅ 2026-06-05 — Wired the landing `Footer` legal column to `/privacidade` · `/termos` · `/aviso-medico` (Next `<Link>` for root-relative hrefs, `<a>` kept for hash anchors; "Termos" → "Termos de Uso"). Phase verification: all 3 routes prerender static (○, zero client JS), card counts 14/16/13 confirmed at the HTML level, compiled CSS carries the prose rules, browser parity vs the preview confirmed. Gates: type-check 0, lint 0/0, Prettier clean, build SSG green, zero suppression / zero plan-refs; security + code + TypeScript reviews applied.
- post-review ✅ 2026-06-05 — code-review "fix-all": tokenized the frosted-glass surfaces from raw `bg-[rgba(...)]` to the canonical Tailwind v4 alpha-modifier form **consistently across all 4 siblings** — `Nav` + `LegalNav` → `bg-canvas/78`, `StickyCta` → `bg-canvas/85`, `GlassHud` → `bg-surface-1/62` — and corrected the 3 JSDoc comments that still claimed "verbatim" / "no design token". Parity is exact: `bg-<color>/NN` compiles to `color-mix(in oklab, var(--color-X) NN%, transparent)`, which equals `rgba(X, .NN)` because mixing with `transparent` (alpha 0) zeroes its premultiplied contribution and the un-premultiply recovers the colour — proven + screenshot-diffed + a 3-lens adversarial verification workflow (color-spec refuter / standards re-review / parity audit) returned PARITY-SAFE / CLEAN with zero blocking findings. No raw `bg-[rgba]` remains anywhere in the app.
