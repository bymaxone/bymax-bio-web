/**
 * Brand names scrolled by the marquee, in the preview's exact order. The six
 * GLP-1 brands carry the `®` mark; the rest are peptides, a hormone, and
 * vitamins. The track renders this list twice so the CSS loop is seamless.
 */
const BRANDS: readonly string[] = [
  'Ozempic®',
  'Wegovy®',
  'Mounjaro®',
  'Zepbound®',
  'Rybelsus®',
  'Saxenda®',
  'BPC-157',
  'TB-500',
  'CJC-1295',
  'Ipamorelin',
  'Testosterona',
  'B12',
  'D3'
]

/** Shared pill styling for one marquee item (dotted lead via `::before`). */
const ITEM_CLASS =
  "inline-flex items-center gap-2 whitespace-nowrap font-body text-[17px] font-semibold text-subtle before:size-[5px] before:rounded-full before:bg-hairline-strong before:content-['']"

/**
 * Brand marquee — a pure-CSS, Server-Component band reproducing the preview's
 * `.marquee`. A single flex track holds the 13 brands rendered twice (26 items)
 * and scrolls via the global `marquee` keyframe (`translateX(0 → -50%)`, 34s
 * linear), so the duplicated half makes the loop seamless. Edge gradients fade
 * both sides into the canvas, and hovering pauses the scroll.
 *
 * There is no JS: the animation is CSS and is paused under reduced motion (the
 * global reduced-motion block stops `.marquee-track`, reinforced here by
 * `motion-reduce:animate-none`). The region is named by `aria-label`; the
 * duplicated half is `aria-hidden` so assistive tech announces each brand once.
 *
 * @returns the brand marquee band.
 */
export function Marquee() {
  return (
    <section
      aria-label="Funciona com todo protocolo"
      className="group relative overflow-hidden border-y border-hairline py-6 before:pointer-events-none before:absolute before:inset-y-0 before:left-0 before:z-2 before:w-[120px] before:bg-[linear-gradient(90deg,var(--color-canvas),transparent)] before:content-[''] after:pointer-events-none after:absolute after:inset-y-0 after:right-0 after:z-2 after:w-[120px] after:bg-[linear-gradient(270deg,var(--color-canvas),transparent)] after:content-['']"
    >
      <div className="marquee-track flex w-max gap-8 animate-[marquee_34s_linear_infinite] group-hover:[animation-play-state:paused] motion-reduce:animate-none">
        {BRANDS.map(brand => (
          <span key={brand} className={ITEM_CLASS}>
            {brand}
          </span>
        ))}
        {BRANDS.map(brand => (
          <span key={`dup-${brand}`} aria-hidden="true" className={ITEM_CLASS}>
            {brand}
          </span>
        ))}
      </div>
    </section>
  )
}
