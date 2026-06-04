import { type HTMLAttributes } from 'react'

import { cn } from '@/lib/cn'

type PillVariant = 'eyebrow' | 'success' | 'tag'

type PillProps = HTMLAttributes<HTMLSpanElement> & {
  /** Visual style — defaults to `tag`. */
  variant?: PillVariant
}

/** Shared `.pill` base: pill-radius chip, 12px/500, 5×12 padding. */
const PILL_BASE =
  'inline-flex items-center gap-2 rounded-pill px-3 py-[5px] text-xs font-medium leading-[1.4]'

/**
 * Per-variant classes. The success tint uses the semantic success color at
 * 13%/50% alpha via the `--color-success-aNN` tokens; `eyebrow` and `tag` widen
 * the padding to 6×14.
 */
const PILL_VARIANTS: Record<PillVariant, string> = {
  eyebrow:
    'border border-hairline bg-surface-1 px-[14px] py-1.5 font-mono uppercase tracking-[2px] text-primary-soft',
  success: 'border border-success-a50 bg-success-a13 text-success',
  tag: 'border border-hairline bg-canvas px-[14px] py-1.5 text-body'
}

/**
 * Small status/label chip reproducing the preview's `.pill` system. `eyebrow` is
 * a bordered mono uppercase tag, `success` is a green-tinted chip with a leading
 * glowing dot (the `::before`, rendered here as a real decorative element), and
 * `tag` is a neutral hairline chip. Forwards `className` + native span props.
 *
 * @param props.variant - `'eyebrow' | 'success' | 'tag'` (default `'tag'`).
 * @param props.className - extra classes merged last via {@link cn}.
 * @returns the styled pill span.
 */
export function Pill({ variant = 'tag', className, children, ...rest }: PillProps) {
  return (
    <span className={cn(PILL_BASE, PILL_VARIANTS[variant], className)} {...rest}>
      {variant === 'success' && (
        <span
          aria-hidden="true"
          className="size-1.5 rounded-full bg-success shadow-[0_0_8px_var(--color-success)]"
        />
      )}
      {children}
    </span>
  )
}
