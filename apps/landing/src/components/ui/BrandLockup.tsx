/**
 * The Bymax Bio brand lockup — the helix mark beside the serif wordmark.
 *
 * Layer: UI primitive. The site chrome shows the lockup in three places — the
 * landing nav, the legal nav, the footer brand column — and the wordmark is one
 * treatment across all three: Instrument Serif at 22px, `-0.5px` tracked, in
 * `ink-strong`. Only the mark's scale varies. That invariant holds because it
 * is written once here; a call site that spells the pair out itself is free to
 * differ from the others, and will.
 *
 * The mark is decorative (`alt=""`, `aria-hidden`): the wordmark beside it
 * carries the name, so announcing the image would repeat it.
 *
 * It ships at 128px — three times the largest box it is drawn in, so it stays
 * sharp at DPR 3 — as static files rather than through `next/image`, which on
 * Workers means a Worker invocation and a Cloudflare Images transformation
 * whose response carries no `Cache-Control`: measured against production at
 * 269ms of TTFB on a desktop and 607ms on a phone, to deliver 2 KB. The WebP
 * behind the AVIF is for Safari before 16.4. All three placements request the
 * same URL, so only the first one costs anything.
 */

import { cn } from '@/lib/cn'

/**
 * Lockup scale. The footer's is the anchor of its own column and sits a step
 * larger than the one in a 66px-tall nav bar; the mark's corner radius is
 * carried per size rather than shared, because a fixed radius on two different
 * box sizes is two different corners.
 */
const SIZES = {
  sm: { mark: 30, radius: 'rounded-[7px]' },
  md: { mark: 34, radius: 'rounded-md' }
} as const

type BrandLockupProps = {
  /** The brand name, from the caller's own message catalog. */
  name: string
  /** `sm` (30px mark) for a nav bar, `md` (34px) for the footer column. */
  size?: keyof typeof SIZES
  /** Extra classes for placement; merged last via {@link cn}. */
  className?: string
}

/**
 * Renders the brand lockup at one of two sizes.
 *
 * Returns an inline-flex `<span>` rather than its own link, so a caller can
 * wrap it in whatever `<a>` or `<Link>` its context needs — or in nothing, as
 * the footer does.
 *
 * @param props - {@link BrandLockupProps}.
 * @returns the mark-and-wordmark pair.
 */
export function BrandLockup({ name, size = 'sm', className }: BrandLockupProps) {
  const { mark, radius } = SIZES[size]
  return (
    <span
      className={cn(
        'inline-flex items-center gap-2 font-display text-[22px] tracking-[-0.5px] text-ink-strong',
        className
      )}
    >
      <picture>
        <source srcSet="/assets/logo-helix-cut.avif" type="image/avif" />
        <img
          src="/assets/logo-helix-cut.webp"
          alt=""
          aria-hidden="true"
          width={mark}
          height={mark}
          decoding="async"
          className={cn('object-cover', radius)}
        />
      </picture>
      {name}
    </span>
  )
}
