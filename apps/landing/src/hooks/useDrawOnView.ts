'use client'

import { type RefObject, useEffect, useState } from 'react'

/** IntersectionObserver threshold at which the line begins to draw (preview value). */
const DRAW_THRESHOLD = 0.4

/**
 * Scroll-trigger a self-drawing SVG path. Given a ref to the `.pk-line` path, it
 * resolves the path's total length into the `--len` custom property (which the
 * global `.draw-line` rule uses for the `stroke-dasharray` / `stroke-dashoffset`
 * dash trick) and returns an `isDrawn` flag that flips to `true` once the path
 * scrolls into view, at which point the global `@keyframes draw` animates the
 * offset to 0 over 1.6s.
 *
 * Length is **measured once on mount** via `getTotalLength()` (mirroring the
 * preview's `landing.js`). The chart lives well below the fold, so the measure
 * runs long before it scrolls into view — there is no fully-drawn flash on load,
 * and measuring avoids hardcoding a fragile hand-derived Bezier arc length.
 *
 * The observed element is the path's owning `<svg>`, not the path: SVG children
 * have no CSS box and WebKit never reports them as intersecting.
 *
 * Under `prefers-reduced-motion` (or with no `IntersectionObserver`) it returns
 * `true` immediately and never observes; the global reduced-motion override
 * (`.draw-line { stroke-dashoffset: 0 }`) shows the final, fully-drawn line with
 * no animation. The observer fires once, then disconnects.
 *
 * @param pathRef - ref to the `.pk-line` SVG path element.
 * @returns `true` once the line should be (or already is) drawn.
 */
export function useDrawOnView(pathRef: RefObject<SVGPathElement | null>): boolean {
  const [isDrawn, setIsDrawn] = useState(false)

  useEffect(() => {
    const path = pathRef.current
    if (!path) return

    // Resolve the dash length up front so the dash math is valid before the
    // animation can ever run (no unset `--len`, so no flash of a full line).
    path.style.setProperty('--len', String(path.getTotalLength()))

    // Effects run only in the browser, so `window` is always defined here.
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReducedMotion || typeof IntersectionObserver === 'undefined') {
      setIsDrawn(true)
      return
    }

    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            setIsDrawn(true)
            observer.disconnect()
          }
        })
      },
      { threshold: DRAW_THRESHOLD }
    )

    // Observe the <svg>, never the path. SVG child elements generate no CSS box,
    // and WebKit delivers no IntersectionObserver entries for such a target: a
    // path passed here leaves the callback silent, so `.in` never lands and the
    // dash offset stays at full length — a line that is drawn and completely
    // invisible, beside a dot and grid that render fine. Blink observes SVG
    // children regardless, so a desktop check does not cover this.
    //
    // The <svg> is a replaced element with a real box in every engine, and that
    // box is the chart's, so the threshold measures the chart rather than the
    // curve.
    observer.observe(path.ownerSVGElement ?? path)
    return () => observer.disconnect()
  }, [pathRef])

  return isDrawn
}
