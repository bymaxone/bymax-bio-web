# Phase 03 — sections-shell (nav · hero · marquee · problem · footer)

> **Status**: ✅ Done · **Progress**: 7 / 7 tasks · **Last updated**: 2026-06-04
> **Roadmap phase**: [`docs/plans/landing-page-plan.md` § P3](../plans/landing-page-plan.md#p3--sections-shell-nav--hero--marquee--problem--footer)
> **Spec source (pixel/effect truth)**: [`docs/landing/preview/`](../landing/preview/) — `Bymax Bio Landing.html`, `landing.css`, `landing.js` · [`docs/landing/DESIGN.md`](../landing/DESIGN.md)
> **Format**: follows [`docs/tasks/README.md`](./README.md) to the letter (status legend · Specialist-Agents · global constraints · Self-update protocol · token economy).

---

## Context

**Repo state when this phase starts** (preconditions):

- **P0** done — pnpm + Turborepo monorepo, root configs (`eslint.config.mjs`, `.prettierrc`, `tsconfig.base.json`), all gates green.
- **P1** done — `apps/landing` (Next 16 App Router · React 19 · TS 5.9 strict) boots; `globals.css` carries the full Tailwind v4 `@theme` token system mirroring `:root` of `landing.css` (colors, `--space-*`, `--radius-*`, fonts via `next/font`), the global `@keyframes` (incl. `pulse-glow`, `live-pulse`, `gentle-float`, `marquee`), the `.noise-overlay`, the base `prefers-reduced-motion` block, and `html { scroll-behavior: smooth }`. `cn()` (clsx + tailwind-merge) lives in `apps/landing/src/lib/`.
- **P2** done — token-driven primitives exist under `apps/landing/src/components/ui/`: `Button` (primary/secondary/ghost + `-lg`, pulse-glow), `Pill` (eyebrow/success/tag), `Card` (feature/emphasized), `Section` + `Container` + `Eyebrow` + `LimeDivider`, `Reveal` (IntersectionObserver fade-up wrapper + `d1/d2/d3` stagger), `MetricCounter`, `PhoneFrame`, `GlassHud`, `LiveCard`, and the inline-SVG icon set. **Reuse these — do not re-implement.** (If a primitive's prop you need is missing, extend the P2 primitive, do not fork it.)

**Deliverable when this phase ends**: the page **shell + hero** rendered in `app/page.tsx` — sticky frosted `Nav`, full `Hero` (copy column + 3-phone stage + 3 glass HUDs + floating helix + spotlight cursor), CSS-only `Marquee`, 6-card `Problem` grid, 5-column `Footer`, and the mobile `StickyCta` — every section a **pixel/effect-faithful** reproduction of `docs/landing/preview/` at desktop, tablet, and mobile, with all imagery optimized via `next/image`. The signature data sections (PK pin, register, heatmap, PDF) and conversion sections are **out of scope** (P4/P5) — `app/page.tsx` composes only the P3 sections plus the section anchors P4/P5 will fill in later (`#nivel`, `#privacidade`, `#precos`, `#faq` may be empty placeholders for now so the nav anchors resolve).

---

## Rules of this phase

1. **Server Components by default.** Only two `'use client'` islands in this phase: the **spotlight-cursor** layer (Task 3.3) and the **mobile sticky-CTA** visibility toggle (Task 3.7). Nav, Hero copy/stage markup, Marquee, Problem, Footer are all Server Components. Glass-HUD reveal and helix float are **pure CSS** (handled by the P2 `Reveal`/`GlassHud` + a CSS `animation`), not new JS.
2. **Reuse P2 primitives** (`Button`, `Pill`, `Card`, `Section`, `Container`, `Eyebrow`, `Reveal`, `PhoneFrame`, `GlassHud`, `LiveCard`, icons). New code in this phase is **section composition**, not primitive re-invention.
3. **Native CSS / Web APIs only** — `@keyframes` + `IntersectionObserver` + `requestAnimationFrame` + `position: sticky`. **No `motion`, no `lenis`, no GSAP.** Keep `clsx` + `tailwind-merge`. Icons are inline SVG (no icon font, no `lucide-react`).
4. **Tokens only — never inline a hex.** Every color/space/radius is a `@theme` token from P1 (mirrors `landing.css` `:root`). The handful of raw `rgba()` values that exist verbatim in the preview (frosted-glass backgrounds `rgba(8,7,13,0.78)`, `rgba(19,16,21,0.62)`; HUD border `rgba(163,255,60,0.18)`; shadows) are reproduced **exactly as the preview writes them** — match the preview byte-for-byte, do not "tokenize away" a value the preview hardcodes.
5. **Copy stays inline in components** in verbatim pt-BR — i18n extraction is P7. Quote the preview's strings **exactly** (accents, `®`, `·`, em dashes, casing). Do not paraphrase or "improve" copy.
6. **`next/image` for ALL imagery** (phone screenshots + logos). No raw `<img>`. Decorative images get `alt=""` + `aria-hidden`; content images keep the preview's `alt`.
7. **The "PT" lang badge is decorative** in this phase — static `<span>`, no switch logic (P7 wires it). The nav links hide `< 900px` exactly as the preview (`@media (max-width: 900px) { .nav-links, .nav-lang { display: none } }`); there is **no hamburger** in the preview — match it (primary CTA stays visible; mobile users reach sections via the sticky CTA + footer).
8. **Accessibility + reduced-motion parity.** `aria-label` on icon-only controls, decorative SVGs `aria-hidden`, focus rings preserved, every animation neutralized under `prefers-reduced-motion: reduce` (helix float off, reveals shown instantly, marquee paused, smooth-scroll → auto). The base reduced-motion block from P1 covers most of this — verify each new section inherits it.
9. **Files < 500 lines** (target < 200; extract subcomponents past that). **Zero suppression** — no `eslint-disable*`, `@ts-ignore`, `@ts-expect-error`, `as any`. Fix the root cause.
10. **🎯 #1 acceptance criterion: effect/pixel parity with `docs/landing/preview/`** at desktop (≥1025px), tablet (768–1024px), and mobile (≤767px). When in doubt, the preview wins.

---

## Reference docs (read ONLY these — token economy)

| Need | Read |
|---|---|
| Markup + verbatim pt-BR copy for all 5 sections + sticky CTA | `docs/landing/preview/Bymax Bio Landing.html` — `nav.nav` (L23–44), `header.hero#top` (L46–96), `section.marquee` (L98–104), `section#recursos` (L106–145), `footer.footer` (L575–630), `.sticky-cta` (L632–636) |
| Exact CSS values (selectors, media queries, keyframes) | `docs/landing/preview/landing.css` — `.nav*` (L194–210), `.hero*`/`.phone*`/`.hud*`/`.hero-helix`/`.helix-logo` (L213–282), `.marquee*` (L285–297), `.problem*`/`.card*` (L164–182, L300–303), `.footer*` (L465–476), `.sticky-cta` (L479–482), `.spotlight*` (L486–489), `.pill-eyebrow`/`.live-card` (L135–161), `.reveal*` + reduced-motion (L492–506), `:root` tokens (L7–45) |
| Spotlight cursor · sticky-CTA IO · smooth anchor scroll | `docs/landing/preview/landing.js` — spotlight (L126–135), mobile sticky CTA (L151–161), smooth anchor (L163–175). Reveal observer (L8–19) is already in P2's `Reveal`. |
| Hero-band / nav / footer design intent + token names | `docs/landing/DESIGN.md` — `nav-bar` + `nav-link` + `footer` (L744–754), `hero-band` (L830–832), `pill-eyebrow` (L762–764), `live-data-card` (L772–775), `spotlight-cursor` (L821–826), Marquee animation row (L857) |
| Phase format · gates · agents · self-update | `docs/tasks/README.md` (§ Specialist Agents, § Global constraints, § Self-update protocol) |

> Do **not** load whole files end-to-end. Jump to the line ranges above. The preview HTML/CSS/JS is the source of truth; `DESIGN.md` explains intent and the token names.

---

## Task index

| ID | Task | Status | Priority | Size | Depends on |
|---|---|---|---|---|---|
| 3.1 | `Nav` — sticky frosted glass + brand + 5 links + PT badge + CTA | ✅ Done | P0 | S | P2 |
| 3.2 | `Hero` copy column — eyebrow · serif headline · subhead · CTA pair · trust strip | ✅ Done | P0 | M | P2 |
| 3.3 | `Hero` stage — 3 fanned phones + helix backdrop + 3 glass HUDs + spotlight island | ✅ Done | P0 | M | 3.2 |
| 3.4 | `Marquee` — CSS-only duplicated track, 13 brand pills, edge fades, pause-on-hover | ✅ Done | P1 | S | P2 |
| 3.5 | `Problem` — section head + 6-card grid (01–05 + `.card-emph` bridge) | ✅ Done | P0 | M | P2 |
| 3.6 | `Footer` — 5-col grid + live-card + disclaimer + bottom row | ✅ Done | P1 | M | P2 |
| 3.7 | Mobile `StickyCta` (IO after hero) + asset optimization + compose `app/page.tsx` | ✅ Done | P0 | M | 3.1–3.6 |

> Execute in dependency order: 3.1 → 3.2 → 3.3 → (3.4, 3.5, 3.6 parallel-safe) → 3.7. One task at a time; finish the phase before starting P4.

---

## Tasks

### 3.1 — `Nav` (sticky frosted glass)

**Status**: ✅ Done · **Priority**: P0 · **Size**: S · **Depends on**: P2 · **Agent**: `general-purpose` → review `bymax-quality:code-reviewer`

#### Description

Build the sticky, frosted-glass top navigation as a **Server Component**. Frosted background `rgba(8,7,13,0.78)` with `backdrop-filter: blur(14px)` (+ `-webkit-` prefix), 1px bottom hairline, `66px` inner height, `z-index: 100`. Left: brand (helix logo via `next/image`, 30×30, `radius 7px` + "Bymax Bio" in display serif 22px). Center: 5 nav links (`Recursos`, `Nível na corrente`, `Privacidade`, `Preços`, `FAQ`) → anchors `#recursos #nivel #privacidade #precos #faq`. Right: a **static decorative** "PT" lang badge (globe SVG + "PT" in mono, hairline border) and the primary CTA `Baixar grátis` → `#precos` (reuse P2 `Button` primary). Below `900px`, **both** `.nav-links` and the lang badge hide (`display: none`) — no hamburger (match preview); brand + CTA remain.

#### Acceptance criteria

- [x] Renders as a Server Component (no `'use client'`); sticky at top, frosted blur visible over scrolled content, 1px bottom hairline, 66px height.
- [x] Brand logo uses `next/image` (optimized — see 3.7), `alt="Bymax Bio"`, 30×30, `border-radius` 7px; brand wordmark in `--font-display` 22px `--color-ink-strong`.
- [x] 5 links present with exact labels + hrefs above; hover shifts `--color-body` → `--color-ink`. Primary CTA reuses P2 `Button` (variant primary), label `Baixar grátis`, href `#precos`.
- [x] "PT" badge is a static `<span>` (globe inline SVG `aria-hidden`, mono 12px, hairline border, `radius-sm`) — **no** click handler / switch logic.
- [x] Below 900px the nav links **and** the PT badge are hidden; brand + CTA stay; no hamburger button exists. (Matches `@media (max-width: 900px)`.)
- [x] **Pixel/effect parity with the preview at desktop + mobile** (frosted glass, spacing, link styling, the 900px collapse).
- [x] **Universal gates**: `turbo run type-check` (0 errors), `turbo run lint` (0 errors / 0 new warnings on touched files), `pnpm --filter @bymax/landing build` succeeds; concrete browser check below passes.

#### Files to create / modify

- ✚ `apps/landing/src/components/sections/Nav.tsx`

#### Agent prompt (EN)

```
ROLE: senior frontend engineer (landing sections) on the Bymax Bio landing.
PROJECT: Bymax Bio landing. STACK: Next 16 · React 19 · Tailwind v4 · native CSS + IntersectionObserver/rAF (no animation libs).
CURRENT PHASE: 3 (sections-shell) — Task 3.1 of 7 (FIRST).
PRECONDITIONS: P0/P1/P2 done. P2 primitives exist under apps/landing/src/components/ui/ (Button, Pill, …). globals.css holds the @theme tokens + keyframes. cn() in apps/landing/src/lib/.
REQUIRED READING (only these, by line range — do not load whole files):
  - docs/landing/preview/Bymax Bio Landing.html L22–44 (nav markup + verbatim copy)
  - docs/landing/preview/landing.css L194–210 (.nav, .nav-inner, .nav-brand, .nav-links, .nav-actions, .nav-lang, the @media(max-width:900px) collapse) and L7–45 (:root tokens for the values referenced)
  - docs/landing/DESIGN.md L744–751 (nav-bar + nav-link intent)
TASK: Build apps/landing/src/components/sections/Nav.tsx — a Server-Component sticky frosted nav matching the preview exactly.
DELIVERABLES:
  1. Nav.tsx (Server Component — NO 'use client'). Structure mirrors the preview:
       <nav> (sticky top-0 z-100, bg rgba(8,7,13,0.78), backdrop-blur(14px) + -webkit-, border-b hairline)
         <Container> (reuse P2 Container) > .nav-inner (flex justify-between, height 66px)
           brand: <Link href="#top"> next/image logo (30×30, radius 7px, alt "Bymax Bio") + <span> "Bymax Bio" in --font-display 22px
           links: 5 <Link>s → Recursos(#recursos) · Nível na corrente(#nivel) · Privacidade(#privacidade) · Preços(#precos) · FAQ(#faq)
           actions: static lang badge <span> (globe SVG aria-hidden, "PT", mono 12px, hairline border, radius-sm, padding 6px 10px) + P2 <Button variant="primary"> "Baixar grátis" linking #precos (render as a link — pass href / asChild per the P2 Button API)
  2. Hide .nav-links AND the lang badge below 900px (Tailwind max-[900px]:hidden or an equivalent matching the preview's @media). NO hamburger.
  Small skeleton (the PREVIEW is the source of truth — quote its real class intent + copy):
    export function Nav() {
      return (
        <nav className="sticky top-0 z-[100] border-b border-hairline bg-[rgba(8,7,13,0.78)] backdrop-blur-[14px] …">
          <Container className="flex h-[66px] items-center justify-between">
            {/* brand · links (max-[900px]:hidden) · actions (badge max-[900px]:hidden + Button) */}
          </Container>
        </nav>
      )
    }
  Use the logo from /public (3.7 places + optimizes it). For now reference assets/logo-helix-cut.png copied to apps/landing/public/ — 3.7 finalizes optimization.
CONSTRAINTS: Server Component only. Reuse P2 Button + Container. Tokens only — except reproduce the frosted rgba(8,7,13,0.78) + blur(14px) verbatim as the preview writes them. next/image for the logo. aria on icon-only/decorative SVG. English comments + JSDoc on the export. < 200 lines. Zero suppression.
VERIFICATION:
  - turbo run type-check → 0 errors; turbo run lint → 0 errors / 0 new warnings on Nav.tsx; pnpm --filter @bymax/landing build → succeeds.
  - Manual: run the app, open at ≥1025px → nav sticky + frosted blur over content, 5 links + PT badge + CTA visible. Resize < 900px → links + PT badge disappear, brand + CTA remain, no hamburger. Compare side-by-side with docs/landing/preview/ (open the HTML) — spacing/blur/labels match.
  - Run bymax-quality:code-reviewer on Nav.tsx; resolve every CRITICAL/HIGH before marking ✅.
COMPLETION PROTOCOL: apply docs/tasks/README.md § Self-update protocol — set 3.1 → ✅, tick its criteria, update the Task index row, bump phase Progress + Last updated, update the P3 row in docs/plans/landing-page-plan.md, append a Completion-log line here. Commit only if the user asks.
```

---

### 3.2 — `Hero` copy column

**Status**: ✅ Done · **Priority**: P0 · **Size**: M · **Depends on**: P2 · **Agent**: `general-purpose` → review `bymax-quality:code-reviewer`

#### Description

Build the left **copy column** of the hero as a Server Component (the right stage is 3.3; the section wrapper `<header class="hero spotlight" id="top">` is created in 3.3 and imports this). Top→bottom: eyebrow pill `GLP-1 · Peptídeos · TRT · Vitaminas` (reuse P2 `Pill` eyebrow); Instrument-Serif headline `Seu protocolo,<br><span class="serif-em">em tempo real.</span>` where the second line is the lime **italic** `.serif-em` span (display-xxl scale, `clamp(44px,6vw,78px)`); subhead (`.hero-sub` body, max 520px); a CTA pair — primary `Baixar grátis` (`-lg`, → `#precos`) + secondary `Ver o app` with a down-arrow inline SVG (`-lg`, → `#recursos`), both reusing P2 `Button`; and the `.hero-trust` strip: `✓ Grátis` (check SVG) · dot · `iOS + Android` · dot · `🔒 Sem login` (lock SVG) · dot · `3 idiomas`, with inline SVGs (lime), 3px subtle dots between items.

#### Acceptance criteria

- [x] Server Component. Eyebrow uses P2 `Pill` (eyebrow), exact text `GLP-1 · Peptídeos · TRT · Vitaminas`.
- [x] Headline renders two lines; line 2 is the **lime italic** `.serif-em` span (`--font-display`, `font-style: italic`, `--color-primary`). Verbatim copy `Seu protocolo,` / `em tempo real.`
- [x] Subhead verbatim: `Registre cada aplicação, veja o nível do medicamento na sua corrente e exporte um relatório pronto pro seu médico. 100% no seu aparelho — sem cadastro.` (note the em dash + "sem cadastro").
- [x] CTA pair reuses P2 `Button -lg`: primary `Baixar grátis` → `#precos`; secondary `Ver o app` + down-arrow SVG → `#recursos`.
- [x] `.hero-trust` strip: 4 items with the exact labels + the 2 inline SVGs (check + lock) in `--color-primary`, separated by 3px `--color-subtle` dots; the SVGs are decorative (`aria-hidden`).
- [x] **Pixel/effect parity with the preview at desktop + mobile** (type scale, the lime italic line, CTA layout wrap, trust-strip spacing).
- [x] **Universal gates** (type-check 0 · lint 0/0 · build succeeds) + the manual check below.

#### Files to create / modify

- ✚ `apps/landing/src/components/sections/HeroCopy.tsx`  *(the copy column; consumed by `Hero.tsx` in 3.3)*

#### Agent prompt (EN)

```
ROLE: senior frontend engineer (landing sections) on the Bymax Bio landing.
PROJECT: Bymax Bio landing. STACK: Next 16 · React 19 · Tailwind v4 · native CSS + IntersectionObserver/rAF (no animation libs).
CURRENT PHASE: 3 (sections-shell) — Task 3.2 of 7 (MIDDLE).
PRECONDITIONS: 3.1 done. P2 primitives (Pill, Button, icons) exist.
REQUIRED READING (line ranges only):
  - docs/landing/preview/Bymax Bio Landing.html L49–68 (.hero-copy markup + verbatim pt-BR copy, the down-arrow + check + lock SVGs)
  - docs/landing/preview/landing.css L216–228 (.hero-copy, .hero-headline, .serif-em, .hero-sub, .hero-cta, .hero-trust + its .dot/.t/svg) and L79 (.eyebrow), L88 (.serif-em), L135–139 (.pill-eyebrow)
  - docs/landing/DESIGN.md L830–832 (hero-band), L762–764 (pill-eyebrow)
TASK: Build apps/landing/src/components/sections/HeroCopy.tsx — the hero's left copy column, Server Component, pixel-faithful.
DELIVERABLES:
  1. HeroCopy.tsx (Server Component). Order: P2 <Pill variant="eyebrow"> "GLP-1 · Peptídeos · TRT · Vitaminas"  →  <h1 class display-xxl/hero-headline> "Seu protocolo," <br/> <span className="serif-em"> "em tempo real." </span>  →  <p .hero-sub body> subhead (verbatim, incl. "100% no seu aparelho — sem cadastro.")  →  .hero-cta: <Button variant="primary" size="lg" href="#precos">Baixar grátis</Button> + <Button variant="secondary" size="lg" href="#recursos">Ver o app <DownArrowIcon/></Button>  →  .hero-trust strip.
  2. .hero-trust: inline spans — <span class="t"><CheckIcon/>Grátis></span> <span class="dot"/> <span class="t">iOS + Android</span> <span class="dot"/> <span class="t"><LockIcon/>Sem login</span> <span class="dot"/> <span class="t">3 idiomas</span>. Icons are P2 inline-SVG icons (lime, decorative aria-hidden). Dots are 3px subtle circles.
  Copy MUST be verbatim from the preview (accents, ·, em dash). The serif-em line is lime + italic.
CONSTRAINTS: Server Component. Reuse P2 Pill + Button + icon set. Tokens only — no inline hex. aria-hidden on decorative SVGs. English comments + JSDoc. < 200 lines. Zero suppression. Do NOT build the phone stage / spotlight here (3.3).
VERIFICATION:
  - type-check 0 · lint 0/0 on HeroCopy.tsx · build succeeds.
  - Manual: temporarily render <HeroCopy/> (or rely on 3.3's Hero) and compare to docs/landing/preview/ — the lime italic "em tempo real." line, the two CTAs, and the trust strip match the preview at desktop and at ≤767px (CTAs wrap, copy column max 600px).
  - Run bymax-quality:code-reviewer; resolve CRITICAL/HIGH before ✅.
COMPLETION PROTOCOL: apply docs/tasks/README.md § Self-update protocol (set 3.2 → ✅, tick criteria, update index row + phase Progress + roadmap row, append Completion-log line). Commit only if asked.
```

---

### 3.3 — `Hero` stage (3 phones + helix + HUDs + spotlight island)

**Status**: ✅ Done · **Priority**: P0 · **Size**: M · **Depends on**: 3.2 · **Agent**: `general-purpose` → review `bymax-quality:typescript-reviewer` (spotlight island props) → review `bymax-quality:code-reviewer`

#### Description

Build the hero **right stage** plus the `Hero` section wrapper that composes `HeroCopy` (3.2) + the stage. Wrapper is `<header class="hero spotlight" id="top">` → `.container.hero-grid` (`grid-template-columns: 1.05fr 1fr`, stacks to `1fr` below 1024px). The stage (`.hero-stage`, height 600px): a `.hero-helix` backdrop (the `logo-helix-crop.png` via `next/image`, `gentle-float 9s ease-in-out infinite`, lime drop-shadow, `aria-hidden`, hidden below 640px); **3 fanned `PhoneFrame`s** reusing the P2 `PhoneFrame` — left = `screen-progress.png` (rotate −9°, behind), right = `screen-register.png` (rotate +9°), center = `screen-home.png` (front, lime glow shadow); and **3 `GlassHud`** (reuse P2 `GlassHud`, each wrapped in P2 `Reveal` with d1/d2/d3 stagger): HUD-1 `Próxima dose` / `11h 54min`, HUD-2 `Nível estimado` / `11,7mg`, HUD-3 `Adesão · 90d` / `86%` (the `<small>` units are lime). The **spotlight cursor** is a tiny `'use client'` island that attaches a `mousemove` listener to the `.hero.spotlight` element and updates CSS vars `--cursor-x/--cursor-y` (the `.spotlight::before` radial-gradient lives in P1 globals); disabled on `(hover: none)` and `prefers-reduced-motion`.

#### Acceptance criteria

- [x] `Hero.tsx` wrapper = `<header class="hero spotlight" id="top">` with `.hero-grid` (1.05fr/1fr → 1fr below 1024px) composing `HeroCopy` + the stage; copy column has `z-index: 2` over the stage.
- [x] Helix backdrop: `next/image` of the cropped helix logo, `gentle-float 9s` animation, lime `drop-shadow`, `aria-hidden`/`alt=""`, hidden below 640px; **animation off under reduced-motion**.
- [x] 3 phones via P2 `PhoneFrame`, correct screens + transforms (left −9° behind, right +9°, center front with `0 40px 90px` + lime glow), correct `next/image` screenshots with the preview's `alt` text; widths/aspect match (`252px` center, `210px` sides; shrink at 560px).
- [x] 3 `GlassHud` cards via P2 `GlassHud`, each in P2 `Reveal` (`d1`/`d2`/`d3`), correct labels + values + lime unit `<small>`; positioned as preview (`hud-1` top-left, `hud-2` mid-right, `hud-3` bottom-left).
- [x] Spotlight = a minimal `'use client'` island; updates `--cursor-x/--cursor-y` on `mousemove` of the hero; **no-ops** when `(hover: none)` or `prefers-reduced-motion: reduce`; cleans up its listener on unmount. The radial-gradient itself is the P1 `.spotlight::before` rule (do not duplicate it in JS).
- [x] **Pixel/effect parity with the preview at desktop + mobile** (phone fan, HUD positions + reveal stagger, helix float, spotlight follow; mobile stacks copy-over-stage, helix hidden ≤640px).
- [x] **Universal gates** + the manual check below.

#### Files to create / modify

- ✚ `apps/landing/src/components/sections/Hero.tsx`  *(wrapper: HeroCopy + HeroStage)*
- ✚ `apps/landing/src/components/sections/HeroStage.tsx`  *(phones + helix + HUDs — Server Component)*
- ✚ `apps/landing/src/components/sections/SpotlightCursor.tsx`  *(`'use client'` island)*

#### Agent prompt (EN)

```
ROLE: senior frontend engineer (landing sections) on the Bymax Bio landing.
PROJECT: Bymax Bio landing. STACK: Next 16 · React 19 · Tailwind v4 · native CSS + IntersectionObserver/rAF (no animation libs).
CURRENT PHASE: 3 (sections-shell) — Task 3.3 of 7 (MIDDLE).
PRECONDITIONS: 3.2 done (HeroCopy.tsx). P2 PhoneFrame, GlassHud, Reveal exist. globals.css already has .spotlight + .spotlight::before, .hero-helix/.helix-logo, .hud, .phone, the gentle-float keyframe, and the reduced-motion block.
REQUIRED READING (line ranges only):
  - docs/landing/preview/Bymax Bio Landing.html L70–96 (.hero-stage: hero-helix img, 3 .phone divs with screens, 3 .hud .reveal cards + verbatim labels/values)
  - docs/landing/preview/landing.css L231–282 (.hero-helix, .helix-logo + gentle-float, .hero-stage, .phone/.phone-center/.phone-left/.phone-right + 560px tweaks, .hud + .hud-label/.hud-value/small + hud-1/2/3 positions) and L213–219 (.hero/.hero-grid/.hero-copy z-index), L486–489 (.spotlight, .spotlight::before, @media(hover:none))
  - docs/landing/preview/landing.js L126–135 (spotlight mousemove → --cursor-x/--cursor-y; the (hover:hover) + !reduced guards)
  - docs/landing/DESIGN.md L821–826 (spotlight-cursor intent — 6% lime max, disabled on touch + reduced-motion)
TASK: Build Hero.tsx (wrapper) + HeroStage.tsx (Server Component) + SpotlightCursor.tsx ('use client' island) — pixel/effect-faithful to the preview.
DELIVERABLES:
  1. Hero.tsx (Server Component): <header className="hero spotlight" id="top"> {/* spotlight class enables P1 ::before gradient */} <Container className="hero-grid …"> <HeroCopy/> <HeroStage/> </Container> <SpotlightCursor/> </header>. hero-grid = grid 1.05fr/1fr, gap space-3xl, align center; below 1024px → 1fr. Copy column z-index 2 over stage.
  2. HeroStage.tsx (Server Component): the helix backdrop (next/image logo-helix-crop, class hero-helix/helix-logo, gentle-float, aria-hidden alt="", hidden ≤640px) + 3 P2 <PhoneFrame> (left screen-progress rotate -9° z1 opacity .92; right screen-register rotate +9° z2; center screen-home front z3 with the lime-glow shadow) using next/image + the preview's alt text + 3 P2 <GlassHud> each wrapped in P2 <Reveal delay="d1|d2|d3">: HUD-1 "Próxima dose"/"11h <small>54min</small>", HUD-2 "Nível estimado"/"11,7<small>mg</small>", HUD-3 "Adesão · 90d"/"86<small>%</small>". Position with hud-1/hud-2/hud-3 utilities matching the preview.
  3. SpotlightCursor.tsx ('use client'): on mount, if window.matchMedia('(hover: hover)').matches && !matchMedia('(prefers-reduced-motion: reduce)').matches, find the closest .spotlight ancestor (or accept a ref/target) and add a passive mousemove listener that sets el.style --cursor-x/--cursor-y to (clientX-rect.left)px / (clientY-rect.top)px (rAF-throttle per DESIGN.md). Remove the listener on unmount. Render null (no DOM) OR a presentational layer — but the gradient comes from P1 .spotlight::before; do NOT inline the gradient. Type its props (if it takes a target) precisely — no any.
  Skeleton hint:
    'use client'
    export function SpotlightCursor() {
      useEffect(() => { /* guards → attach rAF-throttled mousemove on nearest .spotlight → cleanup */ }, [])
      return null
    }
CONSTRAINTS: Only SpotlightCursor is 'use client'; Hero + HeroStage are Server Components. Reuse P2 PhoneFrame/GlassHud/Reveal. next/image for helix + all 3 screens. Reproduce the frosted rgba(19,16,21,0.62) HUD bg + rgba(163,255,60,0.18) border + shadows verbatim if you must set them here (ideally they live on the P2 GlassHud). Tokens otherwise. aria-hidden on the decorative helix. reduced-motion: helix float off (P1 covers it — verify). English comments + JSDoc. Each file < 200 lines. Zero suppression.
VERIFICATION:
  - type-check 0 · lint 0/0 on the 3 files · build succeeds.
  - Manual: run the app at ≥1025px → 3 phones fanned, helix floating behind, 3 HUDs reveal-staggered into place, moving the mouse over the hero shifts the lime spotlight. At ≤640px the helix is hidden + copy stacks above the stage. Toggle OS reduced-motion → helix static, reveals instant, no spotlight. Side-by-side vs docs/landing/preview/ matches.
  - Run bymax-quality:typescript-reviewer on SpotlightCursor.tsx (effect cleanup + prop types), then bymax-quality:code-reviewer on all 3; resolve CRITICAL/HIGH before ✅.
COMPLETION PROTOCOL: docs/tasks/README.md § Self-update protocol (3.3 → ✅, tick criteria, index row, phase Progress + roadmap row, Completion-log line). Commit only if asked.
```

---

### 3.4 — `Marquee` (CSS-only)

**Status**: ✅ Done · **Priority**: P1 · **Size**: S · **Depends on**: P2 · **Agent**: `general-purpose` → review `bymax-quality:code-reviewer`

#### Description

Build the brand marquee as a **pure-CSS, Server Component** band — **no JS**. `<section class="marquee" aria-label="Funciona com todo protocolo">` with one `.marquee-track` containing the **13 brand pills duplicated ×2** (26 spans total) so the `@keyframes marquee` (`translateX(0) → translateX(-50%)`, `34s linear infinite`) loops seamlessly. Edge gradient fades on both sides (`::before`/`::after`, 120px, canvas→transparent). Pauses on hover (`.marquee:hover .marquee-track { animation-play-state: paused }`). The 13 items, in order: `Ozempic®`, `Wegovy®`, `Mounjaro®`, `Zepbound®`, `Rybelsus®`, `Saxenda®`, `BPC-157`, `TB-500`, `CJC-1295`, `Ipamorelin`, `Testosterona`, `B12`, `D3`. Each pill has a 5px hairline-strong dot before it.

#### Acceptance criteria

- [x] Server Component, **zero JS** — animation is CSS `@keyframes marquee` on `.marquee-track`.
- [x] Exactly 13 brand items, in the exact order + exact spelling above (with `®` on the six GLP-1 brands), **duplicated** so the track is 26 spans and the loop is seamless (`-50%` translate).
- [x] Edge fades on both sides (120px canvas→transparent gradients); top + bottom 1px hairline borders; section padding `--space-xl` vertical.
- [x] Pauses on hover; **animation off under `prefers-reduced-motion`** (P1 reduced-motion block pauses `.marquee-track` — verify).
- [x] `aria-label="Funciona com todo protocolo"` on the section; the duplicate set is decorative (not double-announced — duplicates are visual; acceptable as plain text, but ensure no misleading semantics).
- [x] **Pixel/effect parity with the preview at desktop + mobile** (speed, fades, pause-on-hover, pill styling).
- [x] **Universal gates** + the manual check below.

#### Files to create / modify

- ✚ `apps/landing/src/components/sections/Marquee.tsx`

#### Agent prompt (EN)

```
ROLE: senior frontend engineer (landing sections) on the Bymax Bio landing.
PROJECT: Bymax Bio landing. STACK: Next 16 · React 19 · Tailwind v4 · native CSS + IntersectionObserver/rAF (no animation libs).
CURRENT PHASE: 3 (sections-shell) — Task 3.4 of 7 (MIDDLE).
PRECONDITIONS: P1 (the @keyframes marquee already lives in globals.css) + P2 done.
REQUIRED READING (line ranges only):
  - docs/landing/preview/Bymax Bio Landing.html L98–104 (.marquee, .marquee-track, the 13 items ×2 — verbatim)
  - docs/landing/preview/landing.css L285–297 (.marquee, ::before/::after fades, .marquee-track + animation, :hover pause, .marquee-item + ::before dot, @keyframes marquee) and L498 (reduced-motion pauses .marquee-track)
  - docs/landing/DESIGN.md L857 (Marquee row — 40px/s continuous, pause on hover)
TASK: Build apps/landing/src/components/sections/Marquee.tsx — a pure-CSS Server-Component brand marquee identical to the preview.
DELIVERABLES:
  1. Marquee.tsx (Server Component, NO JS, NO 'use client'). <section className="marquee" aria-label="Funciona com todo protocolo"> <div className="marquee-track"> {items}{items} </div> </section>, where `items` maps the 13 brand strings to <span className="marquee-item"> pills. Render the array twice (back-to-back) so the 34s/-50% loop is seamless.
  2. BRANDS = ['Ozempic®','Wegovy®','Mounjaro®','Zepbound®','Rybelsus®','Saxenda®','BPC-157','TB-500','CJC-1295','Ipamorelin','Testosterona','B12','D3'] (exact order + ® on the six GLP-1 names).
  3. Edge fades + pause-on-hover come from the preview CSS (already ported into globals.css in P1 / or include them in a colocated style if your project keeps section CSS with the component — but prefer reusing the global .marquee rules). Do NOT add JS.
CONSTRAINTS: Server Component, zero JS. Tokens only. The duplicate set is purely visual. reduced-motion pauses the track (P1 covers it — verify). English comments + JSDoc. < 150 lines. Zero suppression.
VERIFICATION:
  - type-check 0 · lint 0/0 on Marquee.tsx · build succeeds.
  - Manual: run the app → marquee scrolls smoothly + loops with no visible jump, edge fades present, hovering pauses it. Toggle reduced-motion → it stops. Confirm all 13 brand names + ® match the preview. Side-by-side vs docs/landing/preview/.
  - Run bymax-quality:code-reviewer; resolve CRITICAL/HIGH before ✅.
COMPLETION PROTOCOL: docs/tasks/README.md § Self-update protocol (3.4 → ✅ + index row + phase Progress + roadmap row + Completion-log line). Commit only if asked.
```

---

### 3.5 — `Problem` section (6-card grid + bridge)

**Status**: ✅ Done · **Priority**: P0 · **Size**: M · **Depends on**: P2 · **Agent**: `general-purpose` → review `bymax-quality:code-reviewer`

#### Description

Build the problem/agitation section as a Server Component: `<section class="section" id="recursos">`. A `SectionHead` (reuse P2 `Section`/`Eyebrow` + `Reveal`): eyebrow `Por que um tracker de verdade`, `display-lg` headline `Gerenciar um protocolo é mais difícil do que parece.`, `body-lg` sub `Caneta, peptídeo, hormônio ou vitamina — a parte difícil nunca é a aplicação. É tudo o que acontece em volta dela.` Then a `.problem-grid` (`repeat(3,1fr)` → 2 at ≤1024px → 1 at ≤640px) of **6 cards** — five numbered feature cards (reuse P2 `Card`) `01`–`05`, each with a mono lime `.card-num`, a `.card-title`, and a `body-sm` paragraph; plus a 6th **`.card-emph` bridge card** (`Card` emphasized variant, centered) holding the italic display `.problem-bridge` line `O Bymax resolve cada um — no seu aparelho.`. Cards use the `Reveal` stagger pattern (`reveal` / `reveal-d1` / `reveal-d2`) as in the preview.

#### Acceptance criteria

- [x] Server Component, `id="recursos"` (the nav `Recursos` anchor + `#recursos` CTA target resolve here).
- [x] Section head via P2 primitives with the exact eyebrow / headline / sub copy above (verbatim, incl. em dashes).
- [x] `.problem-grid` = 3 cols desktop → 2 at ≤1024px → 1 at ≤640px. Six cards total.
- [x] Cards 01–05 reuse P2 `Card`: lime mono `.card-num` (`01`…`05`), `.card-title`, `body-sm` body — all copy verbatim from the preview (the 5 titles + paragraphs).
- [x] 6th card uses P2 `Card` emphasized (`card-emph`, surface-2 + lime-faint border), centered, containing the italic `.problem-bridge` line `O Bymax resolve cada um — no seu aparelho.`.
- [x] Reveal stagger matches the preview (cards animate up on scroll, staggered; instant under reduced-motion via P2 `Reveal`).
- [x] **Pixel/effect parity with the preview at desktop + mobile** (grid reflow, card numbering, the emphasized bridge, reveal stagger).
- [x] **Universal gates** + the manual check below.

#### Files to create / modify

- ✚ `apps/landing/src/components/sections/Problem.tsx`

#### Agent prompt (EN)

```
ROLE: senior frontend engineer (landing sections) on the Bymax Bio landing.
PROJECT: Bymax Bio landing. STACK: Next 16 · React 19 · Tailwind v4 · native CSS + IntersectionObserver/rAF (no animation libs).
CURRENT PHASE: 3 (sections-shell) — Task 3.5 of 7 (MIDDLE).
PRECONDITIONS: P2 done (Section, Eyebrow, Card, Reveal).
REQUIRED READING (line ranges only):
  - docs/landing/preview/Bymax Bio Landing.html L106–145 (section#recursos: .section-head + .problem-grid with 6 cards incl. .card-emph bridge — verbatim copy + the 01–05 nums)
  - docs/landing/preview/landing.css L92–98 (.section, .section-head), L164–182 (.card, .card-emph, .card-num, .card-title, .card-icon), L300–303 (.problem-grid responsive + .problem-bridge)
TASK: Build apps/landing/src/components/sections/Problem.tsx — Server Component, pixel-faithful.
DELIVERABLES:
  1. Problem.tsx (Server Component). <section className="section" id="recursos"> <Container> + P2 SectionHead pattern (Reveal-wrapped eyebrow "Por que um tracker de verdade" + display-lg "Gerenciar um protocolo é mais difícil do que parece." + body-lg "Caneta, peptídeo, hormônio ou vitamina — a parte difícil nunca é a aplicação. É tudo o que acontece em volta dela.") + <div className="problem-grid"> 6 cards.
  2. Define an array of the 5 feature cards { num, title, body } (verbatim from the preview):
       01 "O timing da dose" / "Quando aplicar, o que muda se atrasar um dia, e quando o efeito começa a enfraquecer. Difícil de sentir, fácil de medir."
       02 "Efeitos que ninguém avisou" / "Náusea, fadiga, constipação. Registrar a severidade ao longo das semanas mostra o padrão antes de virar problema."
       03 "Perder músculo junto com o peso" / "A balança cai, mas nem todo quilo é gordura. Acompanhar medidas e bem-estar dá o quadro completo."
       04 "A rotação de sítio" / "Aplicar sempre no mesmo lugar machuca. Um mapa 2D do corpo lembra onde foi a última — e sugere a próxima."
       05 "Dados espalhados" / "Planilhas, prints, apps que vendem sua informação de saúde. Seu protocolo merece um lugar só — e privado."
     Render each via P2 Card with a lime mono .card-num, .card-title, body-sm body, wrapped in P2 Reveal with the preview's stagger (reveal / reveal-d1 / reveal-d2 cycling per row).
  3. 6th card: P2 Card emphasized (card-emph), centered (align-items center), containing <p className="problem-bridge"> "O Bymax resolve cada um — no seu aparelho." </p>. Wrap in Reveal (reveal-d2).
CONSTRAINTS: Server Component. Reuse P2 Section/Container/Eyebrow/Card/Reveal. Tokens only — no inline hex. Copy verbatim (em dashes, accents). English comments + JSDoc. < 200 lines. Zero suppression.
VERIFICATION:
  - type-check 0 · lint 0/0 on Problem.tsx · build succeeds.
  - Manual: run the app → 6-card grid (3/2/1 cols by width), numbered 01–05 in lime mono, the emphasized bridge card with the italic line, cards reveal-stagger on scroll. #recursos anchor scrolls here. Side-by-side vs docs/landing/preview/.
  - Run bymax-quality:code-reviewer; resolve CRITICAL/HIGH before ✅.
COMPLETION PROTOCOL: docs/tasks/README.md § Self-update protocol (3.5 → ✅ + index row + phase Progress + roadmap row + Completion-log line). Commit only if asked.
```

---

### 3.6 — `Footer` (5-col grid + disclaimer + bottom)

**Status**: ✅ Done · **Priority**: P1 · **Size**: M · **Depends on**: P2 · **Agent**: `general-purpose` → review `bymax-quality:code-reviewer`

#### Description

Build the footer as a Server Component: `<footer class="footer">` (1px top hairline, padding `64px 0 32px`). A `.footer-grid` (`grid-template-columns: 2fr 1fr 1fr 1fr 1fr` → `1fr 1fr` at ≤900px) of 5 columns: **(1) Brand** — helix logo (`next/image`) + lime `Bymax Bio` wordmark + a `body-sm` blurb `Seu protocolo, em tempo real. Tracker privacy-first para GLP-1, peptídeos, TRT e vitaminas injetáveis.` + a `.store-badges` block with two custom `.store-badge` links (App Store + Google Play, `href="#"` until store URLs are known, `aria-label` per badge); **(2) Trackers** — 6 links (Ozempic / Wegovy / Mounjaro / Zepbound / Peptídeos / TRT, all `#` for now); **(3) Produto** — Recursos `#recursos` · Nível na corrente `#nivel` · Privacidade `#privacidade` · Preços `#precos` · FAQ `#faq`; **(4) Ferramentas** — Calculadora de reconstituição · Plotter de nível (both `#`); **(5) Legal** — Privacidade `legal/privacidade.html` · Termos `legal/termos.html` · Aviso Médico `legal/disclaimer.html` *(these become Next routes in P6 — keep the preview hrefs as a TODO note pointing at P6; do not invent routes now)*. Then the `.footer-disclaimer` paragraph (verbatim) and a `.footer-bottom` row: `© 2026 Bymax Bio` (left) + `Feito com privacidade no Brasil · pt · en · es` (right). Column headings (`h4`) are mono uppercase.

#### Acceptance criteria

- [x] Server Component. `.footer-grid` = `2fr 1fr 1fr 1fr 1fr` desktop → `1fr 1fr` at ≤900px; top hairline; correct padding.
- [x] Brand column: `next/image` logo (34×34, radius 8px), lime serif `Bymax Bio` wordmark, the verbatim blurb, and a `.store-badges` block with two `.store-badge` links — App Store (Apple SVG icon + "Download on the / App Store") and Google Play (Play icon + "Get it on / Google Play"), both `href="#"`, both with `aria-label`. CSS classes from `landing.css` (`.store-badges`, `.store-badge`, `.store-badge-icon`, `.store-badge-text`, `.store-badge-caption`, `.store-badge-name`).
- [x] Four link columns with **exact** headings (`Trackers`, `Produto`, `Ferramentas`, `Legal`) + exact link labels + hrefs above; hover `--color-body` → `--color-ink`.
- [x] Disclaimer paragraph verbatim: `Bymax Bio registra, não prescreve. O app é uma ferramenta de organização pessoal e não substitui aconselhamento, diagnóstico ou tratamento médico. Marcas como Ozempic®, Wegovy®, Mounjaro® e Zepbound® pertencem aos seus respectivos detentores e são citadas apenas para fins de compatibilidade.`
- [x] Bottom row: `© 2026 Bymax Bio` + `Feito com privacidade no Brasil · pt · en · es`, mono 12px, space-between, wraps on mobile.
- [x] Legal hrefs documented as P6-pending (a short code comment), not silently broken — keep them resolvable to the preview paths or `#` with a `// TODO(P6): wire legal routes` note.
- [x] **Pixel/effect parity with the preview at desktop + mobile** (5→2 col reflow, headings, store badges stacked, disclaimer width ~760px).
- [x] **Universal gates** + the manual check below.

#### Files to create / modify

- ✚ `apps/landing/src/components/sections/Footer.tsx`

#### Agent prompt (EN)

```
ROLE: senior frontend engineer (landing sections) on the Bymax Bio landing.
PROJECT: Bymax Bio landing. STACK: Next 16 · React 19 · Tailwind v4 · native CSS + IntersectionObserver/rAF (no animation libs).
CURRENT PHASE: 3 (sections-shell) — Task 3.6 of 7 (MIDDLE).
PRECONDITIONS: P2 done (LiveCard, Container).
REQUIRED READING (line ranges only):
  - docs/landing/preview/Bymax Bio Landing.html L575–630 (footer.footer: 5 columns + disclaimer + bottom — verbatim copy + hrefs)
  - docs/landing/preview/landing.css L465–476 (.footer, .footer-grid + 900px reflow, .footer-brand, .footer-brand-name, .footer-col h4/ul/li a, .footer-disclaimer, .footer-bottom) and .store-badges/.store-badge/.store-badge-* rules
  - docs/landing/DESIGN.md L752–754 (footer intent)
TASK: Build apps/landing/src/components/sections/Footer.tsx — Server Component, pixel-faithful.
DELIVERABLES:
  1. Footer.tsx (Server Component). <footer className="footer"> <Container> <div className="footer-grid"> [brand col, Trackers, Produto, Ferramentas, Legal] </div> <p className="footer-disclaimer"> … </p> <div className="footer-bottom"> … </div> </Container> </footer>.
  2. Brand col: next/image logo-helix-cut (34×34, radius 8px, alt "Bymax Bio") + <span className="footer-brand-name"> "Bymax Bio" + <p className="body-sm" max-width 280> "Seu protocolo, em tempo real. Tracker privacy-first para GLP-1, peptídeos, TRT e vitaminas injetáveis." + <div className="store-badges"> with two <a href="#" className="store-badge"> — Apple (aria-label "Download on the App Store", Apple SVG + "Download on the"/"App Store") and Google Play (aria-label "Get it on Google Play", Play SVG + "Get it on"/"Google Play"). Use the SVG paths verbatim from the preview HTML. href="#" until store URLs are available.
  3. Define the 4 link columns as data (heading + [{label, href}]) — VERBATIM:
       Trackers: Tracker de Ozempic(#) · Tracker de Wegovy(#) · Tracker de Mounjaro(#) · Tracker de Zepbound(#) · Tracker de Peptídeos(#) · Tracker de TRT(#)
       Produto: Recursos(#recursos) · Nível na corrente(#nivel) · Privacidade(#privacidade) · Preços(#precos) · FAQ(#faq)
       Ferramentas: Calculadora de reconstituição(#) · Plotter de nível(#)
       Legal: Privacidade(legal/privacidade.html) · Termos(legal/termos.html) · Aviso Médico(legal/disclaimer.html)  // TODO(P6): wire these to real Next routes (/privacidade, /termos, /aviso-medico)
     Render each column: <div className="footer-col"><h4>{heading}</h4><ul>…</ul></div>.
  4. Disclaimer <p className="footer-disclaimer"> verbatim (the full "Bymax Bio registra, não prescreve. …" paragraph with the four ® marks). Bottom row: <span>© 2026 Bymax Bio</span><span>Feito com privacidade no Brasil · pt · en · es</span>.
CONSTRAINTS: Server Component. Reuse P2 Container. No LiveCard in footer. next/image for the logo. Tokens only. Copy verbatim. Keep legal hrefs as the preview paths with a // TODO(P6) comment — do not invent routes. Store badge hrefs are "#" with a // TODO: replace with App Store / Play Store URL. English comments + JSDoc. < 250 lines. Zero suppression.
VERIFICATION:
  - type-check 0 · lint 0/0 on Footer.tsx · build succeeds.
  - Manual: run the app → 5-col footer (→ 2-col at ≤900px), two store badges stacked in brand col with hover effect, disclaimer + bottom row present, headings in mono uppercase. Side-by-side vs docs/landing/preview/.
  - Run bymax-quality:code-reviewer; resolve CRITICAL/HIGH before ✅.
COMPLETION PROTOCOL: docs/tasks/README.md § Self-update protocol (3.6 → ✅ + index row + phase Progress + roadmap row + Completion-log line). Commit only if asked.
```

---

### 3.7 — Mobile `StickyCta` + asset optimization + compose `app/page.tsx`

**Status**: ✅ Done · **Priority**: P0 · **Size**: M · **Depends on**: 3.1–3.6 · **Agent**: `general-purpose` → review `bymax-quality:typescript-reviewer` (IO island) → review `bymax-quality:code-reviewer`

#### Description

Three things: **(a)** the mobile **`StickyCta`** — a `'use client'` island, `<div class="sticky-cta">` with label `Seu protocolo, em tempo real.` + a primary `Button` `Baixar grátis` → `#precos`; it is hidden by default and **slides up only after the hero scrolls out of view**, driven by an `IntersectionObserver` watching the `.hero` (toggle a `show` class when the hero is **not** intersecting), exactly per `landing.js`; the preview also gates it to `display: flex` only at `≤768px` via CSS — preserve that. **(b)** **Asset optimization** — move the preview's `assets/` into `apps/landing/public/` (or `src/assets/`), and ensure **all imagery renders through `next/image` with AVIF/WebP, sized to its rendered box**. Critically, the three logo PNGs are **1.2–1.5 MB each** (`logo-helix-cut.png` ~1.5MB, `logo-helix-crop.png` ~1.3MB, `logo-helix.png` ~1.2MB) — these must NOT ship at full size: serve them through `next/image` (which emits AVIF/WebP at the requested dimensions) so the nav (30px), footer (34px), and hero helix (≤540px) payloads are tiny; the phone screenshots are already small (14–24KB) but still go through `next/image`. **(c)** **Compose `app/page.tsx`** — assemble `Nav` + `Hero` + `Marquee` + `Problem` + `Footer` + `StickyCta` in order, plus the empty section anchors P4/P5 will fill (`#nivel`, `#privacidade`, `#precos`, `#faq`) so the nav links + CTA targets resolve today. The `.noise-overlay` is already in the P1 layout; ensure it stays above the page.

#### Acceptance criteria

- [x] `StickyCta` is a `'use client'` island using `IntersectionObserver` on `.hero`: adds `show` (slide-up) when the hero leaves the viewport, removes it when the hero is back; observer disconnects on unmount. Label + primary CTA (`Baixar grátis` → `#precos`) match the preview. Hidden (`display:none`) above the `≤768px` breakpoint exactly as the preview.
- [x] **No raw `<img>` anywhere** in the P3 components — all imagery is `next/image`. The three large logo PNGs are served optimized (AVIF/WebP, sized to box); verify in DevTools the transferred logo bytes are **kilobytes, not ~1.3 MB**. `next.config` allows AVIF/WebP formats if needed.
- [x] Decorative images (`hero-helix`) keep `alt=""` + `aria-hidden`; content images keep the preview's descriptive `alt`.
- [x] `app/page.tsx` composes, in order: `Nav`, `Hero`, `Marquee`, `Problem`, **(placeholders `#nivel` / `#privacidade`)**, `Footer` (the `#precos`/`#faq` anchors may live on placeholder sections for now), `StickyCta`. Every nav link + every `#precos`/`#recursos` CTA scrolls to an existing anchor (no dead `#` jumps among the in-scope ones).
- [x] Smooth anchor scroll with the `-66px` nav offset works (P1 set `scroll-behavior: smooth` + the `scroll-margin-top`; if the preview's JS-based `-66` offset is needed for exactness, add a tiny shared client helper OR rely on CSS `scroll-margin-top: 66px` on the anchor targets — pick the CSS route to stay Server-first, and document the choice).
- [x] **Pixel/effect parity with the preview at desktop + mobile**: full shell scrolls top-to-bottom matching the preview's shell; sticky CTA appears after the hero on mobile and is absent on desktop.
- [x] **Universal gates** + the manual check below. (Optionally a tiny test for the IO show/hide logic if extracted into a hook — `bymax-quality:tester`.)

#### Files to create / modify

- ✚ `apps/landing/src/components/sections/StickyCta.tsx`  *(`'use client'` island)*
- ✎ `apps/landing/src/app/page.tsx`  *(compose all P3 sections + placeholders)*
- ✎ `apps/landing/next.config.ts`  *(ensure `images.formats` includes AVIF/WebP, if not already)*
- ✚ `apps/landing/public/assets/*`  *(optimized copies of the preview's phone PNGs + the 3 logo PNGs — via `next/image`, not pre-shrunk by hand)*

#### Agent prompt (EN)

```
ROLE: senior frontend engineer (landing sections) on the Bymax Bio landing.
PROJECT: Bymax Bio landing. STACK: Next 16 · React 19 · Tailwind v4 · native CSS + IntersectionObserver/rAF (no animation libs).
CURRENT PHASE: 3 (sections-shell) — Task 3.7 of 7 (LAST — composes the phase).
PRECONDITIONS: 3.1–3.6 done (Nav, Hero[+HeroCopy/HeroStage/SpotlightCursor], Marquee, Problem, Footer exist). globals.css has .sticky-cta + .noise-overlay + scroll-behavior. The preview's images live at docs/landing/preview/assets/ (3 large logo PNGs ~1.2–1.5MB + small phone screenshots 14–24KB).
REQUIRED READING (line ranges only):
  - docs/landing/preview/Bymax Bio Landing.html L632–636 (.sticky-cta markup + copy), and skim L18–636 to confirm section order for page composition
  - docs/landing/preview/landing.css L479–482 (.sticky-cta + .show + the @media(max-width:768px){display:flex}) and L506 / L503 (smooth scroll)
  - docs/landing/preview/landing.js L151–161 (sticky-CTA IntersectionObserver on .hero) and L163–175 (smooth anchor scroll with -66 offset)
TASK: (a) build StickyCta.tsx ('use client' IO island); (b) optimize all imagery via next/image (kill the ~1.3MB logo payloads); (c) compose apps/landing/src/app/page.tsx with all P3 sections + placeholder anchors.
DELIVERABLES:
  1. StickyCta.tsx ('use client'): <div className="sticky-cta"> <span className="sc-label">Seu protocolo, em tempo real.</span> <Button variant="primary" href="#precos">Baixar grátis</Button> </div>. useEffect: create an IntersectionObserver({threshold:0}) on document.querySelector('.hero'); on each entry, el.classList.toggle('show', !entry.isIntersecting). Disconnect on unmount. The CSS already hides it above 768px + handles the slide transform. Type any props precisely.
     Skeleton:
       'use client'
       export function StickyCta() {
         useEffect(() => { const hero = document.querySelector('.hero'); if(!hero) return; const io = new IntersectionObserver(([e]) => ref.current?.classList.toggle('show', !e.isIntersecting), {threshold:0}); io.observe(hero); return () => io.disconnect() }, [])
         return (<div ref={ref} className="sticky-cta"> … </div>)
       }
  2. Images: copy docs/landing/preview/assets/* into apps/landing/public/assets/ (keep filenames). Ensure EVERY image in the P3 components (Nav logo, Hero helix + 3 screens, Footer logo) uses next/image with explicit width/height = its rendered box (nav 30, footer 34, helix up to 540, phones per their box) so Next emits AVIF/WebP at that size. In next.config.ts set images.formats = ['image/avif','image/webp'] if not present. Do NOT hand-shrink the source PNGs — let next/image do it. Verify the transferred logo bytes are KB not MB.
  3. page.tsx: import + render in order — <Nav/> <Hero/> <Marquee/> <Problem/> then placeholder <section id="privacidade"/> (and any other P4/P5 anchors needed so nav links resolve: #nivel, #precos, #faq — minimal empty <section> stubs with the id and a scroll-margin-top:66px, clearly commented "// placeholder — filled in P4/P5") <Footer/> <StickyCta/>. The .noise-overlay stays from the P1 layout.
  4. Smooth anchor offset: prefer CSS scroll-margin-top: 66px on the anchored sections (Server-first) so the -66 nav offset is honored without JS; document that choice in a comment. (Only add a shared client scroll helper if CSS proves insufficient.)
CONSTRAINTS: Only StickyCta is 'use client'. No raw <img> — next/image everywhere. Tokens only. Placeholders must carry the right id + scroll-margin-top and be clearly marked for P4/P5. English comments + JSDoc. Files < 300 lines. Zero suppression.
VERIFICATION:
  - type-check 0 · lint 0/0 on touched files · pnpm --filter @bymax/landing build → succeeds.
  - Manual: run the app. Desktop ≥1025px → NO sticky CTA; scroll the whole shell top→bottom and compare to docs/landing/preview/ (nav→hero→marquee→problem→footer). Resize ≤768px → after scrolling past the hero the sticky CTA slides up; scroll back to hero → it hides. Click each nav link + the hero CTAs → smooth-scrolls to the right section with the nav not covering the heading (66px offset). Open DevTools Network → the helix/footer/nav logo requests are AVIF/WebP at KB sizes, not the ~1.3MB source.
  - Run bymax-quality:typescript-reviewer on StickyCta.tsx (effect cleanup + types), then bymax-quality:code-reviewer on all touched files; resolve CRITICAL/HIGH before ✅.
COMPLETION PROTOCOL: docs/tasks/README.md § Self-update protocol — set 3.7 → ✅, tick criteria, update the index row, set phase Progress to 7/7 + Last updated, flip the P3 row in docs/plans/landing-page-plan.md to ✅ Done + recompute Overall progress %, append the final Completion-log line here. Commit only if the user asks.
```

---

## Completion log

> Append-only. One line per task completion: `- <N.x> ✅ YYYY-MM-DD — <one-line summary>`.

- 3.1 ✅ 2026-06-04 — `Nav`: sticky frosted Server-Component bar (brand + 5 links + decorative PT badge + primary CTA), links/badge collapse < 900px, no hamburger.
- 3.2 ✅ 2026-06-04 — `HeroCopy`: eyebrow pill + lime-italic serif headline + subhead + lg CTA pair + trust strip, verbatim pt-BR, decorative trust icons.
- 3.3 ✅ 2026-06-04 — `Hero`/`HeroStage` + `SpotlightCursor` island: 3 fanned PhoneFrames, floating helix, 3 reveal-staggered GlassHuds, rAF-throttled cursor glow gated on hover + reduced-motion (`.spotlight` ported to globals).
- 3.4 ✅ 2026-06-04 — `Marquee`: pure-CSS Server Component, 13 brands ×2 (26 spans), edge fades, hover-pause, reduced-motion stop, duplicate set aria-hidden.
- 3.5 ✅ 2026-06-04 — `Problem`: `#recursos` 6-card grid (3/2/1 reflow) with numbered cards + emphasized bridge, reveal stagger, equal-height cells.
- 3.6 ✅ 2026-06-04 — `Footer`: 5→2-col grid, brand + store badges (verbatim Apple/Play SVGs) + 4 link columns + disclaimer + bottom row, verbatim pt-BR.
- 3.7 ✅ 2026-06-04 — `StickyCta` IO island + `page.tsx` compose (+ placeholder anchors) + `next/image` optimization (logo PNGs served as KB AVIF/WebP) + noise-overlay in layout.
