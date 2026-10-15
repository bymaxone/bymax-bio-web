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
  buildLanguages,
  buildLegalAlternates,
  buildLegalMetadata,
  buildOpenGraph,
  buildPageMetadata,
  buildRobotsMeta,
  buildTwitter,
  guidesHubUrl,
  guideUrl,
  legalUrl,
  LEGAL_SLUGS,
  LOCALE_META,
  localeUrl,
  OFFER_CURRENCY,
  SITE_URL,
  TWITTER_HANDLE
} from './seo'
import type { Locale } from './seo'

/** Google truncates the title around this width; longer titles lose the brand. */
const TITLE_MAX_CHARS = 60

/** Google's SERP snippet width on mobile, above which the description is cut. */
const DESCRIPTION_MAX_CHARS = 160

const LOCALES = Object.keys(LOCALE_META) as Locale[]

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
    expect([...LEGAL_SLUGS]).toEqual(['privacidade', 'termos', 'aviso-medico', 'suporte'])
  })
})

describe('buildLanguages', () => {
  it('maps every locale and adds x-default pointing at the default locale', () => {
    /*
     * Scenario: the hreflang map for the home page.
     * Rule: Google wants an x-default on a home page with a language selector,
     *       naming the URL to show when no listed language matches; it must be
     *       the default locale's URL, which is what an unmatched visitor gets.
     */
    expect(buildLanguages(localeUrl)).toEqual({
      'pt-BR': SITE_URL,
      en: `${SITE_URL}/en`,
      es: `${SITE_URL}/es`,
      'x-default': SITE_URL
    })
  })

  it('applies the same builder to every locale, so a legal page maps to itself', () => {
    /*
     * Scenario: the hreflang map for the terms page.
     * Rule: the map is built from the caller's URL function, so each entry names
     *       the same page in another locale — never the home page.
     */
    const languages = buildLanguages(loc => legalUrl(loc, 'termos'))

    expect(languages.es).toBe(`${SITE_URL}/es/termos`)
    expect(languages['x-default']).toBe(`${SITE_URL}/termos`)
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
      es: `${SITE_URL}/es/termos`,
      'x-default': `${SITE_URL}/termos`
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

describe('buildLegalMetadata', () => {
  it('describes the page itself in the social cards, not the home page', () => {
    /*
     * Scenario: the English privacy page's metadata.
     * Rule: og:url must equal the page's canonical and og:title the page's
     *       title — the bug this builder exists to prevent is a legal page
     *       shipping the home page's card through top-level metadata merging.
     */
    const meta = buildLegalMetadata('en', 'privacidade', 'Privacy Policy — Bymax Bio', 'Desc')
    const openGraph = meta.openGraph as { url: string; title: string }
    const twitter = meta.twitter as { title: string }

    expect(meta.title).toBe('Privacy Policy — Bymax Bio')
    expect(meta.alternates?.canonical).toBe(`${SITE_URL}/en/privacidade`)
    expect(openGraph.url).toBe(meta.alternates?.canonical)
    expect(openGraph.title).toBe('Privacy Policy — Bymax Bio')
    expect(twitter.title).toBe('Privacy Policy — Bymax Bio')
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

  it('carries the canonical URL and a sized OG image with alt text in the page language', () => {
    /*
     * Scenario: read back the sharing payload for the Spanish page.
     * Rule: the card needs an absolute URL and explicit image dimensions, or the
     *       preview is cropped and the link resolves to the wrong locale; the alt
     *       text follows the page's language rather than the default locale's.
     */
    const canonical = `${SITE_URL}/es`
    const og = buildOpenGraph('es', canonical, 'Título', 'Descripción')

    expect(og.url).toBe(canonical)
    expect(og.images[0]).toMatchObject({ width: 1200, height: 630 })
    expect(og.images[0]?.alt).toBe(LOCALE_META.es.ogImageAlt)
  })

  it.each(LOCALES)("%s: points at that locale's own card", locale => {
    /*
     * Scenario: the card a crawler fetches when someone shares each locale's URL.
     * Rule: the image follows the URL's locale, because a link preview is
     *       rendered once by the sharing platform and cached for everyone who
     *       sees it — it can never follow an individual reader's language. A
     *       single shared card would show one language's headline to all three
     *       audiences, and nothing would fail to say so.
     */
    const og = buildOpenGraph(locale, `${SITE_URL}/${locale}`, 'Title', 'Description')

    expect(og.images[0]?.url).toBe(`/og-image-${locale}.png`)
    expect(buildTwitter(locale, 'Title', 'Description').images[0]?.url).toBe(
      `/twitter-card-${locale}.png`
    )
  })
})

describe('buildTwitter', () => {
  it('builds a large-image card credited to the brand handle, with localized alt', () => {
    /*
     * Scenario: the Twitter block for a legal page in English.
     * Rule: every page that sets its own title must also set its own card — the
     *       Metadata API merges by top-level key, so a page that only returns
     *       `title` inherits the layout's whole twitter object, home title included.
     */
    const twitter = buildTwitter('en', 'Privacy Policy — Bymax Bio', 'Description')

    expect(twitter.card).toBe('summary_large_image')
    expect(twitter.site).toBe(TWITTER_HANDLE)
    expect(twitter.creator).toBe(TWITTER_HANDLE)
    expect(twitter.title).toBe('Privacy Policy — Bymax Bio')
    expect(twitter.images).toEqual([
      { url: '/twitter-card-en.png', alt: LOCALE_META.en.ogImageAlt }
    ])
  })
})

describe('LOCALE_META', () => {
  it.each(LOCALES)('%s: title fits a SERP and description fits the snippet', locale => {
    /*
     * Scenario: the per-locale copy that becomes <title> and the meta description.
     * Rule: past ~60 characters Google truncates the title and the brand is what
     *       falls off; past ~160 the description is cut mid-sentence on mobile.
     */
    expect(LOCALE_META[locale].title.length).toBeLessThanOrEqual(TITLE_MAX_CHARS)
    expect(LOCALE_META[locale].description.length).toBeLessThanOrEqual(DESCRIPTION_MAX_CHARS)
  })

  it.each(LOCALES)('%s: title names the product category, not only the tagline', locale => {
    /*
     * Scenario: the <title> in each locale.
     * Rule: the title carries the term people search for ("tracker" + GLP-1); the
     *       editorial tagline belongs to the H1. A title made only of the tagline
     *       matches no query.
     */
    expect(LOCALE_META[locale].title.toLowerCase()).toContain('tracker')
    expect(LOCALE_META[locale].title).toContain('GLP-1')
  })

  it.each(LOCALES)('%s: the definition opens with the brand and names the product', locale => {
    /*
     * Scenario: the one-sentence definition reused in JSON-LD and llms.txt.
     * Rule: an entity definition starts with the entity's name so a machine
     *       reader can attribute the sentence without context.
     */
    expect(LOCALE_META[locale].definition.startsWith('Bymax Bio ')).toBe(true)
    expect(LOCALE_META[locale].definition).toContain('GLP-1')
  })
})

describe('OFFER_CURRENCY', () => {
  it('quotes BRL in Brazil and USD elsewhere, matching the pricing section', () => {
    /*
     * Scenario: the currency the JSON-LD Offer declares per locale.
     * Rule: the structured data must agree with the visible price — the pt-BR
     *       page shows R$, the others show US$.
     */
    expect(OFFER_CURRENCY['pt-BR']).toBe('BRL')
    expect(OFFER_CURRENCY.en).toBe('USD')
    expect(OFFER_CURRENCY.es).toBe('USD')
  })
})

describe('buildRobotsMeta', () => {
  it('allows indexing and lifts the snippet and preview limits', () => {
    /*
     * Scenario: the robots block applied to every indexable page.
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

describe('buildPageMetadata', () => {
  it.each(LOCALES)('builds a self-canonical page with reciprocal hreflang in %s', locale => {
    /*
     * Scenario: a guide page in each locale.
     * Rule: canonical is the page's own URL, hreflang lists every locale plus
     * x-default, and the social cards carry this page's title, not the home's.
     */
    const meta = buildPageMetadata(locale, loc => guideUrl(loc, 'demo'), 'Title', 'Description')
    expect(meta.title).toBe('Title')
    expect(meta.alternates?.canonical).toBe(guideUrl(locale, 'demo'))
    expect(meta.alternates?.languages).toEqual(buildLanguages(loc => guideUrl(loc, 'demo')))
    expect(meta.openGraph?.url).toBe(guideUrl(locale, 'demo'))
    expect(meta.twitter?.title).toBe('Title')
  })

  it('serves the hub and the articles under one shared segment', () => {
    /*
     * Scenario: the hub and an article URL in the default and a prefixed locale.
     * Rule: the segment never translates; only the locale prefix changes.
     */
    expect(guidesHubUrl('pt-BR')).toBe(`${SITE_URL}/guides`)
    expect(guideUrl('en', 'doctor-report')).toBe(`${SITE_URL}/en/guides/doctor-report`)
  })
})
