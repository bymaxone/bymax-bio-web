'use client'

import { useEffect, useRef } from 'react'

import { useTranslations } from 'next-intl'

import { Button } from '@/components/ui/Button'

/**
 * Wires the bar's visibility to the hero's own download button.
 *
 * The bar shows once that button is out of view and hides when it returns, so a
 * single download action is on screen at any scroll position. The observer root
 * is shortened by `--nav-offset`: the button slides under the sticky header
 * before it leaves the screen, and `position: sticky` clips nothing, so an
 * unadjusted root still reports a button that sits behind a 78%-opaque bar as
 * visible. Reading the token the nav and the pinned section measure themselves
 * by keeps the three from drifting apart.
 *
 * Falls back to the `.hero` section when no CTA is found there, so the bar keeps
 * working if the hero ever ships without one.
 *
 * @param bar - the sticky bar element whose `show` class is toggled.
 * @returns a teardown that disconnects the observer, or `undefined` when there
 *   is nothing to observe (no hero, or no `IntersectionObserver`).
 */
function watchHeroCta(bar: HTMLElement): (() => void) | undefined {
  const trigger =
    document.querySelector('.hero a[href="#download"]') ?? document.querySelector('.hero')
  if (!trigger || typeof IntersectionObserver === 'undefined') {
    // Nothing to observe: show the bar and leave it. The nav's CTA is hidden by
    // CSS at this width, so a bar that stays parked off-screen would take the
    // last persistent download action with it. Standing still is the right
    // degraded state — one CTA always, the handover simply never animates.
    bar.classList.add('show')
    return
  }

  const navOffset =
    parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--nav-offset')) || 0

  const observer = new IntersectionObserver(
    entries => {
      const entry = entries[0]
      if (!entry) return
      bar.classList.toggle('show', !entry.isIntersecting)
    },
    { threshold: 0, rootMargin: `-${navOffset}px 0px 0px 0px` }
  )
  observer.observe(trigger)
  return () => observer.disconnect()
}

/**
 * Mobile sticky CTA — a `'use client'` island reproducing the preview's
 * `.sticky-cta`. It is hidden on desktop (shown only at ≤768px by the
 * `max-[768px]:flex` utility) and, on mobile, slides up from below once the hero
 * primary call-to-action scrolls out of view: an `IntersectionObserver` on that
 * button toggles the `show` class (which clears the `translateY(120%)` offset)
 * whenever the button is not intersecting, and removes it when it scrolls back.
 *
 * The invariant this buys is about the PERSISTENT chrome only: the hero's button
 * and this bar hand over to each other, so exactly one of the two is on screen at
 * any scroll position — never both framing the viewport, never a stretch with
 * neither. The in-content CTAs further down (pricing, closing banner) are a
 * separate matter and do appear alongside the bar; a button inside a section
 * whose purpose is to convert is not the duplicate this guards against.
 *
 * The observer is created after mount by {@link watchHeroCta} and disconnects
 * on unmount. The slide/visibility are pure CSS, so nothing runs on desktop
 * where the bar is `display: none`.
 *
 * @returns the mobile sticky call-to-action bar.
 */
export function StickyCta() {
  const t = useTranslations('nav')
  const ref = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    const bar = ref.current
    if (!bar) return
    return watchHeroCta(bar)
  }, [])

  return (
    <div
      ref={ref}
      className="fixed inset-x-0 bottom-0 z-90 hidden translate-y-[120%] items-center justify-between gap-3 border-t border-hairline bg-canvas/85 px-4 py-3 backdrop-blur-[14px] transition-transform duration-300 [-webkit-backdrop-filter:blur(14px)] max-[768px]:flex [&.show]:translate-y-0"
    >
      {/* Tight leading because the tagline needs a second line: from 375px up it
          breaks at the comma in pt-BR and es, and at the inherited leading that
          pair stands taller than the button beside it. The non-breaking spaces in
          those two catalogs keep the closing clause whole at every width; what
          gives way on a narrower screen is the first clause, which takes the
          break instead ("Tu protocolo de / biohacking, en tiempo real." at 360px)
          and then a third line at 320px, growing the bar rather than clipping. */}
      <span className="font-display text-[18px] leading-tight text-ink">{t('stickyTagline')}</span>
      <Button variant="primary" href="#download">
        {t('cta')}
      </Button>
    </div>
  )
}
