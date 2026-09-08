/**
 * @file Runtime guards for catalog values read with `t.raw()`, which next-intl
 * types as `any`. Each guard turns a raw value into a typed one or throws
 * naming the key, so a catalog edit that breaks a shape fails the build
 * instead of shipping a silent gap. Layer: lib (pure).
 */

import { routing } from '@/i18n/routing'
import type { Locale } from '@/lib/seo'

/**
 * Validates the `nav.localeNames` map: one human-readable name per configured
 * locale. A locale missing from the map is a build error — otherwise the
 * language switcher shows an empty option and `/llms.txt` silently drops the
 * locale's link.
 *
 * @param raw - the value returned by `t.raw('localeNames')`.
 * @returns the map, typed by the configured locales.
 * @throws {Error} when any configured locale lacks a string name.
 */
export function parseLocaleNames(raw: unknown): Record<Locale, string> {
  const isComplete =
    raw !== null &&
    typeof raw === 'object' &&
    routing.locales.every(locale => typeof (raw as Record<string, unknown>)[locale] === 'string')

  if (isComplete) return raw as Record<Locale, string>
  throw new Error(
    'nav.localeNames catalog shape mismatch — expected a string per configured locale'
  )
}
