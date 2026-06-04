'use client'

import { type RefObject, useEffect, useState } from 'react'

import { computePinIndex } from '@/lib/pinProgress'

/**
 * Drive the pharmacokinetic sticky-pin frame switcher from scroll position.
 * Given a ref to the 300vh `.pin` section and the number of stacked text frames,
 * it returns the active frame index (0-based), recomputed on every scroll.
 *
 * The scroll listener is **passive** and **rAF-throttled**: each scroll event
 * sets an `isTicking` flag and schedules a single `requestAnimationFrame`, so the
 * layout read (`getBoundingClientRect`) and the state update happen at most once
 * per frame regardless of scroll-event frequency. It reads layout only — it
 * never writes layout inside the read — and updates React state only when the
 * index actually changes, so the consumer re-renders once per frame transition.
 *
 * It runs once on mount to set the initial frame, removes the listener and
 * cancels any pending frame on cleanup, and short-circuits the pure math via the
 * `total <= 0` guard so the collapsed mobile stack (auto height) does no work.
 *
 * @typeParam T - the host element type the ref attaches to (defaults to `HTMLElement`).
 * @param sectionRef - ref to the pinned `.pin` section.
 * @param frameCount - number of stacked `.pin-text` frames (e.g. `3`).
 * @returns the active frame index in `[0, frameCount - 1]`.
 */
export function useStickyPinProgress<T extends HTMLElement = HTMLElement>(
  sectionRef: RefObject<T | null>,
  frameCount: number
): number {
  const [activeIndex, setActiveIndex] = useState(0)

  useEffect(() => {
    const el = sectionRef.current
    if (!el) return

    let isTicking = false
    let frame = 0

    const read = () => {
      isTicking = false
      const rect = el.getBoundingClientRect()
      const next = computePinIndex(rect.top, el.offsetHeight, window.innerHeight, frameCount)
      // Update only on a real transition so we don't re-render every frame while
      // scrolling within a single frame's range.
      setActiveIndex(prev => (prev === next ? prev : next))
    }

    const onScroll = () => {
      // Coalesce bursts of scroll events into one layout read per animation frame.
      if (isTicking) return
      isTicking = true
      frame = requestAnimationFrame(read)
    }

    // Set the initial frame for the current scroll position (e.g. on reload mid-page).
    read()
    window.addEventListener('scroll', onScroll, { passive: true })

    return () => {
      window.removeEventListener('scroll', onScroll)
      // Cancel unconditionally: `cancelAnimationFrame(0)` is a no-op, and the rAF
      // handle can legitimately be 0 in some environments (e.g. jsdom), so a
      // truthiness guard could leak a scheduled frame.
      cancelAnimationFrame(frame)
    }
  }, [sectionRef, frameCount])

  return activeIndex
}
