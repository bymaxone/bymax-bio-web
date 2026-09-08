'use client'

import { useRef } from 'react'

import { useDrawOnView } from '@/hooks/useDrawOnView'
import { cn } from '@/lib/cn'

/**
 * The estimated-activity curve. One path across the whole window, past and
 * future alike: the app plots a single line over its 14-day window and marks the
 * current moment with a dot on it. There is no separate projection series to
 * draw differently.
 */
const PK_LINE_D =
  'M20 184 L70 161 L120 112 L170 87 L220 64 Q235 60 250 79 Q300 110 340 140 T440 178'

/**
 * The estimated-activity curve — the one interactive element of the
 * otherwise-static {@link PkChart}. It owns the path ref and {@link useDrawOnView},
 * which sets the `--len` dash length and adds `.in` (running the global `draw`
 * keyframe over 1.6s) the first time the line scrolls into view. Under reduced
 * motion the global override shows it fully drawn with no animation.
 *
 * Decorative (`aria-hidden`): the parent `<svg>` carries the accessible label.
 *
 * @returns the self-drawing PK curve `<path>`.
 */
export function PkLine() {
  const ref = useRef<SVGPathElement>(null)
  const isDrawn = useDrawOnView(ref)

  return (
    <path
      ref={ref}
      d={PK_LINE_D}
      fill="none"
      strokeWidth={2.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={cn('draw-line stroke-primary', isDrawn && 'in')}
    />
  )
}
