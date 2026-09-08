'use client'

import { useEffect } from 'react'

import { computePinIndex, pinScrollTarget } from '@/lib/pinProgress'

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
 * `[data-pin-frames]` frames and `[data-pin-dots]` steps — mirroring the
 * preview's `landing.js`, so the static subtree never ships as client markup. It
 * also wires the steps' clicks, scrolling to the position that selects the
 * frame each one tracks (honouring `prefers-reduced-motion`); the scroll handler
 * then activates it, so a click stores no state of its own.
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
      dots.forEach((el, i) => {
        el.setAttribute('data-active', String(i === index))
        // Mirrors the server render, which marks the first step `aria-current`.
        if (i === index) el.setAttribute('aria-current', 'step')
        else el.removeAttribute('aria-current')
      })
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

    // Clicking a step scrolls to the position that selects its frame; the scroll
    // handler above then lights it up, so the click needs no state of its own.
    const onDotClick = (index: number) => () => {
      const top = pinScrollTarget(
        section.getBoundingClientRect().top + window.scrollY,
        section.offsetHeight,
        window.innerHeight,
        frameCount,
        index
      )
      const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      window.scrollTo({ top, behavior: prefersReducedMotion ? 'auto' : 'smooth' })
    }

    const dotHandlers = dots.map((dot, i) => {
      const handler = onDotClick(i)
      dot.addEventListener('click', handler)
      return { dot, handler }
    })

    read()
    window.addEventListener('scroll', onScroll, { passive: true })

    return () => {
      window.removeEventListener('scroll', onScroll)
      dotHandlers.forEach(({ dot, handler }) => dot.removeEventListener('click', handler))
      cancelAnimationFrame(frame)
    }
  }, [frameCount])

  return null
}
