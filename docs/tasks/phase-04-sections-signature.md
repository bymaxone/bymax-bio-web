# Phase 04 — sections-signature (pharmacokinetic pin · register · heatmap · pdf)

> **Status**: ✅ Done · **Progress**: 5 / 5 tasks · **Last updated**: 2026-06-04
> **Roadmap phase**: [`docs/plans/landing-page-plan.md` § P4](../plans/landing-page-plan.md#p4--sections-signature-pharmacokinetic-pin--register--heatmap--pdf)
> **Spec source (pixel/effect truth)**: [`docs/landing/preview/`](../landing/preview/) — `Bymax Bio Landing.html`,
> `landing.css`, `landing.js`. Secondary: [`docs/landing/DESIGN.md`](../landing/DESIGN.md) (Tier-2 animations).
>
> **Project**: Bymax Bio landing. **Stack**: Next 16 · React 19 · Tailwind v4 · native CSS +
> IntersectionObserver/rAF/scroll (NO motion/lenis).

---

## Context

**Repo state at phase start (preconditions)**

- **P0–P2 done**: monorepo + Turbo green; `apps/landing` Next 16 app boots; all `DESIGN.md`/preview tokens live
  as Tailwind v4 `@theme` utilities + the global `@keyframes` (incl. `draw`) + the `prefers-reduced-motion` base
  block are in `globals.css`; `cn()` helper exists; primitives exist in `apps/landing/src/components/ui`
  (`Section`, `Container`, `Eyebrow`, `LimeDivider`, `Pill`, `MetricCounter`, `PhoneFrame`, `GlassHud`, the
  inline-SVG icon set, and the shared IntersectionObserver/rAF utility hook).
- **P3 done**: the page shell (nav · hero · marquee · problem · footer) is composed in the landing page file, with
  section slots in document order. **The four P4 sections plug into that existing composition** — do not rebuild
  the page scaffold; mount the new section components where P3 left placeholders/anchors (`#nivel` etc.).

**Deliverable when the phase ends**

The four signature, JS-driven sections rendered as small `'use client'` islands (each with its own scroll/IO/rAF
logic), composed into the landing page between the P3 problem section and the P5 carousel, **matching
`docs/landing/preview/` at every breakpoint**, with full reduced-motion parity:

1. **Pharmacokinetic sticky-pin** (`#nivel`) — 300vh container, sticky frame, scroll-progress text/dot switcher,
   SVG PK chart whose MEASURED line draws on scroll.
2. **Register in 4 taps** — `grid-2` copy + `PhoneFrame` (screen-register) with two floating reminder `GlassHud`s.
3. **Adherence heatmap** — 90 cells rendered in JSX from the pattern array, staggered fill on scroll, two count-up
   metrics.
4. **PDF-for-doctor** — `grid-2` copy + a rotated light `.pdf-mock` card.

---

## Rules of this phase

> Concrete, code-review-enforceable. Lifted from the roadmap P4 rules + Global conventions + resolved Decisions.

1. **Native APIs only.** Scroll progress, path-draw, stagger, count-up = `IntersectionObserver` +
   `requestAnimationFrame` + a `scroll` listener + `position: sticky` only. **No `motion`, no `lenis`, no GSAP.**
   Keep `clsx`/`tailwind-merge` + inline-SVG icons.
2. **rAF-throttle the scroll handler.** The sticky-pin scroll listener is `{ passive: true }` and coalesced into a
   single `requestAnimationFrame` (a `ticking` flag) — never run the read/write work synchronously per scroll event.
   Read layout with `getBoundingClientRect()`; never write layout inside the scroll read.
3. **Keep the `66px` nav-offset in sync.** `.pin-sticky` uses `top: 66px` and `height: calc(100vh - 66px)` to clear
   the fixed nav (matches `landing.css`). If the nav height token changes, this offset must change with it — source
   it from the same place the nav uses, do not re-hardcode a divergent value.
4. **Heatmap renders in JSX** from a typed `pattern` array module — **no inline `<script>`**, no
   `document.createElement`. The 90 cells are React elements; only the *staggered class toggle* is client-side.
5. **Client islands stay minimal.** Only the interactive sub-tree is `'use client'`; static copy/markup stays in
   Server Components where it cleanly can. Each island owns exactly one effect concern.
6. **Tokens only — never inline a hex.** Every color/spacing/radius is a `@theme` token or the documented
   `rgba(163,255,60,…)` lime scale already in `globals.css`. The **one sanctioned exception** is the `.pdf-mock`
   "printed paper" palette (light card on dark canvas: paper `#fbfbf8`, ink `#15140f`, the muted greys + the bar
   greens `#cdd9bf`/`#6abf20`) — these are paper-document colors, not brand tokens. Encapsulate them as named CSS
   vars / a single style block scoped to the PDF mock, documented as "intentional non-brand print palette".
7. **Full `prefers-reduced-motion` parity = final state, no motion.** Reduced-motion shows the *end* state and no
   transitions: PK line fully drawn (`stroke-dashoffset: 0`), all heatmap cells at their level immediately
   (`i*0ms`), counters at final value, pin text frames all readable (collapsed static stack on mobile already does
   this; on desktop the active frame logic still runs but with no transition). Mirror `landing.css` lines 497–505.
8. **Precompute or runtime-measure path length — pick the clean one.** The PK MEASURED line needs `--len`. Either
   precompute the constant from the fixed `d=…` path and set it as a CSS var (drops a runtime DOM read), or measure
   once via `pathRef.getTotalLength()` in an effect. Whichever is chosen, document why; never leave `--len` unset
   (that breaks the dash math and the line shows fully on load).
9. **A11y.** The PK `<svg>` carries `aria-label` (or `role="img"` + `<title>`) describing the curve; decorative SVGs
   (heatmap cells, check icons, axis lines) are `aria-hidden`. The heatmap container has an accessible summary
   (`aria-label` on the grid, e.g. "90-day adherence heatmap"). Reminder HUD text is real text, readable by SR.
10. **File size & hygiene.** Components ideally < 200 lines, hard cap **500**; extract a hook/subcomponent past
    that. **Zero suppression** (`@ts-ignore`/`@ts-expect-error`/`eslint-disable*`/`as any` banned). JSDoc every
    export; comments English, explain the *why*. WCAG AA.
11. **🎯 #1 criterion: effect/pixel parity with `docs/landing/preview/`** at desktop / tablet / mobile.

---

## Reference docs (read ONLY these slices — token economy)

| What | Where | Slice |
|---|---|---|
| Format / gates / Specialist-Agents / self-update | `docs/tasks/README.md` | whole file (it is short) |
| Phase scope + rules | `docs/plans/landing-page-plan.md` | § Global conventions · § Decisions · § P4 |
| Pin section markup | `docs/landing/preview/Bymax Bio Landing.html` | lines **150–209** (`section.pin#nivel`) |
| Register section markup | same HTML | lines **211–236** |
| Heatmap section markup | same HTML | lines **238–271** |
| PDF section markup | same HTML | lines **275–306** |
| Heatmap `pattern` array (90 ints) | same HTML | lines **640–651** (inline `<script>` — port the array, drop the script) |
| Pin / PK / heatmap / pdf / draw-line CSS | `docs/landing/preview/landing.css` | lines **306–375** (`.pin*`, `.pk-*`, `.draw-line`, `.metrics-row`, `.heatmap*`, `.pdf-*`) |
| `.mono-counter`, `.hud`, `.price-features`, `.screenshot-card`, grid-2 | same CSS | lines **81**, **184–207**, **267–282**, **443–445**, **104–105** |
| reduced-motion block + `@keyframes draw` | same CSS | lines **344–346**, **497–506** |
| Scroll/IO/rAF behavior to replicate | `docs/landing/preview/landing.js` | draw-line (33–47) · count-up (49–74) · heatmap fill (76–92) · sticky-pin switcher (94–109) |
| Tier-2 animation intent | `docs/landing/DESIGN.md` | § Animations → Tier 2 (sticky-pin, helix/SVG draw, scroll-linked) |

> Do **not** load whole files beyond what's listed. The preview trio is the source of truth for every value.

---

## Task index

| ID | Task | Status | Priority | Size | Depends on |
|---|---|---|---|---|---|
| 4.1 | Pharmacokinetic sticky-pin shell + scroll-progress switcher | ✅ Done | P0 | M | P3 page composition |
| 4.2 | PK SVG chart with scroll-triggered line draw | ✅ Done | P0 | M | 4.1 |
| 4.3 | Register section (grid-2 copy + PhoneFrame + 2 reminder HUDs) | ✅ Done | P1 | S | P3, P2 (PhoneFrame/GlassHud) |
| 4.4 | Adherence heatmap (JSX cells + staggered fill + 2 counters) | ✅ Done | P0 | M | P3, P2 (MetricCounter) |
| 4.5 | PDF-for-doctor mock (grid-2 copy + rotated light card) | ✅ Done | P1 | S | P3 |

---

## Tasks

### 4.1 — Pharmacokinetic sticky-pin shell + scroll-progress switcher

`Status`: ✅ Done · `Priority`: P0 · `Size`: M · `Depends on`: P3 page composition · `Agent`: `general-purpose`
(build) → `bymax-quality:typescript-reviewer` (scroll-progress logic) → `bymax-quality:tester`
(progress/idx math) → `bymax-quality:code-reviewer` (before ✅)

**Description**
Build the pharmacokinetic section's **shell**: a 300vh `<section id="nivel">`, a `position: sticky; top: 66px`
two-column frame (`height: calc(100vh - 66px)`), the eyebrow, the three absolutely-stacked `.pin-text` frames + the
`.pin-progress` three-dot indicator, and the **scroll-progress switcher** that cross-fades frames and advances dots.
The chart goes in 4.2; here, leave the left `.pin-visual` column as a slot (4.2 fills it). Below 1024px the whole
thing collapses to a **static vertical stack** (no sticky, all frames visible, dots hidden). Client island.

**Acceptance criteria**
- [x] Renders `section.pin#nivel` 300vh tall; inner `.pin-sticky` is `position: sticky; top: 66px`,
      `height: calc(100vh - 66px)`, two equal columns, centered, matching `landing.css` 306–323.
- [x] Three `.pin-text` frames are absolutely stacked in a 300px-tall `.pin-frame`; exactly one has `.active`
      (opacity 1 / `translateY(0)`), others fade with the 500ms transition; `.frame-num` reads `01 / 03` … `03 / 03`;
      copy matches HTML 189–204 verbatim.
- [x] Scroll switcher computes `prog` from `getBoundingClientRect()`:
      `total = section.offsetHeight - innerHeight`, `prog = clamp(-rect.top/total, 0, 0.999)`,
      `idx = floor(prog * frameCount)`; sets `.active` on text frame `idx` and dot `idx`. Identical behavior to
      `landing.js` 94–109. Runs once on mount and on every scroll.
- [x] Scroll handler is `{ passive: true }` and **rAF-throttled** (single coalesced rAF via a `ticking` flag); the
      listener is removed on unmount.
- [x] `.pin-progress` = three 34×2px bars; active bar is lime; advances in lockstep with the active frame.
- [x] **< 1024px**: `.pin` height auto, `.pin-sticky` static single column, all `.pin-text` relative + visible,
      `.pin-progress` hidden (matches `landing.css` 318–323). No scroll math needed there (it still runs harmlessly,
      or is short-circuited via a matchMedia guard — your call, but the visual must match).
- [x] **Reduced-motion**: frame `.active` switching still works but with no transition; nothing breaks. On the
      mobile static stack this is automatic. Matches preview behavior.
- [x] Matches preview at every breakpoint; reduced-motion off shows final state; native APIs only.
- [x] **Universal gates** pass (see below).

**Files to create / modify**
- ✚ `apps/landing/src/components/sections/PharmacokineticPin.tsx` — section shell (Server Component wrapper that
  renders static markup + mounts the client switcher; `.pin-visual` left as a `children`/slot for the 4.2 chart).
- ✚ `apps/landing/src/components/sections/PharmacokineticPin.client.tsx` — `'use client'` switcher: refs to the
  section + text frames + dots, the rAF-throttled scroll effect, the active-index state. *(If cleaner, fold the
  client logic into a hook — see next file — and keep this thin.)*
- ✚ `apps/landing/src/hooks/useStickyPinProgress.ts` — reusable hook: given a section ref + frame count, returns the
  active index; owns the rAF-throttled scroll listener + `getBoundingClientRect` math. **This is the testable unit.**
- ✎ `apps/landing/src/app/page.tsx` *(or the P3 page file — confirm exact path)* — mount
  `<PharmacokineticPin>` where P3 left the `#nivel` slot, wrapping the 4.2 chart as its visual child.

> **Agent prompt (EN)**
> ```
> ROLE: senior frontend engineer (scroll-driven UI) on the Bymax Bio landing.
> PROJECT: Bymax Bio landing — dark clinical marketing page. STACK: Next 16 (App Router, RSC) · React 19 ·
>   Tailwind v4 (@theme tokens in CSS) · native CSS + IntersectionObserver/rAF/scroll. NO motion/lenis/GSAP.
> CURRENT PHASE: 4 (sections-signature) — Task 4.1 of 5 (FIRST). Builds the sticky-pin SHELL; 4.2 adds the chart.
> PRECONDITIONS: P0–P3 done. Tokens + global @keyframes (incl. `draw`) + reduced-motion base block live in
>   globals.css. Primitives (Eyebrow, etc.) exist in components/ui. The landing page is composed (P3) with a slot/
>   anchor for the `#nivel` section.
> REQUIRED READING (only these slices):
>   - docs/tasks/README.md (format, gates, Specialist-Agents, self-update protocol).
>   - docs/landing/preview/Bymax Bio Landing.html lines 150–209 (section.pin#nivel markup — port the structure;
>     leave the `.pin-visual`/`.pk-card` subtree as a slot for 4.2).
>   - docs/landing/preview/landing.css lines 306–323 (.pin, .pin-sticky, .pin-frame, .pin-text, .pin-progress + the
>     <=1024px collapse) and 497–506 (reduced-motion).
>   - docs/landing/preview/landing.js lines 94–109 (the EXACT switcher math to replicate).
> TASK: Recreate the pharmacokinetic sticky-pin shell + the scroll-progress frame/dot switcher as a minimal client
>   island, collapsing to a static stack < 1024px. Keep the 66px nav offset.
> DELIVERABLES (exact paths, small skeletons only — preview is the source of truth):
>   1. components/sections/PharmacokineticPin.tsx — RSC wrapper. Renders <section className="pin" id="nivel"> →
>      .pin-sticky → left .pin-visual (render {children} here = the 4.2 chart) + right .pin-text-stack (Eyebrow,
>      .pin-frame with the 3 .pin-text frames + .frame-num + copy verbatim from HTML, and .pin-progress 3 dots).
>      Mount the client switcher passing the frame count (3). Sketch:
>        // <section className="pin" id="nivel"> … <div className="pin-text-stack"> … <PinSwitcher frames={3}/> …
>   2. components/sections/PharmacokineticPin.client.tsx — 'use client'. Thin: holds refs, calls
>      useStickyPinProgress, applies the active index to text frames + dots (toggle the 'active' class / data attr).
>   3. hooks/useStickyPinProgress.ts — 'use client' hook. Signature:
>        export function useStickyPinProgress(sectionRef: RefObject<HTMLElement>, frameCount: number): number
>      Internals (mirror landing.js 94–109 EXACTLY):
>        const total = el.offsetHeight - window.innerHeight
>        const prog  = Math.min(Math.max(-rect.top / total, 0), 0.999)
>        const idx   = Math.floor(prog * frameCount)
>      rAF-throttle: a `ticking` ref; on 'scroll' { passive:true } schedule one rAF that reads rect, computes idx,
>      setState only when it changed, then clears ticking. Call once on mount. Cleanup removes the listener + cancels
>      any pending rAF. Guard `total <= 0` (mobile/auto-height) → return 0. JSDoc it.
>   4. Mount <PharmacokineticPin> in the landing page where P3 left the #nivel slot; pass the 4.2 chart as children
>      (until 4.2 lands, a placeholder child is fine but DO NOT delete the .pin-visual slot).
> CONSTRAINTS:
>   - rAF-throttle the scroll handler (single coalesced rAF; passive listener). Never write layout in the read.
>   - Keep top:66px / height:calc(100vh - 66px); source the 66px the same way the nav does — do not invent a value.
>   - < 1024px: rely on the CSS collapse (static stack, dots hidden). Optionally short-circuit the hook via
>     matchMedia('(min-width:1024px)') so no work runs on mobile.
>   - Tokens only (no hex). Client subtree minimal. JSDoc exports. English comments (why). File < 200 lines each.
>   - Zero suppression. WCAG AA. Full reduced-motion parity (active switching with no transition; nothing breaks).
> VERIFICATION:
>   - `turbo run type-check` → 0 errors. `turbo run lint` → 0 errors / 0 new warnings on touched files.
>   - `pnpm --filter @bymax/landing build` → succeeds.
>   - Tests (bymax-quality:tester) on useStickyPinProgress idx/clamp math: assert prog clamps to [0,0.999], idx ∈
>     [0,frameCount-1] across rect.top sweeps, total<=0 ⇒ 0, boundary prog→idx transitions are exact (floor).
>   - Manual: desktop — scroll through the 300vh section; the 3 text frames cross-fade and the 3 dots advance exactly
>     as the preview; nav never overlaps the sticky frame. Resize < 1024px — collapses to a static stack, dots gone.
>     Toggle prefers-reduced-motion — no janky transitions; final readable state.
>   - Hand off the scroll/idx logic to bymax-quality:typescript-reviewer; run bymax-quality:code-reviewer before ✅.
> COMPLETION PROTOCOL: apply the README Self-update protocol (set 4.1 ✅; tick boxes; update Task index row; bump
>   header Progress + Last updated; update the P4 row + Overall % in the roadmap; append a Completion-log line).
>   Do NOT commit unless the user asks.
> ```

---

### 4.2 — PK SVG chart with scroll-triggered line draw

`Status`: ✅ Done · `Priority`: P0 · `Size`: M · `Depends on`: 4.1 · `Agent`: `general-purpose` (build) →
`bymax-quality:typescript-reviewer` (path-length logic) → `bymax-quality:code-reviewer` (before ✅)

**Description**
Build the `.pk-card` SVG chart that fills the 4.1 `.pin-visual` slot: a `viewBox="0 0 460 240"` chart with grid
lines, a confidence **band**, the **MEASURED** line (`.pk-line.draw-line`) that draws itself on scroll, a dashed
**projection**, a "now" vertical line, the data **dot**, axis labels (Hoje / Dose / Próxima), and the legend
(Medido / Projeção / Margem). Plus the card header (`Nível estimado · Retatrutida`, `11,7 mg`, `No pico` pill). The
line-draw uses `--len` from `getTotalLength()` (or a precomputed constant) and animates via `.in` triggered by an
IntersectionObserver (threshold 0.4), exactly like `landing.js` 33–47 + `@keyframes draw` (`landing.css` 344–346).

**Acceptance criteria**
- [x] SVG `viewBox="0 0 460 240"`, `width="100%"`, `preserveAspectRatio="xMidYMid meet"`, carries an `aria-label`
      (e.g. "Curva de concentração estimada na corrente"); all inner shapes `aria-hidden`/decorative.
- [x] All elements reproduced with the **exact** coordinates/`d` from HTML 161–184: 4 grid lines, the `.pk-band`
      path, the `.pk-line.draw-line` path, the dashed `.pk-proj` path, the `.pk-now` vertical line, the `.pk-dot`
      circle (cx 250 cy 79 r 5), and the three `<text class="pk-axis">` labels.
- [x] Styling matches `landing.css` 327–343: lime 2.5px round line, soft-lime `6 6`-dashed projection, lime-13%
      band fill, hairline grid, hairline-strong `3 3`-dashed now-line, lime dot with the lime drop-shadow filter.
- [x] `.pk-card` header: mono uppercase label, 38px display value `11,7` + lime ` mg`, a `pill-success` "No pico";
      legend row = solid "Medido", dashed "Projeção", band-swatch "Margem" (HTML 154–185, CSS 327–336).
- [x] **Line draw**: `--len` is set to the measured/precomputed length of the `.pk-line` path; on the path entering
      view (IO threshold 0.4) the `.in` class is added → `@keyframes draw 1.6s ease forwards` runs the
      `stroke-dashoffset` from `--len` → 0. Draws **once** (unobserve after firing).
- [x] **Reduced-motion**: `.draw-line { stroke-dashoffset: 0 }` (final, fully-drawn) and no animation — matches
      `landing.css` 502. No IO-gated reveal in that mode (final state on first paint).
- [x] `--len` is **never** left unset (no fully-drawn line flashing on load before JS); document precompute-vs-measure.
- [x] Matches preview at every breakpoint; reduced-motion off shows final state; native APIs only.
- [x] **Universal gates** pass.

**Files to create / modify**
- ✚ `apps/landing/src/components/sections/PkChart.tsx` — the `.pk-card` + inline SVG markup (can be a Server
  Component for the static SVG; the draw trigger is a tiny client wrapper/child).
- ✚ `apps/landing/src/components/sections/PkChart.client.tsx` *(or fold into the hook below)* — `'use client'`:
  measures/sets `--len` on the `.pk-line` path and adds `.in` via IntersectionObserver (threshold 0.4, once).
- ✚ `apps/landing/src/hooks/useDrawOnView.ts` — reusable hook: takes a path ref (+ optional precomputed length),
  sets `--len`, and toggles a "drawn" flag when the path enters view; honors reduced-motion (immediate final state).
  **This is the testable unit** (the length-resolution + once-only fire).
- ✎ `apps/landing/src/components/sections/PharmacokineticPin.tsx` — render `<PkChart/>` as the `.pin-visual` child.

> **Agent prompt (EN)**
> ```
> ROLE: senior frontend engineer (SVG data-viz + scroll) on the Bymax Bio landing.
> PROJECT: Bymax Bio landing. STACK: Next 16 RSC · React 19 · Tailwind v4 · native CSS + IO/rAF. NO motion/lenis.
> CURRENT PHASE: 4 (sections-signature) — Task 4.2 of 5 (MIDDLE). Fills the 4.1 `.pin-visual` slot with the chart.
> PRECONDITIONS: 4.1 shipped (the sticky-pin shell renders the `.pin-visual` slot). Global `@keyframes draw` +
>   reduced-motion `.draw-line { stroke-dashoffset:0 }` are in globals.css. Tokens live.
> REQUIRED READING (only these slices):
>   - docs/tasks/README.md (gates + self-update).
>   - docs/landing/preview/Bymax Bio Landing.html lines 153–185 (the .pk-card + <svg viewBox="0 0 460 240"> — copy
>     every coordinate and `d` EXACTLY; it is the source of truth).
>   - docs/landing/preview/landing.css lines 327–346 (.pk-* styles, .draw-line, @keyframes draw) and 502
>     (reduced-motion override).
>   - docs/landing/preview/landing.js lines 33–47 (getTotalLength → --len, IO threshold 0.4, add .in once).
> TASK: Recreate the PK chart card + the scroll-triggered MEASURED-line draw. aria-label the <svg>.
> DELIVERABLES (exact paths; preview is the truth — do not redesign the curve):
>   1. components/sections/PkChart.tsx — the .pk-card: .pk-head (mono label, 38px "11,7" + lime " mg", pill-success
>      "No pico"); the <svg viewBox="0 0 460 240" width="100%" preserveAspectRatio="xMidYMid meet"
>      aria-label="…"> with grid lines, .pk-band path, .pk-line.draw-line path, .pk-proj dashed path, .pk-now line,
>      .pk-dot circle, 3 .pk-axis <text> (Hoje/Dose/Próxima); the .pk-legend (Medido/Projeção/Margem). Decorative
>      shapes aria-hidden. Wrap the path in the client draw trigger.
>   2. hooks/useDrawOnView.ts — 'use client'. Signature:
>        export function useDrawOnView(pathRef: RefObject<SVGPathElement>, opts?: { length?: number }): boolean
>      Behavior: on mount, length = opts.length ?? pathRef.current.getTotalLength(); set
>      pathRef.current.style.setProperty('--len', String(length)). If reduced-motion → return true immediately
>      (CSS forces stroke-dashoffset:0). Else IO threshold 0.4 → on intersect set drawn=true (add `.in`), unobserve.
>      Cleanup disconnects. JSDoc. (If you precompute the constant length from the fixed `d`, accept it via
>      opts.length and SKIP the runtime getTotalLength — document the choice in a comment.)
>   3. components/sections/PkChart.client.tsx (optional) — thin client wrapper that wires useDrawOnView to the path
>      ref and toggles the `.in` class. Keep PkChart.tsx mostly static.
>   4. Render <PkChart/> as the .pin-visual child inside PharmacokineticPin.tsx.
> CONSTRAINTS:
>   - Precompute OR runtime-measure the path length — pick one, document why; NEVER leave --len unset.
>   - Draw fires once (unobserve after). Tokens only (no hex). aria-label on the SVG; decorative shapes aria-hidden.
>   - Reduced-motion: fully-drawn line, no animation, no IO gate (final state on first paint).
>   - Zero suppression. JSDoc exports. English comments (why). File < 200 lines. WCAG AA.
> VERIFICATION:
>   - `turbo run type-check` → 0. `turbo run lint` → 0 new. `pnpm --filter @bymax/landing build` → ok.
>   - Manual: scroll the chart into view — the lime line draws over ~1.6s once; band/projection/now/dot/axes/legend
>     match the preview pixel-for-pixel; resizing keeps the SVG crisp (it's viewBox-scaled). prefers-reduced-motion →
>     line is already fully drawn, no animation.
>   - Hand off the path-length/once-fire logic to bymax-quality:typescript-reviewer; run code-reviewer before ✅.
> COMPLETION PROTOCOL: README Self-update protocol (4.2 ✅; tick boxes; Task index; header Progress + date; roadmap
>   P4 row + Overall %; Completion-log line). No commit unless asked.
> ```

---

### 4.3 — Register section (grid-2 copy + PhoneFrame + 2 reminder HUDs)

`Status`: ✅ Done · `Priority`: P1 · `Size`: S · `Depends on`: P3, P2 (`PhoneFrame`/`GlassHud`) · `Agent`:
`general-purpose` (build) → `bymax-quality:code-reviewer` (before ✅)

**Description**
Build the "Registre uma aplicação em 4 toques" section: a `.container.grid-2` (copy left + a centered phone right).
Left = eyebrow, `display-lg` headline (with the `<br>`), `body-lg` paragraph, and a three-item `.price-features`
list (lime check icons). Right = a `.hero-stage` containing the `PhoneFrame` (screen-register, `width:262px`) plus
two floating reminder `GlassHud`s — "Hora da aplicação" (top-left) and "Pese-se hoje" (bottom-right). Mostly static;
reuse the P2 primitives. Reveal-on-scroll uses the existing P2 `Reveal` wrapper (no new observer).

**Acceptance criteria**
- [x] `.container.grid-2`, `align-items:center`, `gap` = `--space-5xl`; collapses to one column < 768px
      (`landing.css` 105). Copy column matches HTML 214–223 verbatim (eyebrow, headline w/ `<br>`, paragraph, the 3
      `.price-features` items incl. the inline "Agora · 3h atrás · Ontem" emphasis).
- [x] `.price-features` list = lime 16px check SVG + 14px body text per item (`landing.css` 443–445), using the P2
      inline check icon (HTML 219–221 path `M20 6L9 17l-5-5`).
- [x] Right column = `.hero-stage` (height ~600px) with the `PhoneFrame` (screen-register image, `width:262px`,
      un-rotated/centered) + two `GlassHud`s positioned per HTML 226–233 (top:8%/left:-4% and
      bottom:12%/right:-4%); HUD label "Lembrete", value 17px ("Hora da aplicação" / "Pese-se hoje"); HUD chrome per
      `landing.css` 267–282.
- [x] Phone image uses `next/image` (optimized, correct dimensions, alt text from HTML 225); no raw `<img>` 1.x MB.
- [x] Reveal-on-scroll via the existing P2 `Reveal` (`reveal`/`reveal-d1`) — no new IntersectionObserver here.
- [x] Matches preview at every breakpoint; reduced-motion off shows final state; native APIs only.
- [x] **Universal gates** pass.

**Files to create / modify**
- ✚ `apps/landing/src/components/sections/RegisterSection.tsx` — Server Component composing the grid, copy,
  `PhoneFrame`, and the two `GlassHud`s; wrapped in the P2 `Reveal`.
- ✎ `apps/landing/src/app/page.tsx` *(or the P3 page file)* — mount `<RegisterSection/>` after the pin section.

> **Agent prompt (EN)**
> ```
> ROLE: senior frontend engineer on the Bymax Bio landing.
> PROJECT: Bymax Bio landing. STACK: Next 16 RSC · React 19 · Tailwind v4 · native CSS + IO/rAF. NO motion/lenis.
> CURRENT PHASE: 4 (sections-signature) — Task 4.3 of 5 (MIDDLE). Mostly static; assembles P2 primitives.
> PRECONDITIONS: P2 PhoneFrame + GlassHud + Reveal + inline check icon exist in components/ui. Tokens live.
>   The screen-register asset is available to next/image (placed/optimized in P3 asset work).
> REQUIRED READING (only these slices):
>   - docs/tasks/README.md (gates + self-update).
>   - docs/landing/preview/Bymax Bio Landing.html lines 211–236 (the whole register section markup — port verbatim).
>   - docs/landing/preview/landing.css lines 104–105 (grid-2 collapse), 267–282 (.hud), 443–445 (.price-features),
>     249–250 (.hero-stage heights).
> TASK: Recreate the "Registre uma aplicação em 4 toques" section: grid-2 copy + a centered PhoneFrame with two
>   floating reminder GlassHuds. Reuse P2 primitives; reveal via the existing Reveal wrapper.
> DELIVERABLES (exact paths; preview is the truth):
>   1. components/sections/RegisterSection.tsx — RSC. <Section><Container className="grid-2 …">:
>      LEFT (Reveal): <Eyebrow>Registro sem fricção</Eyebrow>, display-lg headline "Registre uma aplicação<br>em 4
>        toques.", body-lg paragraph (HTML 217), <ul className="price-features"> with the 3 items (use the P2 check
>        icon; keep the "Agora · 3h atrás · Ontem" inline emphasis from HTML 219).
>      RIGHT (Reveal reveal-d1): <div className="hero-stage" style height:600px>: <PhoneFrame src={screenRegister}
>        alt="…" width=262 /* centered, no rotation */ /> + two <GlassHud> — top-left "Lembrete / Hora da aplicação",
>        bottom-right "Lembrete / Pese-se hoje" (value 17px). Position per HTML 226–233.
>      Use next/image inside PhoneFrame (or pass an optimized image); alt from HTML 225.
> CONSTRAINTS:
>   - Reuse P2 PhoneFrame/GlassHud/Reveal/Eyebrow — do NOT hand-roll new chrome or a new observer.
>   - Tokens only (no hex). next/image for the phone (no 1.x MB raw <img>). English comments. JSDoc exports.
>   - Zero suppression. WCAG AA (real HUD text, decorative SVGs aria-hidden). File < 200 lines.
> VERIFICATION:
>   - `turbo run type-check` → 0. `turbo run lint` → 0 new. `pnpm --filter @bymax/landing build` → ok.
>   - Manual: desktop — copy left, phone centered with the two HUDs floating exactly as the preview; < 768px stacks
>     to one column; phone + HUDs reflow per preview. Reveal fades in on scroll; reduced-motion → visible final state.
>   - Run bymax-quality:code-reviewer before ✅.
> COMPLETION PROTOCOL: README Self-update protocol (4.3 ✅; boxes; Task index; header; roadmap P4 + Overall %;
>   Completion-log line). No commit unless asked.
> ```

---

### 4.4 — Adherence heatmap (JSX cells + staggered fill + 2 counters)

`Status`: ✅ Done · `Priority`: P0 · `Size`: M · `Depends on`: P3, P2 (`MetricCounter`) · `Agent`:
`general-purpose` (build) → `bymax-quality:typescript-reviewer` (stagger/IO logic) → `bymax-quality:tester`
(count-up math) → `bymax-quality:code-reviewer` (before ✅)

**Description**
Build the "90 dias de protocolo, em um relance" section: a `.container.grid-2` with the heatmap card left and copy +
metrics right. The heatmap is a `.heatmap` grid of **90 cells rendered in JSX** from a typed `pattern` array (15
cols × 6 rows) — **no inline `<script>`, no `createElement`**. On scroll into view (IO threshold 0.3) the cells fill
in staggered: cell `i` gets its level class `.l1`–`.l4` after `i * 9ms` (level 0 stays empty). The right column has
the eyebrow, headline, paragraph, and a `.metrics-row` with two `MetricCounter`s (86% and 78 dias) that count up on
view. The card header is "Adesão diária" + a "▲ 12%" mono badge; the `.heatmap-legend` runs Menos → Mais.

**Acceptance criteria**
- [x] `.container.grid-2` (align-items center, `gap` `--space-5xl`); left = `.screenshot-card` with the
      "Adesão diária"/"▲ 12%" header, the `.heatmap`, and the `.heatmap-legend`; right = copy + `.metrics-row`.
      Markup matches HTML 238–271.
- [x] **90 cells rendered in JSX** from a typed `pattern: number[]` (length 90, values 0–4) ported **exactly** from
      HTML 644. The grid is `repeat(15, 1fr)`, `gap:4px`, square cells, 3px radius, `surface-2` empty bg
      (`landing.css` 355–360). Cell level → class `l1`/`l2`/`l3`/`l4` (`l0` = empty).
- [x] **Staggered fill** on view: IO threshold 0.3 fires once; for each cell, if level ≠ 0, add `l{level}` after
      `i * 9ms`. Identical to `landing.js` 76–92. Fires once (disconnect after).
- [x] `.heatmap-legend` = "Menos" + 5 swatches (surface-2 → lime via the documented rgba scale) + "Mais"
      (HTML 247–253, CSS 361–362).
- [x] `.metrics-row` (column, `gap` `--space-xl`, each `.metric` with a 2px lime-hairline left border): two
      `MetricCounter`s — `86` suffix `%` and `78` suffix ` dias` — counting up from 0 over 1500ms ease-out-cubic on
      view (IO threshold 0.6), captions from HTML 262/266 (`landing.css` 81, 348–352; `landing.js` 49–74).
- [x] **Reduced-motion**: heatmap fills immediately (`i*0ms`, final pattern visible) and counters show final values
      (no animation) — matches `landing.js` 55/83 reduced branch.
- [x] Heatmap container is accessible (`aria-label`, e.g. "Heatmap de adesão de 90 dias"); cells decorative
      (aria-hidden).
- [x] Matches preview at every breakpoint; reduced-motion off shows final state; native APIs only.
- [x] **Universal gates** pass (incl. count-up tests).

**Files to create / modify**
- ✚ `apps/landing/src/components/sections/AdherenceHeatmap.tsx` — Server Component: the grid-2, the
  `.screenshot-card` header + legend + copy + `.metrics-row` (reusing P2 `MetricCounter`); renders the heatmap via
  the cells subcomponent.
- ✚ `apps/landing/src/components/sections/HeatmapGrid.client.tsx` — `'use client'`: renders the 90 `<div className="cell">`
  from the pattern, and runs the staggered fill via IO (threshold 0.3) + per-cell `setTimeout(i*9ms)`; reduced-motion
  → immediate.
- ✚ `apps/landing/src/components/sections/heatmapPattern.ts` — the typed `pattern` array (90 ints) + a JSDoc note it
  mirrors the preview; `as const` / `readonly number[]`. **Single source for the cells.**
- ✎ `apps/landing/src/app/page.tsx` *(or the P3 page file)* — mount `<AdherenceHeatmap/>` after the register
  section; ensure a `LimeDivider` follows it (HTML 273) before the PDF section (4.5).

> **Agent prompt (EN)**
> ```
> ROLE: senior frontend engineer (scroll-driven UI + data-viz) on the Bymax Bio landing.
> PROJECT: Bymax Bio landing. STACK: Next 16 RSC · React 19 · Tailwind v4 · native CSS + IO/rAF. NO motion/lenis.
> CURRENT PHASE: 4 (sections-signature) — Task 4.4 of 5 (MIDDLE). Heatmap MUST render in JSX (no inline <script>).
> PRECONDITIONS: P2 MetricCounter (rAF count-up client primitive) + Reveal + Eyebrow + LimeDivider exist. Tokens +
>   the rgba(163,255,60,…) lime scale + reduced-motion base block live in globals.css.
> REQUIRED READING (only these slices):
>   - docs/tasks/README.md (gates + self-update).
>   - docs/landing/preview/Bymax Bio Landing.html lines 238–271 (heatmap section markup) and 640–651 (the inline
>     <script> — port ONLY the 90-int `pattern` array into a TS module; DROP the script + createElement).
>   - docs/landing/preview/landing.css lines 81 (.mono-counter), 184–207 (.screenshot-card), 348–362 (.metrics-row,
>     .metric, .heatmap, .cell levels, .heatmap-legend) and 497–505 (reduced-motion).
>   - docs/landing/preview/landing.js lines 49–74 (count-up; reuse P2 MetricCounter which already implements this)
>     and 76–92 (heatmap staggered fill — replicate threshold 0.3, i*9ms, once).
> TASK: Recreate the adherence heatmap section. Render the 90 cells in JSX from a typed pattern array; stagger the
>   l1–l4 fill on scroll; add the two count-up metrics.
> DELIVERABLES (exact paths; preview is the truth):
>   1. components/sections/heatmapPattern.ts — export const pattern: readonly number[] = [ …90 ints, EXACTLY from
>      HTML 644… ] as const. JSDoc: "mirrors the preview's adherence pattern (15×6 = 90 days), values 0–4".
>   2. components/sections/HeatmapGrid.client.tsx — 'use client'. Renders pattern.map((lvl,i) =>
>      <div key={i} className="cell" data-lvl={lvl} />) inside <div className="heatmap" aria-label="…">. Effect:
>      IO threshold 0.3, once → for each cell ref, if lvl !== 0 schedule setTimeout(() => add `l{lvl}`, reduced ? 0
>      : i*9). Cleanup clears timers + disconnects observer. Reduced-motion → fill immediately. JSDoc.
>   3. components/sections/AdherenceHeatmap.tsx — RSC. <Section><Container className="grid-2 …">:
>      LEFT (Reveal, .screenshot-card surface-1): header row "Adesão diária" (display 26px 400) + mono lime "▲ 12%";
>        <HeatmapGrid/>; <div className="heatmap-legend">Menos {5 swatches} Mais</div> (HTML 247–253).
>      RIGHT (Reveal reveal-d1): <Eyebrow>Consistência vira evidência</Eyebrow>, display-lg headline, body-lg
>        paragraph; <div className="metrics-row"> two <div className="metric"> each wrapping a <MetricCounter
>        value={86} suffix="%" /> and <MetricCounter value={78} suffix=" dias" /> with captions (HTML 262/266).
>   4. Mount <AdherenceHeatmap/> then a <LimeDivider/> (HTML 273) before the PDF section.
> CONSTRAINTS:
>   - Heatmap cells are JSX from the typed array — NO inline <script>, NO document.createElement.
>   - Stagger: threshold 0.3, i*9ms, fires once. Counters: reuse P2 MetricCounter (1500ms ease-out-cubic, threshold
>     0.6, count once). Reduced-motion → immediate final state for both.
>   - Tokens / documented rgba lime scale only (no new hex). aria-label the heatmap; cells aria-hidden.
>   - Zero suppression. JSDoc exports. English comments (why). Files < 200 lines. WCAG AA.
> VERIFICATION:
>   - `turbo run type-check` → 0. `turbo run lint` → 0 new. `pnpm --filter @bymax/landing build` → ok.
>   - Tests (bymax-quality:tester) for the count-up math (P2 MetricCounter hook if not already covered): 0→target
>     over 1500ms ease-out-cubic, correct decimals/suffix, reduced-motion ⇒ instant final value. If the stagger
>     scheduling is non-trivial, unit-test the delay map (i ⇒ i*9, level 0 ⇒ no class).
>   - Manual: scroll the section in — cells light up in a left-to-right wave (~9ms apart) to the preview pattern;
>     the two metrics tick 0→86%/0→78 dias; legend + header match. prefers-reduced-motion → instant final heatmap +
>     final numbers, no animation.
>   - Hand off stagger/IO + count-up logic to bymax-quality:typescript-reviewer; run code-reviewer before ✅.
> COMPLETION PROTOCOL: README Self-update protocol (4.4 ✅; boxes; Task index; header; roadmap P4 + Overall %;
>   Completion-log line). No commit unless asked.
> ```

---

### 4.5 — PDF-for-doctor mock (grid-2 copy + rotated light card)

`Status`: ✅ Done · `Priority`: P1 · `Size`: S · `Depends on`: P3 · `Agent`: `general-purpose` (build) →
`bymax-quality:code-reviewer` (before ✅)

**Description**
Build the "Um relatório pronto pro seu médico." section: a `.container.grid-2` with copy left + the rotated light
`.pdf-mock` card right. Left = eyebrow, `display-lg` headline, `body-lg` paragraph, a three-item `.price-features`
list, and a `pill-tag` "Bymax Bio registra, não prescreve." (mono). Right = the `.pdf-mock` (a light "printed paper"
card, `rotate(-1.5deg)`) with a head (title + meta), four `.pdf-row`s, a section label, and the `.pdf-bars` mini bar
chart (last bar `.hi`). Fully static. The PDF card uses an intentional **non-brand print palette** (light paper) —
encapsulate those colors, do not pollute the brand tokens.

**Acceptance criteria**
- [x] `.container.grid-2` (align-items center, `gap` `--space-5xl`); collapses to one column < 768px. Copy column
      matches HTML 278–288 verbatim (eyebrow, headline, paragraph, the 3 `.price-features` items, the `pill pill-tag`
      mono "Bymax Bio registra, não prescreve.").
- [x] `.pdf-mock` reproduces HTML 290–303: `.pdf-head` (title "Relatório de protocolo" + right-aligned meta
      "BYMAX BIO / 01 mar – 30 mai 2026 / Gerado no aparelho"), four `.pdf-row`s (Medicamento/Aplicações/Adesão/
      Variação de peso with their values), a `.pdf-section-label` "Peso · últimos 90 dias", and `.pdf-bars` with 7
      bars at the exact heights (88/80/72/66/58/52/44%) — last bar gets `.hi`.
- [x] Styling matches `landing.css` 365–375: light paper card `rotate(-1.5deg)`, the print typography (display title,
      mono meta/values), the bar chart greens. The light/print colors are encapsulated as named CSS vars / a scoped
      block documented as "intentional non-brand print palette" (the sanctioned exception in the phase rules).
- [x] Reveal-on-scroll via the existing P2 `Reveal` (`reveal`/`reveal-d1`) — no new observer.
- [x] Matches preview at every breakpoint; reduced-motion off shows final state; native APIs only.
- [x] **Universal gates** pass.

**Files to create / modify**
- ✚ `apps/landing/src/components/sections/PdfForDoctor.tsx` — Server Component: grid-2 copy (with the `Pill` tag) +
  the `.pdf-mock` card markup; wrapped in `Reveal`. Scope the print palette here (CSS module or a small token block).
- ✎ `apps/landing/src/app/page.tsx` *(or the P3 page file)* — mount `<PdfForDoctor/>` after the heatmap +
  divider, before the P5 carousel slot.

> **Agent prompt (EN)**
> ```
> ROLE: senior frontend engineer on the Bymax Bio landing.
> PROJECT: Bymax Bio landing. STACK: Next 16 RSC · React 19 · Tailwind v4 · native CSS + IO/rAF. NO motion/lenis.
> CURRENT PHASE: 4 (sections-signature) — Task 4.5 of 5 (LAST). Fully static; closes the phase.
> PRECONDITIONS: P2 Section/Container/Eyebrow/Pill/Reveal + inline check icon exist. Tokens live.
> REQUIRED READING (only these slices):
>   - docs/tasks/README.md (gates + self-update; this is the LAST task — also confirm the phase's acceptance
>     criteria all hold before flipping the header to done).
>   - docs/landing/preview/Bymax Bio Landing.html lines 275–306 (the whole PDF section markup — port verbatim).
>   - docs/landing/preview/landing.css lines 365–375 (.pdf-* — the print palette + rotate + bars) and 104–105
>     (grid-2 collapse), 443–445 (.price-features).
> TASK: Recreate the "Um relatório pronto pro seu médico." section: grid-2 copy + a rotated light .pdf-mock card.
> DELIVERABLES (exact paths; preview is the truth):
>   1. components/sections/PdfForDoctor.tsx — RSC. <Section><Container className="grid-2 …">:
>      LEFT (Reveal): <Eyebrow>Pronto pra consulta</Eyebrow>, display-lg headline "Um relatório pronto pro seu
>        médico.", body-lg paragraph (HTML 281), <ul className="price-features"> 3 items (P2 check icon), then
>        <Pill className="pill-tag" mono>Bymax Bio registra, não prescreve.</Pill>.
>      RIGHT (Reveal reveal-d1): <div className="pdf-mock"> (light paper, rotate(-1.5deg)): .pdf-head (.pdf-title +
>        .pdf-meta), 4 × .pdf-row (k/v), .pdf-section-label, .pdf-bars with 7 <span> at heights
>        88/80/72/66/58/52/44% (last span className="hi"). All values verbatim from HTML 291–301.
>      Encapsulate the print colors (paper #fbfbf8, ink #15140f, greys, bars #cdd9bf/#6abf20) as named CSS vars /
>      a scoped block, commented "intentional non-brand print palette".
> CONSTRAINTS:
>   - Reuse P2 primitives; no new observer (Reveal handles entrance). Brand tokens elsewhere — the ONLY hex allowed
>     is the scoped print palette, documented.
>   - Zero suppression. JSDoc exports. English comments (why). File < 200 lines. WCAG AA (decorative bars aria-hidden).
> VERIFICATION:
>   - `turbo run type-check` → 0. `turbo run lint` → 0 new. `pnpm --filter @bymax/landing build` → ok.
>   - Manual: desktop — copy left, the tilted light PDF card right with head/rows/bars matching the preview; the
>     last bar is the lime-green .hi; < 768px stacks to one column. Reveal fades in; reduced-motion → visible final.
>   - Run bymax-quality:code-reviewer before ✅. As the LAST task, verify all four P4 sections compose in the page
>     in document order (pin → register → heatmap → divider → pdf) and the phase Definition-of-Done holds.
> COMPLETION PROTOCOL: README Self-update protocol (4.5 ✅; boxes; Task index; header → Progress 5/5 + date; roadmap
>   P4 row → ✅ + Overall %; Completion-log line). No commit unless asked.
> ```

---

## Completion log

> Append-only. One line per task completion: `- <N.x> ✅ YYYY-MM-DD — <one-line summary>`.

- 4.1 ✅ 2026-06-04 — Pharmacokinetic sticky-pin shell + scroll-progress switcher (300vh pin, `top: var(--nav-offset)`, Server Component with a behavior-only `PinScrollSync` client island doing rAF-throttled passive scroll + pure `computePinIndex`, data-driven frame/dot cross-fade, <1024px static stack).
- 4.2 ✅ 2026-06-04 — PK SVG chart (`viewBox 0 0 460 240`) with the MEASURED line drawing on scroll via `useDrawOnView` (`getTotalLength` → `--len`, IO 0.4, `@keyframes draw`), band/projection/now/dot/axes/legend, `role="img"` label.
- 4.3 ✅ 2026-06-04 — Register section: grid-2 copy + centered `PhoneFrame` (next/image) + two reminder `GlassHud`s (added `valueClassName` for the 17px value), reveal via the shared wrapper.
- 4.4 ✅ 2026-06-04 — Adherence heatmap: 90 JSX cells from the typed `HEATMAP_PATTERN`, staggered IO fill (threshold 0.3, `i*9ms`, once) via per-cell islands, two `MetricCounter`s (86% / 78 dias), Menos→Mais legend.
- 4.5 ✅ 2026-06-04 — PDF-for-doctor mock: grid-2 copy + rotated light `.pdf-mock` card using the scoped, documented non-brand print palette in globals.css; 4 rows + 7-bar mini chart (last `.hi`).
