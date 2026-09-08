/**
 * @file i18n routing — the foundational module of the landing's internationalization
 * layer. Declares the locale set + URL strategy once and exports the typed,
 * locale-aware navigation helpers every other i18n consumer builds on.
 */
import { createNavigation } from 'next-intl/navigation'
import { defineRouting } from 'next-intl/routing'

import { DEFAULT_LOCALE, LOCALES } from './locales'

/**
 * Single source of truth for the landing's locales and URL strategy: nothing
 * else may hard-code the array `['pt-BR', 'en', 'es']`. Every in-app consumer
 * that needs the locale set — the request config, the locale middleware,
 * `generateStaticParams`, and the language switcher — derives it from
 * `routing.locales` / `routing.defaultLocale`. (The standalone parity script,
 * which can't import this TS module, derives the same set from the message
 * catalog files on disk instead; the legal-slug redirect table shares the
 * literal declaration in {@link ./locales.ts}, which `next.config.ts` can load
 * and this module cannot be reduced to.)
 *
 * `localePrefix: 'as-needed'` serves the default `pt-BR` at `/` (no prefix) and
 * prefixes the others (`/en`, `/es`), matching the bymax.one convention.
 * `localeDetection` is off so every URL renders one locale for every visitor.
 */
export const routing = defineRouting({
  locales: LOCALES,
  defaultLocale: DEFAULT_LOCALE,
  localePrefix: 'as-needed',
  // No Accept-Language or cookie redirects: every URL renders one locale for
  // every visitor, and `/` is always pt-BR, which is what the hreflang
  // `x-default` promises. Google asks multi-regional sites to avoid automatic
  // language redirects; the switcher, present on every page, is how a visitor
  // changes locale. With detection off nothing reads the locale cookie, so it
  // is not written either — the site sets no cookies at all.
  localeDetection: false,
  localeCookie: false
})

/**
 * Locale-aware navigation helpers bound to {@link routing}. Components must use
 * these instead of `next/link` / `next/navigation` so every link and redirect
 * carries the active locale and honors the `as-needed` prefix automatically.
 */
export const { Link, redirect, usePathname, useRouter } = createNavigation(routing)
