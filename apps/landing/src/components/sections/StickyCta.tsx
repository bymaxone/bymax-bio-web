'use client'

import { useEffect, useRef } from 'react'

import { useTranslations } from 'next-intl'

import { Button } from '@/components/ui/Button'

/**
 * Mobile sticky CTA — a `'use client'` island reproducing the preview's
 * `.sticky-cta`. It is hidden on desktop (shown only at ≤768px by the
 * `max-[768px]:flex` utility) and, on mobile, slides up from below once the hero
 * scrolls out of view: an `IntersectionObserver` on the `.hero` toggles the
 * `show` class (which clears the `translateY(120%)` offset) whenever the hero is
 * not intersecting, and removes it when the hero scrolls back.
 *
 * The observer is created after mount, observes the hero, and disconnects on
 * unmount. The slide/visibility are pure CSS, so nothing runs on desktop where
 * the bar is `display: none`.
 *
 * @returns the mobile sticky call-to-action bar.
 */
export function StickyCta() {
  const t = useTranslations('nav')
  const ref = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    const bar = ref.current
    const hero = document.querySelector('.hero')
    if (!bar || !hero || typeof IntersectionObserver === 'undefined') return

    const observer = new IntersectionObserver(
      entries => {
        const entry = entries[0]
        if (!entry) return
        bar.classList.toggle('show', !entry.isIntersecting)
      },
      { threshold: 0 }
    )
    observer.observe(hero)
    return () => observer.disconnect()
  }, [])

  return (
    <div
      ref={ref}
      className="fixed inset-x-0 bottom-0 z-90 hidden translate-y-[120%] items-center justify-between gap-3 border-t border-hairline bg-canvas/85 px-4 py-3 backdrop-blur-[14px] transition-transform duration-300 [-webkit-backdrop-filter:blur(14px)] max-[768px]:flex [&.show]:translate-y-0"
    >
      <span className="font-display text-[18px] text-ink">{t('stickyTagline')}</span>
      <Button variant="primary" href="#download">
        {t('cta')}
      </Button>
    </div>
  )
}
