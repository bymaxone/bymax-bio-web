'use client'

import { useEffect, useRef, useState } from 'react'

import { useTranslations } from 'next-intl'

import { cn } from '@/lib/cn'

import { HEATMAP_PATTERN } from './heatmapPattern'

/**
 * Per-level cell background. Index by intensity `0–4`: level 0 reads as the
 * empty `surface-2`, levels 1–4 climb the lime alpha ladder to full primary.
 * A static literal so Tailwind's scanner generates every class.
 */
const LEVEL_BG = [
  'bg-surface-2',
  'bg-lime-a20',
  'bg-lime-a42',
  'bg-lime-a68',
  'bg-primary'
] as const

/** Per-cell stagger step (ms) — cell `i` fills at `i * 9ms` (preview value). */
const STAGGER_STEP_MS = 9

/** IntersectionObserver threshold at which the fill wave starts (preview value). */
const FILL_THRESHOLD = 0.3

type HeatCellProps = {
  /** Intensity level `0–4`. */
  level: number
  /** Cell index `0–89` — drives the stagger delay. */
  index: number
  /** Whether the fill wave has been triggered (the grid scrolled into view). */
  hasStarted: boolean
  /** Reduced-motion: fill immediately (no stagger). */
  isReducedMotion: boolean
}

/**
 * A single heatmap cell. Starts empty (`surface-2`); once the wave `hasStarted`
 * it schedules its fill at `index * 9ms` (or immediately under reduced motion),
 * then settles on its level color. Level-0 days never fill. Decorative — the
 * grid carries the accessible summary.
 *
 * @param props - {@link HeatCellProps}.
 * @returns the cell element.
 */
function HeatCell({ level, index, hasStarted, isReducedMotion }: HeatCellProps) {
  const [isShown, setIsShown] = useState(false)

  useEffect(() => {
    if (!hasStarted || level === 0) return
    const timer = setTimeout(() => setIsShown(true), isReducedMotion ? 0 : index * STAGGER_STEP_MS)
    return () => clearTimeout(timer)
  }, [hasStarted, isReducedMotion, level, index])

  return (
    <div
      aria-hidden="true"
      className={cn('aspect-square rounded-[3px]', LEVEL_BG[isShown ? level : 0])}
    />
  )
}

/**
 * Adherence heatmap grid — the 90 day-cells rendered in JSX from the typed
 * {@link HEATMAP_PATTERN} (15 columns × 6 rows). The single client concern is
 * the staggered fill: an `IntersectionObserver` (threshold 0.3, fires once) flips
 * `hasStarted`, after which each cell lights up `9ms` apart, producing a
 * left-to-right wave. Under reduced motion the wave is instant (all cells fill at
 * once). The grid is labelled for assistive tech; the cells are decorative.
 *
 * @returns the heatmap grid.
 */
export function HeatmapGrid() {
  const t = useTranslations('heatmap')
  const gridRef = useRef<HTMLDivElement>(null)
  const [hasStarted, setHasStarted] = useState(false)
  const [isReducedMotion, setIsReducedMotion] = useState(false)

  useEffect(() => {
    const el = gridRef.current
    if (!el) return

    // Effects run only in the browser, so `window` is always defined here.
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    setIsReducedMotion(prefersReducedMotion)

    // Reduced motion or no observer support → fill immediately, skip observation.
    if (prefersReducedMotion || typeof IntersectionObserver === 'undefined') {
      setHasStarted(true)
      return
    }

    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            setHasStarted(true)
            observer.disconnect()
          }
        })
      },
      { threshold: FILL_THRESHOLD }
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return (
    <div
      ref={gridRef}
      role="img"
      aria-label={t('gridAriaLabel')}
      className="mt-2 grid grid-cols-15 gap-1"
    >
      {HEATMAP_PATTERN.map((level, index) => (
        <HeatCell
          key={index}
          level={level}
          index={index}
          hasStarted={hasStarted}
          isReducedMotion={isReducedMotion}
        />
      ))}
    </div>
  )
}
