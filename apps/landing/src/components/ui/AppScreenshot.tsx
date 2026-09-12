/**
 * One app screenshot, served straight from the static-asset store.
 *
 * Layer: UI primitive. Every screenshot on the page goes through here — framed
 * inside `PhoneChrome` (hero, register, carousel) or bare (the onboarding
 * gallery) — so the delivery decision below is made once rather than repeated
 * at each call site.
 *
 * **Why `unoptimized`.** On Cloudflare `/_next/image` is not a static asset — it
 * is a Worker invocation plus a Cloudflare Images transformation, and the
 * result is never cached. The adapter sets `Cache-Control` on an optimized
 * response only when the source asset's own header says `immutable`
 * (`handleImageRequest` in `@opennextjs/cloudflare`), and `public/_headers`
 * deliberately keeps these PNGs revalidating daily instead, so an updated
 * screenshot reaches a returning visitor. Measured against production: 490ms
 * TTFB through the optimizer with no `Cache-Control` at all, against 79ms and a
 * `cf-cache-status: HIT` for the same file served directly. Bypassing it lands
 * these on the path `public/_headers` already covers — edge-cached, and kept by
 * the browser for a day.
 *
 * **What it costs, stated honestly.** Latency is traded for bytes, and the
 * exchange rate depends on the viewport: every device gets the 804x1748
 * source, where the optimizer sizes each one to its box. On a desktop the two
 * are close — the hero's 210px frames draw the 640px variant, 52 KB of AVIF
 * against a 59 KB PNG. On a phone they are not: the 160px frames draw the
 * 384px variant at 18-20 KB, against roughly 187 KB of PNG for the three hero
 * frames. Worth it on any ordinary connection, where ~700ms of TTFB per image
 * dominates; a loss on a slow one. The way out is smaller sources rather than
 * the optimizer, since the captures are 2x of a 402pt screen and nothing here
 * renders wider than 280px.
 *
 * The brand marks reach the same destination by the other road: they are
 * re-encoded to AVIF at author time and served as a `<picture>` from the same
 * store, because their sources are large enough that shipping them raw would
 * cost more than the transform ever did. Nothing on the page is left for
 * `/_next/image` — `AGENTS.md` §3 carries the criterion for when it would pay.
 */

import Image from 'next/image'

import { APP_SCREEN_SIZE } from '@/lib/screens'

type AppScreenshotProps = {
  /** Public path of the screenshot, from `screenAsset` / `onboardingAsset`. */
  src: string
  /** Alt text — meaningful for content screenshots, `''` for decorative ones. */
  alt: string
  /** Utilities for size, fit and placement; the caller owns the box. */
  className?: string
  /** Eager-load and preload this one — for above-the-fold screenshots only. */
  priority?: boolean
  /** Hides a screenshot the carousel has cross-faded out from assistive tech. */
  'aria-hidden'?: boolean
}

/**
 * A single app screenshot.
 *
 * Intrinsic size is fixed at {@link APP_SCREEN_SIZE} because every capture is
 * taken on the same simulator, so a call site cannot get it wrong.
 *
 * @param props - {@link AppScreenshotProps}.
 * @returns the screenshot image.
 */
export function AppScreenshot({
  src,
  alt,
  className,
  priority = false,
  ...rest
}: AppScreenshotProps) {
  return (
    <Image
      src={src}
      alt={alt}
      width={APP_SCREEN_SIZE.width}
      height={APP_SCREEN_SIZE.height}
      unoptimized
      priority={priority}
      className={className}
      {...rest}
    />
  )
}
