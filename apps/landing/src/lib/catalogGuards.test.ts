/**
 * @file Unit tests for the catalog guards.
 *
 * Layer: unit.
 * Goal: prove a catalog that lost a locale fails the build loudly, rather than
 * silently dropping that language from the switcher and from llms.txt.
 * Mocks: `@/i18n/routing`, whose next-intl navigation cannot load outside Next.
 */
import { describe, it, expect, vi } from 'vitest'

// Same reason as seo.test.ts: next-intl's navigation cannot load outside Next.
vi.mock('@/i18n/routing', () => ({
  routing: {
    locales: ['pt-BR', 'en', 'es'],
    defaultLocale: 'pt-BR',
    localePrefix: 'as-needed'
  }
}))

import { parseLocaleNames } from './catalogGuards'

describe('parseLocaleNames', () => {
  it('returns the map when every configured locale has a string name', () => {
    /*
     * Scenario: the nav.localeNames catalog as shipped.
     * Rule: a complete map passes through unchanged, typed by the locale list.
     */
    const names = { 'pt-BR': 'Português', en: 'English', es: 'Español' }

    expect(parseLocaleNames(names)).toEqual(names)
  })

  it('throws when a configured locale is missing or not a string', () => {
    /*
     * Scenario: a catalog edit renamed the `es` key, or made a value an object.
     * Rule: fail the build naming the key — the switcher and llms.txt would
     *       otherwise drop that locale with no error anywhere.
     */
    expect(() => parseLocaleNames({ 'pt-BR': 'Português', en: 'English' })).toThrow(
      'nav.localeNames catalog shape mismatch'
    )
    expect(() => parseLocaleNames({ 'pt-BR': 'Português', en: 'English', es: {} })).toThrow(
      'nav.localeNames catalog shape mismatch'
    )
    expect(() => parseLocaleNames(null)).toThrow('nav.localeNames catalog shape mismatch')
  })
})
