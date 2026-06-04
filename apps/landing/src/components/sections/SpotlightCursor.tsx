'use client'

import { useEffect } from 'react'

/**
 * Spotlight-cursor island. The lime radial glow itself is the CSS
 * `.spotlight::before` rule in `globals.css`; this client island only feeds it
 * the pointer position by writing the `--cursor-x` / `--cursor-y` custom
 * properties on the `.spotlight` surface (the hero) as the mouse moves.
 *
 * It no-ops on touch devices (`hover: none`) and under `prefers-reduced-motion`,
 * mirroring the preview's guard, and rAF-throttles the writes so at most one
 * style mutation happens per frame. The listener is removed and any pending
 * frame cancelled on unmount. Renders no DOM (`null`).
 *
 * @returns `null` — the visual layer is the pure-CSS `.spotlight::before`.
 */
export function SpotlightCursor() {
  useEffect(() => {
    const canHover = window.matchMedia('(hover: hover)').matches
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (!canHover || prefersReducedMotion) return

    const surface = document.querySelector<HTMLElement>('.spotlight')
    if (!surface) return

    let frame = 0
    let nextX = 0
    let nextY = 0

    const flush = () => {
      surface.style.setProperty('--cursor-x', `${nextX}px`)
      surface.style.setProperty('--cursor-y', `${nextY}px`)
      frame = 0
    }

    const handleMove = (event: MouseEvent) => {
      const rect = surface.getBoundingClientRect()
      nextX = event.clientX - rect.left
      nextY = event.clientY - rect.top
      if (!frame) frame = requestAnimationFrame(flush)
    }

    surface.addEventListener('mousemove', handleMove, { passive: true })
    return () => {
      surface.removeEventListener('mousemove', handleMove)
      if (frame) cancelAnimationFrame(frame)
    }
  }, [])

  return null
}
