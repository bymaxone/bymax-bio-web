import { type ElementType, type HTMLAttributes } from 'react'

import { cn } from '@/lib/cn'

type EyebrowProps = HTMLAttributes<HTMLElement> & {
  /** Element tag — defaults to `span`. */
  as?: ElementType
}

/**
 * Bare mono-uppercase eyebrow label (the preview's `.eyebrow`: JetBrains Mono
 * 13px/500, +2.5px tracking, soft-lime) used above section headlines. This is
 * the unboxed counterpart to `<Pill variant="eyebrow">` — plain tracked text,
 * no chip border. Consumed by {@link SectionHead}; also usable inline.
 *
 * @param props.as - element tag (default `'span'`).
 * @param props.className - extra classes merged last via {@link cn}.
 * @returns the styled eyebrow label.
 */
export function Eyebrow({ as: Tag = 'span', className, ...rest }: EyebrowProps) {
  return (
    <Tag
      className={cn(
        'font-mono text-[13px] font-medium uppercase leading-[1.3] tracking-[2.5px] text-primary-soft',
        className
      )}
      {...rest}
    />
  )
}
