'use client'

import { useEffect, useRef, useState } from 'react'

import { useLocale, useTranslations } from 'next-intl'

import { CheckIcon, GlobeIcon } from '@/components/ui/icons'
import { routing, usePathname, useRouter } from '@/i18n/routing'
import { parseLocaleNames } from '@/lib/catalogGuards'
import { cn } from '@/lib/cn'

/** One of the configured locales — single-sourced from `routing.locales`. */
type SwitcherLocale = (typeof routing.locales)[number]

/** Stable id linking the trigger's `aria-controls` to its options list. */
const LIST_ID = 'language-switcher-list'

/**
 * Compact 2-letter badge label for the trigger, derived from a locale tag
 * (e.g. `pt-BR` → `PT`) to match the preview's static "PT" badge slot.
 *
 * @param locale - the BCP-47 locale tag.
 * @returns the uppercased 2-letter code.
 */
const shortCode = (locale: string) => locale.slice(0, 2).toUpperCase()

/**
 * Functional language switcher that replaces the nav's former static "PT" badge.
 * It lists the three configured locales (single-sourced from {@link routing}) and
 * switches between them while preserving the current path and query — so
 * `/support` → English becomes `/en/support`, and `/en/terms` → Portuguese becomes
 * `/terms` (the default locale drops its prefix under `localePrefix: 'as-needed'`).
 *
 * It is a disclosure button revealing a short list of locale options — a plain
 * list of buttons, deliberately NOT a `menu`/`listbox`, so no roving-tabindex or
 * arrow-key contract applies. `aria-expanded` reflects the open state; opening
 * moves focus to the active option; Escape closes and restores focus to the
 * trigger; a pointer press outside dismisses it; the active locale carries
 * `aria-current` plus a check glyph. There is no open/close animation, so
 * reduced-motion needs no special handling. Styled with existing tokens to match
 * the preview's badge slot; desktop-only, mirroring the preview where the badge
 * collapses below 900px.
 *
 * @returns the nav language switcher island.
 */
export function LanguageSwitcher() {
  const t = useTranslations('nav')
  const localeNames = parseLocaleNames(t.raw('localeNames'))
  const locale = useLocale()
  const pathname = usePathname()
  const router = useRouter()
  const [isOpen, setIsOpen] = useState(false)
  const containerRef = useRef<HTMLDivElement | null>(null)
  const triggerRef = useRef<HTMLButtonElement | null>(null)
  const listRef = useRef<HTMLUListElement | null>(null)

  // While open: move focus to the active option and dismiss on an outside press.
  useEffect(() => {
    if (!isOpen) return

    const list = listRef.current
    const active = list?.querySelector<HTMLButtonElement>('[aria-current="true"]')
    ;(active ?? list?.querySelector<HTMLButtonElement>('button'))?.focus()

    const onOutsidePress = (event: PointerEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsOpen(false)
      }
    }
    document.addEventListener('pointerdown', onOutsidePress)
    return () => document.removeEventListener('pointerdown', onOutsidePress)
  }, [isOpen])

  const switchTo = (next: SwitcherLocale) => {
    setIsOpen(false)
    if (next !== locale) router.replace(pathname, { locale: next })
  }

  return (
    <div
      ref={containerRef}
      onKeyDown={event => {
        if (event.key === 'Escape' && isOpen) {
          setIsOpen(false)
          triggerRef.current?.focus()
        }
      }}
      className="relative"
    >
      <button
        ref={triggerRef}
        type="button"
        onClick={() => setIsOpen(value => !value)}
        aria-label={t('languageLabel')}
        aria-expanded={isOpen}
        aria-controls={LIST_ID}
        className="flex items-center gap-1.5 rounded-sm border border-hairline px-2.5 py-1.5 font-mono text-xs text-mute transition-colors duration-150 hover:border-primary-soft hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
      >
        <GlobeIcon className="size-3.5" />
        {/*
          The code drops below 900px, where the nav row also loses the section
          links: the globe alone keeps the control reachable on a 375px screen
          without crowding the brand and the CTA. It is hidden rather than
          removed because the button's accessible name comes from `aria-label`,
          not from this text.
        */}
        <span className="max-[900px]:hidden">{shortCode(locale)}</span>
      </button>

      {isOpen && (
        <ul
          ref={listRef}
          id={LIST_ID}
          className="absolute right-0 top-[calc(100%+6px)] z-100 min-w-40 overflow-hidden rounded-md border border-hairline bg-surface-2 py-1 shadow-lg"
        >
          {routing.locales.map(code => {
            const isCurrent = code === locale
            return (
              <li key={code}>
                <button
                  type="button"
                  onClick={() => switchTo(code)}
                  aria-current={isCurrent ? 'true' : undefined}
                  className={cn(
                    'flex w-full items-center justify-between gap-3 px-3 py-2 text-left font-body text-sm transition-colors duration-150 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-primary',
                    isCurrent ? 'text-primary-soft' : 'text-body hover:bg-surface-3 hover:text-ink'
                  )}
                >
                  {localeNames[code]}
                  {isCurrent && <CheckIcon className="size-3.5 text-primary" />}
                </button>
              </li>
            )
          })}
        </ul>
      )}
    </div>
  )
}
