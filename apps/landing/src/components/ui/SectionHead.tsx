import { type HTMLAttributes, type ReactNode } from 'react'

import { Eyebrow } from '@/components/ui/Eyebrow'
import { cn } from '@/lib/cn'

type SectionHeadProps = HTMLAttributes<HTMLDivElement> & {
  /** Mono eyebrow label above the headline. */
  eyebrow: ReactNode
  /** Display headline (rendered in Instrument Serif at the `display-lg` scale). */
  title: ReactNode
  /** Optional lead paragraph below the headline. */
  body?: ReactNode
  /** Centers the block and auto-margins it (the preview's `.center` heads). */
  center?: boolean
}

/**
 * The repeated section-intro block: a mono `Eyebrow`, an Instrument-Serif
 * `display-lg` headline, and an optional `body-lg` lead — reproducing
 * `.section-head` (max-width 720px, 48px bottom margin). `center` mirrors the
 * preview's centered heads (`.center.section-head`). Encapsulating it keeps
 * every section from re-spelling the eyebrow → headline → lead pattern.
 *
 * @param props.eyebrow - mono eyebrow label.
 * @param props.title - the display headline.
 * @param props.body - optional lead paragraph.
 * @param props.center - center + auto-margin the block (default `false`).
 * @param props.className - extra classes merged last via {@link cn}.
 * @returns the section-head block.
 */
export function SectionHead({
  eyebrow,
  title,
  body,
  center = false,
  className,
  ...rest
}: SectionHeadProps) {
  return (
    <div
      className={cn('mb-12 max-w-[720px]', center && 'mx-auto text-center', className)}
      {...rest}
    >
      <Eyebrow className="mb-4 block">{eyebrow}</Eyebrow>
      <h2 className="mb-4 font-display text-[clamp(34px,4.6vw,56px)] font-normal leading-[1.12] tracking-[-0.025em] text-balance text-ink">
        {title}
      </h2>
      {body && <p className="font-body text-[18px] leading-[1.55] text-body">{body}</p>}
    </div>
  )
}
