import { type HTMLAttributes } from 'react'

import { AppScreenshot } from '@/components/ui/AppScreenshot'
import { PhoneChrome } from '@/components/ui/PhoneChrome'

type PhoneFrameProps = Omit<HTMLAttributes<HTMLDivElement>, 'children'> & {
  /** Public path of the screenshot, from `screenAsset`. */
  src: string
  /** Alt text — meaningful for content screenshots, `''` for decorative frames. */
  alt: string
  /** Adds the lime center-glow shadow (the hero's front phone). */
  glow?: boolean
  /** Eager-load and preload this one — for above-the-fold frames only. */
  priority?: boolean
}

/**
 * A single screenshot inside the {@link PhoneChrome} device frame.
 *
 * The common case, and the one the hero and the register section use. A caller
 * that needs something other than one static image on the screen — the app-tour
 * carousel cross-fades five — reaches for `PhoneChrome` directly.
 *
 * @param props - {@link PhoneFrameProps} (image + optional `glow`/`priority`).
 * @returns the device frame wrapping the screenshot.
 */
export function PhoneFrame({ src, alt, glow = false, priority = false, ...rest }: PhoneFrameProps) {
  return (
    <PhoneChrome glow={glow} {...rest}>
      <AppScreenshot src={src} alt={alt} priority={priority} className="size-full object-cover" />
    </PhoneChrome>
  )
}
