import { describe, it, expect, vi } from 'vitest'

// Mock the next-intl navigation routing before importing seo.ts.
// next-intl's createNavigation re-exports next/navigation which is not
// resolvable in a plain Node Vitest environment (requires the Next.js adapter).
vi.mock('@/i18n/routing', () => ({
  routing: {
    locales: ['pt-BR', 'en', 'es'],
    defaultLocale: 'pt-BR',
    localePrefix: 'as-needed'
  }
}))

import { localeUrl, SITE_URL } from './seo'

describe('localeUrl', () => {
  it('returns bare SITE_URL for the default locale (pt-BR → no prefix)', () => {
    /*
     * Scenario: pt-BR is defaultLocale with localePrefix: 'as-needed'.
     * Rule: the default locale maps to the bare origin — no /pt-BR prefix.
     */
    expect(localeUrl('pt-BR')).toBe(SITE_URL)
  })

  it('appends the locale segment for non-default locales', () => {
    /*
     * Scenario: /en and /es are non-default locales.
     * Rule: non-default locales are prefixed because localePrefix is 'as-needed'.
     */
    expect(localeUrl('en')).toBe(`${SITE_URL}/en`)
    expect(localeUrl('es')).toBe(`${SITE_URL}/es`)
  })

  it('uses the same base as SITE_URL — no www, no trailing slash', () => {
    /*
     * Scenario: verify the shape of the returned URL.
     * Rule: SITE_URL has no www prefix and no trailing slash — a regression guard.
     */
    expect(localeUrl('pt-BR')).not.toContain('www.')
    expect(localeUrl('pt-BR')).not.toMatch(/\/$/)
  })
})
