import { type HTMLAttributes } from 'react'

import Image, { type StaticImageData } from 'next/image'

import { cn } from '@/lib/cn'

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
 * A 460:940 rounded device frame holding a full-bleed `next/image` screenshot
 * (`.phone`). Deliberately **position-agnostic** — the caller supplies position,
 * rotation, and width via `className` (the hero fans three: left −9°, right +9°,
 * center front; the carousel uses a single fixed-width centered frame). `glow`
 * adds the front phone's lime halo. The base deep drop shadow is always on.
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
  className,
  ...rest
}: PhoneFrameProps) {
  return (
    <div
      className={cn(
        'aspect-460/940 overflow-hidden rounded-[32px] shadow-[0_30px_70px_rgba(0,0,0,0.7)]',
        glow && 'shadow-[0_40px_90px_rgba(0,0,0,0.75),0_0_70px_var(--color-lime-a08)]',
        className
      )}
      {...rest}
    >
      <Image
        src={src}
        alt={alt}
        width={width}
        height={height}
        priority={priority}
        sizes={sizes}
        className="size-full object-cover"
      />
    </div>
  )
}
