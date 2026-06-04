import { type HTMLAttributes } from 'react'

import { cn } from '@/lib/cn'

type CardVariant = 'feature' | 'emphasized'

type CardProps = HTMLAttributes<HTMLDivElement> & {
  /** Visual style — defaults to `feature`. */
  variant?: CardVariant
}

/**
 * Base `.card`: surface-1 hairline card, radius-lg, 24px padding, with the
 * Tier-1 hover lift (translateY(-3px) + border brightens over 220ms).
 */
const CARD_BASE =
  'rounded-lg border p-6 transition-[background,border-color,transform] duration-[220ms] ease-[ease] hover:-translate-y-[3px] hover:border-hairline-strong'

/**
 * Per-variant surface/border. `emphasized` recolors the border to lime-faint and
 * lifts the surface to surface-2 (the highlighted/bridge card). Note: DESIGN.md
 * specs a 2px border for emphasized cards, but `landing.css` keeps it 1px and
 * only recolors — we follow `landing.css` (the pixel source of truth).
 */
const CARD_VARIANTS: Record<CardVariant, string> = {
  feature: 'border-hairline bg-surface-1',
  emphasized: 'border-primary-faint bg-surface-2'
}

/**
 * Surface card primitive with the preview's hover lift. Headless about its
 * content — sections compose a `CardNum` / `CardTitle` / body inside. `feature`
 * is the default surface-1 card; `emphasized` is the lime-faint highlighted card.
 *
 * @param props.variant - `'feature' | 'emphasized'` (default `'feature'`).
 * @param props.className - extra classes merged last via {@link cn}.
 * @returns the styled card container.
 */
export function Card({ variant = 'feature', className, children, ...rest }: CardProps) {
  return (
    <div className={cn(CARD_BASE, CARD_VARIANTS[variant], className)} {...rest}>
      {children}
    </div>
  )
}

/**
 * Small lime mono index label used at the top of a feature card (`.card-num`,
 * e.g. `01`). Block element so it sits on its own line above the title.
 *
 * @param props.children - the index content (e.g. `01`).
 * @param props.className - extra classes merged last via {@link cn}.
 * @returns the styled card index span.
 */
export function CardNum({ className, ...rest }: HTMLAttributes<HTMLSpanElement>) {
  return (
    <span
      className={cn('mb-4 block font-mono text-xs tracking-[2px] text-primary', className)}
      {...rest}
    />
  )
}

/**
 * Card heading reproducing `.card .card-title` (DM Sans 600 22px, -0.3px, with
 * the in-card 8px bottom margin). Rendered as an `<h3>` by default.
 *
 * @param props.children - the heading text.
 * @param props.className - extra classes merged last via {@link cn}.
 * @returns the styled card title heading.
 */
export function CardTitle({ className, ...rest }: HTMLAttributes<HTMLHeadingElement>) {
  return (
    <h3
      className={cn(
        'mb-2 font-body text-[22px] font-semibold leading-[1.25] tracking-[-0.3px] text-ink',
        className
      )}
      {...rest}
    />
  )
}
