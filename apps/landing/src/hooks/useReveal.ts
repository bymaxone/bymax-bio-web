'use client'

import { useEffect, useRef, useState } from 'react'

/**
 * Shared scroll-reveal observer — the single `IntersectionObserver` the whole
 * landing reuses for fade-up-on-scroll. Attach the returned `ref` to a target
 * and read `isVisible` to drive the reveal state.
 *
 * The thresholds mirror the design preview (`landing.js`): `threshold: 0.12`
 * plus `rootMargin: '0px 0px -8% 0px'` so a reveal fires slightly before the
 * element is fully on screen, which reads as more responsive. The observation is
 * **fire-once** — on first intersection the target is unobserved so the fade
 * never replays on scroll-away/back.
 *
 * The effect runs only after hydration: under `prefers-reduced-motion: reduce`
 * (or if `IntersectionObserver` is missing on the client) it short-circuits,
 * setting `isVisible: true` immediately and never observing. On the server the
 * effect does not run, so the element renders in the hidden `.reveal` state
 * (`isVisible` starts `false`); it is then shown either by this effect after
 * hydration or — for reduced-motion and no-JS — by the global reduced-motion
 * CSS that forces `.reveal` to `opacity: 1`.
 *
 * @typeParam T - the element type the `ref` attaches to (defaults to `HTMLElement`).
 * @returns `ref` to attach to the target and `isVisible` (true once revealed).
 */
export function useReveal<T extends HTMLElement = HTMLElement>() {
  const ref = useRef<T | null>(null)
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const el = ref.current
    // Effects run only in the browser, so `window` is always defined here.
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    // No element, reduced-motion preference, or no observer support → reveal
    // immediately and skip observation entirely.
    if (!el || prefersReducedMotion || typeof IntersectionObserver === 'undefined') {
      setIsVisible(true)
      return
    }

    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            setIsVisible(true)
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.12, rootMargin: '0px 0px -8% 0px' }
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return { ref, isVisible }
}
