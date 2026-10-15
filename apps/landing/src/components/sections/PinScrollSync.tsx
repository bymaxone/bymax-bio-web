'use client'

import { useEffect } from 'react'

import { computePinIndex, pinScrollTarget } from '@/lib/pinProgress'

/** The id of the pharmacokinetic section this island syncs to (also the nav anchor). */
const PIN_SECTION_ID = 'activity'

type PinScrollSyncProps = {
  /** Number of stacked text frames (and progress dots) to switch between. */
  frameCount: number
}

/**
 * Marks one frame and its progress step active, and the rest inactive.
 *
 * A pure DOM write, split out for the same reason as {@link wireProgressSteps}:
 * it is its own concern, and inlining it leaves the effect sitting exactly on
 * the 50-line limit, where the next edit trips it.
 *
 * @param frames - the stacked text frames, in order.
 * @param dots - the progress steps, in the same order.
 * @param index - the frame to activate.
 */
function applyActiveFrame(frames: Element[], dots: Element[], index: number): void {
  frames.forEach((el, i) => el.setAttribute('data-active', String(i === index)))
  dots.forEach((el, i) => {
    el.setAttribute('data-active', String(i === index))
    // Mirrors the server render, which marks the first step `aria-current`.
    if (i === index) el.setAttribute('aria-current', 'step')
    else el.removeAttribute('aria-current')
  })
}

/**
 * Wires each progress step to scroll to the frame it tracks.
 *
 * Lives outside the effect because the click wiring and the scroll sync are
 * independent lifecycles that only share an element lookup: the steps are bound
 * once, while the scroll handler runs on every frame. Keeping both inline put
 * the effect over the 50-line limit.
 *
 * A click stores no state of its own — it scrolls, and the scroll handler then
 * lights the frame up — so this returns only its own teardown.
 *
 * @param section - the pinned section element.
 * @param dots - the progress-step elements, in frame order.
 * @param frameCount - the number of frames to switch between.
 * @returns a cleanup that removes every listener it added.
 */
function wireProgressSteps(section: HTMLElement, dots: Element[], frameCount: number): () => void {
  const bound = dots.map((dot, index) => {
    const handler = () => {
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
    dot.addEventListener('click', handler)
    return { dot, handler }
  })

  return () => {
    bound.forEach(({ dot, handler }) => dot.removeEventListener('click', handler))
  }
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

    const read = () => {
      isTicking = false
      const rect = section.getBoundingClientRect()
      const next = computePinIndex(rect.top, section.offsetHeight, window.innerHeight, frameCount)
      if (next !== currentIndex) {
        currentIndex = next
        applyActiveFrame(frames, dots, next)
      }
    }

    const onScroll = () => {
      // Coalesce bursts of scroll events into one layout read per animation frame.
      if (isTicking) return
      isTicking = true
      frame = requestAnimationFrame(read)
    }

    const unwireSteps = wireProgressSteps(section, dots, frameCount)

    read()
    window.addEventListener('scroll', onScroll, { passive: true })

    return () => {
      window.removeEventListener('scroll', onScroll)
      unwireSteps()
      cancelAnimationFrame(frame)
    }
  }, [frameCount])

  return null
}
