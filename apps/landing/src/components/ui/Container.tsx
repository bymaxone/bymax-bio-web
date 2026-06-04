import { type ElementType, type HTMLAttributes } from 'react'

import { cn } from '@/lib/cn'

type ContainerProps = HTMLAttributes<HTMLElement> & {
  /** Element tag — defaults to `div`. */
  as?: ElementType
}

/**
 * Centered content column reproducing `.container`: capped at the 1200px
 * `--container` width with 48px horizontal gutters that shrink to 16px at
 * ≤768px. Polymorphic via `as` so sections can render it as a `header`, `nav`,
 * etc. Forwards `className` + native props.
 *
 * @param props.as - element tag (default `'div'`).
 * @param props.className - extra classes merged last via {@link cn}.
 * @returns the centered, max-width container element.
 */
export function Container({ as: Tag = 'div', className, ...rest }: ContainerProps) {
  return (
    <Tag
      className={cn('mx-auto w-full max-w-(--container) px-12 max-[768px]:px-4', className)}
      {...rest}
    />
  )
}
