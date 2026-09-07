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

import {
  buildIconsMeta,
  buildLegalAlternates,
  buildOpenGraph,
  buildRobotsMeta,
  legalUrl,
  LEGAL_SLUGS,
  localeUrl,
  SITE_URL
} from './seo'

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

describe('legalUrl', () => {
  it('nests the slug under the locale root, prefix included', () => {
    /*
     * Scenario: build the privacy page URL in each locale.
     * Rule: the legal pages live under the locale root, so the default locale is
     *       unprefixed and the others keep /en and /es — the same 'as-needed' rule
     *       the rest of the site follows.
     */
    expect(legalUrl('pt-BR', 'privacidade')).toBe(`${SITE_URL}/privacidade`)
    expect(legalUrl('en', 'privacidade')).toBe(`${SITE_URL}/en/privacidade`)
    expect(legalUrl('es', 'termos')).toBe(`${SITE_URL}/es/termos`)
  })

  it('covers the three legal routes the site actually serves', () => {
    /*
     * Scenario: the slug list drives both the sitemap and each page's canonical.
     * Rule: it must name exactly the routes under app/[locale]/(legal) — an extra
     *       entry would publish a sitemap URL that 404s, and a missing one would
     *       leave a real page unindexed and without hreflang.
     */
    expect([...LEGAL_SLUGS]).toEqual(['privacidade', 'termos', 'aviso-medico'])
  })
})

describe('buildLegalAlternates', () => {
  it('points the canonical at the page itself and maps every locale', () => {
    /*
     * Scenario: metadata for the Spanish terms page.
     * Rule: without a canonical the three translations of one legal page read as
     *       duplicates; without the full hreflang map a visitor searching in their
     *       own language is sent to the wrong translation. Both come from here.
     */
    const alternates = buildLegalAlternates('es', 'termos')

    expect(alternates.canonical).toBe(`${SITE_URL}/es/termos`)
    expect(alternates.languages).toEqual({
      'pt-BR': `${SITE_URL}/termos`,
      en: `${SITE_URL}/en/termos`,
      es: `${SITE_URL}/es/termos`
    })
  })

  it('keeps the hreflang map self-referential', () => {
    /*
     * Scenario: read back the entry for the locale being rendered.
     * Rule: hreflang must be self-referential — a map that omits the current locale
     *       is rejected by search engines as an incomplete cluster.
     */
    const alternates = buildLegalAlternates('pt-BR', 'aviso-medico')

    expect(alternates.languages['pt-BR']).toBe(alternates.canonical)
  })
})

describe('buildOpenGraph', () => {
  it('names the active locale and lists the other two as alternates', () => {
    /*
     * Scenario: build the OpenGraph block for the English page.
     * Rule: og:locale must be the page's own locale and og:locale:alternate must
     *       list the others — a block that repeats the active locale in both tells
     *       a crawler the translations do not exist.
     */
    const og = buildOpenGraph('en', `${SITE_URL}/en`, 'Title', 'Description')

    expect(og.locale).toBe('en_US')
    expect(og.alternateLocale).toEqual(['pt_BR', 'es_ES'])
  })

  it('carries the canonical URL and a sized OG image', () => {
    /*
     * Scenario: read back the sharing payload.
     * Rule: the card needs an absolute URL and explicit image dimensions, or the
     *       preview is cropped and the link resolves to the wrong locale.
     */
    const canonical = `${SITE_URL}/es`
    const og = buildOpenGraph('es', canonical, 'Título', 'Descripción')

    expect(og.url).toBe(canonical)
    expect(og.images[0]).toMatchObject({ width: 1200, height: 630 })
    expect(og.images[0]?.alt).not.toBe('')
  })
})

describe('buildRobotsMeta', () => {
  it('allows indexing and lifts the snippet and preview limits', () => {
    /*
     * Scenario: the robots block applied to every page.
     * Rule: the site wants full indexing — a stray `index: false` here would
     *       silently deindex the whole landing, which no other test would catch.
     */
    const robots = buildRobotsMeta()

    expect(robots.index).toBe(true)
    expect(robots.follow).toBe(true)
    expect(robots.googleBot['max-image-preview']).toBe('large')
    expect(robots.googleBot['max-snippet']).toBe(-1)
  })
})

describe('buildIconsMeta', () => {
  it('declares the favicon, the touch icon and the PWA manifest', () => {
    /*
     * Scenario: the icons block emitted through the Metadata API.
     * Rule: the manifest is declared here rather than in the JSX head, so dropping
     *       it would leave the page with no manifest at all and no duplicate to
     *       fall back on.
     */
    const icons = buildIconsMeta()

    expect(icons.icon.map(entry => entry.url)).toContain('/favicon.ico')
    expect(icons.apple[0]?.url).toBe('/apple-touch-icon.png')
    expect(icons.other).toEqual([{ rel: 'manifest', url: '/manifest.json' }])
  })
})
