import { Container } from '@/components/ui/Container'

import { HeroCopy } from './HeroCopy'
import { HeroStage } from './HeroStage'
import { SpotlightCursor } from './SpotlightCursor'

/**
 * Hero section wrapper — a Server Component reproducing the preview's
 * `<header class="hero spotlight" id="top">`. It lays the copy column and the
 * phone stage in a `1.05fr / 1fr` grid that stacks to a single column below
 * 1024px, and mounts the `SpotlightCursor` island that drives the lime
 * pointer-glow (the glow itself is the `.spotlight::before` CSS rule).
 *
 * The `hero` and `spotlight` class names are behavioural hooks: `spotlight`
 * enables the CSS glow, and both are queried by the cursor island and the mobile
 * sticky-CTA observer. `overflow-x: clip` lets the fanned phones bleed past the
 * grid without adding a horizontal scrollbar.
 *
 * Top padding drops to 32px on a phone rather than the 64px `Section` uses
 * there, because what sits above this one is the nav bar and not another
 * section: a hairline and a frosted edge already separate them, so the space
 * only has to clear the chrome. At 96px on a 375x812 screen the phone stage
 * begins 17px above the fold and the product is effectively invisible without
 * scrolling; at 32px it clears it by 81px.
 *
 * @returns the hero section.
 */
export function Hero() {
  return (
    <header
      id="top"
      className="hero spotlight relative overflow-x-clip pt-24 pb-16 max-[768px]:pt-8"
    >
      <Container className="grid items-center gap-12 grid-cols-[1.05fr_1fr] max-[1024px]:gap-16 max-[1024px]:grid-cols-[1fr]">
        <HeroCopy />
        <HeroStage />
      </Container>
      <SpotlightCursor />
    </header>
  )
}
