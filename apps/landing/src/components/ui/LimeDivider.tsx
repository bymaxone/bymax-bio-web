import { type HTMLAttributes } from 'react'

import { cn } from '@/lib/cn'

/**
 * The brand's only chromatic divider — a 1px lime band with a soft outward glow
 * (`.lime-divider`). Purely decorative, so it is `aria-hidden`. Callers wrap it
 * in a `Container` (and usually a `Reveal`), e.g.
 * `<Container><Reveal><LimeDivider /></Reveal></Container>`; the primitive itself
 * is just the band.
 *
 * @param props.className - width/spacing classes merged last via {@link cn}.
 * @returns the decorative lime divider band.
 */
export function LimeDivider({ className, ...rest }: HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      aria-hidden="true"
      className={cn('h-px bg-primary shadow-[0_0_24px_var(--color-lime-a30)]', className)}
      {...rest}
    />
  )
}
