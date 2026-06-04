# Phase 05 — sections-conversion (carousel · privacy · compare · waitlist · pricing · faq · cta)

> **Status**: 📋 ToDo · **Progress**: 0 / 7 tasks · **Last updated**: 2026-06-03
> **Roadmap phase**: [`docs/plans/landing-page-plan.md` § P5](../plans/landing-page-plan.md#p5--sections-conversion-carousel--privacy--compare--waitlist--pricing--faq--cta)
> **Spec source (pixel/effect truth)**: [`docs/landing/preview/`](../landing/preview/) — `Bymax Bio Landing.html`,
> `landing.css`, `landing.js`. Secondary: [`docs/landing/BENCHMARK-E-BLUEPRINT.md`](../landing/BENCHMARK-E-BLUEPRINT.md)
> (pricing/compare rationale).
>
> **Project**: Bymax Bio landing. **Stack**: Next 16 · React 19 · Tailwind v4 · next-intl (later) · resend ·
> native CSS only (NO motion/lenis/GSAP).

---

## Context

**Repo state at phase start (preconditions)**

- **P0–P2 done**: monorepo + Turbo green; `apps/landing` Next 16 app boots; all `DESIGN.md`/preview tokens live as
  Tailwind v4 `@theme` utilities + the global `@keyframes` + the `prefers-reduced-motion` base block are in
  `globals.css`; `cn()` helper exists; primitives exist in `apps/landing/src/components/ui` (`Section`, `Container`,
  `Eyebrow`, `LimeDivider`, `Pill`, `Button`, `Card`, `PhoneFrame`, `Reveal`, the inline-SVG icon set, and the
  shared IntersectionObserver/rAF utility hook).
- **P3 done**: the page shell (`Nav` · `Hero` · `Marquee` · `Problem` · `Footer` · mobile `StickyCta`) is composed in
  `apps/landing/src/app/page.tsx`, with empty section anchors (`#privacidade`, `#precos`, `#faq`, `#nivel`) the nav
  links resolve to. **P5 sections fill those anchors and the document-order slots between them — do not rebuild the
  shell, and do not re-create the `StickyCta` (P3 already shipped it).**
- **P4 done**: the four signature sections (pharmacokinetic pin · register · heatmap · pdf) render in document order
  between the Problem section and the P5 carousel slot.

**Deliverable when the phase ends**

The conversion + content half of the page, composed into `apps/landing/src/app/page.tsx` **after** the P4 PDF
section, **matching `docs/landing/preview/` top-to-bottom at every breakpoint** with full reduced-motion parity:

1. **Carousel** ("Uma volta pelo app.") — 5 tabs (Dashboard / Aplicação / Progresso / Métricas / Catálogo) swapping a
   stacked phone image + the caption panel. Client island, keyboard-accessible tablist.
2. **Privacy** (`#privacidade`) — centered `SectionHead`, 3 icon cards, + the `.privacy-flow` 5-step onboarding strip
   (last step highlighted).
3. **Comparison** — a 7-row `table.compare` (Bymax `us` column highlighted vs `them`), `ico-yes`/`ico-no` SVGs, the
   `.price-us` "R$ 14,90/mês" highlight row.
4. **Early-access / waitlist** — 3 benefit cards + the `WaitlistForm` (client email-regex validation, danger border
   on invalid, success-pill swap) posting to a **real** Resend route handler `app/api/waitlist/route.ts`.
5. **Pricing** (`#precos`) — 3 `.price-card`s (Grátis / featured "EARLY ADOPTER" ribbon R$0 ~~R$14,90~~ / Premium
   Anual R$89,90), serif prices, CTAs.
6. **FAQ** (`#faq`) — 7 native `<details>` (first `open`), CSS-only `+`→`×` rotate, **no JS**. The 7 Q/A are
   **verbatim** (they feed `FAQPage` JSON-LD in P8).
7. **Closing CtaBanner** — radial-glow `::after`, serif headline, primary CTA — then **compose all P5 sections into
   `app/page.tsx`** and run a full-page top-to-bottom parity pass vs the preview.

---

## Rules of this phase

> Concrete, code-review-enforceable. Lifted from the roadmap P5 rules + Global conventions + resolved Decisions.

1. **Native CSS + minimal client islands.** Only **two** interactive islands in this phase: the **Carousel** tab
   switcher and the **WaitlistForm**. Everything else (Privacy, Comparison, Pricing, FAQ, CtaBanner) is a Server
   Component with **zero JS**. Entrance reveals reuse the existing P2 `Reveal` — no new IntersectionObservers.
2. **FAQ is JS-free.** The accordion is native `<details>`/`<summary>`; the `+`→`×` toggle is **pure CSS** via
   `.faq-item[open] .faq-summary::after { transform: rotate(45deg) }` (`landing.css` 454–455). **No `'use client'`,
   no onClick, no open-state management.** The first item ships with the `open` attribute.
3. **The 7 FAQ Q/A are authoritative — port verbatim.** Copy each `<summary>` and `.faq-body` **exactly** from the
   preview (HTML 533–560); do not paraphrase, re-order, or trim. **P8 builds `FAQPage` JSON-LD from these 7 pairs**,
   so the rendered text must match the source word-for-word.
4. **Resend secret via env only.** The waitlist route reads `process.env.RESEND_API_KEY` (and
   `process.env.RESEND_FROM_EMAIL` with a sane fallback) — **never** hard-code a key, never commit a key, never echo
   it. If the key is **absent**, the route stays **graceful**: log the submission server-side and return
   `{ success: true }` (200) so the UX is never blocked. Mirror the `bymax.one` contact-route pattern.
5. **Validate input server-side too.** Client regex is a UX nicety, not a trust boundary. The route **re-validates**
   the email (same `^…@…\.…$` shape) and rejects malformed/missing input with a `400` JSON error before touching
   Resend. Never interpolate raw user input into anything but the typed email fields.
6. **Tokens only — never inline a hex.** Every color/spacing/radius is a `@theme` token or the documented
   `rgba(163,255,60,…)` lime scale already in `globals.css`. No new hex literals in any P5 component.
7. **Copy stays inline (pt-BR).** All section copy lives **in the component** as hard-coded pt-BR strings — **P7
   extracts it** into `messages/`. Do not wire next-intl here. Preserve the verbatim pt-BR text from the preview.
8. **A11y for tabs + accordion.** The Carousel tablist uses `role="tablist"` / `role="tab"` (each tab
   `aria-selected` + `aria-controls`) / `role="tabpanel"`, is **keyboard-operable** (Arrow/Home/End move selection,
   Enter/Space activate, roving `tabIndex`), and respects focus rings. The FAQ is keyboard-accessible for free via
   native `<details>`. Icon-only SVGs are `aria-hidden`; meaningful icons get a label.
9. **Full `prefers-reduced-motion` parity.** Reveals show the final state with no transition (P2 `Reveal` already
   handles this); the carousel image cross-fade (`opacity 350ms`, `landing.css` 385–386) is the only motion here —
   under reduced-motion it must still swap content correctly (instant is acceptable). Mirror `landing.css` 497–506.
10. **File size & hygiene.** Components ideally < 200 lines, hard cap **500**; extract a hook/subcomponent past that.
    **Zero suppression** (`@ts-ignore`/`@ts-expect-error`/`eslint-disable*`/`as any` banned). JSDoc every export;
    comments English, explain the *why*. WCAG AA.
11. **🎯 #1 criterion: effect/pixel parity with `docs/landing/preview/`** at desktop / tablet / mobile.

---

## Reference docs (read ONLY these slices — token economy)

| What | Where | Slice |
|---|---|---|
| Format / gates / Specialist-Agents / self-update | `docs/tasks/README.md` | whole file (it is short) |
| Phase scope + rules | `docs/plans/landing-page-plan.md` | § Global conventions · § Decisions · § P5 |
| Carousel section markup | `docs/landing/preview/Bymax Bio Landing.html` | lines **308–361** (`section` + `[data-carousel]`) |
| Privacy section markup | same HTML | lines **363–403** (`section#privacidade`, 3 cards + `.privacy-flow`) |
| Comparison section markup | same HTML | lines **407–435** (`table.compare`, 7 rows) |
| Early-access / waitlist markup | same HTML | lines **437–473** (3 cards + `.testimonial-cta` + `form.waitlist[data-waitlist]`) |
| Pricing section markup | same HTML | lines **477–523** (`section#precos`, 3 `.price-card`) |
| FAQ section markup + the **7 verbatim Q/A** | same HTML | lines **525–563** (`section#faq`, 7 `<details>`) — **port word-for-word** |
| Closing CTA markup | same HTML | lines **565–573** (`.cta-banner`) |
| Carousel / privacy / compare / waitlist CSS | `docs/landing/preview/landing.css` | lines **377–431** (`.carousel*`, `.privacy*`, `.compare*`, `.testimonial-cta`, `.waitlist`, `.input`) |
| Pricing / FAQ / CTA-banner CSS | same CSS | lines **433–462** (`.pricing-grid`, `.price-card*`, `.featured`, `.faq*`, `.cta-banner`) |
| `.card`/`.card-icon`, grid-3, section-head/center, eyebrow, pills | same CSS | lines **96–105**, **129–148**, **163–182** |
| reduced-motion block | same CSS | lines **497–506** |
| Carousel tab-switch + waitlist client behavior to replicate | `docs/landing/preview/landing.js` | carousel (111–124) · waitlist (137–149) |
| Resend route-handler reference (graceful-no-key, email regex, env) | `/Users/maximiliano/Documents/MyApps/bymax.one/src/app/api/contact/route.ts` | whole file (~85 lines) |
| Resend env names + dependency version | `bymax.one` `.env.local` (`RESEND_API_KEY`, `RESEND_FROM_EMAIL`) + `package.json` (`resend ^4.8.0`) | the two env keys + the dep line only |

> Do **not** load whole files beyond what's listed. The preview trio is the source of truth for every value, and the
> **interim page** to compose into is `apps/landing/src/app/page.tsx` (P7 later moves it under `app/[locale]/`).

---

## Task index

| ID | Task | Status | Priority | Size | Depends on |
|---|---|---|---|---|---|
| 5.1 | `Carousel` (5 tabs swap phone + caption; keyboard tablist) | 📋 ToDo | P0 | M | P3 page composition, P2 |
| 5.2 | `Privacy` section (3 icon cards + 5-step `.privacy-flow`) | 📋 ToDo | P1 | S | P3, P2 |
| 5.3 | `Comparison` table (7 rows, us/them, ✓/✗, price highlight) | 📋 ToDo | P1 | S | P3, P2 |
| 5.4 | Early-access cards + `WaitlistForm` + Resend `api/waitlist` route | 📋 ToDo | P0 | M | P3, P2 |
| 5.5 | `Pricing` (3 cards + featured "EARLY ADOPTER" ribbon) | 📋 ToDo | P1 | S | P3, P2 |
| 5.6 | `FAQ` (7 native `<details>`, CSS-only, verbatim copy) | 📋 ToDo | P0 | S | P3, P2 |
| 5.7 | `CtaBanner` + compose all P5 sections into `page.tsx` + parity pass | 📋 ToDo | P0 | M | 5.1–5.6 |

---

## Tasks

### 5.1 — `Carousel` (5 tabs swap phone + caption; keyboard tablist)

`Status`: 📋 ToDo · `Priority`: P0 · `Size`: M · `Depends on`: P3 page composition, P2 · `Agent`: `general-purpose`
(build) → `bymax-quality:typescript-reviewer` (tab-select + roving-focus logic) → `bymax-quality:code-reviewer`
(before ✅)

**Description**
Build the "Uma volta pelo app." carousel: a centered `section-head` (eyebrow + `display-lg`), then a
`[data-carousel]` block with a `.carousel-tabs` row of **5 tabs** (Dashboard / Aplicação / Progresso / Métricas /
Catálogo) and a `.carousel-stage` (a `.carousel-phone` with **5 stacked, cross-fading images** + a `.carousel-caption`
with **5 `.carousel-panel-text` panels**). Selecting a tab sets `.active` on the matching tab, image, and caption
panel — exactly like `landing.js` 111–124, but upgraded to an **accessible, keyboard-operable tablist**. Client
island (only the tab subtree is `'use client'`).

**Acceptance criteria**
- [ ] Centered `section-head.reveal` matches HTML 311–314 (eyebrow "Tudo num lugar", `display-lg` "Uma volta pelo
      app."). The carousel root carries `data-carousel` and is wrapped in the P2 `Reveal`.
- [ ] `.carousel-tabs` = 5 tabs in document order **Dashboard · Aplicação · Progresso · Métricas · Catálogo**; the
      active tab is `color: ink` + 2px lime bottom-border (`landing.css` 378–381); first tab active on mount.
- [ ] `.carousel-stage` is `grid-template-columns: 280px 1fr` (collapses to 1fr, centered, < 768px per CSS 382–383);
      `.carousel-phone` stacks the **5 images absolutely** (`screen-home`, `screen-register`, `screen-progress`,
      `screen-metrics`, `screen-settings`) cross-fading via `opacity 350ms`; only the active image is opaque
      (`landing.css` 384–386). Images use `next/image` (alt text per HTML 325–329).
- [ ] `.carousel-caption` holds **5 `.carousel-panel-text`** panels; only `.active` is `display: block`
      (`landing.css` 389–390). Each panel = a `.frame-num` label + `display-md` headline + `body-lg` paragraph,
      **verbatim** from HTML 332–356.
- [ ] Selecting tab `i` toggles `.active` on tab `i`, image `i`, and panel `i` together (behavior identical to
      `landing.js` 117–123).
- [ ] **A11y / keyboard**: `.carousel-tabs` is `role="tablist"`; each tab `role="tab"` with `aria-selected` +
      `aria-controls` (pointing at its panel `id`); each `.carousel-panel-text` is `role="tabpanel"` with
      `aria-labelledby`. Roving `tabIndex` (active = 0, others = -1). ArrowLeft/Right (and Home/End) move selection;
      Enter/Space activate; focus ring visible. Inactive panels are hidden from AT.
- [ ] Matches preview at every breakpoint; reduced-motion shows correct content (instant swap acceptable); native
      APIs only.
- [ ] **Universal gates** pass (see below).

**Files to create / modify**
- ✚ `apps/landing/src/components/sections/Carousel.tsx` — Server Component wrapper: the centered `section-head` +
  the static carousel markup (tabs, the 5 `next/image`s, the 5 caption panels with verbatim copy), mounting the
  client tablist controller. Keep copy/markup here; the client child only manages selection.
- ✚ `apps/landing/src/components/sections/Carousel.client.tsx` — `'use client'`: holds the active index, applies
  `.active` to tab/image/panel, and wires the accessible-tablist keyboard handler (Arrow/Home/End + roving focus).
- ✚ `apps/landing/src/components/sections/carouselSlides.ts` — a typed array of the 5 slides
  (`{ id, tab, frameNum, title, body, image, alt }`) mirroring the preview. **Single source for tabs + panels +
  images.** `as const` / `readonly`.
- ✎ `apps/landing/src/app/page.tsx` — mount `<Carousel/>` after the P4 PDF section, before the Privacy section.

> **Agent prompt (EN)**
> ```
> ROLE: senior frontend engineer (conversion sections + accessible widgets) on the Bymax Bio landing.
> PROJECT: Bymax Bio landing — dark clinical marketing page. STACK: Next 16 (App Router, RSC) · React 19 ·
>   Tailwind v4 (@theme tokens in CSS) · next-intl (later) · native CSS only. NO motion/lenis/GSAP.
> CURRENT PHASE: 5 (sections-conversion) — Task 5.1 of 7 (FIRST). Builds the app-tour carousel as a client island.
> PRECONDITIONS: P0–P4 done. Tokens + global @keyframes + reduced-motion base block live in globals.css. P2
>   primitives (Section, Container, Eyebrow, Reveal, PhoneFrame) exist. The page is composed (P3+P4) in
>   apps/landing/src/app/page.tsx with the P4 PDF section already mounted; the carousel goes right after it.
> REQUIRED READING (only these slices):
>   - docs/tasks/README.md (format, gates, Specialist-Agents, self-update protocol).
>   - docs/landing/preview/Bymax Bio Landing.html lines 308–361 (the carousel section markup — port verbatim:
>     5 tabs, the .carousel-phone with 5 stacked <img>, the 5 .carousel-panel-text panels with their copy).
>   - docs/landing/preview/landing.css lines 377–390 (.carousel-tabs/.carousel-tab/.carousel-stage/.carousel-phone/
>     .carousel-caption/.carousel-panel-text) and 96–100 (.section-head.center) and 497–506 (reduced-motion).
>   - docs/landing/preview/landing.js lines 111–124 (the EXACT select(i) behavior to replicate — then make it an
>     accessible, keyboard-operable tablist on top of that).
> TASK: Recreate the "Uma volta pelo app." carousel: 5 tabs swapping a stacked phone image + a caption panel.
>   Upgrade the preview's click-only switcher into a proper ARIA tablist with full keyboard support.
> DELIVERABLES (exact paths, small skeletons only — preview is the source of truth):
>   1. components/sections/carouselSlides.ts — export const slides = [ { id:'dashboard', tab:'Dashboard',
>      frameNum:'Dashboard', title:'…', body:'…', image: screenHome, alt:'Dashboard' }, … 5 total … ] as const.
>      Order: Dashboard(screen-home) · Aplicação(screen-register) · Progresso(screen-progress) ·
>      Métricas(screen-metrics) · Catálogo(screen-settings). Titles/bodies VERBATIM from HTML 332–356.
>   2. components/sections/Carousel.tsx — RSC. <Section><Container>: centered <div className="section-head center
>      reveal"> (Eyebrow "Tudo num lugar" + display-lg "Uma volta pelo app."), then <CarouselClient slides={slides}/>.
>      The client child (or this wrapper) renders <div data-carousel> → .carousel-tabs (role="tablist") +
>      .carousel-stage (.carousel-phone with the 5 next/image; .carousel-caption with the 5 role="tabpanel" panels).
>   3. components/sections/Carousel.client.tsx — 'use client'. State: active index (default 0). select(i) toggles
>      .active on tab[i]/img[i]/panel[i] (mirror landing.js 117–123) AND sets aria-selected + the panel visibility.
>      Keyboard: on the tablist, ArrowRight/Left → move active (wrap), Home/End → first/last, Enter/Space activate;
>      roving tabIndex (active=0 else -1); move focus to the newly-selected tab. JSDoc the handler.
> CONSTRAINTS:
>   - Only the tab subtree is 'use client'; copy/markup live in the RSC wrapper. Reuse P2 Section/Container/Eyebrow/
>     Reveal. next/image for the 5 screens (no raw <img>). Tokens only (no hex).
>   - ARIA tablist: role tablist/tab/tabpanel, aria-selected, aria-controls/aria-labelledby, roving tabIndex.
>   - Zero suppression. JSDoc exports. English comments (why). Files < 200 lines each. WCAG AA. Reduced-motion safe.
> VERIFICATION:
>   - `turbo run type-check` → 0 errors. `turbo run lint` → 0 errors / 0 new warnings on touched files.
>   - `pnpm --filter @bymax/landing build` → succeeds.
>   - Manual: click each of the 5 tabs — the phone image cross-fades and the caption swaps to match the preview;
>     keyboard-only — Tab into the tablist, Arrow keys move selection + focus, Enter/Space activate, focus ring shows;
>     < 768px the stage stacks (phone above caption), centered. prefers-reduced-motion → content still swaps.
>   - Hand off the select/roving-focus logic to bymax-quality:typescript-reviewer; run code-reviewer before ✅.
> COMPLETION PROTOCOL: apply the README Self-update protocol (set 5.1 ✅; tick boxes; update Task index row; bump
>   header Progress + Last updated; update the P5 row + Overall % in the roadmap; append a Completion-log line).
>   Do NOT commit unless the user asks.
> ```

---

### 5.2 — `Privacy` section (3 icon cards + 5-step `.privacy-flow`)

`Status`: 📋 ToDo · `Priority`: P1 · `Size`: S · `Depends on`: P3, P2 · `Agent`: `general-purpose` (build) →
`bymax-quality:code-reviewer` (before ✅)

**Description**
Build the "Seus dados nunca saem do seu aparelho." section (`#privacidade`): a **centered** `section-head` (eyebrow +
`display-lg` + `body-lg`), a `grid-3` of **3 icon cards** (shield, local-DB, trash icons), then a surface panel
containing the `.privacy-flow` — a **5-step onboarding strip** (Boas-vindas → Idioma → Como funciona → 1º medicamento
→ Pronto) with arrows between steps and the **last step highlighted** (lime-faint border + surface-2 bg). Fully
static; reuse P2 `Card`/`Eyebrow`; reveal via P2 `Reveal`.

**Acceptance criteria**
- [ ] `section#privacidade` with a **centered** `section-head.center.reveal` matching HTML 366–370 verbatim (eyebrow
      "Privacidade por padrão", `display-lg` "Seus dados nunca saem do seu aparelho.", `body-lg` paragraph).
- [ ] `grid-3` of 3 `.card.reveal` (with `reveal-d1`/`reveal-d2` stagger) — each = a `.card-icon` (inline SVG per HTML
      373/378/383), a `card-title`, and a `body-sm` paragraph; copy verbatim from HTML 372–386. Icon chrome per
      `landing.css` 176–182; grid collapses 3→2→1 (`landing.css` 102–105).
- [ ] The onboarding panel = a surface-1 / hairline / `radius-lg` box (HTML 388) with a mono uppercase caption
      ("Onboarding · sem tela de 'criar conta'") and the `.privacy-flow`.
- [ ] `.privacy-flow` = **5 `.privacy-step`** (each a mono `.num` `01`–`05` + a `.lbl`) separated by 4
      `.privacy-arrow` `→`; the **5th step is highlighted** (`border-color: --color-primary-faint`,
      `background: --color-surface-2`) per HTML 399. Steps wrap; arrows rotate 90° < 640px (`landing.css` 393–398).
- [ ] Labels verbatim: Boas-vindas · Idioma · Como funciona · 1º medicamento · Pronto (HTML 391–399).
- [ ] Reveal-on-scroll via the existing P2 `Reveal` — no new IntersectionObserver. No JS in this section.
- [ ] Matches preview at every breakpoint; reduced-motion off shows final state; native APIs only.
- [ ] **Universal gates** pass.

**Files to create / modify**
- ✚ `apps/landing/src/components/sections/Privacy.tsx` — Server Component: the centered head, the 3-card `grid-3`
  (reusing P2 `Card`/`Eyebrow` + the P2 icon set), and the onboarding panel with the `.privacy-flow` strip. May
  extract a tiny local `PrivacyFlow` subcomponent if it keeps the file < 200 lines.
- ✎ `apps/landing/src/app/page.tsx` — mount `<Privacy/>` after the Carousel, then a `<LimeDivider/>` (HTML 405).

> **Agent prompt (EN)**
> ```
> ROLE: senior frontend engineer (conversion sections) on the Bymax Bio landing.
> PROJECT: Bymax Bio landing. STACK: Next 16 RSC · React 19 · Tailwind v4 · native CSS only. NO motion/lenis.
> CURRENT PHASE: 5 (sections-conversion) — Task 5.2 of 7 (MIDDLE). Fully static; assembles P2 primitives.
> PRECONDITIONS: P2 Section/Container/Eyebrow/Card/LimeDivider/Reveal + the inline-SVG icon set exist. Tokens live.
>   The page is composed (P3+P4) and the Carousel (5.1) is mounted; Privacy goes after it.
> REQUIRED READING (only these slices):
>   - docs/tasks/README.md (gates + self-update).
>   - docs/landing/preview/Bymax Bio Landing.html lines 363–403 (the whole privacy section markup — port verbatim,
>     including the 3 card icons and the 5-step .privacy-flow).
>   - docs/landing/preview/landing.css lines 96–105 (.section-head.center, grid-3), 163–182 (.card/.card-icon),
>     392–398 (.privacy-flow/.privacy-step/.privacy-arrow) and 497–506 (reduced-motion).
> TASK: Recreate the "Seus dados nunca saem do seu aparelho." privacy section: centered head + 3 icon cards + the
>   5-step onboarding strip with the last step highlighted.
> DELIVERABLES (exact paths; preview is the truth):
>   1. components/sections/Privacy.tsx — RSC. <Section id="privacidade"><Container>:
>      <div className="section-head center reveal"> (Eyebrow "Privacidade por padrão" + display-lg headline + body-lg
>        paragraph, HTML 366–370).
>      <div className="grid-3"> 3 × Card (reveal / reveal-d1 / reveal-d2): each a .card-icon (use the P2 icon for
>        shield/local-db/trash, paths from HTML 373/378/383), card-title, body-sm — copy verbatim from HTML 372–386.
>      onboarding panel: surface-1 box (HTML 388) with the mono caption + .privacy-flow: 5 .privacy-step
>        (.num 01–05 + .lbl) with 4 .privacy-arrow "→" between; the 5th step highlighted (HTML 399 inline style →
>        express as token classes: border --color-primary-faint, background --color-surface-2).
>   2. Mount <Privacy/> then a <LimeDivider/> (HTML 405) in apps/landing/src/app/page.tsx, after the Carousel.
> CONSTRAINTS:
>   - Reuse P2 Card/Eyebrow/Reveal/Section/Container + the icon set — do NOT hand-roll new chrome or a new observer.
>   - Tokens only (no hex) — the 5th-step highlight uses --color-primary-faint + --color-surface-2, not literals.
>   - Zero suppression. JSDoc exports. English comments (why). File < 200 lines. WCAG AA (decorative SVGs aria-hidden).
> VERIFICATION:
>   - `turbo run type-check` → 0. `turbo run lint` → 0 new. `pnpm --filter @bymax/landing build` → ok.
>   - Manual: centered head; 3 cards reflow 3→2→1; the onboarding strip shows 5 steps with arrows and the 5th
>     highlighted; arrows rotate vertical < 640px. Reveal fades in on scroll; reduced-motion → visible final state.
>   - Run bymax-quality:code-reviewer before ✅.
> COMPLETION PROTOCOL: README Self-update protocol (5.2 ✅; boxes; Task index; header; roadmap P5 + Overall %;
>   Completion-log line). No commit unless asked.
> ```

---

### 5.3 — `Comparison` table (7 rows, us/them, ✓/✗, price highlight)

`Status`: 📋 ToDo · `Priority`: P1 · `Size`: S · `Depends on`: P3, P2 · `Agent`: `general-purpose` (build) →
`bymax-quality:code-reviewer` (before ✅)

**Description**
Build the "O que nenhum outro tracker junta." comparison section: a **centered** `section-head`, then a
`.compare-wrap` (horizontal-scroll on overflow) holding a `table.compare` with a `thead` (Recurso / **Bymax Bio**
(`us`, highlighted lime header) / Outros trackers (`them`)) and a `tbody` of **7 feature rows**. The `us` cells are
the highlighted lime-tinted column; rows use `ico-yes`/`ico-no` SVGs or short text; the **last row** is the price row
with the `.price-us` "R$ 14,90/mês" highlight vs "R$ 30–60/mês". Fully static; no JS.

**Acceptance criteria**
- [ ] Centered `section-head.center.reveal` matches HTML 410–413 (eyebrow "Onde o Bymax é diferente", `display-lg`
      "O que nenhum outro tracker junta.").
- [ ] `.compare-wrap.reveal` wraps a `table.compare` (border-collapse, hairline border, `radius-lg`, overflow hidden);
      `thead` = `Recurso` / `th.us` "Bymax Bio" (lime bg, on-primary text, serif 22px, centered) / `th.them` "Outros
      trackers" (centered, muted). Matches `landing.css` 401–415.
- [ ] **Exactly 7 `tbody` rows**, in order + verbatim from HTML 424–430:
      1. Multi-protocolo (GLP-1 + peptídeos + TRT + vitaminas) → ✓ / "Só GLP-1"
      2. Nível do medicamento na corrente → ✓ / "Às vezes (pago)"
      3. Sem cadastro · 100% no aparelho → ✓ / ✗
      4. PDF/CSV pronto pro médico, sem paywall → ✓ / "Geralmente pago"
      5. Mapa 2D de sítio de injeção → ✓ / ✗
      6. Português nativo (não tradução automática) → ✓ / "Raro"
      7. Premium → `.price-us` **"R$ 14,90/mês"** / "R$ 30–60/mês"
- [ ] `td.us` is the highlighted column (lime-5% bg + lime-faint left/right borders), `td.feat` is body text,
      `td.them` muted/centered (`landing.css` 406–409). The `.ico-yes` (check `M20 6L9 17l-5-5`) is lime; `.ico-no`
      (cross `M18 6L6 18M6 6l12 12`) is subtle (`landing.css` 410–412); both SVGs are `aria-hidden`.
- [ ] `.price-us` = serif 22px lime "R$ 14,90" + a small muted "/mês" (`landing.css` 413, HTML 430).
- [ ] `< 768px` the table cells shrink padding/font and the `us` header drops to 17px (`landing.css` 415); the wrap
      scrolls horizontally if needed. No JS.
- [ ] Matches preview at every breakpoint; reduced-motion off shows final state; native APIs only.
- [ ] **Universal gates** pass.

**Files to create / modify**
- ✚ `apps/landing/src/components/sections/Comparison.tsx` — Server Component: the centered head + the `.compare-wrap`
  table. Drive the 7 rows from a small typed `rows` array (feature + `us` cell kind + `them` text) to keep markup
  DRY and the file < 200 lines; reuse the P2 check/cross icons.
- ✎ `apps/landing/src/app/page.tsx` — mount `<Comparison/>` after the Privacy section + its `LimeDivider`.

> **Agent prompt (EN)**
> ```
> ROLE: senior frontend engineer (conversion sections) on the Bymax Bio landing.
> PROJECT: Bymax Bio landing. STACK: Next 16 RSC · React 19 · Tailwind v4 · native CSS only. NO motion/lenis.
> CURRENT PHASE: 5 (sections-conversion) — Task 5.3 of 7 (MIDDLE). Fully static; no JS.
> PRECONDITIONS: P2 Section/Container/Eyebrow/Reveal + the inline check/cross icons exist. Tokens live. Page composed.
> REQUIRED READING (only these slices):
>   - docs/tasks/README.md (gates + self-update).
>   - docs/landing/preview/Bymax Bio Landing.html lines 407–435 (the whole comparison table markup — port the 7 rows
>     + the icons + the .price-us cell verbatim).
>   - docs/landing/preview/landing.css lines 400–415 (.compare/.compare-wrap, th.us/th.them, td.us/td.them/td.feat,
>     .ico-yes/.ico-no, .price-us + the < 768px rules) and 96–100 (.section-head.center).
> TASK: Recreate the "O que nenhum outro tracker junta." comparison table: 7 feature rows, highlighted Bymax `us`
>   column, ✓/✗ SVGs, and the price-highlight last row.
> DELIVERABLES (exact paths; preview is the truth):
>   1. components/sections/Comparison.tsx — RSC. <Section><Container>:
>      <div className="section-head center reveal"> (Eyebrow + display-lg, HTML 410–413).
>      <div className="compare-wrap reveal"><table className="compare"> with:
>        thead: <th>Recurso</th><th className="us">Bymax Bio</th><th className="them">Outros trackers</th>.
>        tbody: map a typed rows array → 7 <tr> (feat cell + us cell + them cell). us cell renders either the lime
>          check icon (ico-yes) or, for the LAST row, <span className="price-us">R$ 14,90<small>/mês</small></span>.
>          them cell renders the cross icon (ico-no) or short muted text. Rows/text VERBATIM from HTML 424–430.
>      Use the P2 check (M20 6L9 17l-5-5) and cross (M18 6L6 18M6 6l12 12) icons; both aria-hidden.
>   2. Mount <Comparison/> in apps/landing/src/app/page.tsx after Privacy + its LimeDivider.
> CONSTRAINTS:
>   - Drive the 7 rows from a typed array (DRY); reuse P2 icons. Tokens only (no hex). No JS, no new observer.
>   - Zero suppression. JSDoc exports. English comments (why). File < 200 lines. WCAG AA (icons aria-hidden; the
>     table is a real <table> with <th> headers).
> VERIFICATION:
>   - `turbo run type-check` → 0. `turbo run lint` → 0 new. `pnpm --filter @bymax/landing build` → ok.
>   - Manual: 7 rows render in order; the Bymax column is lime-highlighted; ✓/✗ match the preview; the last row shows
>     the lime "R$ 14,90/mês" vs "R$ 30–60/mês"; < 768px the cells shrink and the wrap scrolls if needed.
>   - Run bymax-quality:code-reviewer before ✅.
> COMPLETION PROTOCOL: README Self-update protocol (5.3 ✅; boxes; Task index; header; roadmap P5 + Overall %;
>   Completion-log line). No commit unless asked.
> ```

---

### 5.4 — Early-access cards + `WaitlistForm` + Resend `api/waitlist` route

`Status`: 📋 ToDo · `Priority`: P0 · `Size`: M · `Depends on`: P3, P2 · `Agent`: `general-purpose` (build) →
**`bymax-quality:security-reviewer` (MUST review — env/secret handling + route-handler input validation)** →
`bymax-quality:tester` (email-validation logic) → `bymax-quality:typescript-reviewer` (async route + form state) →
`bymax-quality:code-reviewer` (before ✅)

**Description**
Build the "Entre antes do lançamento." early-access section: a `section-head`, a `grid-3` of **3 benefit cards**
(Premium grátis pra sempre / Voz direta no roadmap / Suporte de gente de verdade), then the `.testimonial-cta` panel
with a heading + the **`WaitlistForm`**. The form is a `'use client'` island: an email `input` + a primary submit
`Button`. On submit it **validates the email with a regex** (danger border + focus on invalid, exactly per
`landing.js` 137–149), POSTs the email to **`/api/waitlist`**, and on success **swaps the form for a success pill**
("Adicionado! Avisamos no lançamento."). The route handler `app/api/waitlist/route.ts` uses **Resend** (`resend`
`^4.8.0`) keyed by `process.env.RESEND_API_KEY` — and stays **graceful when the env is absent** (logs + returns
`{ success: true }`), mirroring the `bymax.one` contact route.

**Acceptance criteria**
- [ ] `section-head.reveal` (left-aligned) matches HTML 440–444 (eyebrow "Os primeiros a testar", `display-lg` "Entre
      antes do lançamento.", `body-lg` paragraph).
- [ ] `grid-3` of 3 `.card.reveal` (reveal-d1/d2) — each a `.card-icon` (star/chat/feedback SVG per HTML 447/452/457),
      `card-title`, `body-sm`; copy verbatim from HTML 446–460.
- [ ] `.testimonial-cta.reveal` = a surface-1 panel (HTML 462–471): left = "Avise-me no lançamento" `card-title` + a
      `caption` "Email usado só pra avisar. Nada de spam."; right = the `WaitlistForm` (`form.waitlist[data-waitlist]`)
      with an email `input` (placeholder `seu@email.com`, `aria-label` "Seu e-mail", `required`, `type="email"`) + a
      `btn-primary` submit "Avise-me". Chrome per `landing.css` 427–431.
- [ ] **Client validation**: on submit (preventDefault), test the email against `^[^\s@]+@[^\s@]+\.[^\s@]+$`; on fail,
      focus the input + set its border to `--color-danger` and **do not** submit (mirrors `landing.js` 142–143).
- [ ] **Success swap**: on a successful POST, replace the form with a `pill pill-success` reading **"Adicionado!
      Avisamos no lançamento."** (matches `landing.js` 144–147). Keep an accessible status (e.g. `role="status"`).
- [ ] **Route handler** `app/api/waitlist/route.ts` exports `POST`: parses JSON, **re-validates** the email
      server-side (same regex), returns `400` JSON on missing/invalid input; reads `process.env.RESEND_API_KEY` —
      **if absent**, logs the submission and returns `{ success: true }` (200) (never blocks the UX); **if present**,
      `new Resend(key)` and sends a notification email (`from` = `process.env.RESEND_FROM_EMAIL` with a fallback to
      `'noreply@bymax.one'`; the **destination is env-driven** — `to` = `process.env.RESEND_TO_EMAIL` with a fallback
      to `'support@bymax.one'`), wrapped in try/catch (email failure does not 500 the request); top-level try/catch
      returns `500` on unexpected errors. Mirrors `bymax.one/src/app/api/contact/route.ts`.
- [ ] **No secret in the repo**: `RESEND_API_KEY` is read from env only; nothing is committed; add `RESEND_API_KEY=`
      (blank), `RESEND_FROM_EMAIL=` and `RESEND_TO_EMAIL=support@bymax.one` (with an inline
      `# confirm the real waitlist inbox before launch` note) to `.env.example` and confirm `.env*` is git-ignored.
      The key is never logged/echoed.
- [ ] `resend` is added to `apps/landing` deps at a pinned `^4.8.0` (7-day rule + `pnpm audit` clean).
- [ ] Matches preview at every breakpoint; reduced-motion off shows final state; native APIs only.
- [ ] **Universal gates** pass (incl. email-validation tests + the security review).

**Files to create / modify**
- ✚ `apps/landing/src/components/sections/EarlyAccess.tsx` — Server Component: the `section-head`, the 3-card
  `grid-3`, and the `.testimonial-cta` panel; mounts `<WaitlistForm/>` inside the panel.
- ✚ `apps/landing/src/components/sections/WaitlistForm.client.tsx` — `'use client'`: the `form.waitlist[data-waitlist]`,
  the client regex validation (danger border + focus), the `fetch('/api/waitlist', { POST, json })`, and the
  success-pill swap (with `role="status"`). Owns the email regex constant (shared with/duplicated of the route's).
- ✚ `apps/landing/src/app/api/waitlist/route.ts` — the Resend `POST` route handler (graceful-no-key, server-side
  re-validation, env-only secret), modeled on `bymax.one/src/app/api/contact/route.ts`.
- ✎ `apps/landing/.env.example` — add `RESEND_API_KEY=` and `RESEND_FROM_EMAIL=` (blank) plus
  `RESEND_TO_EMAIL=support@bymax.one` (`# confirm the real waitlist inbox before launch`).
- ✎ `apps/landing/package.json` — add `"resend": "^4.8.0"`.
- ✎ `apps/landing/src/app/page.tsx` — mount `<EarlyAccess/>` after the Comparison section, then a `<LimeDivider/>`
  (HTML 475).

> **Agent prompt (EN)**
> ```
> ROLE: senior frontend engineer (forms + secure route handlers) on the Bymax Bio landing.
> PROJECT: Bymax Bio landing. STACK: Next 16 (App Router, RSC) · React 19 · Tailwind v4 · resend · native CSS only.
>   NO motion/lenis/GSAP.
> CURRENT PHASE: 5 (sections-conversion) — Task 5.4 of 7 (MIDDLE). This is the ONLY task touching env/secrets +
>   a route handler — it MUST pass bymax-quality:security-reviewer.
> PRECONDITIONS: P2 Section/Container/Eyebrow/Card/Pill/Button/LimeDivider/Reveal + the icon set exist. Tokens live.
>   Page composed (P3+P4+5.1–5.3). Resend is the Bymax-standard form mailer (see the reference route below).
> REQUIRED READING (only these slices):
>   - docs/tasks/README.md (gates + self-update; note the security-reviewer requirement for this task).
>   - docs/landing/preview/Bymax Bio Landing.html lines 437–473 (the early-access section: 3 cards + .testimonial-cta
>     + form.waitlist[data-waitlist] — port verbatim).
>   - docs/landing/preview/landing.css lines 417–431 (.testimonial-cta, .waitlist, .input) and 129–148 (.pill-success).
>   - docs/landing/preview/landing.js lines 137–149 (the EXACT client validation + success-pill swap to replicate).
>   - /Users/maximiliano/Documents/MyApps/bymax.one/src/app/api/contact/route.ts (the WHOLE file — the canonical
>     Bymax Resend route: graceful-no-key branch, server-side email regex, RESEND_FROM_EMAIL fallback, try/catch).
> TASK: Recreate the early-access section: 3 benefit cards + a WaitlistForm (client regex validation + success-pill
>   swap) wired to a real Resend route handler at app/api/waitlist/route.ts that is graceful when the key is absent.
> DELIVERABLES (exact paths; preview is the truth):
>   1. components/sections/EarlyAccess.tsx — RSC. <Section><Container>:
>      <div className="section-head reveal"> (Eyebrow "Os primeiros a testar" + display-lg + body-lg, HTML 440–444).
>      <div className="grid-3"> 3 × Card (reveal/reveal-d1/reveal-d2): .card-icon (star/chat/feedback paths HTML
>        447/452/457) + card-title + body-sm, copy verbatim HTML 446–460.
>      <div className="testimonial-cta reveal">: left heading "Avise-me no lançamento" + caption; right <WaitlistForm/>.
>   2. components/sections/WaitlistForm.client.tsx — 'use client'. <form className="waitlist" data-waitlist> with an
>      email <input className="input" type="email" placeholder="seu@email.com" aria-label="Seu e-mail" required /> +
>      a primary submit Button "Avise-me". onSubmit: preventDefault; const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
>      if (!re.test(value)) { focus + borderColor = 'var(--color-danger)'; return }. Else POST
>      fetch('/api/waitlist', { method:'POST', headers:{'content-type':'application/json'}, body: JSON.stringify({
>      email }) }); on ok → swap the form for <div className="pill pill-success" role="status">Adicionado! Avisamos no
>      lançamento.</div> (mirror landing.js 144–147). Handle the failure case gracefully (keep the form, show the
>      error state). JSDoc.
>   3. app/api/waitlist/route.ts — export async function POST(request: Request). Mirror the contact route EXACTLY in
>      spirit: const { email } = await request.json(); if (!email) → 400; const emailRegex =
>      /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i; if (!emailRegex.test(email)) → 400 'Invalid email format'.
>      const resendApiKey = process.env.RESEND_API_KEY; if (!resendApiKey) { console.log('Waitlist signup (no Resend
>      key):', { email, timestamp: new Date().toISOString() }); return NextResponse.json({ success:true }, {status:
>      200}); }. Else const resend = new Resend(resendApiKey); const fromEmail = process.env.RESEND_FROM_EMAIL ||
>      'noreply@bymax.one'; const toEmail = process.env.RESEND_TO_EMAIL || 'support@bymax.one'; try {
>      await resend.emails.send({ from:`Bymax Bio <${fromEmail}>`, to: toEmail,
>      subject:'Nova inscrição na waitlist', html:`<p>${email}</p>`, replyTo: email }); } catch (e) {
>      console.error('Failed to send waitlist email:', e); } return NextResponse.json({ success:true }, {status:200});
>      Wrap the whole body in try/catch → 500 on unexpected error. The waitlist destination is ENV-DRIVEN
>      (process.env.RESEND_TO_EMAIL, default 'support@bymax.one' — confirm the real inbox before launch); never hard-code an inbox.
>   4. .env.example — add RESEND_API_KEY= and RESEND_FROM_EMAIL= (blank) plus
>      RESEND_TO_EMAIL=support@bymax.one  # confirm the real waitlist inbox before launch. package.json — add "resend":"^4.8.0".
>   5. Mount <EarlyAccess/> then <LimeDivider/> (HTML 475) in apps/landing/src/app/page.tsx after Comparison.
> CONSTRAINTS:
>   - SECRET via env ONLY (process.env.RESEND_API_KEY) — never hard-code, never commit, never log/echo the key.
>     Graceful when absent (log the submission + return success 200). Re-validate the email SERVER-SIDE; 400 on bad
>     input before touching Resend. Email-send failure must NOT 500 the request (try/catch around send only).
>   - Run `pnpm audit` after adding resend (pinned ^4.8.0, 7-day rule). Tokens only (no hex) — danger border uses
>     var(--color-danger). Only the form is 'use client'; the section is RSC. Reuse P2 Card/Pill/Button/Eyebrow.
>   - Zero suppression. JSDoc exports. English comments (why). Files < 200 lines. WCAG AA (input aria-label, the
>     success swap is role="status").
> VERIFICATION:
>   - `turbo run type-check` → 0. `turbo run lint` → 0 new. `pnpm --filter @bymax/landing build` → ok.
>   - Tests (bymax-quality:tester) for the email validation: the client regex and the server regex each accept
>     a@b.co / first.last+tag@sub.domain.com and reject ''/'a@b'/'a b@c.com'/'@b.com'/'a@.com'. If the success-swap
>     is factored into a helper, test the ok-vs-error branch.
>   - Manual: submit an invalid email → input border turns danger, no network call; submit a valid email → POST to
>     /api/waitlist, form is replaced by the success pill; with NO RESEND_API_KEY set, the route still returns 200 and
>     logs the email server-side (UX never blocks). prefers-reduced-motion → visible final state.
>   - MANDATORY: hand the route + form off to bymax-quality:security-reviewer (env/secret handling + input
>     validation + no-secret-committed). Hand the async route/form-state off to bymax-quality:typescript-reviewer.
>     Run bymax-quality:code-reviewer before ✅.
> COMPLETION PROTOCOL: README Self-update protocol (5.4 ✅; boxes; Task index; header; roadmap P5 + Overall %;
>   Completion-log line). No commit unless asked. NEVER commit a real RESEND_API_KEY.
> ```

---

### 5.5 — `Pricing` (3 cards + featured "EARLY ADOPTER" ribbon)

`Status`: 📋 ToDo · `Priority`: P1 · `Size`: S · `Depends on`: P3, P2 · `Agent`: `general-purpose` (build) →
`bymax-quality:code-reviewer` (before ✅)

**Description**
Build the "O premium mais acessível da categoria." pricing section (`#precos`): a **centered** `section-head`, then a
`.pricing-grid` of **3 `.price-card`s**. (1) **Grátis** — R$ 0 /sempre, 4 features, secondary CTA "Baixar grátis".
(2) **Premium** — the `.featured` card with the **"EARLY ADOPTER" ribbon** (`::before`), price **R$ 0** with a struck
~~R$ 14,90~~ /mês, 4 features, primary CTA "Garantir acesso grátis". (3) **Premium Anual** — R$ 89,90 /ano, 3
features, secondary CTA "Ver no lançamento". Serif prices. Fully static; no JS.

**Acceptance criteria**
- [ ] `section#precos` with a centered `section-head.center.reveal` matching HTML 480–484 verbatim (eyebrow "Preço
      transparente", `display-lg`, `body-lg`).
- [ ] `.pricing-grid` = 3 `.price-card`s (align stretch; collapses to a single max-440px column < 900px,
      `landing.css` 434–435). Card 1 = `.price-card.reveal`; card 2 = `.price-card.featured.reveal.reveal-d1`;
      card 3 = `.price-card.reveal.reveal-d2`.
- [ ] **Featured card ribbon**: the `EARLY ADOPTER` label is the CSS `::before` pseudo (`landing.css` 438) — a
      lime pill pinned to the card's top edge — **not** an extra DOM node; the featured card has a 2px lime border +
      surface-2 bg (`landing.css` 437).
- [ ] Each card: `.price-tier` (Grátis / Premium / Premium Anual), a **serif** `.price-amount` (52px, `landing.css`
      440) with its `<small>` unit, a `.price-note`, a `.price-features` list (lime check icons), and a full-width
      bottom `.btn` (`landing.css` 436–446). All copy/prices/CTA labels verbatim from HTML 486–520.
- [ ] The featured price shows **R$ 0** with a struck **~~R$ 14,90~~** (`<s>` styled `--color-subtle`) + "/mês"
      (HTML 500). CTAs: secondary "Baixar grátis" / primary "Garantir acesso grátis" / secondary "Ver no lançamento"
      (use the P2 `Button`).
- [ ] Reveal-on-scroll via the existing P2 `Reveal` — no new observer. No JS.
- [ ] Matches preview at every breakpoint; reduced-motion off shows final state; native APIs only.
- [ ] **Universal gates** pass.

**Files to create / modify**
- ✚ `apps/landing/src/components/sections/Pricing.tsx` — Server Component: the centered head + the `.pricing-grid`
  of 3 `.price-card`s. Drive the cards from a small typed `tiers` array (tier, amount, unit, note, features[], CTA
  label + variant, `featured` flag) to keep markup DRY; reuse the P2 `Button` + check icon. The featured ribbon stays
  a CSS `::before` (no DOM node).
- ✎ `apps/landing/src/app/page.tsx` — mount `<Pricing/>` after the EarlyAccess section + its `LimeDivider`.

> **Agent prompt (EN)**
> ```
> ROLE: senior frontend engineer (pricing/conversion sections) on the Bymax Bio landing.
> PROJECT: Bymax Bio landing. STACK: Next 16 RSC · React 19 · Tailwind v4 · native CSS only. NO motion/lenis.
> CURRENT PHASE: 5 (sections-conversion) — Task 5.5 of 7 (MIDDLE). Fully static; no JS.
> PRECONDITIONS: P2 Section/Container/Eyebrow/Button/Reveal + the inline check icon exist. Tokens live. Page composed.
> REQUIRED READING (only these slices):
>   - docs/tasks/README.md (gates + self-update).
>   - docs/landing/preview/Bymax Bio Landing.html lines 477–523 (the 3 price cards — port prices/features/CTAs and
>     the featured card's struck price verbatim).
>   - docs/landing/preview/landing.css lines 433–446 (.pricing-grid, .price-card, .featured + the ::before ribbon,
>     .price-tier, .price-amount serif, .price-note, .price-features, the full-width .btn) and 96–100 (section-head).
> TASK: Recreate the "O premium mais acessível da categoria." pricing section: 3 cards with the featured "EARLY
>   ADOPTER" ribbon (R$0 with struck R$14,90) and serif prices.
> DELIVERABLES (exact paths; preview is the truth):
>   1. components/sections/Pricing.tsx — RSC. <Section id="precos"><Container>:
>      <div className="section-head center reveal"> (Eyebrow + display-lg + body-lg, HTML 480–484).
>      <div className="pricing-grid"> 3 × .price-card from a typed tiers array:
>        Grátis: amount "R$ 0" unit " /sempre", note, 4 features, secondary Button "Baixar grátis".
>        Premium (featured, reveal-d1): amount "R$ 0" + <small> with <s>R$ 14,90</s>/mês (HTML 500), note "Grátis para
>          early adopters — pra sempre.", 4 features, primary Button "Garantir acesso grátis". Ribbon = CSS ::before
>          (do NOT add a DOM node for it).
>        Premium Anual (reveal-d2): amount "R$ 89,90" unit " /ano", note, 3 features, secondary Button "Ver no
>          lançamento".
>      Each card: .price-tier, serif .price-amount + <small> unit, .price-note, .price-features (P2 check icon), the
>      full-width Button last. All copy VERBATIM from HTML 486–520.
>   2. Mount <Pricing/> in apps/landing/src/app/page.tsx after EarlyAccess + its LimeDivider.
> CONSTRAINTS:
>   - The featured ribbon is the CSS .featured::before — never an extra element. Drive cards from a typed array (DRY);
>     reuse the P2 Button + check icon. Tokens only (no hex) — the struck price uses --color-subtle.
>   - Zero suppression. JSDoc exports. English comments (why). File < 200 lines. WCAG AA.
> VERIFICATION:
>   - `turbo run type-check` → 0. `turbo run lint` → 0 new. `pnpm --filter @bymax/landing build` → ok.
>   - Manual: 3 cards; the middle one is bordered lime with the "EARLY ADOPTER" pill on its top edge and shows R$0
>     with a struck R$14,90; serif prices; full-width CTAs; < 900px collapses to one centered column.
>   - Run bymax-quality:code-reviewer before ✅.
> COMPLETION PROTOCOL: README Self-update protocol (5.5 ✅; boxes; Task index; header; roadmap P5 + Overall %;
>   Completion-log line). No commit unless asked.
> ```

---

### 5.6 — `FAQ` (7 native `<details>`, CSS-only, verbatim copy)

`Status`: 📋 ToDo · `Priority`: P0 · `Size`: S · `Depends on`: P3, P2 · `Agent`: `general-purpose` (build) →
`bymax-quality:code-reviewer` (before ✅)

**Description**
Build the "Tudo o que você precisa saber." FAQ section (`#faq`): a `section-head`, then a `.faq-list` of **7 native
`<details class="faq-item">`** — each a `<summary class="faq-summary">` (question) + a `.faq-body` (answer). The
**first item ships `open`**. The `+`→`×` toggle is **pure CSS** (`.faq-summary::after` rotates 45° when the parent is
`[open]`) — **no JS, no `'use client'`**. The 7 Q/A are **verbatim** from the preview (they feed `FAQPage` JSON-LD in
P8), so they must not be paraphrased.

**Acceptance criteria**
- [ ] `section#faq` with a `section-head.reveal` matching HTML 528–531 (eyebrow "Perguntas frequentes", `display-lg`
      "Tudo o que você precisa saber.").
- [ ] `.faq-list` (column, `max-width: 820px`) of **exactly 7 `<details class="faq-item reveal">`**; the **first**
      carries the `open` attribute (HTML 533). Item chrome per `landing.css` 449–456 (surface-1, hairline, `radius-md`;
      `[open]` strengthens the border).
- [ ] Each `<summary class="faq-summary">` = the question (17px, weight 600), with the marker hidden
      (`::-webkit-details-marker { display:none }` + `list-style:none`) and a `::after` "+" that **rotates to "×"**
      (`transform: rotate(45deg)`) when the `<details>` is `[open]` (`landing.css` 452–455). **CSS only.**
- [ ] Each `.faq-body` = the answer (15px, line-height 1.6) — **verbatim** from HTML 534–559.
- [ ] **The 7 Q/A are exact**, in order (used by P8 `FAQPage` JSON-LD):
      1. "O Bymax Bio é grátis mesmo?"
      2. "Quais medicamentos ele acompanha?"
      3. "Meus dados ficam em segurança?"
      4. "O Bymax dá conselho médico?"
      5. "Como funciona o nível do medicamento na corrente?"
      6. "Funciona em iPhone e Android?"
      7. "Posso exportar para levar ao consultório?"
      (full answer bodies copied word-for-word from HTML 535/539/543/547/551/555/559).
- [ ] **No JS / no `'use client'`** — native `<details>` only; reveal via the existing P2 `Reveal`. Keyboard +
      screen-reader accessible for free (the native disclosure pattern).
- [ ] Matches preview at every breakpoint; reduced-motion off shows final state; native APIs only.
- [ ] **Universal gates** pass.

**Files to create / modify**
- ✚ `apps/landing/src/components/sections/Faq.tsx` — Server Component: the `section-head` + the `.faq-list`. Drive the
  7 items from a small typed `faqs` array (`{ q, a }`) so the copy is in one place (P8 imports the **same** array to
  build the JSON-LD). First item `open`. No client code.
- ✚ `apps/landing/src/components/sections/faqItems.ts` *(or co-locate the array in `Faq.tsx`)* — the typed 7-entry
  `faqs` array, verbatim from the preview, exported for reuse by P8's `FAQPage` JSON-LD. `as const` / `readonly`.
- ✎ `apps/landing/src/app/page.tsx` — mount `<Faq/>` after the Pricing section.

> **Agent prompt (EN)**
> ```
> ROLE: senior frontend engineer (content sections) on the Bymax Bio landing.
> PROJECT: Bymax Bio landing. STACK: Next 16 RSC · React 19 · Tailwind v4 · native CSS only. NO motion/lenis. NO JS
>   for the FAQ — native <details>.
> CURRENT PHASE: 5 (sections-conversion) — Task 5.6 of 7 (MIDDLE). Pure-CSS accordion; verbatim copy feeds P8.
> PRECONDITIONS: P2 Section/Container/Eyebrow/Reveal exist. Tokens + the .faq* CSS live (P1 ported landing.css; the
>   accordion +/× toggle is CSS-only). Page composed.
> REQUIRED READING (only these slices):
>   - docs/tasks/README.md (gates + self-update).
>   - docs/landing/preview/Bymax Bio Landing.html lines 525–563 (the FAQ section — copy the 7 <summary>/.faq-body
>     pairs WORD-FOR-WORD; the first <details> has `open`).
>   - docs/landing/preview/landing.css lines 448–456 (.faq-list/.faq-item/.faq-summary/::after rotate/.faq-body).
> TASK: Recreate the "Tudo o que você precisa saber." FAQ as 7 native <details>, first open, CSS-only +/× toggle,
>   copy verbatim. Expose the 7 Q/A as a typed array P8 will reuse for FAQPage JSON-LD.
> DELIVERABLES (exact paths; preview is the truth):
>   1. components/sections/faqItems.ts — export const faqs = [ { q:'O Bymax Bio é grátis mesmo?', a:'…' }, …7… ] as
>      const. Questions + answers VERBATIM from HTML 533–560. JSDoc: "Source of truth for the FAQ section AND the P8
>      FAQPage JSON-LD — keep in sync with the rendered copy."
>   2. components/sections/Faq.tsx — RSC. <Section id="faq"><Container>:
>      <div className="section-head reveal"> (Eyebrow "Perguntas frequentes" + display-lg, HTML 528–531).
>      <div className="faq-list"> faqs.map((f,i) => <details key className={cn('faq-item reveal')} {...(i===0 &&
>        {open:true})}><summary className="faq-summary">{f.q}</summary><div className="faq-body">{f.a}</div>
>        </details>). NO onClick, NO state — the +/× is pure CSS via .faq-item[open] .faq-summary::after.
>   3. Mount <Faq/> in apps/landing/src/app/page.tsx after Pricing.
> CONSTRAINTS:
>   - NATIVE <details> ONLY — no 'use client', no JS open/close, no extra marker element (the ::after is CSS). First
>     item open. Reuse P2 Section/Container/Eyebrow/Reveal. Tokens only (no hex).
>   - Copy is AUTHORITATIVE — verbatim, in order; P8 depends on it. Zero suppression. JSDoc exports. English comments.
>     File < 200 lines. WCAG AA (native disclosure is keyboard + SR accessible).
> VERIFICATION:
>   - `turbo run type-check` → 0. `turbo run lint` → 0 new. `pnpm --filter @bymax/landing build` → ok.
>   - Manual: 7 questions; the first is open on load; clicking a summary toggles the body and the "+" rotates to "×";
>     keyboard (Tab + Enter/Space) opens/closes; the rendered text matches the preview word-for-word.
>   - Run bymax-quality:code-reviewer before ✅ (confirm zero JS in this section + copy parity with the preview).
> COMPLETION PROTOCOL: README Self-update protocol (5.6 ✅; boxes; Task index; header; roadmap P5 + Overall %;
>   Completion-log line). No commit unless asked.
> ```

---

### 5.7 — `CtaBanner` + compose all P5 sections into `page.tsx` + parity pass

`Status`: 📋 ToDo · `Priority`: P0 · `Size`: M · `Depends on`: 5.1–5.6 · `Agent`: `general-purpose` (build) →
`bymax-quality:code-reviewer` (before ✅)

**Description**
Two things: **(a)** build the closing **`CtaBanner`** — a `.cta-banner` panel with a serif `display-md` headline
("Comece seu protocolo hoje.") + a primary `btn-lg` CTA ("Baixar grátis" → `#precos`), and the **radial-glow
`::after`** (a soft lime radial gradient pinned right) per `landing.css` 459–462. Fully static. **(b)** **Compose all
P5 sections into `apps/landing/src/app/page.tsx`** in document order and run a **full-page top-to-bottom parity pass**
vs `docs/landing/preview/`: confirm the complete page (P3 shell + P4 signature + P5 conversion) reads as a faithful
reproduction at desktop / tablet / mobile, the nav anchors all resolve (`#privacidade`, `#precos`, `#faq`), and the
`LimeDivider`s sit where the preview has them.

**Acceptance criteria**
- [ ] `.cta-banner.reveal` matches HTML 568–571: a surface-1 / hairline / `radius-xl` panel, `padding: --space-4xl`,
      flex space-between, wrap; left = a serif `display-md` "Comece seu protocolo hoje." (max-width 560px); right =
      a primary `btn-lg` "Baixar grátis" → `#precos` (`landing.css` 459–462).
- [ ] The **radial-glow `::after`** is present (a 360×360 soft `rgba(163,255,60,0.08)` radial gradient pinned
      `right:-80px`, vertically centered, `pointer-events:none`) — content (`.display-md`, `.btn`) sits above it via
      `position:relative; z-index:1` (`landing.css` 460–462).
- [ ] **`apps/landing/src/app/page.tsx` composes the full document order** (P3 shell already there): … P4 PDF →
      **`Carousel`** → **`Privacy`** → `LimeDivider` → **`Comparison`** → **`EarlyAccess`** → `LimeDivider` →
      **`Pricing`** → **`Faq`** → **`CtaBanner`** → `Footer` (P3) → `StickyCta` (P3). The dividers match HTML 405 / 475.
- [ ] Every nav link + every `#precos`/`#recursos`/`#faq` CTA scrolls to a now-real section (no dead `#` jumps among
      the in-scope anchors).
- [ ] **Full-page parity pass**: a side-by-side review vs `docs/landing/preview/` confirms every P5 section (and the
      whole top-to-bottom flow) matches at 375 / 768 / 1024 / 1440; reduced-motion neutralizes all motion; no console
      errors; the two client islands (Carousel, WaitlistForm) behave per preview.
- [ ] As the **LAST task**, the P5 Definition-of-Done holds (all 7 sections render + behave per preview; waitlist
      validates + posts; the full page is faithful) — flip the phase header to done only after this audit passes.
- [ ] Matches preview at every breakpoint; reduced-motion off shows final state; native APIs only.
- [ ] **Universal gates** pass.

**Files to create / modify**
- ✚ `apps/landing/src/components/sections/CtaBanner.tsx` — Server Component: the `.cta-banner` panel (serif headline +
  primary `btn-lg` via the P2 `Button`), wrapped in `Reveal`. The radial glow is the CSS `::after` (no DOM node).
- ✎ `apps/landing/src/app/page.tsx` — mount `<CtaBanner/>` after `<Faq/>`, and finalize the full P5 composition +
  the two `LimeDivider`s; verify the whole document order against the preview.

> **Agent prompt (EN)**
> ```
> ROLE: senior frontend engineer (conversion sections + page composition) on the Bymax Bio landing.
> PROJECT: Bymax Bio landing. STACK: Next 16 RSC · React 19 · Tailwind v4 · native CSS only. NO motion/lenis.
> CURRENT PHASE: 5 (sections-conversion) — Task 5.7 of 7 (LAST). Builds the closing CTA + composes the whole page +
>   runs the final parity pass; closes the phase.
> PRECONDITIONS: 5.1–5.6 shipped (Carousel, Privacy, Comparison, EarlyAccess, Pricing, Faq). P3 shell (Nav/Hero/
>   Marquee/Problem/Footer/StickyCta) + P4 signature sections already compose in apps/landing/src/app/page.tsx.
>   Tokens + the .cta-banner CSS live.
> REQUIRED READING (only these slices):
>   - docs/tasks/README.md (gates + self-update; this is the LAST task — confirm the whole P5 Definition-of-Done
>     before flipping the header to done).
>   - docs/landing/preview/Bymax Bio Landing.html lines 565–573 (the .cta-banner) and 405 / 475 (the two
>     <div class="container"><div class="lime-divider reveal"></div></div> separators — place them in composition).
>   - docs/landing/preview/landing.css lines 458–462 (.cta-banner + the ::after radial glow) and 190–191
>     (.lime-divider).
>   - For the composition audit: skim the preview HTML section order 308→573 (carousel → privacy → divider →
>     comparison → early-access → divider → pricing → faq → cta) — match it exactly.
> TASK: (a) Build the closing CtaBanner (serif headline + primary CTA + CSS radial-glow ::after). (b) Compose all P5
>   sections into apps/landing/src/app/page.tsx in document order with the two LimeDividers, then do a full-page
>   top-to-bottom parity pass vs the preview.
> DELIVERABLES (exact paths; preview is the truth):
>   1. components/sections/CtaBanner.tsx — RSC. <Section><Container>: <div className="cta-banner reveal">: a serif
>      display-md "Comece seu protocolo hoje." (max-width 560px) + a primary btn-lg Button "Baixar grátis" → #precos.
>      The radial glow is the CSS .cta-banner::after (no DOM node); ensure content sits above it (z-index:1).
>   2. apps/landing/src/app/page.tsx — mount <CtaBanner/> after <Faq/>; finalize the full P5 order:
>        … {/* P4 PDF */} <Carousel/> <Privacy/> <LimeDivider/> <Comparison/> <EarlyAccess/> <LimeDivider/>
>        <Pricing/> <Faq/> <CtaBanner/> {/* P3 Footer + StickyCta already here */}
>      (the two LimeDividers correspond to HTML 405 and 475). Verify the in-scope nav anchors (#privacidade/#precos/
>      #faq) now resolve to real sections.
> CONSTRAINTS:
>   - The radial glow is the CSS ::after — never an extra element. Reuse P2 Section/Container/Button/Reveal/LimeDivider.
>     Tokens only (no hex). CtaBanner is fully static (no JS).
>   - Do NOT re-create the P3 StickyCta/Footer or the P4 sections — only add CtaBanner and the P5 composition.
>   - Zero suppression. JSDoc exports. English comments (why). File < 200 lines. WCAG AA.
> VERIFICATION:
>   - `turbo run type-check` → 0. `turbo run lint` → 0 new. `pnpm --filter @bymax/landing build` → ok.
>   - Manual full-page pass at 375 / 768 / 1024 / 1440 side-by-side with docs/landing/preview/: every P5 section
>     matches; the CTA banner shows the serif headline + the soft lime glow on the right; the Carousel + WaitlistForm
>     behave per preview; nav anchors scroll correctly; no console errors. Toggle prefers-reduced-motion — all motion
>     neutralized, final state readable.
>   - Run bymax-quality:code-reviewer before ✅. As the LAST task, audit the P5 Definition-of-Done (all 7 sections
>     render + behave per preview; waitlist validates + posts; full page faithful) before flipping the phase header.
> COMPLETION PROTOCOL: README Self-update protocol (5.7 ✅; boxes; Task index; header → Progress 7/7 + date; roadmap
>   P5 row → ✅ + Overall %; Completion-log line). No commit unless asked.
> ```

---

## Completion log

> Append-only. One line per task completion: `- <N.x> ✅ YYYY-MM-DD — <one-line summary>`.

- _(none yet)_
