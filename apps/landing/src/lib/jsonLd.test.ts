import { describe, it, expect, vi } from 'vitest'

// Mock the next-intl navigation routing before importing jsonLd.ts.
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
  faqPageLd,
  jsonLdGraph,
  organizationLd,
  parseFaqItems,
  parseStringList,
  serializeJsonLd,
  softwareApplicationLd
} from './jsonLd'
import type { FaqItem } from './jsonLd'
import { SITE_URL, SUPPORT_EMAIL } from './seo'

const SAMPLE_FAQS: FaqItem[] = [
  { q: 'Is it free?', a: 'Yes.' },
  { q: 'Does it work offline?', a: 'Yes.' }
]

const SAMPLE_FEATURES = ['Shot logging and reminders', 'Full PDF/CSV']

describe('parseFaqItems', () => {
  it('returns the validated array when shape is correct', () => {
    /*
     * Scenario: well-formed Array<{ q: string; a: string }> is passed.
     * Rule: parseFaqItems must return the same items unchanged on a valid catalog.
     */
    expect(parseFaqItems(SAMPLE_FAQS)).toEqual(SAMPLE_FAQS)
  })

  it('throws when the value is not an array', () => {
    /*
     * Scenario: a catalog misconfiguration returns a plain object instead of an array.
     * Rule: non-array input must throw with the catalog-shape-mismatch message.
     */
    expect(() => parseFaqItems({ q: 'x', a: 'y' })).toThrow('faq.items catalog shape mismatch')
  })

  it('throws when an item is missing the `q` field', () => {
    /*
     * Scenario: partial object with only `a` — missing question text.
     * Rule: both q and a are required; a partial item must throw.
     */
    expect(() => parseFaqItems([{ a: 'answer only' }])).toThrow('faq.items catalog shape mismatch')
  })

  it('throws when an item is missing the `a` field', () => {
    /*
     * Scenario: partial object with only `q` — missing answer text.
     * Rule: both q and a are required; a partial item must throw.
     */
    expect(() => parseFaqItems([{ q: 'question only' }])).toThrow(
      'faq.items catalog shape mismatch'
    )
  })

  it('throws when items have non-string fields', () => {
    /*
     * Scenario: catalog has a numeric id instead of a string q field.
     * Rule: non-string fields must not slip through — would produce { name: 1 } in JSON-LD.
     */
    expect(() => parseFaqItems([{ q: 1, a: 'answer' }])).toThrow('faq.items catalog shape mismatch')
  })
})

describe('parseStringList', () => {
  it('returns the array when every item is a string', () => {
    /*
     * Scenario: the pricing feature list read with t.raw().
     * Rule: a well-formed string[] passes through unchanged.
     */
    expect(parseStringList(SAMPLE_FEATURES, 'pricing.freeFeatures')).toEqual(SAMPLE_FEATURES)
  })

  it('throws, naming the key, when the value is not a string array', () => {
    /*
     * Scenario: a catalog edit turned the list into objects, or into one string.
     * Rule: fail the build with the offending key in the message rather than
     *       emitting `featureList: [object Object]` in the structured data.
     */
    expect(() => parseStringList([{ label: 'x' }], 'pricing.freeFeatures')).toThrow(
      'pricing.freeFeatures catalog shape mismatch'
    )
    expect(() => parseStringList('one feature', 'pricing.freeFeatures')).toThrow(
      'pricing.freeFeatures catalog shape mismatch'
    )
  })
})

