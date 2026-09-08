'use client'

import { useRef, useState, type KeyboardEvent } from 'react'

import Image from 'next/image'

import { useTranslations } from 'next-intl'

import { PhoneChrome } from '@/components/ui/PhoneChrome'
import { useDaypart } from '@/hooks/useDaypart'
import { type Locale } from '@/i18n/locales'
import { cn } from '@/lib/cn'
import { APP_SCREEN_SIZE, screenAsset } from '@/lib/screens'
import { nextTabIndex } from '@/lib/tablist'

import { type CarouselSlide } from './carouselSlides'

/** The translated copy for one slide, paired to a {@link CarouselSlide} by index. */
type CarouselSlideCopy = {
  /** Tab label (the `.carousel-tab` text). */
  tab: string
  /** Mono caption label above the panel headline (the `.frame-num`). */
  frameNum: string
  /** Panel headline (`display-md`). */
  title: string
  /** Panel body paragraph (`body-lg`). */
  body: string
  /** Alt text for the screenshot. */
  alt: string
}

type CarouselClientProps = {
  /** The five slides to render (tabs + screenshots + caption panels). */
  slides: readonly CarouselSlide[]
  /** The page's locale, which picks the language of every screenshot. */
  locale: Locale
}

/**
 * Interactive island for the app-tour carousel. Owns the active-slide index and
 * renders the accessible tablist: a `role="tablist"` of `role="tab"` buttons, a
 * `PhoneChrome` holding cross-fading `next/image` screenshots, and a
 * `.carousel-caption` of `role="tabpanel"` text panels. Selecting a tab (click,
 * `Enter`/`Space` via the native button, or arrow/Home/End keys) toggles the
 * active tab, image, and panel together — mirroring the preview's `select(i)`,
 * upgraded to a keyboard-operable WAI-ARIA tablist with roving `tabIndex`.
 *
 * The image cross-fade is the only motion (opacity 350ms); the global
 * reduced-motion block neutralises it to an instant swap, and inactive panels
 * use the `hidden` attribute so assistive tech only sees the active caption.
 *
 * @param props.slides - the ordered slides to drive the tablist from.
 * @returns the carousel tablist + cross-fading stage.
 */
export function CarouselClient({ slides, locale }: CarouselClientProps) {
  const daypart = useDaypart()
  const t = useTranslations('carousel')
  const copy = t.raw('slides') as CarouselSlideCopy[]
  const [active, setActive] = useState(0)
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([])

  /**
   * Move selection with the keyboard per the WAI-ARIA tabs pattern: arrows wrap,
   * Home/End jump to the ends. `nextTabIndex` returns `null` for non-navigation
   * keys, leaving `Enter`/`Space`/`Tab` to the browser. On a move we also shift
   * focus to the newly selected tab so the roving `tabIndex` follows selection.
   */
  function handleTablistKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    const next = nextTabIndex(active, event.key, slides.length)
    if (next === null) return
    event.preventDefault()
    setActive(next)
    tabRefs.current[next]?.focus()
  }

  return (
    <div data-carousel>
      <div
        role="tablist"
        aria-label={t('tablistLabel')}
        aria-orientation="horizontal"
        onKeyDown={handleTablistKeyDown}
        className="mb-12 flex flex-wrap gap-1 border-b border-hairline"
      >
        {slides.map((slide, index) => {
          const isActive = index === active
          return (
            <button
              key={slide.id}
              ref={element => {
                tabRefs.current[index] = element
              }}
              type="button"
              role="tab"
              id={`carousel-tab-${slide.id}`}
              aria-selected={isActive}
              aria-controls={`carousel-panel-${slide.id}`}
              tabIndex={isActive ? 0 : -1}
              onClick={() => setActive(index)}
              className={cn(
                '-mb-px border-b-2 border-transparent px-4 py-3 text-sm font-medium transition-[color,border-color] duration-180 ease-[ease] hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary',
                isActive ? 'border-primary text-ink' : 'text-mute'
              )}
            >
              {copy[index]?.tab}
            </button>
          )
        })}
      </div>

      <div className="grid grid-cols-[280px_1fr] items-center gap-16 max-[768px]:grid-cols-1 max-[768px]:justify-items-center max-[768px]:gap-8">
        <PhoneChrome className="w-[280px]">
          {slides.map((slide, index) => (
            <Image
              key={slide.id}
              src={screenAsset(locale, slide.screen, daypart)}
              alt={copy[index]?.alt ?? ''}
              width={APP_SCREEN_SIZE.width}
              height={APP_SCREEN_SIZE.height}
              sizes="264px"
              loading="lazy"
              aria-hidden={index !== active}
              className={cn(
                'absolute inset-0 size-full object-cover transition-opacity duration-350 ease-[ease]',
                index === active ? 'opacity-100' : 'opacity-0'
              )}
            />
          ))}
        </PhoneChrome>

        <div className="max-w-[460px]">
          {slides.map((slide, index) => (
            <div
              key={slide.id}
              role="tabpanel"
              id={`carousel-panel-${slide.id}`}
              aria-labelledby={`carousel-tab-${slide.id}`}
              hidden={index !== active}
            >
              <span className="mb-3 block font-mono text-[13px] tracking-[2px] text-primary">
                {copy[index]?.frameNum}
              </span>
              <h3 className="mb-3 font-display text-[clamp(27px,3.4vw,40px)] font-normal leading-[1.18] tracking-[-0.02em] text-balance text-ink">
                {copy[index]?.title}
              </h3>
              <p className="font-body text-[18px] leading-[1.55] text-body">{copy[index]?.body}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
