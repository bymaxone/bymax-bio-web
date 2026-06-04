'use client'

import { type ElementType, type HTMLAttributes } from 'react'

import { useReveal } from '@/hooks/useReveal'
import { cn } from '@/lib/cn'

/** Stagger key → its static delay class (full literals so no scanner has to infer them). */
const REVEAL_DELAY_CLASS = { d1: 'reveal-d1', d2: 'reveal-d2', d3: 'reveal-d3' } as const

type RevealProps = HTMLAttributes<HTMLElement> & {
  /**
   * Wrapper element tag — defaults to `div`. Intrinsic HTML elements only
   * (`'section'`, `'li'`, `'header'`, …), since the hook attaches a `ref` to a
   * real host element; a custom component would need `forwardRef`.
   */
  as?: ElementType
  /** Optional stagger delay mapped to the `reveal-d1/-d2/-d3` classes (80/160/240ms). */
  delay?: 'd1' | 'd2' | 'd3'
}

/**
 * Fade-up-on-scroll wrapper. Renders any element (default `div`) and toggles the
 * global `.reveal` → `.reveal.in` state once it enters the viewport, via the
 * shared {@link useReveal} observer. The optional `delay` staggers sibling
 * reveals using the `reveal-d1/-d2/-d3` delay classes.
 *
 * Honors `prefers-reduced-motion`: the hook reveals immediately (no observation)
 * and the global reduced-motion CSS shows `.reveal` statically, so content is
 * never hidden behind an animation that won't play.
 *
 * @param props.as - wrapper element tag (default `'div'`).
 * @param props.delay - optional `'d1' | 'd2' | 'd3'` stagger.
 * @param props.className - extra classes merged last via {@link cn}.
 * @param props.children - content to reveal.
 * @returns the wrapper element with the reveal state applied.
 */
export function Reveal({ as: Tag = 'div', delay, className, children, ...rest }: RevealProps) {
  const { ref, isVisible } = useReveal<HTMLElement>()
  const delayClass = delay ? REVEAL_DELAY_CLASS[delay] : undefined

  return (
    <Tag ref={ref} className={cn('reveal', delayClass, isVisible && 'in', className)} {...rest}>
      {children}
    </Tag>
  )
}
