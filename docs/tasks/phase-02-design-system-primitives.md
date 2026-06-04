# Phase 02 — design-system-primitives

> **Status**: ✅ Done · **Progress**: 9 / 9 tasks · **Last updated**: 2026-06-04
> **Roadmap phase**: [`docs/plans/landing-page-plan.md` § P2](../plans/landing-page-plan.md#p2--design-system-primitives)
> **Spec source (pixel/effect truth)**: [`docs/landing/preview/`](../landing/preview/) — `Bymax Bio Landing.html`, `landing.css`, `landing.js` · [`docs/landing/DESIGN.md`](../landing/DESIGN.md)
> **Format**: follows [`docs/tasks/README.md`](./README.md) to the letter (status legend · Specialist-Agents · global constraints · Self-update protocol · token economy).

---

## Context

**Repo state when this phase starts** (preconditions):

- **P0** done — pnpm + Turborepo monorepo, root configs (`eslint.config.mjs`, `.prettierrc`, `tsconfig.base.json`), all gates green.
- **P1** done — `apps/landing` (Next 16 App Router · React 19 · TS 5.9 strict) boots; `globals.css` carries the full Tailwind v4 `@theme` token system mirroring `:root` of `landing.css` (the lime ladder incl. `--color-primary-faint`, the surface ladder `canvas→surface-4`, the three hairlines, text inks, semantic colors, the **named lime-rgba alpha scale** `--color-lime-a05 … --color-lime-a70`, the spacing scale `--spacing-xxs → --spacing-6xl` + `--container: 1200px`, the radius scale `--radius-xs → --radius-pill`, the z-index scale `--z-spotlight/--z-noise/--z-hud/--z-sticky-cta/--z-nav`, and the three fonts via `next/font` → `--font-display`/`--font-body`/`--font-mono`). The global `@keyframes` (`pulse-glow`, `live-pulse`, `gentle-float`, `marquee`, `draw`), `.noise-overlay`, the base `html`/`body` rules (`scroll-behavior: smooth`, `scroll-margin-top: 66px` on `[id]`), and the **full** `@media (prefers-reduced-motion: reduce)` reset are all in `globals.css`. `cn()` (clsx + tailwind-merge) lives at `apps/landing/src/lib/cn.ts`, importable as `@/lib/cn`.

**Deliverable when this phase ends**: the reusable, token-driven **primitive library** under `apps/landing/src/components/ui/` plus the **two shared hooks** under `apps/landing/src/hooks/` that the whole page composes from — `useReveal` + `Reveal`, `Button`, `Pill` + `Eyebrow` + `LimeDivider`, `Section` + `Container` + `SectionHead`, `Card`, `MetricCounter` + `LiveCard`, `PhoneFrame` + `GlassHud`, and the inline-SVG icon set — every primitive a **pixel/effect-faithful** reproduction of its `docs/landing/preview/` equivalent. All of it is exercised on a throwaway internal `/dev/kitchen-sink` page (Task 2.9) that visually proves each primitive matches the preview, respects `prefers-reduced-motion`, and passes the gates. **Page sections** (nav, hero, marquee, problem, footer, the signature data sections, the conversion sections) are **out of scope** (P3–P5) — this phase builds the parts those sections assemble from, nothing more.

**Why this phase matters**: P3 (`phase-03-sections-shell`) and every later section phase **import these primitives by name and never re-implement them**. P3's preconditions already enumerate the exact surface this phase must ship (`Button` primary/secondary/ghost + `-lg`; `Pill` eyebrow/success/tag; `Card` feature/emphasized; `Section`+`Container`+`Eyebrow`+`LimeDivider`; `Reveal` with `d1/d2/d3` stagger; `MetricCounter`; `PhoneFrame`; `GlassHud`; `LiveCard`; the inline-SVG icon set). Treat that list as a contract: the prop names + variants you author here are the API every downstream phase relies on. If a downstream phase needs a missing prop, it **extends** the primitive — so design the props to be the right shape now.

**Out of scope for P2**: real page sections + their composition (P3–P5), the signature JS-driven sections (PK sticky-pin, register, adherence heatmap, PDF mock — P4), the conversion sections (carousel, comparison, waitlist→Resend, pricing, FAQ, CTA — P5), i18n extraction (P7), SEO (P8). The PK chart's `draw-line` path-draw, the heatmap, the sticky-pin scroll logic, the carousel tabs, the spotlight cursor, the waitlist form, and the mobile sticky-CTA are **section-level** concerns built in P3–P5 (they reuse `useReveal`/`MetricCounter`/`PhoneFrame`/`GlassHud` but are not authored here).

---

## Rules of this phase

These are concrete, code-review-enforceable rules for **every** task in this phase (in addition to the [Global constraints in the README](./README.md#global-constraints-apply-to-every-task--from-the-roadmap-global-conventions--resolved-decisions)).

1. **Components are landing-scoped — co-located in `apps/landing/src/components/ui/`. NO `packages/ui`.** Primitives lift out cleanly later if needed, but they live in the app now (roadmap Decision 3). Shared hooks live in `apps/landing/src/hooks/`.
2. **Server Component by default — `'use client'` ONLY where interactivity forces it.** In this phase exactly **three** primitives are client components: `Reveal` (uses `useReveal` → `IntersectionObserver`), `MetricCounter` (uses `IntersectionObserver` + `requestAnimationFrame`), and (transitively) anything that consumes them. `Button`, `Pill`, `Eyebrow`, `LimeDivider`, `Section`, `Container`, `SectionHead`, `Card`, `LiveCard`, `PhoneFrame`, `GlassHud`, and **every icon** are **Server Components** (pure presentational — pulse-glow + live-pulse + hover-lift are CSS, not JS). Put `'use client'` only at the leaf that needs it; never mark a parent client just to render a client child.
3. **ONE shared `IntersectionObserver`/`requestAnimationFrame` utility per concern — reused, never duplicated.** All scroll-reveal goes through the single `useReveal` hook (Task 2.1); `MetricCounter`'s count-up goes through one rAF loop (Task 2.6). **Do not** scatter `new IntersectionObserver(...)` across components. (The preview deliberately uses **one** reveal observer for all `.reveal` elements — `landing.js` L8–19 — and a **separate** count observer at `threshold 0.6` — L67–74. Mirror that split: a shared reveal observer at `threshold 0.12 / rootMargin '0px 0px -8% 0px'`, and the counter's own observer at `threshold 0.6`. Both fire **once** then unobserve.)
4. **Native CSS / Web APIs only** — `@keyframes` (already in P1 globals) + `IntersectionObserver` + `requestAnimationFrame`. **No `motion`, no `lenis`, no GSAP, no `framer-motion`.** Keep `clsx` + `tailwind-merge` (via `cn()`). **No icon font, no `lucide-react`** — every icon is hand-authored inline SVG (Task 2.8).
5. **Tokens only — never inline a hex (or raw lime-rgba).** Every color/space/radius is a P1 `@theme` token (`bg-canvas`, `text-ink`, `border-hairline`, `rounded-sm`, `p-xl`, `font-display`, `bg-lime-a12`, …) or a `var(--…)`. The handful of frosted-glass `rgba()` values the preview hardcodes — the `GlassHud` background `rgba(19,16,21,0.62)` + its `rgba(163,255,60,0.18)` border, and the nav/glass blurs — are reproduced **exactly as the preview writes them** if a P1 token does not already cover them (P1 added `--color-lime-a18` for the HUD border — prefer it; the `rgba(19,16,21,0.62)` HUD surface has no token, so reproduce it verbatim and leave a comment). Do not invent new hex.
6. **Primitives are headless-ish + composable.** Each primitive forwards `className` (merged via `cn()` so callers can extend), spreads the rest of its native element props (`...props`), and where it renders a real DOM element, types its props by **extending** that element's React attributes (e.g. `ButtonHTMLAttributes`, `HTMLAttributes<HTMLDivElement>`). Polymorphism where it matters: `Button` must be able to render as an `<a>` (the preview's CTAs are anchors — `<a class="btn btn-primary">`) **and** a `<button>`; pick **one** clean mechanism (an `asChild` prop, or a discriminated `as`/`href` union) and document it — P3's Nav/Hero pass `href` to `Button`.
7. **`prefers-reduced-motion` parity is mandatory on every animated primitive.** `Reveal` shows its content **statically** (opacity 1, no transform) under reduced motion — both via the P1 CSS `.reveal { … }` reset **and** by the `useReveal` hook short-circuiting (don't observe; mark visible immediately). `MetricCounter` renders the **final** value immediately under reduced motion (no count-up) — exactly like `landing.js` L55. CSS-driven primitives (`Button` pulse-glow, `LiveCard` dot) are already neutralized by the P1 reduced-motion block — **verify** each inherits it; do not re-implement the media query inside a component.
8. **Accessibility on every primitive.** Icon-only / decorative SVGs get `aria-hidden="true"` + `focusable="false"`; meaningful icons accept an optional `title`/`aria-label`. `Button` keeps a visible focus ring (the P1 `:focus-visible` / token outline). `LimeDivider` and ambient decoration are `aria-hidden`. `PhoneFrame` images keep meaningful `alt`; decorative frames use `alt=""`. Respect WCAG AA contrast (the tokens already satisfy it — near-black `on-primary` on lime, not white).
9. **Small, single-purpose files.** Each primitive ideally **< 200 lines** (hard cap **500**). One major primitive per file (co-locate tightly-coupled sub-parts, e.g. `Section` + `Container` + `SectionHead` may share a file or split — your call, keep each readable). Icons live one-per-export in a single `icons/` module (or one file per icon) — keep the set tree-shakeable and named.
10. **JSDoc on every export; English comments only; comment the _why_** (e.g. why `threshold 0.12`, why the counter eases with `1 - (1-p)³`, why the HUD uses a literal rgba). **Zero suppression** — no `eslint-disable*`, `@ts-ignore`, `@ts-expect-error`, `as any`. Fix the root cause.
11. **🎯 #1 acceptance criterion: effect/pixel parity with `docs/landing/preview/`.** Each primitive must be visually indistinguishable from its preview equivalent (the `.btn*`, `.pill*`, `.card*`, `.hud`, `.reveal*`, `.mono-counter`/`.metric`, `.live-card`, `.phone*`, `.lime-divider`, `.eyebrow`, `.section*` rules). When in doubt, the preview CSS values win over prose in `DESIGN.md`.

---

## Reference docs (read ONLY these — token economy)

> Do **not** load whole files end-to-end. Jump to the line ranges your task's `REQUIRED READING` names. The preview HTML/CSS/JS is the **source of truth** for markup, exact CSS values, and behavior; `DESIGN.md` explains the intent + token names. The P1 `globals.css` already holds every token/keyframe these primitives reference — **read it to learn the exact utility names, do not re-declare tokens**.

| Need | Read |
|---|---|
| Reveal observer + count-up rAF + (later) heatmap/pin/carousel/spotlight behaviors | `docs/landing/preview/landing.js` — **scroll reveal IO** (L8–19), **count-up rAF + count observer** (L49–74). (Heatmap L76–92, sticky-pin L94–109, carousel L111–124, spotlight L126–135, waitlist L137–149, sticky-CTA L151–161 are **P3–P5**, not this phase.) |
| Exact CSS for every primitive (selectors, values, keyframes, reduced-motion) | `docs/landing/preview/landing.css` — `.btn*` + `@keyframes pulse-glow` (L107–127); `.pill*` (L129–148); `.live-card` + `@keyframes live-pulse` (L150–161); `.card*` + `.screenshot-card` (L163–188); `.lime-divider` (L190–191); `.eyebrow` (L79) + `.section*`/`.section-head`/`.center`/`.grid-*` (L91–105); `.hud*` (L266–282); `.phone*` (L247–264); `.metric*`/`.mono-counter` (L81, L348–352); `.draw-line` (L344–346, for `MetricCounter`'s sibling pattern only — not built here); `.reveal*` (L491–494); reduced-motion (L497–505); `:root` tokens (L7–46, to map values→token names) |
| Component markup — how primitives compose in real use | `docs/landing/preview/Bymax Bio Landing.html` — `.btn` CTAs (e.g. L41, L54–57); `.pill-eyebrow` (L50), `.pill-success` (L159), `.pill-tag` (L287); `.card`/`.card-emph` (L115–142); `.hud` (L82–93); `.phone*` (L77–79); `.section-head` (L109–113); `.mono-counter[data-count]` (L261, L265); `.live-card` (L585); `.lime-divider` (L147); the inline SVGs (check L60/L219, lock L64, down-arrow L56, globe L38, shield/doc/trash L373–385, star/chat/message L447–457, ico-yes/ico-no L424–429) |
| Component specs + the component tokens + animation tiers + token names | `docs/landing/DESIGN.md` — § Components (Buttons L672–697, Cards L699–723, Pills & Badges L756–764, Data/Metrics L766–775, the `components:` token map in frontmatter L186–476), § Typography (eyebrow `+2.5px`, `mono-counter` 48px), § Shapes (radius scale), § Animations → **Tier-1 table** (fade-in-up, CTA pulse, counter animate, card hover lift, L848–857) + **Tier-2** (the `live-data-card pulse` row L872) |
| Phase format · gates · agents · self-update | `docs/tasks/README.md` (§ Status legend · § Specialist Agents · § Global constraints · § Self-update protocol · § Token economy) |

---

## Task index

| ID | Task | Status | Priority | Size | Depends on |
|---|---|---|---|---|---|
| 2.1 | `useReveal` hook (shared IO) + `Reveal` wrapper (fade-up + `d1/d2/d3` stagger) | ✅ Done | P0 | M | P1 |
| 2.2 | `Button` (primary/secondary/ghost + `-lg`; pulse-glow; polymorphic `<a>`/`<button>`) | ✅ Done | P0 | M | P1 |
| 2.3 | `Pill` (eyebrow/success/tag) + `Eyebrow` + `LimeDivider` | ✅ Done | P0 | S | P1 |
| 2.4 | `Section` + `Container` (max 1200px) + `SectionHead` | ✅ Done | P0 | S | P1, 2.3 |
| 2.5 | `Card` (feature + emphasized) with hover lift | ✅ Done | P0 | S | P1 |
| 2.6 | `MetricCounter` (rAF count-up, IO 0.6) + `LiveCard` (pulsing lime dot) | ✅ Done | P0 | M | P1, 2.1 |
| 2.7 | `PhoneFrame` (460:940 device frame) + `GlassHud` (frosted HUD card) | ✅ Done | P0 | M | P1 |
| 2.8 | Inline-SVG icon set (check · lock · down-arrow · globe · shield-check · doc · trash · star · chat · message · ico-yes · ico-no) | ✅ Done | P1 | M | P1 |
| 2.9 | `/dev/kitchen-sink` showcase page + phase verification (visual match · reduced-motion · gates) | ✅ Done | P0 | M | 2.1–2.8 |

> Execute in dependency order: **2.1 → (2.2, 2.3, 2.5, 2.7, 2.8 parallel-safe after P1) → 2.4 (needs 2.3) → 2.6 (needs 2.1) → 2.9 (needs all)**. One task at a time; finish the phase before starting P3.

---

## Tasks

### 2.1 — `useReveal` hook (shared IntersectionObserver) + `Reveal` wrapper

> **Status**: ✅ Done · **Priority**: P0 · **Size**: M · **Depends on**: P1 · **Agent**: `bymax-quality:architect` → review `bymax-quality:typescript-reviewer` (hook/prop types) → review `bymax-quality:code-reviewer`

#### Description

Build the **one** scroll-reveal mechanism the whole landing reuses: a `useReveal` hook wrapping a single `IntersectionObserver` (`threshold 0.12`, `rootMargin '0px 0px -8% 0px'`, **fire-once** then `unobserve`), and a `Reveal` client component that wraps arbitrary children, applies the P1 `.reveal` fade-up (`opacity 0→1` + `translateY(26px)→0`, `650ms ease-out`), and adds the `in` class when the element enters the viewport — with optional stagger via the P1 `.reveal-d1`/`.reveal-d2`/`.reveal-d3` delay classes (`80/160/240ms`). Under `prefers-reduced-motion: reduce`, content shows **statically** (opacity 1, no transform, no observation) — both because the P1 CSS already neutralizes `.reveal`, and because the hook must short-circuit (mark visible immediately, never observe). This is the exact behavior of `landing.js` L8–19, lifted into idiomatic React. `Reveal` must be able to render **any** wrapper element (default `div`) and forward `className` (merged via `cn()`) so callers can place it on grid items, section heads, HUD cards, etc.

#### Acceptance criteria

- [x] `apps/landing/src/hooks/useReveal.ts` exports a `'use client'` hook returning a `ref` (to attach to the target) and a boolean `isVisible`. It creates **one** `IntersectionObserver` with `threshold: 0.12`, `rootMargin: '0px 0px -8% 0px'`; on first intersection it sets visible **and** `unobserve`s (fire-once); it disconnects on unmount. If `IntersectionObserver` is unavailable **or** `prefers-reduced-motion: reduce` is set, it returns `isVisible: true` immediately and never observes. The hook is typed (the ref is `RefObject` of a generic element, default `HTMLElement`) — no `any`.
- [x] `apps/landing/src/components/ui/Reveal.tsx` is a `'use client'` component consuming `useReveal`. Props: `children`; optional `as` (element tag, default `'div'`); optional `delay` (`'d1' | 'd2' | 'd3'`) → maps to the P1 `reveal-d1/-d2/-d3` class; optional `className` (merged last via `cn()`); plus the wrapper element's native props (`...rest`). It renders the chosen element with class `cn('reveal', delayClass, isVisible && 'in', className)` and attaches the hook `ref`.
- [x] Behavior matches the preview: an off-screen `Reveal` starts hidden (opacity 0, translated down 26px) and animates up exactly **once** when scrolled into view (no re-trigger on scroll-away/back). `delay` staggers siblings by 80/160/240ms.
- [x] **Reduced-motion parity**: under `prefers-reduced-motion: reduce` the content is visible immediately, no transform/transition (verified via the P1 CSS reset **and** the hook returning visible without observing).
- [x] No second reveal `IntersectionObserver` exists anywhere in the codebase — every reveal goes through this hook. (`MetricCounter` in 2.6 has its **own** count observer at a different threshold — that's allowed and intentional; it must **not** reuse this reveal observer.)
- [x] JSDoc on both exports (why `0.12` / `-8%`, why fire-once, the reduced-motion contract). `Reveal` forwards `className` + native props; no `any`; SSR-safe (no observer work on the server; guards `typeof window`/`matchMedia`).
- [x] **Universal gates**: `turbo run type-check` (0 errors), `turbo run lint` (0 errors / 0 new warnings on touched files), `pnpm --filter @bymax/landing build` succeeds; the manual browser check below passes.

#### Files to create / modify

- ✚ `apps/landing/src/hooks/useReveal.ts`  *(`'use client'` — the shared reveal IO hook)*
- ✚ `apps/landing/src/components/ui/Reveal.tsx`  *(`'use client'` — the fade-up wrapper)*
- ✚ `apps/landing/src/hooks/useReveal.test.ts`  *(only if a test runner is wired by now — assert fire-once + reduced-motion short-circuit with a mocked IO; else skip + note in the Completion log)*

#### Agent prompt (EN)

```
ROLE: senior design-system / React hooks engineer on the Bymax Bio landing.
PROJECT: Bymax Bio landing. STACK: Next 16 · React 19 · TS 5.9 strict · Tailwind v4 · native CSS + IntersectionObserver/rAF (no animation libs).
CURRENT PHASE: 2 (design-system-primitives) — Task 2.1 of 9 (FIRST — every later reveal depends on this).
PRECONDITIONS: P0/P1 done. globals.css already defines `.reveal { opacity:0; transform:translateY(26px); transition:opacity 650ms ease-out, transform 650ms ease-out }`, `.reveal.in { opacity:1; transform:translateY(0) }`, `.reveal-d1{transition-delay:80ms} .reveal-d2{160ms} .reveal-d3{240ms}`, and the reduced-motion block sets `.reveal { opacity:1; transform:none; transition:none }`. cn() lives at @/lib/cn.
REQUIRED READING (only these — token economy):
  - docs/landing/preview/landing.js L8–19 — the EXACT reveal observer to port: IntersectionObserver({ threshold:0.12, rootMargin:'0px 0px -8% 0px' }); on isIntersecting → add 'in' + unobserve (fire-once); the `!reduced` / no-IO fallback adds 'in' to all immediately.
  - docs/landing/preview/landing.css L491–494 (.reveal/.reveal.in/.reveal-d1/-d2/-d3) and L497–505 (reduced-motion neutralizes .reveal). Read to confirm you DRIVE these classes, not re-declare them.
  - docs/landing/DESIGN.md L848–853 (Tier-1 "Fade-in-up on scroll" — IO triggers opacity/translateY, 600ms ease-out, stagger 80ms). The preview uses 650ms/26px — preview wins.
  - docs/tasks/README.md → Global constraints + Self-update protocol.
TASK: Build the ONE shared scroll-reveal mechanism: useReveal (single fire-once IO hook) + Reveal (client wrapper applying the P1 .reveal classes). Reduced-motion → static content, no observation.
DELIVERABLES (exact paths; small skeletons only — preview JS/CSS is the source of truth):
  1. apps/landing/src/hooks/useReveal.ts  ('use client'):
       'use client'
       import { useEffect, useRef, useState } from 'react'
       /**
        * Shared scroll-reveal: attaches a single fire-once IntersectionObserver to the
        * returned ref. threshold 0.12 + rootMargin '0px 0px -8% 0px' match the preview
        * (landing.js) so reveals trigger slightly before fully on-screen. Under
        * prefers-reduced-motion (or no IO support) returns visible immediately and never observes.
        */
       export function useReveal<T extends HTMLElement = HTMLElement>() {
         const ref = useRef<T | null>(null)
         const [isVisible, setIsVisible] = useState(false)
         useEffect(() => {
           const el = ref.current
           const reduced = typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
           if (!el || reduced || !('IntersectionObserver' in window)) { setIsVisible(true); return }
           const io = new IntersectionObserver((entries) => {
             entries.forEach((e) => { if (e.isIntersecting) { setIsVisible(true); io.unobserve(e.target) } })
           }, { threshold: 0.12, rootMargin: '0px 0px -8% 0px' })
           io.observe(el)
           return () => io.disconnect()
         }, [])
         return { ref, isVisible }
       }
  2. apps/landing/src/components/ui/Reveal.tsx  ('use client'):
       'use client'
       import { type ElementType, type HTMLAttributes } from 'react'
       import { cn } from '@/lib/cn'
       import { useReveal } from '@/hooks/useReveal'
       type RevealProps = HTMLAttributes<HTMLElement> & {
         as?: ElementType            // wrapper tag, default 'div'
         delay?: 'd1' | 'd2' | 'd3'  // → reveal-d1/-d2/-d3 stagger (80/160/240ms)
       }
       /** Fade-up-on-scroll wrapper. Adds `.in` once the element enters the viewport (via useReveal).
        *  Honors prefers-reduced-motion (content shown statically). Forwards className + native props. */
       export function Reveal({ as: Tag = 'div', delay, className, children, ...rest }: RevealProps) {
         const { ref, isVisible } = useReveal<HTMLElement>()
         const delayClass = delay ? `reveal-${delay}` : undefined
         return (
           <Tag ref={ref} className={cn('reveal', delayClass, isVisible && 'in', className)} {...rest}>
             {children}
           </Tag>
         )
       }
     (If typing `ref` against a polymorphic `as` proves noisy under strict mode, constrain `as` to the element set you actually need — div/span/section/li/header — and type accordingly. Do NOT use `any` or `@ts-*` to silence it.)
  3. (Only if a test runner is wired by now) apps/landing/src/hooks/useReveal.test.ts — with a mocked IntersectionObserver: assert (a) isVisible flips true on isIntersecting and unobserve is called once; (b) with matchMedia('(prefers-reduced-motion: reduce)') = true, isVisible is true immediately and IO is never constructed. If NO runner exists yet, skip the file and note "useReveal tests deferred to the phase that wires the runner" in the Completion log.
CONSTRAINTS:
  - This is the ONLY reveal IO in the codebase — later primitives/sections import Reveal, they do NOT new-up observers. (MetricCounter's count observer in 2.6 is a SEPARATE concern at threshold 0.6 — that's fine.)
  - 'use client' only on these two files. Tokens/CSS classes from P1 — do NOT re-declare .reveal in JS or CSS. Native APIs only.
  - SSR-safe: guard window/matchMedia/IntersectionObserver. JSDoc both exports (why 0.12/-8%, fire-once, reduced-motion). English comments. Zero suppression. < 200 lines each.
VERIFICATION:
  - turbo run type-check → 0 errors; turbo run lint → 0 errors / 0 new warnings on the touched files; pnpm --filter @bymax/landing build → succeeds.
  - Manual (use 2.9's kitchen-sink, or a temp page): wrap a tall stack of blocks in <Reveal delay="d1|d2|d3">; scroll → each fades up once, staggered, and does NOT replay on scroll-away/back. DevTools → Rendering → "Emulate prefers-reduced-motion: reduce" → blocks are shown immediately with no transform/transition.
  - Run bymax-quality:typescript-reviewer on the hook + Reveal prop types (generic ref, no any), then bymax-quality:code-reviewer; resolve every CRITICAL/HIGH before ✅.
COMPLETION PROTOCOL (README → Self-update protocol, in order): set 2.1 → ✅ + tick its criteria; update the 2.1 Task-index row; bump phase Progress (n/9) + Last updated in the header; update the P2 row in docs/plans/landing-page-plan.md (status/progress/date) + recompute Overall progress %; append a Completion-log line here. Commit ONLY if the user asks: `feat(landing): useReveal hook + Reveal wrapper (P2.1)`.
```

---

### 2.2 — `Button` (primary/secondary/ghost + `-lg`; pulse-glow; polymorphic)

> **Status**: ✅ Done · **Priority**: P0 · **Size**: M · **Depends on**: P1 · **Agent**: `bymax-quality:architect` → review `bymax-quality:typescript-reviewer` (polymorphic props) → review `bymax-quality:code-reviewer`

#### Description

Build the `Button` primitive reproducing the preview's `.btn` system exactly: a tight `6px` radius (`--radius-sm`), DM Sans 600 14px label, `11px 18px` padding, inline-flex with `8px` gap + `16px` icon sizing, and a `200ms` transition on background/border/box-shadow/transform. **Variants**: `primary` (lime fill `--color-primary`, **near-black `--color-on-primary` text — NOT white**, the `pulse-glow 4s ease-in-out infinite` animation, hover → `--color-primary-soft` + `translateY(-1px)`, active → `--color-primary-deep`); `secondary` (canvas bg, ink text, hairline border → hover surface-1 + hairline-strong); `ghost` (transparent, soft-lime text → hover surface-1 + lime). **Size**: a `-lg` modifier (`16px` label, `15px 26px` padding) for hero CTAs. The button must be **polymorphic**: the preview's CTAs are anchors (`<a class="btn btn-primary btn-lg">`), so `Button` renders an `<a>` when given an `href` and a `<button>` otherwise — typed so each branch only accepts the right props. The lime `pulse-glow` is the P1 CSS `@keyframes` (do not re-implement) and is auto-off under reduced motion via the P1 block.

#### Acceptance criteria

- [x] `apps/landing/src/components/ui/Button.tsx` exports `Button` with `variant: 'primary' | 'secondary' | 'ghost'` (default `'primary'`) and `size?: 'md' | 'lg'` (default `'md'`). Classes reproduce `.btn` + `.btn-primary`/`.btn-secondary`/`.btn-ghost` + `.btn-lg` from `landing.css` L107–123 **exactly** (radius `sm`, the paddings, the hover/active states, the `200ms` transition, `8px` gap, `16px` SVG sizing).
- [x] `primary` carries `animation: pulse-glow 4s ease-in-out infinite` (the P1 keyframe) and uses **`--color-on-primary` (near-black) text on lime**, never white. Hover lifts `-1px` + shifts to `primary-soft`; active → `primary-deep`.
- [x] **Polymorphic rendering**: with `href` (and optional `target`/`rel`) it renders an `<a>` accepting `AnchorHTMLAttributes`; without `href` it renders a `<button>` accepting `ButtonHTMLAttributes` (incl. `type`, default `'button'`). The discriminated props are typed so `onClick`/`disabled` (button-only) and `href`/`target` (anchor-only) cannot be mixed incorrectly — **no `any`**, no casting around the union. (Document the chosen mechanism; P3 Nav/Hero call `<Button variant="primary" href="#precos">`.)
- [x] `className` is forwarded + merged via `cn()` (so a caller can add `w-full justify-center` like the pricing CTAs do — preview `.price-card .btn`), and the remaining native props are spread onto the rendered element. Children render between an optional leading/trailing slot (icons are passed as children per the preview, e.g. `Ver o app <DownArrowIcon/>`).
- [x] Focus ring is visible + token-based (the P1 focus styles / `outline` — near-lime). Disabled `<button>` is visually + functionally disabled (button branch only).
- [x] **Reduced-motion**: the `pulse-glow` stops under `prefers-reduced-motion: reduce` (verify the P1 block covers `.btn-primary` — do **not** add a media query inside the component).
- [x] **Pixel/effect parity with the preview** for all three variants × both sizes (fill, text color, radius, paddings, hover/active, pulse), at default + hover + focus.
- [x] **Universal gates** (type-check 0 · lint 0/0 on `Button.tsx` · build succeeds) + the manual check below.

#### Files to create / modify

- ✚ `apps/landing/src/components/ui/Button.tsx`

#### Agent prompt (EN)

```
ROLE: senior design-system / React-component engineer on the Bymax Bio landing.
PROJECT: Bymax Bio landing. STACK: Next 16 · React 19 · TS 5.9 strict · Tailwind v4 · native CSS + IntersectionObserver/rAF (no animation libs).
CURRENT PHASE: 2 (design-system-primitives) — Task 2.2 of 9 (parallel-safe after P1).
PRECONDITIONS: P0/P1 done. globals.css has the @theme tokens (primary/primary-soft/primary-deep/on-primary, canvas, ink, hairline/-strong, radius-sm, the lime alpha scale) + the `@keyframes pulse-glow` + the reduced-motion block that already sets `.btn-primary { animation:none }`. cn() at @/lib/cn.
REQUIRED READING (only these — token economy):
  - docs/landing/preview/landing.css L107–127 — the EXACT .btn base + .btn-primary (incl. `animation: pulse-glow 4s ease-in-out infinite`, hover→primary-soft+translateY(-1px), active→primary-deep), .btn-lg (16px / 15px 26px), .btn-secondary, .btn-ghost, and the @keyframes pulse-glow. Reproduce values 1:1.
  - docs/landing/preview/Bymax Bio Landing.html L41, L54–57, L508 (CTAs are <a class="btn …"> — proves Button must render as an anchor; note `Ver o app <svg…/>` = icon-as-children), L446 (.price-card .btn is full-width via the section CSS — proves className must be forwardable).
  - docs/landing/DESIGN.md L672–697 (button-primary/-lg/-secondary/-ghost specs: on-primary near-black NOT white; 6px radius; the optional 4s pulse) + L848–856 (Tier-1 "Lime CTA pulse" + "Card hover lift" reference).
  - docs/tasks/README.md → Global constraints + Self-update protocol.
TASK: Build a polymorphic, token-driven Button (primary/secondary/ghost × md/lg) pixel-faithful to the preview .btn system, with CSS pulse-glow on primary and near-black-on-lime text.
DELIVERABLES (one file — apps/landing/src/components/ui/Button.tsx; small skeleton only):
  - Variant/size → className maps reproducing landing.css L107–123. Base (always): inline-flex items-center gap-sm font-body text-sm font-semibold leading-tight px-[18px] py-[11px] rounded-sm border border-transparent + the 200ms transition + whitespace-nowrap + `[&_svg]:size-4` (16px). Then:
      primary:   bg-primary text-on-primary [animation:pulse-glow_4s_ease-in-out_infinite] hover:bg-primary-soft hover:-translate-y-px active:bg-primary-deep
      secondary: bg-canvas text-ink border-hairline hover:bg-surface-1 hover:border-hairline-strong
      ghost:     bg-transparent text-primary-soft hover:bg-surface-1 hover:text-primary
      lg:        text-base px-[26px] py-[15px]
    (Use the @theme utilities — bg-primary/text-on-primary/etc. If a utility for a token doesn't exist, use var(--…) in an arbitrary value; NEVER inline a hex.)
  - Polymorphism — choose ONE clean, fully-typed mechanism and document it. Recommended discriminated union:
      type Base = { variant?: 'primary'|'secondary'|'ghost'; size?: 'md'|'lg'; className?: string; children?: React.ReactNode }
      type AsButton = Base & Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, keyof Base> & { href?: undefined }
      type AsAnchor = Base & Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, keyof Base> & { href: string }
      export function Button(props: AsButton | AsAnchor) { … if ('href' in props && props.href != null) render <a> else render <button type={type ?? 'button'}> … }
    Merge classes with cn(base, variantClass, size==='lg' && lgClass, className). Spread the rest of the native props onto the element. Default <button type="button">. Keep the visible focus ring (token outline) — do not remove it.
  - JSDoc the export (variants, the polymorphic <a>/<button> rule, that pulse-glow is CSS + auto-off under reduced motion, near-black-on-lime rationale).
CONSTRAINTS:
  - Server Component (NO 'use client') — it's pure presentational; pulse-glow is CSS. Tokens only, no inline hex (the single rgba(163,255,60,0) zero-alpha inside pulse-glow lives in P1 CSS, not here). Reuse cn(). Icons come as children (P2 icon set in 2.8). aria: nothing icon-only here (label text present); keep focus ring. English comments + JSDoc. < 200 lines. Zero suppression — solve the union typing properly, no `as any`/@ts-*.
VERIFICATION:
  - turbo run type-check → 0 errors (the discriminated union must reject mixing href with button-only props at compile time — sanity-check by trying `<Button href="x" type="submit">` should error, but DON'T leave that in code); turbo run lint → 0/0 on Button.tsx; pnpm --filter @bymax/landing build → succeeds.
  - Manual (kitchen-sink in 2.9, or temp page): render all three variants × md/lg, plus an anchor (`href="#"`) and a real button. Compare to docs/landing/preview/ — lime primary pulses, hover lifts + softens, active deepens, secondary shows hairline→hairline-strong on hover, ghost shows soft-lime→lime, -lg is bigger. Text on the lime button is near-black, not white. Tab to a button → visible focus ring. Toggle reduced-motion → pulse stops.
  - Run bymax-quality:typescript-reviewer on the polymorphic prop types (no any, correct union narrowing), then bymax-quality:code-reviewer; resolve CRITICAL/HIGH before ✅.
COMPLETION PROTOCOL: README Self-update protocol (2.2 → ✅ + criteria; Task-index row; phase Progress n/9 + date; P2 roadmap row + Overall %; Completion-log line). Commit only if asked: `feat(landing): Button primitive — variants + pulse-glow (P2.2)`.
```

---

### 2.3 — `Pill` (eyebrow/success/tag) + `Eyebrow` + `LimeDivider`

> **Status**: ✅ Done · **Priority**: P0 · **Size**: S · **Depends on**: P1 · **Agent**: `bymax-quality:architect` → review `bymax-quality:code-reviewer`

#### Description

Three small, related presentational primitives. **`Pill`** reproduces the preview's `.pill` system: base inline-flex pill (`radius-pill`, `5px 12px`, 12px/500), with `variant: 'eyebrow' | 'success' | 'tag'` — `eyebrow` (surface-1 bg, soft-lime text, hairline border, **mono uppercase +2px tracking**, `6px 14px`), `success` (success-tinted bg `rgba(39,166,68,0.13)`, success text + border `rgba(39,166,68,0.5)`, and the leading **6px success dot** with glow via `::before`), `tag` (canvas bg, body text, hairline border, `6px 14px`). **`Eyebrow`** is the standalone mono uppercase label used above section headlines (`.eyebrow`: `--font-mono`, 13px/500, **+2.5px tracking**, uppercase, soft-lime) — distinct from the pill-wrapped eyebrow (the pill is a bordered chip; `Eyebrow` is bare text, used by `SectionHead` in 2.4). **`LimeDivider`** reproduces `.lime-divider` (a `1px` high lime band with the `0 0 24px rgba(163,255,60,0.3)` glow) — the brand's only chromatic divider; it is decorative (`aria-hidden`). All three forward `className` (via `cn()`) + native props.

#### Acceptance criteria

- [x] `apps/landing/src/components/ui/Pill.tsx` exports `Pill` with `variant: 'eyebrow' | 'success' | 'tag'` (no default, or default `'tag'` — document the choice). Base + each variant reproduce `.pill`/`.pill-eyebrow`/`.pill-success`/`.pill-tag` from `landing.css` L129–148 exactly (radius-pill, paddings, the success tint colors, the eyebrow mono+uppercase+tracking). The `success` variant renders the **leading 6px lime-glow dot** (the `::before` — reproduce as a real element or a `::before` utility; the preview uses success-colored dot with `box-shadow` glow).
- [x] `apps/landing/src/components/ui/Eyebrow.tsx` exports `Eyebrow` — a bare mono-uppercase label (`.eyebrow`: `font-mono`, 13px, weight 500, `tracking-[2.5px]`, `uppercase`, `text-primary-soft`). It accepts `as?` (default `'span'`), `className`, children, native props. (Used by `SectionHead` in 2.4; also usable inline.)
- [x] `apps/landing/src/components/ui/LimeDivider.tsx` exports `LimeDivider` — `<div className={cn('lime-divider', className)} aria-hidden="true" />` reproducing `.lime-divider` (1px height, `bg-primary`, the lime glow shadow `0 0 24px var(--color-lime-a30)`). It's typically wrapped by callers in a `Container` (the preview does `<div class="container"><div class="lime-divider reveal"></div></div>`) — the primitive itself is just the band; document that callers add the container + optional `Reveal`.
- [x] All three are **Server Components**, forward `className` (merged via `cn()`), and spread native props. JSDoc on each export. No `any`. Tokens only (success tint rgbas: prefer the P1 success-tint tokens if they exist; else reproduce `rgba(39,166,68,0.13)`/`0.5` verbatim with a comment — they're semantic, not lime).
- [x] **Pixel/effect parity with the preview**: eyebrow pill (bordered mono chip), success pill (tint + glowing dot + "No pico"-style use), tag pill (hairline chip), bare `Eyebrow` (the tracked mono label over headlines), and the glowing lime divider band.
- [x] **Universal gates** (type-check 0 · lint 0/0 · build succeeds) + the manual check below.

#### Files to create / modify

- ✚ `apps/landing/src/components/ui/Pill.tsx`
- ✚ `apps/landing/src/components/ui/Eyebrow.tsx`
- ✚ `apps/landing/src/components/ui/LimeDivider.tsx`

#### Agent prompt (EN)

```
ROLE: senior design-system / React-component engineer on the Bymax Bio landing.
PROJECT: Bymax Bio landing. STACK: Next 16 · React 19 · TS 5.9 strict · Tailwind v4 · native CSS + IntersectionObserver/rAF (no animation libs).
CURRENT PHASE: 2 (design-system-primitives) — Task 2.3 of 9 (parallel-safe after P1; 2.4 depends on this).
PRECONDITIONS: P0/P1 done. globals.css has @theme tokens (primary-soft, success, hairline, surface-1, canvas, body, radius-pill, the lime alpha scale incl. --color-lime-a30 for the divider glow) + the .eyebrow type utility values (font-mono/13px/2.5px/uppercase). cn() at @/lib/cn.
REQUIRED READING (only these):
  - docs/landing/preview/landing.css L129–148 (.pill base, .pill-eyebrow [mono+uppercase+2px tracking, 6px 14px], .pill-success [tint bg rgba(39,166,68,0.13), text success, border rgba(39,166,68,0.5)] + ::before [6px success dot + box-shadow glow], .pill-tag), L79 (.eyebrow: font-mono 13px/500, letter-spacing 2.5px, uppercase, color primary-soft), L190–191 (.lime-divider: height 1px, background primary, box-shadow 0 0 24px rgba(163,255,60,0.3)).
  - docs/landing/preview/Bymax Bio Landing.html L50 (.pill-eyebrow hero tag), L159 (.pill.pill-success "No pico"), L287 (.pill.pill-tag "Bymax Bio registra…"), L109–113 (.section-head uses a bare <span class="eyebrow">), L147 (<div class="container"><div class="lime-divider reveal"></div></div>).
  - docs/landing/DESIGN.md L756–764 (pill-success + pill-eyebrow specs), L838 (lime-divider-band intent: 2–3 per page max, only chromatic divider).
TASK: Build Pill (eyebrow/success/tag) + standalone Eyebrow (bare tracked mono label) + LimeDivider (glowing 1px lime band), all Server Components, pixel-faithful, token-driven, className-forwarding.
DELIVERABLES (three files; skeletons only):
  1. apps/landing/src/components/ui/Pill.tsx:
       type PillProps = HTMLAttributes<HTMLSpanElement> & { variant?: 'eyebrow'|'success'|'tag' }
       base: inline-flex items-center gap-sm rounded-pill px-3 py-[5px] text-xs font-medium leading-snug
       eyebrow: bg-surface-1 text-primary-soft border border-hairline font-mono tracking-[2px] uppercase px-[14px] py-[6px]
       success: bg-[rgba(39,166,68,0.13)] text-success border border-[rgba(39,166,68,0.5)]  + a leading 6px success dot with glow
                (render the dot as a <span aria-hidden className="size-1.5 rounded-full bg-success shadow-[0_0_8px_var(--color-success)]"/> OR a before: utility — match the preview's ::before)
       tag: bg-canvas text-body border border-hairline px-[14px] py-[6px]
       export function Pill({ variant='tag', className, children, ...rest }) { return <span className={cn(base, variants[variant], className)} {...rest}>{dotIfSuccess}{children}</span> }
  2. apps/landing/src/components/ui/Eyebrow.tsx:
       type EyebrowProps = HTMLAttributes<HTMLElement> & { as?: ElementType }
       /** Bare mono-uppercase eyebrow label (DESIGN.md +2.5px tracking) used above section headlines. */
       export function Eyebrow({ as: Tag='span', className, ...rest }) { return <Tag className={cn('font-mono text-[13px] font-medium uppercase tracking-[2.5px] text-primary-soft', className)} {...rest} /> }
       (You MAY instead reference a P1 `.eyebrow` class if P1 exposed one as a component-layer utility — but prefer composing tokens here so the primitive is self-contained.)
  3. apps/landing/src/components/ui/LimeDivider.tsx:
       /** The brand's only chromatic divider — a 1px lime band with a soft glow. Decorative (aria-hidden).
        *  Callers wrap it in a Container (+ optional Reveal), e.g. <Container><Reveal><LimeDivider/></Reveal></Container>. */
       export function LimeDivider({ className, ...rest }: HTMLAttributes<HTMLDivElement>) {
         return <div aria-hidden className={cn('h-px bg-primary shadow-[0_0_24px_var(--color-lime-a30)]', className)} {...rest} />
       }
CONSTRAINTS: All three Server Components. Tokens only (the success-tint rgbas are semantic — reproduce verbatim with a comment if no P1 token exists; use var(--color-lime-a30) for the divider glow). Forward className via cn() + spread native props. aria-hidden on the divider + the success dot. English comments + JSDoc. Each file < 120 lines. Zero suppression.
VERIFICATION:
  - turbo run type-check 0 · turbo run lint 0/0 on the 3 files · pnpm --filter @bymax/landing build succeeds.
  - Manual (kitchen-sink/temp page): render <Pill variant="eyebrow">GLP-1 · Peptídeos · TRT · Vitaminas</Pill>, <Pill variant="success">No pico</Pill> (glowing dot), <Pill variant="tag">Bymax Bio registra, não prescreve.</Pill>, a bare <Eyebrow>Inteligência farmacocinética</Eyebrow>, and a <LimeDivider/>. Compare to docs/landing/preview/ — borders, tints, the success dot glow, the tracked mono, and the glowing lime band all match.
  - Run bymax-quality:code-reviewer; resolve CRITICAL/HIGH before ✅.
COMPLETION PROTOCOL: README Self-update protocol (2.3 → ✅ + criteria; index row; Progress n/9 + date; P2 roadmap row + Overall %; Completion-log line). Commit only if asked: `feat(landing): Pill + Eyebrow + LimeDivider primitives (P2.3)`.
```

---

### 2.4 — `Section` + `Container` (max 1200px) + `SectionHead`

> **Status**: ✅ Done · **Priority**: P0 · **Size**: S · **Depends on**: P1, 2.3 · **Agent**: `bymax-quality:architect` → review `bymax-quality:code-reviewer`

#### Description

The layout scaffolding every section composes inside. **`Container`** reproduces `.container` (`max-width: var(--container)` = **1200px**, centered, `0 48px` horizontal gutters → `0 16px` at ≤768px). **`Section`** reproduces `.section` (vertical padding `96px 0` → `64px 0` at ≤900px, `position: relative`) and renders a semantic `<section>` (accepts `id` for anchors + `aria-label`/`aria-labelledby`). **`SectionHead`** reproduces `.section-head` (max-width 720px, `48px` bottom margin) composing a bare `Eyebrow` (from 2.3) + an Instrument-Serif **display headline** (`display-lg` scale: `clamp(34px,4.6vw,56px)`, the negative tracking, `text-wrap: balance`) + an optional `body-lg` lead paragraph — with an optional **center** mode (`.center`: `text-align: center` + `margin: 0 auto`). `SectionHead` is the exact pattern the preview repeats above every band (eyebrow → display-lg → body-lg, sometimes centered) — encapsulate it so sections don't re-spell it.

#### Acceptance criteria

- [x] `apps/landing/src/components/ui/Container.tsx` exports `Container` reproducing `.container` (`max-w-[var(--container)]` = 1200px, `mx-auto`, `px-3xl` → `px-lg` at ≤768px). Polymorphic `as?` (default `'div'`); forwards `className` via `cn()` + native props.
- [x] `apps/landing/src/components/ui/Section.tsx` exports `Section` rendering `<section className={cn('section', className)}>` (or token-equivalent: `relative py-5xl` → `max-[900px]:py-4xl`) — accepts `id`, `aria-label`/`aria-labelledby`, `className`, children, native props. (It does **not** auto-include a `Container` — sections add their own, matching the preview where `<section class="section"><div class="container">…`.)
- [x] `apps/landing/src/components/ui/SectionHead.tsx` exports `SectionHead` with props: `eyebrow` (string/ReactNode), `title` (ReactNode — the display headline), optional `body` (ReactNode lead), optional `center?: boolean`, `className`, native props. It renders `.section-head` (`max-w-[720px] mb-3xl`; `center` → `text-center mx-auto`), the `eyebrow` via the 2.3 `Eyebrow` (block, `mb-lg`), the `title` as a `display-lg` Instrument-Serif `<h2>` (`mb-lg`), and the optional `body` as `body-lg`. Reproduces `landing.css` L96–100 exactly.
- [x] Headline uses **Instrument Serif** (`font-display`) at the `display-lg` scale with the negative tracking + `text-wrap: balance` (matches the P1 `.display-lg` utility — reuse it if P1 exposes the class, else compose tokens).
- [x] All three are **Server Components**, forward `className` + native props, JSDoc'd, no `any`, tokens only.
- [x] **Pixel/effect parity with the preview**: container width + gutters (and the ≤768px gutter shrink), section vertical rhythm (and the ≤900px shrink), and the eyebrow→display-lg→body-lg head block both left-aligned and centered (compare to the `#recursos` head [left] and the `#privacidade`/`#precos` heads [centered]).
- [x] **Universal gates** (type-check 0 · lint 0/0 · build succeeds) + the manual check below.

#### Files to create / modify

- ✚ `apps/landing/src/components/ui/Container.tsx`
- ✚ `apps/landing/src/components/ui/Section.tsx`
- ✚ `apps/landing/src/components/ui/SectionHead.tsx`

#### Agent prompt (EN)

```
ROLE: senior design-system / layout engineer on the Bymax Bio landing.
PROJECT: Bymax Bio landing. STACK: Next 16 · React 19 · TS 5.9 strict · Tailwind v4 · native CSS + IntersectionObserver/rAF (no animation libs).
CURRENT PHASE: 2 (design-system-primitives) — Task 2.4 of 9 (depends on 2.3 Eyebrow).
PRECONDITIONS: P0/P1 + 2.3 done. globals.css has --container:1200px, the --space-* scale (px-3xl=48, px-lg=16, py-5xl=96, py-4xl=64), the .display-lg/.body-lg/.eyebrow type utilities, and the @theme tokens. Eyebrow primitive exists at @/components/ui/Eyebrow. cn() at @/lib/cn.
REQUIRED READING (only these):
  - docs/landing/preview/landing.css L91–100 (.container [max-width var(--container), margin 0 auto, padding 0 var(--space-3xl)], .section [padding var(--space-5xl) 0, position relative], the @media(max-width:900px){.section padding 4xl} + @media(max-width:768px){.container padding 0 lg}, .section-head [max-width 720px, margin-bottom 3xl], .section-head .eyebrow{display block, mb lg}, .section-head .display-lg{mb lg}, .center{text-align center}, .center.section-head{margin-left/right auto}) and L68–71 (.display-lg/.display-md scale + tracking + text-wrap balance), L45 (--container) , L75 (.body-lg).
  - docs/landing/preview/Bymax Bio Landing.html L107–113 (left-aligned section-head: eyebrow + display-lg + body-lg), L366–370 + L480–484 (centered section-head: .section-head.center).
  - docs/landing/DESIGN.md L617–631 (Grid & Container — note DESIGN says 1280; the PREVIEW/landing.css uses 1200 → preview wins) + L834–836 (section-band intent).
TASK: Build Container (max 1200px) + Section (vertical band) + SectionHead (eyebrow + display-lg + optional body-lg, optional center), Server Components, pixel-faithful, reusing the 2.3 Eyebrow.
DELIVERABLES (three files; skeletons only):
  1. Container.tsx: type ContainerProps = HTMLAttributes<HTMLElement> & { as?: ElementType }
     export function Container({ as:Tag='div', className, ...rest }) { return <Tag className={cn('mx-auto w-full max-w-[var(--container)] px-3xl max-[768px]:px-lg', className)} {...rest} /> }
     (Prefer reusing the P1 `.container` class if it's available as a component-layer utility; otherwise compose tokens as above — keep it equivalent to landing.css.)
  2. Section.tsx: export function Section({ className, children, ...rest }: HTMLAttributes<HTMLElement>) { return <section className={cn('relative py-5xl max-[900px]:py-4xl', className)} {...rest}>{children}</section> } (forwards id/aria-* via ...rest).
  3. SectionHead.tsx:
       type SectionHeadProps = HTMLAttributes<HTMLDivElement> & { eyebrow: React.ReactNode; title: React.ReactNode; body?: React.ReactNode; center?: boolean }
       /** Eyebrow → display-lg headline → optional body-lg lead. Matches .section-head; `center` centers + auto-margins. */
       export function SectionHead({ eyebrow, title, body, center=false, className, ...rest }) {
         return (
           <div className={cn('mb-3xl max-w-[720px]', center && 'mx-auto text-center', className)} {...rest}>
             <Eyebrow className="mb-lg block">{eyebrow}</Eyebrow>
             <h2 className="mb-lg font-display text-[clamp(34px,4.6vw,56px)] leading-[1.12] tracking-[-0.025em] text-ink text-balance">{title}</h2>
             {body && <p className="font-body text-[18px] leading-[1.55] text-body">{body}</p>}
           </div>
         )
       }
     (If P1 exposes `.display-lg` / `.body-lg` as classes, use them on the <h2>/<p> instead of re-spelling the clamp — match the preview either way.)
CONSTRAINTS: All Server Components. Reuse the 2.3 Eyebrow inside SectionHead. Tokens only — no inline hex. Forward className via cn() + spread native props (Section must accept id + aria-*). The headline is Instrument Serif (font-display) display-lg with text-balance. English comments + JSDoc. Each file < 120 lines. Zero suppression.
VERIFICATION:
  - turbo run type-check 0 · lint 0/0 on the 3 files · build succeeds.
  - Manual (kitchen-sink/temp page): render <Section id="demo"><Container><SectionHead eyebrow="Por que um tracker de verdade" title="Gerenciar um protocolo é mais difícil do que parece." body="Caneta, peptídeo, hormônio ou vitamina — a parte difícil nunca é a aplicação. É tudo o que acontece em volta dela." /></Container></Section> and a centered variant. Compare to docs/landing/preview/ (#recursos left head, #privacidade centered head): container caps at 1200px with 48px gutters (16px ≤768px), section padding 96/64px, headline in Instrument Serif display-lg, eyebrow tracked mono, centered mode centers.
  - Run bymax-quality:code-reviewer; resolve CRITICAL/HIGH before ✅.
COMPLETION PROTOCOL: README Self-update protocol (2.4 → ✅ + criteria; index row; Progress n/9 + date; P2 roadmap row + Overall %; Completion-log line). Commit only if asked: `feat(landing): Section + Container + SectionHead primitives (P2.4)`.
```

---

### 2.5 — `Card` (feature + emphasized) with hover lift

> **Status**: ✅ Done · **Priority**: P0 · **Size**: S · **Depends on**: P1 · **Agent**: `bymax-quality:architect` → review `bymax-quality:code-reviewer`

#### Description

Build the `Card` primitive reproducing the preview's `.card` system: surface-1 background, 1px hairline border, `radius-lg` (12px), `--space-xl` (24px) padding, and the **hover lift** — `transform: translateY(-3px)` + border → `hairline-strong` over `220ms ease` (Tier-1 "Card hover lift"). A `variant: 'feature' | 'emphasized'` where `emphasized` (`.card-emph`) lifts to surface-2 + a **lime-faint border** (`--color-primary-faint`) for the highlighted/bridge card. The card is a flexible container (it forwards children) — the preview's cards hold an optional mono lime `.card-num` (e.g. "01"), a `.card-title`, and a `body-sm` paragraph, or arbitrary content (the emphasized "bridge" card centers an italic line). Keep `Card` **headless about its content** (just the surface + border + hover + padding) so sections fill it; optionally expose tiny `CardTitle`/`CardNum` helpers **only if** they reduce repetition (your call — but don't over-engineer; sections can also just use the `.card-title`/type utilities directly).

#### Acceptance criteria

- [x] `apps/landing/src/components/ui/Card.tsx` exports `Card` with `variant?: 'feature' | 'emphasized'` (default `'feature'`). Reproduces `.card` (`bg-surface-1 border border-hairline rounded-lg p-xl` + the `220ms` transition on border/transform/background) and the hover (`hover:-translate-y-[3px] hover:border-hairline-strong`) from `landing.css` L163–170 exactly.
- [x] `emphasized` reproduces `.card-emph`: `bg-surface-2` + `border-primary-faint` (the lime-faint border) — otherwise identical surface/padding/radius. (The preview uses `2px` for emphasized borders per DESIGN.md, but `landing.css` `.card-emph` keeps `1px border` with `--color-primary-faint` — **follow `landing.css`**: keep the same 1px border, just recolor to lime-faint. Note the DESIGN.md-vs-CSS difference in a comment.)
- [x] `Card` forwards `className` (via `cn()`) + native props, renders children as-is, and is a **Server Component** (hover is CSS). It does **not** hardcode content structure (no forced title/num) — sections compose inside it.
- [x] (Optional) If you add `CardTitle`/`CardNum` helpers, they reproduce `.card-title` (DM Sans 600 22px, `-0.3px`) and `.card-num` (mono 12px, `2px` tracking, lime, `mb-lg`, block) — typed + JSDoc'd. If you don't, document that sections use the type utilities directly. **Do not** add helpers that aren't used by the preview's card patterns.
- [x] **Reduced-motion**: the hover-lift transform is fine to keep (hover is user-intent, not autoplay) — but ensure nothing here re-introduces an autoplaying animation; the card has none. (No media query needed.)
- [x] **Pixel/effect parity with the preview**: a default feature card (surface-1 + hairline, lifts + brightens border on hover) and an emphasized card (surface-2 + lime-faint border), matching the `#recursos` problem grid (5 feature + 1 `.card-emph` bridge) and the privacy/early-access cards.
- [x] **Universal gates** (type-check 0 · lint 0/0 · build succeeds) + the manual check below.

#### Files to create / modify

- ✚ `apps/landing/src/components/ui/Card.tsx`  *(+ optional `CardTitle`/`CardNum` exports in the same file, only if used)*

#### Agent prompt (EN)

```
ROLE: senior design-system / React-component engineer on the Bymax Bio landing.
PROJECT: Bymax Bio landing. STACK: Next 16 · React 19 · TS 5.9 strict · Tailwind v4 · native CSS + IntersectionObserver/rAF (no animation libs).
CURRENT PHASE: 2 (design-system-primitives) — Task 2.5 of 9 (parallel-safe after P1).
PRECONDITIONS: P0/P1 done. globals.css has @theme tokens (surface-1, surface-2, hairline, hairline-strong, primary-faint, radius-lg, --space-xl, primary) + the .card-title type utility values + the lime alpha scale. cn() at @/lib/cn.
REQUIRED READING (only these):
  - docs/landing/preview/landing.css L163–182 (.card [bg surface-1, border 1px hairline, radius-lg, padding space-xl, transition border/transform/background 220ms], .card:hover [border hairline-strong, translateY(-3px)], .card-emph [bg surface-2, border 1px primary-faint], .card-num [mono 12px, 2px tracking, primary, mb lg, block], .card .card-title{mb sm}, .card-icon — note the icon-box is a separate optional element, not required by Card itself).
  - docs/landing/preview/Bymax Bio Landing.html L115–142 (the 6-card problem grid: 5 feature cards [.card with .card-num + .card-title + body-sm] + 1 .card.card-emph bridge centering an italic .problem-bridge), L372–386 (privacy cards with a .card-icon), L446–460 (early-access cards).
  - docs/landing/DESIGN.md L699–723 (card-feature/-emphasized specs — DESIGN says emphasized border is 2px primary-faint; landing.css uses 1px → FOLLOW landing.css, note the diff) + L854–856 (Tier-1 card hover lift: translateY(-2px) + border→hairline-strong; preview uses -3px/220ms → preview wins).
TASK: Build a headless-ish Card (feature/emphasized) with the preview's hover-lift, token-driven, className-forwarding, Server Component. Only add CardTitle/CardNum helpers if they remove real repetition.
DELIVERABLES (one file — apps/landing/src/components/ui/Card.tsx; skeleton only):
  type CardProps = HTMLAttributes<HTMLDivElement> & { variant?: 'feature'|'emphasized' }
  const base = 'rounded-lg border p-xl transition-[border-color,transform,background] duration-[220ms] ease-[ease] hover:-translate-y-[3px] hover:border-hairline-strong'
  const variants = { feature: 'bg-surface-1 border-hairline', emphasized: 'bg-surface-2 border-primary-faint' }
  /** Surface-1 hairline card with a hover lift. `emphasized` → surface-2 + lime-faint border (the highlighted/bridge card).
   *  Headless about content — sections compose .card-num / .card-title / body inside. (landing.css L163–182.) */
  export function Card({ variant='feature', className, children, ...rest }: CardProps) {
    return <div className={cn(base, variants[variant], className)} {...rest}>{children}</div>
  }
  // Optional, ONLY if used by section patterns:
  // export function CardNum(...) → <span className={cn('mb-lg block font-mono text-xs tracking-[2px] text-primary', className)} …/>
  // export function CardTitle(...) → <h3 className={cn('font-body text-[22px] font-semibold tracking-[-0.3px] text-ink', className)} …/>
  (Match landing.css exactly. The .card-emph border stays 1px — just lime-faint colored. Do NOT bump it to 2px even though DESIGN.md says so; note the divergence in a comment.)
CONSTRAINTS: Server Component (hover is CSS). Tokens only — no inline hex. Forward className via cn() + spread native props. Keep Card content-agnostic. English comments + JSDoc (note the DESIGN-vs-CSS border-width divergence). < 150 lines. Zero suppression.
VERIFICATION:
  - turbo run type-check 0 · lint 0/0 on Card.tsx · build succeeds.
  - Manual (kitchen-sink/temp page): render a feature Card (with a lime mono "01" + a title + a body-sm line) and an emphasized Card (centered italic line). Hover → both lift -3px + border brightens; emphasized shows surface-2 + lime-faint border at rest. Compare to docs/landing/preview/ #recursos grid (5 + bridge) — surfaces, borders, radius, padding, hover all match.
  - Run bymax-quality:code-reviewer; resolve CRITICAL/HIGH before ✅.
COMPLETION PROTOCOL: README Self-update protocol (2.5 → ✅ + criteria; index row; Progress n/9 + date; P2 roadmap row + Overall %; Completion-log line). Commit only if asked: `feat(landing): Card primitive — feature + emphasized + hover lift (P2.5)`.
```

---

### 2.6 — `MetricCounter` (rAF count-up, IO 0.6) + `LiveCard` (pulsing lime dot)

> **Status**: ✅ Done · **Priority**: P0 · **Size**: M · **Depends on**: P1, 2.1 · **Agent**: `bymax-quality:architect` → review `bymax-quality:typescript-reviewer` (count math + prop types) → review `bymax-quality:code-reviewer`

#### Description

Two data primitives. **`MetricCounter`** is a `'use client'` component reproducing the preview's count-up (`landing.js` L49–74): it renders a big JetBrains-Mono number (`.mono-counter`: `clamp(38px,5vw,52px)`, 500, `-1px`, `ink-strong`) that animates from `0` to a target when scrolled into view. It accepts `value` (number) + `decimals?` + `suffix?` + `prefix?` (mirroring the preview's `data-count`/`data-decimals`/`data-suffix`/`data-prefix`). The animation runs over **1500ms** via `requestAnimationFrame` with the **cubic ease-out** `1 - (1 - p)³` (exactly the preview's `eased`), formatting `(value*eased).toFixed(decimals)` with the prefix/suffix each frame, and snapping to the exact final value on completion. It triggers via its **own** `IntersectionObserver` at **`threshold 0.6`** (the count-specific threshold — distinct from `useReveal`'s 0.12), **fires once**, then unobserves. Under `prefers-reduced-motion: reduce` it renders the final formatted value immediately (no rAF) — exactly `landing.js` L55. **`LiveCard`** is a Server Component reproducing `.live-card` (surface-2 pill, hairline border, `radius-pill`, `8px 15px`, 13px/500 ink) with a **leading 7px lime dot** that pulses via the P1 `@keyframes live-pulse` (`opacity 0.45↔1`, 2s) — used for "Em pré-lançamento". The dot animation is the P1 keyframe (auto-off under reduced motion via the P1 block).

#### Acceptance criteria

- [x] `apps/landing/src/components/ui/MetricCounter.tsx` is a `'use client'` component. Props (typed, no `any`): `value: number`, `decimals?: number` (default 0), `suffix?: string`, `prefix?: string`, plus `className` + native span props. Renders a `.mono-counter`-styled element (`font-mono`, `clamp(38px,5vw,52px)`, `font-medium`, `tracking-[-1px]`, `text-ink-strong`, `leading-none`, `block`).
- [x] Count-up reproduces `landing.js` L49–74 **exactly**: `1500ms`, `eased = 1 - Math.pow(1 - p, 3)`, per-frame text `prefix + (value*eased).toFixed(decimals) + suffix`, final snap to `prefix + value.toFixed(decimals) + suffix`. Uses `requestAnimationFrame` (cancels on unmount).
- [x] Trigger: its **own** `IntersectionObserver` at `threshold: 0.6`, fire-once → animate → `unobserve`/disconnect. This observer is **separate** from `useReveal` (do not reuse the reveal hook here — different threshold + different payload). (If you extract a tiny shared "fire-once in-view" helper that takes a threshold, that's acceptable — but `useReveal` stays at 0.12 for reveals; the counter uses 0.6.)
- [x] **Reduced-motion**: under `prefers-reduced-motion: reduce` (or no IO / no rAF), the final formatted value renders immediately with no animation (matches `landing.js` L55 + the no-IO fallback L72–73).
- [x] `apps/landing/src/components/ui/LiveCard.tsx` is a **Server Component** reproducing `.live-card` (L150–161): `inline-flex items-center gap-sm bg-surface-2 border border-hairline rounded-pill px-[15px] py-2 text-[13px] font-medium text-ink` + a **leading 7px lime dot** (`size-[7px] rounded-full bg-primary shadow-[0_0_8px_var(--color-primary)]`) animated with `live-pulse 2s ease-in-out infinite` (the P1 keyframe). Forwards `className` + children + native props.
- [x] Both forward `className` via `cn()`; JSDoc on each export (the count math + the IO-0.6 + reduced-motion contract for the counter; the live-pulse dot for LiveCard). No `any`.
- [x] **Pixel/effect parity with the preview**: the counter counts `0→86%` / `0→78 dias` style on scroll-in (once), eased; the live card shows the pulsing lime dot pill ("Em pré-lançamento"). Both neutralize under reduced motion (counter snaps to final; dot stops pulsing).
- [x] **Universal gates** (type-check 0 · lint 0/0 · build succeeds) + the manual check below. (A unit test for the easing/format math via `bymax-quality:tester` is encouraged if the runner is wired.)

#### Files to create / modify

- ✚ `apps/landing/src/components/ui/MetricCounter.tsx`  *(`'use client'`)*
- ✚ `apps/landing/src/components/ui/LiveCard.tsx`  *(Server Component)*
- ✚ `apps/landing/src/components/ui/MetricCounter.test.ts(x)`  *(only if a runner is wired — assert the eased/format output at a few `p` values + the reduced-motion immediate value; else skip + note)*

#### Agent prompt (EN)

```
ROLE: senior design-system / React-component engineer on the Bymax Bio landing.
PROJECT: Bymax Bio landing. STACK: Next 16 · React 19 · TS 5.9 strict · Tailwind v4 · native CSS + IntersectionObserver/rAF (no animation libs).
CURRENT PHASE: 2 (design-system-primitives) — Task 2.6 of 9 (depends on 2.1 for the reveal pattern; uses its OWN count observer at 0.6).
PRECONDITIONS: P0/P1 + 2.1 done. globals.css has the @keyframes live-pulse (opacity 0.45↔1 @2s) + the .mono-counter type values (font-mono, clamp(38px,5vw,52px), 500, -1px, ink-strong) + the .live-card values + tokens (surface-2, hairline, primary, radius-pill) + the reduced-motion block (neutralizes .live-card::before). cn() at @/lib/cn. useReveal exists (0.12) — do NOT reuse it for the counter.
REQUIRED READING (only these):
  - docs/landing/preview/landing.js L49–74 — the EXACT count-up: animateCount(el){ target, decimals, suffix, prefix; if reduced → set final + return; dur=1500; step(ts){ p=min((ts-start)/dur,1); eased=1-pow(1-p,3); text = prefix + (target*eased).toFixed(decimals) + suffix; rAF until p≥1 then snap to final } } and the count IntersectionObserver at threshold:0.6 (fire-once → animateCount → unobserve) + the no-IO fallback (set final text).
  - docs/landing/preview/landing.css L81 (.mono-counter), L348–352 (.metrics-row/.metric/.metric .mono-counter{display block}/.metric .caption — the counter sits in a left-bordered metric block; that wrapper is SECTION-level [P4], but match the .mono-counter type here), L150–161 (.live-card + ::before dot + @keyframes live-pulse), L497–505 (reduced-motion).
  - docs/landing/preview/Bymax Bio Landing.html L259–268 (the two metrics: <span class="mono-counter" data-count="86" data-suffix="%">0%</span> and data-count="78" data-suffix=" dias"), L585 (<span class="live-card">Em pré-lançamento</span>).
  - docs/landing/DESIGN.md L766–775 (metric-counter "animate count-up when scrolled into view" + live-data-card "pulsing 6px lime dot, 2s opacity oscillation") + L853 ("Counter animate … 0→final over 1.5s ease-out cubic").
TASK: Build MetricCounter ('use client', rAF count-up triggered by its own IO@0.6, reduced-motion → final value) + LiveCard (Server Component, .live-card pill with the P1 live-pulse lime dot). Pixel/effect-faithful.
DELIVERABLES (skeletons only — preview JS/CSS is the source of truth):
  1. apps/landing/src/components/ui/MetricCounter.tsx ('use client'):
       'use client'
       import { useEffect, useRef, useState } from 'react'
       import { cn } from '@/lib/cn'
       type MetricCounterProps = Omit<React.HTMLAttributes<HTMLSpanElement>, 'children'> & {
         value: number; decimals?: number; suffix?: string; prefix?: string
       }
       /** rAF count-up (0→value, 1500ms, ease-out cubic 1-(1-p)^3) triggered once when ≥60% in view (its own IO@0.6).
        *  Renders JetBrains-Mono .mono-counter. Under prefers-reduced-motion shows the final value immediately. */
       export function MetricCounter({ value, decimals=0, suffix='', prefix='', className, ...rest }) {
         const ref = useRef<HTMLSpanElement|null>(null)
         const format = (n: number) => `${prefix}${n.toFixed(decimals)}${suffix}`
         const [text, setText] = useState(() => format(0))
         useEffect(() => {
           const el = ref.current
           const reduced = typeof window !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches
           if (!el) return
           if (reduced || !('IntersectionObserver' in window) || typeof requestAnimationFrame === 'undefined') { setText(format(value)); return }
           let raf = 0
           const run = () => { let start = 0; const dur = 1500
             const step = (ts: number) => { if(!start) start = ts; const p = Math.min((ts-start)/dur, 1); const eased = 1 - Math.pow(1-p, 3); setText(format(value*eased)); if(p<1) raf = requestAnimationFrame(step); else setText(format(value)) }
             raf = requestAnimationFrame(step) }
           const io = new IntersectionObserver((entries) => entries.forEach((e) => { if(e.isIntersecting){ run(); io.unobserve(e.target) } }), { threshold: 0.6 })
           io.observe(el)
           return () => { io.disconnect(); if(raf) cancelAnimationFrame(raf) }
         }, [value, decimals, suffix, prefix]) // format is derived from these
         return <span ref={ref} className={cn('block font-mono text-[clamp(38px,5vw,52px)] font-medium leading-none tracking-[-1px] text-ink-strong', className)} {...rest}>{text}</span>
       }
     (Keep the easing + 1500ms + toFixed formatting byte-identical to landing.js. Cancel rAF on unmount. Don't reuse useReveal — different threshold/payload.)
  2. apps/landing/src/components/ui/LiveCard.tsx (Server Component):
       /** Small "live" status pill (surface-2, hairline, pill radius) with a leading pulsing lime dot (P1 live-pulse 2s).
        *  e.g. <LiveCard>Em pré-lançamento</LiveCard>. Dot animation auto-off under reduced motion (P1 block). */
       export function LiveCard({ className, children, ...rest }: React.HTMLAttributes<HTMLSpanElement>) {
         return (
           <span className={cn('inline-flex items-center gap-sm rounded-pill border border-hairline bg-surface-2 px-[15px] py-2 text-[13px] font-medium text-ink', className)} {...rest}>
             <span aria-hidden className="size-[7px] rounded-full bg-primary shadow-[0_0_8px_var(--color-primary)] [animation:live-pulse_2s_ease-in-out_infinite]" />
             {children}
           </span>
         )
       }
     (Match .live-card L150–161 exactly — incl. the 7px dot, the glow shadow, and the live-pulse keyframe. The reduced-motion block already neutralizes .live-card::before; this dot is a real element with the same keyframe — ensure the P1 `* { animation-duration: 0.01ms !important }` clamp covers it, or add the dot's selector to the reduced-motion list IF P1 didn't generalize. Verify; do NOT add a new media query inside the component.)
CONSTRAINTS: MetricCounter is 'use client' (IO + rAF); LiveCard is a Server Component (CSS pulse). Tokens only — no inline hex (use var(--color-primary) in the dot glow). Counter math byte-identical to landing.js; cancel rAF + disconnect IO on unmount. No any. Reuse cn(). English comments + JSDoc. Each file < 200 lines. Zero suppression.
VERIFICATION:
  - turbo run type-check 0 · lint 0/0 on both files · build succeeds.
  - Manual (kitchen-sink/temp page): place a <MetricCounter value={86} suffix="%" /> and a <MetricCounter value={78} suffix=" dias" /> below the fold; scroll them into view → each counts 0→target once, eased (fast then settling), then shows exactly 86% / 78 dias. Render <LiveCard>Em pré-lançamento</LiveCard> → pulsing lime dot pill. Toggle reduced-motion → counter shows the final value instantly (no count), dot stops pulsing. Compare to docs/landing/preview/.
  - Run bymax-quality:typescript-reviewer on the count math + prop types (no any; rAF/IO cleanup correct), then bymax-quality:code-reviewer; resolve CRITICAL/HIGH before ✅.
COMPLETION PROTOCOL: README Self-update protocol (2.6 → ✅ + criteria; index row; Progress n/9 + date; P2 roadmap row + Overall %; Completion-log line). Commit only if asked: `feat(landing): MetricCounter (rAF count-up) + LiveCard (P2.6)`.
```

---

### 2.7 — `PhoneFrame` (460:940 device frame) + `GlassHud` (frosted HUD card)

> **Status**: ✅ Done · **Priority**: P0 · **Size**: M · **Depends on**: P1 · **Agent**: `bymax-quality:architect` → review `bymax-quality:typescript-reviewer` (image/props) → review `bymax-quality:code-reviewer`

#### Description

Two compositing primitives the hero + carousel + register sections build on. **`PhoneFrame`** reproduces the preview's `.phone` device frame: an absolutely-positionable rounded device (`border-radius: 32px`, `overflow: hidden`, `aspect-ratio: 460/940`) holding a full-bleed screenshot (`object-fit: cover`) with a deep drop shadow (`0 30px 70px rgba(0,0,0,0.7)`). It must support the hero's three shadow/position presets via props (the preview's `.phone-center` front w/ lime-glow `0 40px 90px rgba(0,0,0,0.75), 0 0 70px rgba(163,255,60,0.08)`; `.phone-left` rotate −9° behind; `.phone-right` rotate +9°), but stay generic enough for the carousel's single centered phone (`.carousel-phone`, 280px). The screenshot goes through **`next/image`** (the consuming sections pass the optimized asset). **`GlassHud`** reproduces `.hud`: a frosted floating card — `background: rgba(19,16,21,0.62)` + `backdrop-filter: blur(13px)` (+ `-webkit-`) + a **lime-faint border `rgba(163,255,60,0.18)`** + `radius-lg` + `11px 15px` padding + the layered shadow `0 12px 36px rgba(0,0,0,0.5), inset 0 1px 0 rgba(255,255,255,0.04)` — typically holding a mono `.hud-label` (uppercase, tracked, mute) over a serif `.hud-value` (Instrument Serif 24px, with an optional lime `<small>` unit). Provide a small structured API (`label` + `value` slots, or just children) matching the preview's HUD content.

#### Acceptance criteria

- [x] `apps/landing/src/components/ui/PhoneFrame.tsx` exports `PhoneFrame` rendering the `.phone` frame (`rounded-[32px] overflow-hidden aspect-[460/940]` + the base shadow `0 30px 70px rgba(0,0,0,0.7)`) wrapping a `next/image` screenshot (`object-cover`, full-bleed). Props (typed, no `any`): the image (`src`/`alt`/`width`/`height` or an imported `StaticImageData` + `alt`), an optional `shadow?: 'base' | 'center'` (or `glow?: boolean`) to add the center lime-glow shadow, `className` (merged via `cn()`) so consumers add position/rotation/width (`.phone-left/-right/-center` transforms live at the call site or as named presets — your call; document it), and native wrapper props. Reproduces `landing.css` L251–264.
- [x] `PhoneFrame` images use `next/image` (never raw `<img>`); decorative uses pass `alt=""`, content uses meaningful `alt` (the consuming section provides it). The frame is positionable (the hero stage sets `position: absolute` + transforms via `className`; the carousel sets a fixed width) — `PhoneFrame` itself doesn't hardcode a position.
- [x] `apps/landing/src/components/ui/GlassHud.tsx` exports `GlassHud` reproducing `.hud` (L266–282) **exactly**: `bg-[rgba(19,16,21,0.62)] backdrop-blur-[13px]` (+ `-webkit-backdrop-filter` — set via an arbitrary property or rely on Tailwind's `backdrop-blur` emitting both) + `border border-[var(--color-lime-a18)]` (the P1 lime-a18 token = `rgba(163,255,60,0.18)`) + `rounded-lg` + `px-[15px] py-[11px]` + the layered `shadow-[0_12px_36px_rgba(0,0,0,0.5),inset_0_1px_0_rgba(255,255,255,0.04)]` + `flex flex-col gap-[3px]`. A `label` slot renders `.hud-label` (mono 9.5px, `1.6px` tracking, uppercase, mute); a `value` slot (or children) renders `.hud-value` (Instrument Serif 24px, `leading-none`, ink-strong) with lime `<small>` units supported.
- [x] `GlassHud` provides a clean content API — e.g. `<GlassHud label="Próxima dose" value={<>11h <small>54min</small></>} />` — matching the three hero HUDs + the register-section HUDs. (`<small>` inside the value is lime per `.hud .hud-value small` → `13px`, `text-primary`.)
- [x] Both are **Server Components** (no JS), forward `className` via `cn()` + native props, JSDoc'd, no `any`. The frosted `rgba(19,16,21,0.62)` HUD surface + the inset/white-edge shadow are reproduced **verbatim** (no P1 token covers the `19,16,21` surface — comment it); the lime border uses the P1 `--color-lime-a18` token.
- [x] **Pixel/effect parity with the preview**: a fanned 3-phone arrangement is achievable by the hero (left −9°/behind, right +9°, center front with lime glow) using `PhoneFrame` + `className`; the HUD cards render frosted with the lime-faint border, mono label, and serif value w/ lime unit, indistinguishable from `.hud-1/-2/-3`.
- [x] **Universal gates** (type-check 0 · lint 0/0 · build succeeds) + the manual check below.

#### Files to create / modify

- ✚ `apps/landing/src/components/ui/PhoneFrame.tsx`
- ✚ `apps/landing/src/components/ui/GlassHud.tsx`

#### Agent prompt (EN)

```
ROLE: senior design-system / React-component engineer on the Bymax Bio landing.
PROJECT: Bymax Bio landing. STACK: Next 16 · React 19 · TS 5.9 strict · Tailwind v4 · native CSS + IntersectionObserver/rAF (no animation libs).
CURRENT PHASE: 2 (design-system-primitives) — Task 2.7 of 9 (parallel-safe after P1).
PRECONDITIONS: P0/P1 done. globals.css has tokens (radius-lg, mute, ink-strong, primary, --color-lime-a18 = rgba(163,255,60,0.18) for the HUD border) + fonts (font-display, font-mono). cn() at @/lib/cn. next/image available. (Optimized image assets are placed by the consuming section in P3 — here the primitives just accept an image + alt.)
REQUIRED READING (only these):
  - docs/landing/preview/landing.css L247–264 (.phone [absolute, border-radius 32px, overflow hidden, box-shadow 0 30px 70px rgba(0,0,0,0.7)], .phone img [object-fit cover], .phone-center [width 252px, aspect 460/940, z 3, shadow 0 40px 90px rgba(0,0,0,0.75), 0 0 70px rgba(163,255,60,0.08)], .phone-left [rotate -9deg, z1, opacity .92], .phone-right [rotate +9deg, z2], the 560px width tweaks) and L384–386 (.carousel-phone reuses the same frame at 280px — proves PhoneFrame must be position-agnostic).
  - docs/landing/preview/landing.css L266–282 (.hud [background rgba(19,16,21,0.62), backdrop-filter blur(13px) + -webkit-, border 1px rgba(163,255,60,0.18), radius-lg, padding 11px 15px, box-shadow 0 12px 36px rgba(0,0,0,0.5) + inset 0 1px 0 rgba(255,255,255,0.04), flex column gap 3px], .hud-label [font-mono 9.5px, 1.6px tracking, uppercase, mute], .hud-value [font-display 24px, line-height 1, ink-strong], .hud-value small [13px, primary], hud-1/2/3 positions + 560px tweaks).
  - docs/landing/preview/Bymax Bio Landing.html L77–93 (the 3 .phone divs [screen-progress/-register/-home] + the 3 .hud .reveal cards with verbatim label/value content incl. <small> units), L224–233 (register-section phone + 2 HUDs), L324–330 (.carousel-phone single).
  - docs/landing/DESIGN.md L709–711 (card-product-screenshot floating-panel shadow rationale) — context for the phone shadow; the HUD has no DESIGN token, the preview .hud is the source of truth.
TASK: Build PhoneFrame (position-agnostic 460:940 device frame via next/image, with base + center-glow shadow presets) + GlassHud (frosted HUD card with label/value slots). Both Server Components, pixel-faithful.
DELIVERABLES (two files; skeletons only — preview CSS is the source of truth):
  1. apps/landing/src/components/ui/PhoneFrame.tsx (Server Component):
       import Image, { type StaticImageData } from 'next/image'
       type PhoneFrameProps = Omit<React.HTMLAttributes<HTMLDivElement>, 'children'> & {
         src: string | StaticImageData; alt: string; width: number; height: number; glow?: boolean; priority?: boolean
       }
       /** 460:940 rounded device frame holding a full-bleed next/image screenshot. Position-agnostic — the caller adds
        *  absolute/rotate/width via className (hero fan: left -9°, right +9°, center front). `glow` adds the lime center shadow. */
       export function PhoneFrame({ src, alt, width, height, glow=false, priority, className, ...rest }: PhoneFrameProps) {
         return (
           <div className={cn('overflow-hidden rounded-[32px] aspect-[460/940] shadow-[0_30px_70px_rgba(0,0,0,0.7)]', glow && 'shadow-[0_40px_90px_rgba(0,0,0,0.75),0_0_70px_var(--color-lime-a08)]', className)} {...rest}>
             <Image src={src} alt={alt} width={width} height={height} className="h-full w-full object-cover" priority={priority} />
           </div>
         )
       }
     (Use the P1 --color-lime-a08 token for the 0,0,70px lime glow [rgba(163,255,60,0.08)]. The dark rgba(0,0,0,…) drop shadows have no token — reproduce verbatim. Keep PhoneFrame position-free; the hero/carousel set position+transform+width via className.)
  2. apps/landing/src/components/ui/GlassHud.tsx (Server Component):
       type GlassHudProps = Omit<React.HTMLAttributes<HTMLDivElement>, 'children'> & { label: React.ReactNode; value: React.ReactNode }
       /** Frosted floating HUD card (rgba(19,16,21,0.62) + blur(13px) + lime-faint border). label = mono uppercase mute;
        *  value = Instrument Serif 24px ink-strong (use a lime <small> for units). Matches .hud (landing.css L266–282). */
       export function GlassHud({ label, value, className, ...rest }: GlassHudProps) {
         return (
           <div className={cn('flex flex-col gap-[3px] rounded-lg border px-[15px] py-[11px] bg-[rgba(19,16,21,0.62)] border-[var(--color-lime-a18)] backdrop-blur-[13px] shadow-[0_12px_36px_rgba(0,0,0,0.5),inset_0_1px_0_rgba(255,255,255,0.04)]', className)} {...rest}>
             <span className="font-mono text-[9.5px] uppercase tracking-[1.6px] text-mute">{label}</span>
             <span className="font-display text-[24px] leading-none text-ink-strong [&_small]:text-[13px] [&_small]:text-primary">{value}</span>
           </div>
         )
       }
     (rgba(19,16,21,0.62) has no P1 token → reproduce verbatim + comment. The lime border uses --color-lime-a18. backdrop-blur-[13px] should emit -webkit-backdrop-filter via Tailwind; if not, add the -webkit- property explicitly. The lime <small> unit is handled by the [&_small] child utilities.)
CONSTRAINTS: Both Server Components. next/image for the screenshot (NO raw <img>). Tokens where they exist (lime-a08, lime-a18); reproduce the dark/white-edge shadows + the rgba(19,16,21,0.62) surface verbatim (comment them — they're opaque preview values with no token). PhoneFrame stays position-agnostic. Type image + slot props precisely (no any). aria: decorative phones get alt="" at the call site; GlassHud is presentational text. English comments + JSDoc. Each file < 180 lines. Zero suppression.
VERIFICATION:
  - turbo run type-check 0 · lint 0/0 on both files · build succeeds.
  - Manual (kitchen-sink/temp page): render three <PhoneFrame> with a placeholder screenshot — one with className adding `absolute left-[8%] -translate-x-[14%] rotate-[-9deg] w-[210px]`, one `rotate-[9deg]`, one centered `w-[252px] glow` — to confirm the fan + lime glow. Render <GlassHud label="Próxima dose" value={<>11h <small>54min</small></>} /> and the other two HUDs → frosted glass, lime-faint border, mono label, serif value, lime unit. Compare to docs/landing/preview/ hero stage — frames + HUDs match.
  - Run bymax-quality:typescript-reviewer on the image/slot prop types, then bymax-quality:code-reviewer; resolve CRITICAL/HIGH before ✅.
COMPLETION PROTOCOL: README Self-update protocol (2.7 → ✅ + criteria; index row; Progress n/9 + date; P2 roadmap row + Overall %; Completion-log line). Commit only if asked: `feat(landing): PhoneFrame + GlassHud primitives (P2.7)`.
```

---

### 2.8 — Inline-SVG icon set (no icon font, no lucide)

> **Status**: ✅ Done · **Priority**: P1 · **Size**: M · **Depends on**: P1 · **Agent**: `general-purpose` → review `bymax-quality:typescript-reviewer` (icon prop type) → review `bymax-quality:code-reviewer`

#### Description

Author the page's icon set as **small inline-SVG React components** — **no icon font, no `lucide-react`**. Each icon is a tiny presentational component that renders the exact `<svg>` path(s) the preview uses, accepts a shared `IconProps` (a `className` merged via `cn()`, `aria-hidden` by default, `focusable="false"`, and inherits `currentColor` so callers color them with `text-primary`/etc.), and follows the preview's stroke conventions (`viewBox="0 0 24 24"`, `fill="none"`, `stroke="currentColor"`, the per-icon `stroke-width`). Build exactly the icons the preview uses: **check** (`M20 6L9 17l-5-5`, the trust-strip ✓ + the feature-list ✓ + comparison `ico-yes`), **lock** (`rect 5,11,14,10 r2` + `M8 11V7a4 4 0 018 0v4` — "Sem login"), **down-arrow** (`M12 5v14M19 12l-7 7-7-7` — "Ver o app"), **globe** (`circle r9` + the meridian paths — the PT badge), **shield-check** (`M12 2l8 4v6c0 5-3.5 8-8 10…` + `M9 12l2 2 4-4` — privacy card), **doc** (`rect 4,4,16,16 r2` + `M8 10h8M8 14h5` — privacy "100% local"), **trash** (`M3 6h18…` + the can paths — "Apague tudo"), **star** (the 5-point star `M12 2l2.4 7.4…` — early-access "Premium grátis"), **chat** (`M21 15a2 2 0 01-2 2H7l-4 4V5…` — early-access "Voz no roadmap"), **message** (`M4 4h16v12H7l-3 3z` + `M8 9h8M8 12h5` — early-access "Suporte"), **ico-yes** (= check, lime, comparison) + **ico-no** (`M18 6L6 18M6 6l12 12` — the comparison ✗). (`ico-yes`/`ico-no` can be aliases/wrappers of `check` and a new `x`/`close` icon — your call; expose both names so the comparison table reads naturally.)

#### Acceptance criteria

- [x] A single shared `IconProps` type (e.g. `SVGProps<SVGSVGElement>` extended with nothing extra, or a thin `{ className?: string; title?: string }` + spread) is defined once and used by every icon. Each icon defaults to `aria-hidden="true"` + `focusable="false"`, inherits `currentColor` (so `text-primary`/`text-subtle`/etc. color it), and forwards `className` via `cn()` + the rest of the SVG props. No `any`.
- [x] Every listed icon exists as a named export with the **exact path data** from the preview + the preview's `stroke-width` per icon (e.g. trust-strip check uses `stroke-width="2"`; the feature-list checks use `2.4`; comparison `ico-yes`/`ico-no` use `2.4`; the privacy/early-access card icons use `1.8`; the globe uses `1.6`). Default size is 16px (the `.btn svg`/trust-strip sizing) but is overridable via `className` (`size-4`/`size-5`/etc.) since the preview uses 14–20px across contexts (card-icon 20px, trust 14px, btn 16px, compare 18px).
- [x] **No icon font and no `lucide-react`** anywhere; `lucide-react` is **not** added to `package.json` (and removed if a prior phase added it). Icons are pure inline SVG.
- [x] Icons are **Server Components** (presentational, no state), tree-shakeable (named exports), and live in a clear module: `apps/landing/src/components/ui/icons/` (one file per icon **or** a single `icons.tsx` with all named exports — keep each readable; a barrel `index.ts` re-exporting all is fine).
- [x] `ico-yes`/`ico-no` are exposed (as `IcoYes`/`IcoNo` or via the comparison's own naming) so the P5 comparison table + the trust/feature lists + the PT badge can import named icons that match the preview's intent.
- [x] JSDoc on each export (where the preview uses it + its stroke-width); English comments. Accessibility: decorative by default (`aria-hidden`), with an opt-in `title` for the rare meaningful case.
- [x] **Pixel/effect parity with the preview**: each rendered icon is visually identical to the preview's inline SVG at the same size + color (the lime ✓, the subtle ✗, the globe, the card glyphs).
- [x] **Universal gates** (type-check 0 · lint 0/0 · build succeeds) + the manual check below.

#### Files to create / modify

- ✚ `apps/landing/src/components/ui/icons/index.ts(x)`  *(barrel — or per-icon files re-exported here)*
- ✚ `apps/landing/src/components/ui/icons/*.tsx`  *(one component per icon, OR a single `icons.tsx` of named exports — keep readable)*
- ✎ `apps/landing/package.json`  *(ONLY if a prior phase added `lucide-react` — remove it; otherwise no change)*

#### Agent prompt (EN)

```
ROLE: senior frontend engineer (inline-SVG icon authoring) on the Bymax Bio landing.
PROJECT: Bymax Bio landing. STACK: Next 16 · React 19 · TS 5.9 strict · Tailwind v4 · native CSS + IntersectionObserver/rAF (no animation libs). NO icon font, NO lucide-react.
CURRENT PHASE: 2 (design-system-primitives) — Task 2.8 of 9 (parallel-safe after P1).
PRECONDITIONS: P0/P1 done. cn() at @/lib/cn. The preview uses ONLY inline SVG (no icon lib) — replicate that.
REQUIRED READING (only these — copy the EXACT path data + per-icon stroke-width):
  - docs/landing/preview/Bymax Bio Landing.html:
      • globe (PT badge) L38: <svg viewBox="0 0 24 24" stroke-width="1.6"><circle cx12 cy12 r9/><path d="M3 12h18M12 3c2.5 2.5 2.5 16 0 18M12 3c-2.5 2.5-2.5 16 0 18"/></svg>
      • down-arrow ("Ver o app") L56: stroke-width 2, d="M12 5v14M19 12l-7 7-7-7"
      • check (trust ✓) L60: stroke-width 2, d="M20 6L9 17l-5-5"
      • lock ("Sem login") L64: stroke-width 2, <rect x5 y11 w14 h10 rx2/><path d="M8 11V7a4 4 0 018 0v4"/>
      • feature-list check L219–221, L283–285, L491–517: stroke-width 2.4, d="M20 6L9 17l-5-5"
      • shield-check (privacy) L373: stroke-width 1.8, d="M12 2l8 4v6c0 5-3.5 8-8 10-4.5-2-8-5-8-10V6z" + "M9 12l2 2 4-4"
      • doc (privacy "100% local") L378: stroke-width 1.8, <rect x4 y4 w16 h16 rx2/><path d="M8 10h8M8 14h5"/>
      • trash (privacy "Apague tudo") L383: stroke-width 1.8, d="M3 6h18M8 6V4h8v2M6 6l1 14h10l1-14" + "M10 11v5M14 11v5"
      • star (early-access "Premium grátis") L447: stroke-width 1.8, d="M12 2l2.4 7.4H22l-6 4.4 2.3 7.2-6.3-4.6L5.7 21 8 14.8 2 10.4h7.6z"
      • chat (early-access "Voz no roadmap") L452: stroke-width 1.8, d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z"
      • message (early-access "Suporte") L457: stroke-width 1.8, d="M4 4h16v12H7l-3 3z" + "M8 9h8M8 12h5"
      • ico-yes (comparison ✓) L424–429: stroke-width 2.4, d="M20 6L9 17l-5-5" (= check, lime via .ico-yes)
      • ico-no (comparison ✗) L426/L428: stroke-width 2.4, d="M18 6L6 18M6 6l12 12"
  - docs/landing/preview/landing.css L115 (.btn svg → 16px), L182 (.card-icon svg → 20px), L228 (.hero-trust svg → 14px), L412 (.compare svg → 18px), L410–411 (.ico-yes → primary, .ico-no → subtle) — for default size + how callers color via currentColor.
TASK: Author the inline-SVG icon set as small Server-Component React icons sharing one IconProps type. Exact preview path data + stroke-widths. No icon font, no lucide.
DELIVERABLES:
  1. A shared type + base, e.g.:
       export type IconProps = React.SVGProps<SVGSVGElement> & { title?: string }
       (or keep it minimal: SVGProps<SVGSVGElement>. Decorative by default.)
     A consistent base on every icon: viewBox="0 0 24 24", fill="none", stroke="currentColor", strokeLinecap/strokeLinejoin "round" where the preview implies it, aria-hidden (unless `title` given), focusable={false}, className merged via cn('size-4', className) so 16px is the default and callers override (size-5 for 20px card icons, etc.).
     Skeleton (one icon shown — replicate for all):
       export function CheckIcon({ className, title, ...rest }: IconProps) {
         return (
           <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"
                aria-hidden={title ? undefined : true} role={title ? 'img' : undefined} focusable={false}
                className={cn('size-4', className)} {...rest}>
             {title ? <title>{title}</title> : null}
             <path d="M20 6L9 17l-5-5" />
           </svg>
         )
       }
     Build: CheckIcon (sw2 — trust), CheckListIcon or reuse CheckIcon w/ a strokeWidth prop default (the feature-list uses sw2.4 — EITHER expose strokeWidth as a prop defaulting per-icon, OR make a distinct component; pick one and be consistent), LockIcon (sw2), DownArrowIcon (sw2), GlobeIcon (sw1.6), ShieldCheckIcon (sw1.8), DocIcon (sw1.8), TrashIcon (sw1.8), StarIcon (sw1.8), ChatIcon (sw1.8), MessageIcon (sw1.8), IcoYes (= check, sw2.4), IcoNo (X, sw2.4).
     NOTE on stroke-width variance: the SAME check glyph appears at sw2 (trust) and sw2.4 (feature lists/comparison). Cleanest: a single CheckIcon with `strokeWidth?: number` (default 2) and export an `IcoYes` that renders <CheckIcon strokeWidth={2.4} className="text-primary"/>. Document the choice.
  2. Module layout: apps/landing/src/components/ui/icons/ with either one file per icon + an index.ts barrel, OR a single icons.tsx with all named exports + a barrel. Keep each icon < ~30 lines.
  3. If any earlier phase added lucide-react to apps/landing/package.json, REMOVE it (and re-run install). Confirm no icon font is referenced.
CONSTRAINTS: Server Components (no state). Exact preview path data + stroke-widths. Inherit currentColor (callers color via text-*). aria-hidden by default + optional title→role="img". Forward className via cn() + spread SVG props. No any. NO lucide-react, NO icon font. English comments + JSDoc (where each is used). Each icon tiny; module readable. Zero suppression.
VERIFICATION:
  - turbo run type-check 0 · lint 0/0 on the icon module · build succeeds.
  - Manual (kitchen-sink in 2.9): render every icon at 16/20px in text-primary + text-subtle; side-by-side with docs/landing/preview/ (open the HTML) — the lime ✓ (trust + feature + ico-yes), the subtle ✗ (ico-no), globe, lock, down-arrow, shield-check, doc, trash, star, chat, message are visually identical. Confirm NO request for an icon font + lucide-react absent from package.json.
  - Run bymax-quality:typescript-reviewer on IconProps (no any, SVGProps correct), then bymax-quality:code-reviewer; resolve CRITICAL/HIGH before ✅.
COMPLETION PROTOCOL: README Self-update protocol (2.8 → ✅ + criteria; index row; Progress n/9 + date; P2 roadmap row + Overall %; Completion-log line). Commit only if asked: `feat(landing): inline-SVG icon set (no lucide) (P2.8)`.
```

---

### 2.9 — `/dev/kitchen-sink` showcase page + phase verification

> **Status**: ✅ Done · **Priority**: P0 · **Size**: M · **Depends on**: 2.1–2.8 · **Agent**: `general-purpose` → review `bymax-quality:code-reviewer`

#### Description

Build a throwaway, internal `/dev/kitchen-sink` page that renders **every** P2 primitive in its variants, then run + record the phase's closing verification. The page is the phase's Definition-of-Done proof: it must visually match the preview's equivalents, prove `prefers-reduced-motion` parity (reveals show statically, the counter snaps to final, the lime CTA + live dot stop), and pass the gates. Sections, in order: **Buttons** (primary/secondary/ghost × md/lg, plus an anchor `Button` and a disabled button); **Pills & dividers** (eyebrow/success/tag pills, a bare `Eyebrow`, a `LimeDivider`); **Layout** (a `Section`+`Container`+`SectionHead`, left + centered); **Cards** (feature + emphasized, with a mono num + title + body, and the centered-bridge pattern); **Reveal** (a staggered `d1/d2/d3` row that animates up on scroll); **Data** (two `MetricCounter`s that count up on scroll + a `LiveCard`); **Compositing** (a fanned 3-`PhoneFrame` arrangement with a placeholder screenshot + the three `GlassHud` cards); **Icons** (the full set at 16/20px in lime + subtle). Mark the page internal/`noindex` so it never ships.

#### Acceptance criteria

- [x] `apps/landing/src/app/dev/kitchen-sink/page.tsx` renders **every** P2 primitive: `Button` (all 3 variants × md/lg + an `href` anchor + a disabled button), `Pill` (eyebrow/success/tag), `Eyebrow`, `LimeDivider`, `Section`+`Container`+`SectionHead` (left + centered), `Card` (feature + emphasized + the bridge pattern), `Reveal` (a `d1/d2/d3`-staggered row), `MetricCounter` (×2, e.g. `86%` + `78 dias`), `LiveCard`, `PhoneFrame` (×3 fanned with a placeholder image + a `glow` center), `GlassHud` (×3 with label/value + lime `<small>`), and the full icon set (16 + 20px, `text-primary` + `text-subtle`).
- [x] The page imports the primitives **from `@/components/ui/*`** (and the hooks indirectly via `Reveal`/`MetricCounter`) — it is a **client-capable** page only insofar as it renders the client primitives (`Reveal`, `MetricCounter`) as islands; the page shell itself can stay a Server Component that simply renders them. (No new observers/rAF in the page — it only composes primitives.)
- [x] **Visual parity check passes**: each primitive on `/dev/kitchen-sink` is visually indistinguishable from its preview equivalent (open `docs/landing/preview/Bymax Bio Landing.html` side-by-side) — buttons, pills, cards, the lime divider, the HUDs, the phone fan, the icons, the counters.
- [x] **Reduced-motion parity check passes**: with DevTools → Rendering → "Emulate prefers-reduced-motion: reduce" (and/or OS setting): the `Reveal` row shows immediately (no fade/transform), the `MetricCounter`s show their final values with no count-up, the primary `Button` pulse stops, the `LiveCard` dot stops pulsing, and (page-wide) smooth scroll → auto. Record this in the Completion log.
- [x] The page is clearly internal/throwaway — a `// INTERNAL — not for production` header **and** `export const metadata = { robots: { index: false, follow: false } }` (or equivalent) so it never indexes; it is **not** linked from any real nav.
- [x] No hardcoded hex on the page; everything is driven by the primitives + token utilities. Page (or its extracted data) stays **< 200 lines** — extract a `kitchen-sink.data.ts` (icon list, button matrix) if needed.
- [x] **Phase Definition-of-Done recorded**: `turbo run --filter @bymax/landing type-check lint build` is green; the visual-parity + reduced-motion checks above are confirmed; the three P2 roadmap DoD bullets are met (every primitive renders + matches the preview; client primitives respect reduced motion; primitives live in `apps/landing/src/components/ui` and are reused — no `packages/ui`).
- [x] **Universal gates** (type-check 0 · lint 0/0 · build succeeds) + the manual check below (this task's manual check **is** the phase DoD).

#### Files to create / modify

- ✚ `apps/landing/src/app/dev/kitchen-sink/page.tsx`
- ✚ `apps/landing/src/app/dev/kitchen-sink/kitchen-sink.data.ts`  *(optional — typed lists for the icon grid / button matrix to keep the page declarative + < 200 lines)*
- ✚ `apps/landing/public/dev/phone-placeholder.*`  *(optional — a tiny placeholder screenshot for the PhoneFrame demo, if no app screen is copied yet; else reuse a preview asset)*

#### Agent prompt (EN)

```
ROLE: senior frontend engineer (showcase + verification) on the Bymax Bio landing.
PROJECT: Bymax Bio landing. STACK: Next 16 App Router · React 19 · TS 5.9 strict · Tailwind v4 · native CSS + IntersectionObserver/rAF (no animation libs).
CURRENT PHASE: 2 (design-system-primitives) — Task 2.9 of 9 (LAST — this is the phase Definition-of-Done proof).
PRECONDITIONS: 2.1–2.8 done — all primitives exist under apps/landing/src/components/ui/ (Button, Pill, Eyebrow, LimeDivider, Section, Container, SectionHead, Card, Reveal, MetricCounter, LiveCard, PhoneFrame, GlassHud, icons) + the hooks under apps/landing/src/hooks/. globals.css carries tokens + keyframes + the reduced-motion block. cn() at @/lib/cn.
REQUIRED READING (only these):
  - docs/landing/preview/Bymax Bio Landing.html — skim the sections that exercise each primitive to copy representative props/copy: buttons L41/L54–57, pills L50/L159/L287, cards L115–142/L372–386, section heads L107–113/L366–370, HUDs L82–93, phones L77–79, counters L259–268, live-card L585, icons (see 2.8's reading list).
  - docs/tasks/README.md → Global constraints + Self-update protocol.
  - The P2 primitives' own JSDoc (their prop APIs) — import and use them as documented; do NOT re-implement anything.
TASK: Build an internal /dev/kitchen-sink page rendering EVERY P2 primitive in its variants, then run + RECORD the phase's verification (visual parity + reduced-motion + gates).
DELIVERABLES (exact paths; skeletons only):
  1. apps/landing/src/app/dev/kitchen-sink/page.tsx — default-exported page. Add `export const metadata = { robots: { index: false, follow: false } }` + a `// INTERNAL — not for production` header. Compose, each under a small labeled <section> heading (use the real primitives, NOT raw markup):
     (a) Buttons: <Button variant="primary|secondary|ghost"> + same with size="lg" + <Button variant="primary" href="#">anchor</Button> + <Button disabled>disabled</Button>. Show a primary that pulses.
     (b) Pills & dividers: <Pill variant="eyebrow">GLP-1 · Peptídeos · TRT · Vitaminas</Pill> · <Pill variant="success">No pico</Pill> · <Pill variant="tag">Bymax Bio registra, não prescreve.</Pill> · <Eyebrow>Inteligência farmacocinética</Eyebrow> · <Container><Reveal><LimeDivider/></Reveal></Container>.
     (c) Layout: <Section id="ks-layout"><Container><SectionHead eyebrow="…" title="…" body="…" /></Container></Section> + a centered SectionHead.
     (d) Cards: a feature <Card> (lime mono "01" + .card-title + body-sm) + an <Card variant="emphasized"> centered bridge line. Put a few in a grid + wrap in <Reveal delay="d1|d2|d3"> to show stagger.
     (e) Reveal: a tall row of blocks each <Reveal delay="…"> so scrolling shows the staggered fade-up (and reduced-motion shows them instantly).
     (f) Data: <MetricCounter value={86} suffix="%" /> + <MetricCounter value={78} suffix=" dias" /> placed BELOW the fold so they count on scroll-in; + <LiveCard>Em pré-lançamento</LiveCard>.
     (g) Compositing: a relative stage with 3 <PhoneFrame> (placeholder image) — left rotate-[-9deg] behind, right rotate-[9deg], center glow front — + 3 <GlassHud label=… value={<>… <small>…</small></>} /> positioned over them.
     (h) Icons: map the full icon set → render each at size-4 (text-primary) and size-5 (text-subtle) with its name label.
     Use cn() for at least one composed className. Keep the page < 200 lines — extract (2).
  2. (optional) apps/landing/src/app/dev/kitchen-sink/kitchen-sink.data.ts — typed `const ICONS = [{ name, Icon }] as const`, `BUTTON_VARIANTS`, etc., so page.tsx stays declarative.
  3. (optional) a tiny placeholder screenshot in apps/landing/public/dev/ for the PhoneFrame demo (or import an existing preview asset if one was copied). Decorative → alt="".
CONSTRAINTS: Compose ONLY the P2 primitives (no new observers/rAF/markup duplication). Server-Component page shell rendering the client primitives as islands (Reveal/MetricCounter bring their own 'use client'). NO hardcoded hex — primitives + token utilities only. noindex + INTERNAL header; not linked from real nav. English comments + JSDoc. Page < 200 lines (extract data). Zero suppression.
VERIFICATION (this is the PHASE Definition-of-Done — perform and RECORD results in the Completion log):
  - turbo run --filter @bymax/landing type-check lint build → all green (0 type errors, 0 lint errors/new warnings, build succeeds).
  - pnpm --filter @bymax/landing dev → open http://localhost:3000/dev/kitchen-sink:
      • Visual parity: open docs/landing/preview/Bymax Bio Landing.html side-by-side — every primitive (buttons, pills, cards, lime divider, section head, HUDs, phone fan, icons, counters, live-card) is visually indistinguishable.
      • Behavior: scroll → Reveal blocks fade up staggered (once); the two MetricCounters count 0→86% / 0→78 dias (once); the primary Button pulses; the LiveCard dot pulses.
  - DevTools → Rendering → "Emulate prefers-reduced-motion: reduce" (and/or OS setting): Reveal shows instantly (no transform), counters show final values immediately (no count), the Button pulse stops, the LiveCard dot stops, smooth-scroll → auto. RECORD this.
  - Confirm the three P2 roadmap DoD bullets: every primitive renders + matches the preview; client primitives respect reduced motion; primitives live in apps/landing/src/components/ui and are reused (no packages/ui).
  - Run bymax-quality:code-reviewer on the page; resolve CRITICAL/HIGH before ✅.
COMPLETION PROTOCOL: README Self-update protocol (set 2.9 → ✅ + criteria; update the index row; set phase Progress to 9/9 + Last updated; flip the P2 row in docs/plans/landing-page-plan.md to ✅ Done + recompute Overall progress %; append the final Completion-log line WITH the recorded gate + reduced-motion results). Commit only if the user asks: `feat(landing): /dev/kitchen-sink showcase + P2 verification (P2.9)`.
```

---

## Completion log

> Append-only. One line per task completion: `- <N.x> ✅ YYYY-MM-DD — <one-line summary>`.

- 2.1 ✅ 2026-06-04 — `useReveal` shared fire-once IO hook + `Reveal` fade-up wrapper; base `.reveal`/`.reveal-d1..d3` classes added to `globals.css` (P1 gap closed).
- 2.2 ✅ 2026-06-04 — `Button`: polymorphic `<a>`/`<button>` discriminated on `href`, primary/secondary/ghost × md/lg, CSS pulse-glow, near-black-on-lime text, token focus ring.
- 2.3 ✅ 2026-06-04 — `Pill` (eyebrow/success/tag with glowing dot) + bare `Eyebrow` + glowing `LimeDivider`.
- 2.4 ✅ 2026-06-04 — `Section` + `Container` (max 1200px) + `SectionHead` (eyebrow → display-lg → body-lg, optional centered) reusing the 2.3 `Eyebrow`.
- 2.5 ✅ 2026-06-04 — `Card` (feature/emphasized hover-lift) + `CardNum`/`CardTitle` helpers; emphasized border kept 1px lime-faint per `landing.css`.
- 2.6 ✅ 2026-06-04 — `MetricCounter` (rAF count-up via `lib/countUp`, own IO@0.6, reduced-motion → final value, `aria-label`) + `LiveCard`; `countUp` unit-tested at 100%.
- 2.7 ✅ 2026-06-04 — `PhoneFrame` (position-agnostic 460:940 `next/image` frame, base/glow shadow) + `GlassHud` (frosted HUD, lime-a18 border).
- 2.8 ✅ 2026-06-04 — Inline-SVG icon set (13 icons + shared `IconProps`, no `lucide-react`/icon font); `IcoYes`/`IcoNo` comparison glyphs.
- 2.9 ✅ 2026-06-04 — `/dev/kitchen-sink` showcase (dev-gated + noindexed) renders every primitive. Gates: `type-check` 0, `lint` 0/0, `vitest` 11 passing @ 100% lib coverage, `next build` green (4 routes prerendered). Reduced-motion parity: reveals show statically (hook short-circuit + global `.reveal` reset), counters snap to final, lime pulse + live dot stop via the `*` reduced-motion clamp + `motion-reduce:[animation:none]`. Also added the named lime-alpha token ladder (`--color-lime-a05..a70`) to `globals.css`.
- 2.x ✅ 2026-06-04 — Hardening pass (adversarial multi-agent re-review, all gates re-green): `MetricCounter` now sets `role="img"` so its derived `aria-label` is actually announced (a bare `<span>` is `generic`, where `aria-label` is prohibited/dropped → SR would otherwise read the animating frames) and locks `aria-label` against caller override; success-tint rgbas tokenised (`--color-success-a13/a50` → `bg-success-a13`/`border-success-a50`, byte-identical); `useReveal` SSR/hydration JSDoc corrected; full `@param`/`@returns` JSDoc on all 13 icon exports.
