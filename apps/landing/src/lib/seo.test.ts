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
    // pt-BR is defaultLocale with localePrefix: 'as-needed', so no /pt-BR prefix.
    expect(localeUrl('pt-BR')).toBe(SITE_URL)
  })

  it('appends the locale segment for non-default locales', () => {
    // /en and /es are prefixed because they are not the default locale.
    expect(localeUrl('en')).toBe(`${SITE_URL}/en`)
    expect(localeUrl('es')).toBe(`${SITE_URL}/es`)
  })

  it('uses the same base as SITE_URL — no www, no trailing slash', () => {
    // Ensures no domain-shape regression (no www, no trailing slash).
    expect(localeUrl('pt-BR')).not.toContain('www.')
    expect(localeUrl('pt-BR')).not.toMatch(/\/$/)
  })
})
