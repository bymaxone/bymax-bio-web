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

import { parseFaqItems, softwareApplicationLd, organizationLd, faqPageLd } from './jsonLd'
import type { FaqItem } from './jsonLd'

const SAMPLE_FAQS: FaqItem[] = [
  { q: 'Is it free?', a: 'Yes.' },
  { q: 'Does it work offline?', a: 'Yes.' }
]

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

describe('softwareApplicationLd', () => {
  it('sets the required schema.org SoftwareApplication fields', () => {
    /*
     * Scenario: build the SoftwareApplication block for a given description.
     * Rule: @type, applicationCategory, operatingSystem, and description must all be set
     *       correctly for Google Rich Results validation.
     */
    const ld = softwareApplicationLd('A tracker app.')
    expect(ld['@type']).toBe('SoftwareApplication')
    expect(ld['applicationCategory']).toBe('HealthApplication')
    expect(ld['operatingSystem']).toBe('iOS, Android')
    expect(ld['description']).toBe('A tracker app.')
  })

  it('omits aggregateRating to avoid fabricated data', () => {
    /*
     * Scenario: build the block without any rating data.
     * Rule: aggregateRating must not appear — we have no real rating to surface.
     */
    expect(softwareApplicationLd('desc')).not.toHaveProperty('aggregateRating')
  })
})

describe('organizationLd', () => {
  it('identifies the publisher as Bymax at bymax.one', () => {
    /*
     * Scenario: build the Organization block for the publisher.
     * Rule: name must be 'Bymax' and url must point to the parent company domain, not
     *       the product domain (bymax.bio), so Google associates the app with the org.
     */
    const ld = organizationLd()
    expect(ld['name']).toBe('Bymax')
    expect(ld['url']).toBe('https://bymax.one')
  })

  it('lists every social profile the app links to', () => {
    /*
     * Scenario: build the Organization block and read back `sameAs`.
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
     * Scenario: build the FAQPage block from a two-item array.
     * Rule: each item must produce a schema.org Question with the correct name and an
     *       acceptedAnswer with @type Answer and the answer text — the exact shape
     *       required for Google Rich Results.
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
