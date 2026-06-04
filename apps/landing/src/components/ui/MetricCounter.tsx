'use client'

import { type HTMLAttributes, useEffect, useRef, useState } from 'react'

import { cn } from '@/lib/cn'
import { easeOutCubic, formatCount } from '@/lib/countUp'

type MetricCounterProps = Omit<HTMLAttributes<HTMLSpanElement>, 'children' | 'aria-label'> & {
  /** Target value the counter animates to. */
  value: number
  /** Fixed decimal places (default `0`). */
  decimals?: number
  /** Text appended after the number (e.g. `'%'`, `' dias'`). */
  suffix?: string
  /** Text prepended before the number (e.g. `'R$ '`). */
  prefix?: string
}

/** Count-up duration (ms) — matches the preview's `dur`. */
const DURATION_MS = 1500

/**
 * JetBrains-Mono metric that counts up from 0 to `value` when it scrolls into
 * view. The animation reproduces the preview exactly: a 1500ms cubic ease-out
 * (`easeOutCubic`) driven by `requestAnimationFrame`, formatting each frame via
 * `formatCount`, snapping to the precise final value on completion.
 *
 * It triggers via its **own** `IntersectionObserver` at `threshold: 0.6` — the
 * count-specific threshold, distinct from the reveal observer's 0.12 — fires
 * once, then unobserves. Under `prefers-reduced-motion` (or with no observer /
 * rAF support) it renders the final value immediately, with no animation.
 *
 * @param props.value - the target number.
 * @param props.decimals - fixed decimals (default `0`).
 * @param props.suffix - trailing text (default `''`).
 * @param props.prefix - leading text (default `''`).
 * @param props.className - extra classes merged last via {@link cn}.
 * @returns the animated mono counter span.
 */
export function MetricCounter({
  value,
  decimals = 0,
  suffix = '',
  prefix = '',
  className,
  ...rest
}: MetricCounterProps) {
  const ref = useRef<HTMLSpanElement | null>(null)
  const [text, setText] = useState(() => formatCount(0, decimals, prefix, suffix))

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const finalText = formatCount(value, decimals, prefix, suffix)
    // Effects run only in the browser, so `window` is always defined here.
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    // Reduced motion or no animation APIs → show the final value at once.
    if (
      prefersReducedMotion ||
      typeof IntersectionObserver === 'undefined' ||
      typeof requestAnimationFrame === 'undefined'
    ) {
      setText(finalText)
      return
    }

    let frame = 0
    const animate = () => {
      // `null` sentinel (not 0) so a first-frame timestamp of 0 can't reset start.
      let startTime: number | null = null
      const step = (timestamp: number) => {
        if (startTime === null) startTime = timestamp
        const progress = Math.min((timestamp - startTime) / DURATION_MS, 1)
        setText(formatCount(value * easeOutCubic(progress), decimals, prefix, suffix))
        if (progress < 1) frame = requestAnimationFrame(step)
        else setText(finalText)
      }
      frame = requestAnimationFrame(step)
    }

    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            animate()
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.6 }
    )

    observer.observe(el)
    return () => {
      observer.disconnect()
      if (frame) cancelAnimationFrame(frame)
    }
  }, [value, decimals, suffix, prefix])

  // Static label of the settled value so assistive tech announces the final
  // number (e.g. "86%") rather than the rapidly-changing animation frames.
  // `role="img"` is required: a bare <span> has the implicit `generic` role,
  // for which `aria-label` is prohibited (silently dropped, falling back to the
  // live text content). `img` permits a name and hides the descendant text.
  const finalLabel = formatCount(value, decimals, prefix, suffix)

  return (
    <span
      ref={ref}
      role="img"
      aria-label={finalLabel}
      className={cn(
        'block font-mono text-[clamp(38px,5vw,52px)] font-medium leading-none tracking-[-1px] text-ink-strong',
        className
      )}
      {...rest}
    >
      {text}
    </span>
  )
}