describe('softwareApplicationLd', () => {
  it('sets the schema.org SoftwareApplication fields for the locale', () => {
    /*
     * Scenario: build the SoftwareApplication node for the English page.
     * Rule: @type, applicationCategory, operatingSystem, description, language and
     *       feature list must all be set — this is the entity data an answer engine
     *       reads about the app.
     */
    const ld = softwareApplicationLd('en', 'A tracker app.', SAMPLE_FEATURES)

    expect(ld['@type']).toBe('SoftwareApplication')
    expect(ld['applicationCategory']).toBe('HealthApplication')
    expect(ld['operatingSystem']).toBe('iOS, Android')
    expect(ld['description']).toBe('A tracker app.')
    expect(ld['inLanguage']).toBe('en')
    expect(ld['featureList']).toEqual(SAMPLE_FEATURES)
  })

  it('links the publisher by @id and shows the locale screenshot', () => {
    /*
     * Scenario: read back the cross-references of the Spanish node.
     * Rule: the app and the organization are one entity pair only if the app
     *       names its publisher by the organization's @id; the screenshot must be
     *       the locale's own capture so the image matches the page language.
     */
    const ld = softwareApplicationLd('es', 'desc', [])

    expect(ld['publisher']).toEqual({ '@id': organizationLd()['@id'] })
    expect(ld['screenshot']).toBe(`${SITE_URL}/assets/screens/es/screen-home-morning.png`)
  })

  it('quotes the offer in the currency the page shows', () => {
    /*
     * Scenario: the Offer sub-node on the Brazilian and English pages.
     * Rule: price is zero during launch everywhere, and the currency follows the
     *       visible pricing card — R$ in pt-BR, US$ elsewhere.
     */
    expect(softwareApplicationLd('pt-BR', 'd', [])['offers']).toEqual({
      '@type': 'Offer',
      price: '0',
      priceCurrency: 'BRL'
    })
    expect(softwareApplicationLd('en', 'd', [])['offers']).toMatchObject({ priceCurrency: 'USD' })
  })

  it('omits aggregateRating to avoid fabricated data', () => {
    /*
     * Scenario: build the node without any rating data.
     * Rule: aggregateRating must not appear — we have no real rating to surface.
     */
    expect(softwareApplicationLd('en', 'desc', [])).not.toHaveProperty('aggregateRating')
  })
})

describe('organizationLd', () => {
  it('identifies the publisher as Bymax at bymax.one with a contact address', () => {
    /*
     * Scenario: build the Organization node for the publisher.
     * Rule: name must be 'Bymax' and url must point to the parent company domain, not
     *       the product domain (bymax.bio), so Google associates the app with the org;
     *       the support address is the same one the legal pages publish.
     */
    const ld = organizationLd()

    expect(ld['name']).toBe('Bymax')
    expect(ld['url']).toBe('https://bymax.one')
    expect(ld['@id']).toBe('https://bymax.one/#organization')
    expect(ld['email']).toBe(SUPPORT_EMAIL)
  })

  it('lists every social profile the app links to', () => {
    /*
     * Scenario: build the Organization node and read back `sameAs`.
     * Rule: `sameAs` is how Google ties these profiles to the organization, and the
     *       set must match the profiles the mobile app opens from Settings › About —
     *       a profile present in one place and missing in the other is the drift this
     *       guards, since both now derive from SOCIAL_LINKS.
     */
    const ld = organizationLd()

    expect(ld['sameAs']).toEqual([
      'https://www.instagram.com/bymax.bio/',
      'https://www.tiktok.com/@bymax.bio',
      'https://x.com/bymaxbio'
    ])
  })
})

describe('faqPageLd', () => {
  it('maps each FaqItem to a Question/Answer pair in mainEntity', () => {
    /*
     * Scenario: build the FAQPage node from a two-item array.
     * Rule: each item must produce a schema.org Question with the correct name and an
     *       acceptedAnswer with @type Answer and the answer text.
     */
    const ld = faqPageLd(SAMPLE_FAQS)
    const entities = ld['mainEntity'] as unknown[]

    expect(entities).toHaveLength(2)
    const first = entities[0] as Record<string, unknown>
    expect(first['@type']).toBe('Question')
    expect(first['name']).toBe('Is it free?')
    const answer = first['acceptedAnswer'] as Record<string, unknown>
    expect(answer['@type']).toBe('Answer')
    expect(answer['text']).toBe('Yes.')
  })
})

describe('jsonLdGraph', () => {
  it('wraps the nodes in one @graph under a single schema.org context', () => {
    /*
     * Scenario: the page publishes organization, app and FAQ together.
     * Rule: one document with one @context — the nodes carry no context of their
     *       own, so publishing them separately would leave them without one.
     */
    const graph = jsonLdGraph([organizationLd(), faqPageLd(SAMPLE_FAQS)])

    expect(graph['@context']).toBe('https://schema.org')
    expect(graph['@graph']).toHaveLength(2)
  })
})

describe('serializeJsonLd', () => {
  it('escapes < so a closing script tag inside a string cannot end the element', () => {
    /*
     * Scenario: a FAQ answer that happens to contain "</script>".
     * Rule: the JSON is injected raw into a <script> element, where the browser
     *       ends the element at the first "</script>" regardless of JSON quoting;
     *       escaping "<" as \u003c is the Next.js-documented defence.
     */
    const html = serializeJsonLd(jsonLdGraph([faqPageLd([{ q: 'x', a: 'a </script> b' }])]))

    expect(html).not.toContain('</script>')
    expect(html).toContain('\\u003c/script>')
    expect(JSON.parse(html)).toMatchObject({ '@context': 'https://schema.org' })
  })
})
