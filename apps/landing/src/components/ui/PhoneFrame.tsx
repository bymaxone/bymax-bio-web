import { type HTMLAttributes } from 'react'

import Image, { type StaticImageData } from 'next/image'

import { PhoneChrome } from '@/components/ui/PhoneChrome'

type PhoneFrameProps = Omit<HTMLAttributes<HTMLDivElement>, 'children'> & {
  /** Screenshot source — an imported asset (`StaticImageData`) or a URL string. */
  src: string | StaticImageData
  /** Alt text — meaningful for content screenshots, `''` for decorative frames. */
  alt: string
  /** Intrinsic image width (px) for `next/image`. */
  width: number
  /** Intrinsic image height (px) for `next/image`. */
  height: number
  /** Adds the lime center-glow shadow (the hero's front phone). */
  glow?: boolean
  /** Forwards `next/image` priority (eager-load above-the-fold frames). */
  priority?: boolean
  /**
   * `next/image` `sizes` hint — the frame renders far smaller than the
   * screenshot's intrinsic width, so passing the rendered box width lets the
   * optimizer serve a right-sized image instead of the full resolution.
   */
  sizes?: string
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
export function PhoneFrame({
  src,
  alt,
  width,
  height,
  glow = false,
  priority = false,
  sizes,
  ...rest
}: PhoneFrameProps) {
  return (
    <PhoneChrome glow={glow} {...rest}>
      <Image
        src={src}
        alt={alt}
        width={width}
        height={height}
        priority={priority}
        sizes={sizes}
        className="size-full object-cover"
      />
    </PhoneChrome>
  )
}
