'use client'

import { useEffect } from 'react'

import { computePinIndex } from '@/lib/pinProgress'

/** The id of the pharmacokinetic section this island syncs to (also the nav anchor). */
const PIN_SECTION_ID = 'nivel'

type PinScrollSyncProps = {
  /** Number of stacked text frames (and progress dots) to switch between. */
  frameCount: number
}

/**
 * Minimal behavior-only client island for the pharmacokinetic sticky-pin. It
 * leaves all markup and copy in the parent Server Component and drives only the
 * scroll-linked frame switch: it locates the server-rendered section by id, and
 * on each scroll (passive + rAF-throttled) recomputes the active frame via the
 * pure {@link computePinIndex} and imperatively toggles `data-active` on the
 * `[data-pin-frames]` frames and `[data-pin-dots]` dots — mirroring the preview's
 * `landing.js`, so the static subtree never ships as client markup.
 *
 * Renders nothing. Sets the initial frame on mount, removes the listener and
 * cancels any pending frame on cleanup, and short-circuits via the math's
 * `total <= 0` guard so the collapsed mobile stack does no work.
 *
 * @param props.frameCount - the number of frames/dots to switch between.
 * @returns `null` — this island contributes behavior, not markup.
 */
export function PinScrollSync({ frameCount }: PinScrollSyncProps) {
  useEffect(() => {
    const section = document.getElementById(PIN_SECTION_ID)
    const frameRoot = section?.querySelector('[data-pin-frames]')
    if (!section || !frameRoot) return

    const frames = Array.from(frameRoot.children)
    const dots = Array.from(section.querySelector('[data-pin-dots]')?.children ?? [])

    let isTicking = false
    let frame = 0
    let currentIndex = -1

    const apply = (index: number) => {
      frames.forEach((el, i) => el.setAttribute('data-active', String(i === index)))
      dots.forEach((el, i) => el.setAttribute('data-active', String(i === index)))
    }

    const read = () => {
      isTicking = false
      const rect = section.getBoundingClientRect()
      const next = computePinIndex(rect.top, section.offsetHeight, window.innerHeight, frameCount)
      if (next !== currentIndex) {
        currentIndex = next
        apply(next)
      }
    }

    const onScroll = () => {
      // Coalesce bursts of scroll events into one layout read per animation frame.
      if (isTicking) return
      isTicking = true
      frame = requestAnimationFrame(read)
    }

    read()
    window.addEventListener('scroll', onScroll, { passive: true })

    return () => {
      window.removeEventListener('scroll', onScroll)
      cancelAnimationFrame(frame)
    }
  }, [frameCount])

  return null
}
