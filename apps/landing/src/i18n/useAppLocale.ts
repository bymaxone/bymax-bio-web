/**
 * The active locale, narrowed to this app's own `Locale` union.
 *
 * Layer: hook. Server- and client-safe, like `useLocale()` itself.
 *
 * next-intl's `useLocale()` returns `string`: the library types it from an
 * `AppConfig` augmentation that cannot be adopted here, because Next's
 * generated `LayoutConfig` constraint requires a route's `params.locale` to
 * stay `string` and rejects a narrowed one. Without this hook every section
 * that hands the locale to a path builder asserts on its own
 * (`useLocale() as Locale`) — the same unchecked cast written three times.
 *
 * The narrowing here is a real check rather than an assertion: `hasLocale` is
 * next-intl's own type guard over the configured list. The fallback never fires
 * in practice — the locale layout calls `notFound()` on an unknown segment
 * before any section renders — but it means an unexpected value degrades to the
 * default language instead of resolving a screenshot path that does not exist.
 */

import { hasLocale, useLocale } from 'next-intl'

import { DEFAULT_LOCALE, type Locale, LOCALES } from '@/i18n/locales'

/**
 * Reads the active locale as a {@link Locale}.
 *
 * @returns The active locale, or {@link DEFAULT_LOCALE} if it is not one of
 *   {@link LOCALES}.
 */
export function useAppLocale(): Locale {
  const locale = useLocale()
  return hasLocale(LOCALES, locale) ? locale : DEFAULT_LOCALE
}
