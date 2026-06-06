/**
 * @file i18n request config — the i18n layer's per-request entry the next-intl
 * plugin loads (wired via `createNextIntlPlugin` in `next.config.ts`). Resolves
 * the active locale and hands the matching message catalog to the render.
 */
import { hasLocale } from 'next-intl'
import { getRequestConfig } from 'next-intl/server'

import { routing } from './routing'

/**
 * Per-request configuration consumed by the next-intl plugin. The locale comes
 * from the `[locale]` segment via `requestLocale`; when it is missing or not one
 * of {@link routing.locales}, it falls back to the default locale. The matching
 * catalog is loaded from `messages/<locale>.json` (two levels up, since this
 * file lives in `src/i18n/`).
 *
 * @returns the resolved locale and its message catalog for the active request.
 */
export default getRequestConfig(async ({ requestLocale }) => {
  const requested = await requestLocale
  const locale = hasLocale(routing.locales, requested) ? requested : routing.defaultLocale

  return {
    locale,
    messages: (await import(`../../messages/${locale}.json`)).default
  }
})
