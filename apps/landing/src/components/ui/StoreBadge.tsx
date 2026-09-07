import { type ReactNode } from 'react'

import { useTranslations } from 'next-intl'

import { cn } from '@/lib/cn'

/** The two stores the app ships to. Selects both the glyph and the copy keys. */
export type Store = 'apple' | 'google'

type StoreBadgeProps = {
  /** Which store lockup to render. */
  store: Store
  /**
   * The store listing URL. Omit it while the app is still unreleased: the badge
   * then renders as a labelled, non-interactive graphic instead of a dead link.
   */
  href?: string
  className?: string
}

/** Apple logo glyph (decorative — the badge carries its own accessible name). */
const APPLE_GLYPH = (
  <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z" />
)

/** Google Play glyph (decorative — the badge carries its own accessible name). */
const PLAY_GLYPH = (
  <path d="M3.18 23.76c.3.17.64.24.99.2l11.94-11.94L12 8l-8.82 8.82v6.14c0 .3.08.58.22.8zM20.06 9.6L17.5 8.1l-3.21 3.21 3.21 3.21 2.59-1.52a1.74 1.74 0 000-3.4zM3.18.24C3.04.46 2.96.74 2.96 1.04v6.14L12 10.5l4.11-4.11L4.17.04a1.74 1.74 0 00-.99.2z" />
)

/** Glyph path per store, keyed so the call site only passes a store name. */
const STORE_GLYPHS: Record<Store, ReactNode> = {
  apple: APPLE_GLYPH,
  google: PLAY_GLYPH
}

/** Shared chrome for both states — the hairline chip holding glyph + caption. */
const BADGE_BASE =
  'inline-flex min-w-[152px] items-center gap-3 rounded-md border border-hairline bg-surface-2 px-4 py-2.5'

/**
 * The badge's inner lockup: the brand glyph beside the store's two-line caption
 * ("Download on the" / "App Store"). Identical in both badge states, so it lives
 * here rather than being built twice or threaded through as a prop.
 *
 * The glyph is `aria-hidden` — whichever wrapper renders this lockup carries the
 * accessible name for the whole badge.
 *
 * @param props.store - which store lockup to render.
 * @returns the glyph and caption pair.
 */
function StoreLockup({ store }: { store: Store }) {
  const t = useTranslations('store')

  return (
    <>
      <svg
        viewBox="0 0 24 24"
        fill="currentColor"
        aria-hidden="true"
        className="size-5 shrink-0 text-ink-strong"
      >
        {STORE_GLYPHS[store]}
      </svg>
      <span className="flex flex-col gap-px">
        <span className="font-body text-[10px] leading-[1.2] text-mute">
          {t(`${store}.caption`)}
        </span>
        <span className="font-body text-sm font-semibold leading-[1.2] text-ink-strong">
          {t(`${store}.name`)}
        </span>
      </span>
    </>
  )
}

/**
 * App-store download badge, in two states.
 *
 * With an `href` it is a link that lifts its border on hover. Without one — the
 * state the site ships in until the listings exist — it renders as a `<span>`
 * carrying `role="img"` and a "coming soon" accessible name, dimmed and with a
 * visible "coming soon" pill. `role="img"` is load-bearing: a bare `<span>` has
 * the implicit `generic` role, which ARIA forbids naming, so an `aria-label` on
 * it would be silently dropped and a screen reader would read the raw lockup
 * text ("Download on the App Store") — announcing an action that does not work.
 * `role="img"` both accepts the name and hides the descendant text behind it.
 *
 * A dead `<a href="#">` was the alternative and is worse in every state: it
 * takes focus, invites a click, and scrolls the page to the top.
 *
 * @param props - {@link StoreBadgeProps}.
 * @returns the store badge, linked or inert depending on `href`.
 */
export function StoreBadge({ store, href, className }: StoreBadgeProps) {
  const t = useTranslations('store')

  if (href === undefined) {
    return (
      <span
        role="img"
        aria-label={t(`${store}.labelSoon`)}
        className={cn(BADGE_BASE, 'cursor-default opacity-60', className)}
      >
        <StoreLockup store={store} />
        <span
          aria-hidden="true"
          className="ml-auto rounded-pill border border-hairline px-2 py-0.5 font-mono text-[9px] uppercase tracking-[1px] text-mute"
        >
          {t('comingSoon')}
        </span>
      </span>
    )
  }

  return (
    <a
      href={href}
      aria-label={t(`${store}.label`)}
      className={cn(
        BADGE_BASE,
        'transition-[border-color,background] duration-200 hover:border-primary-soft hover:bg-surface-3',
        className
      )}
    >
      <StoreLockup store={store} />
    </a>
  )
}
