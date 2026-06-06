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
    // Happy path: well-formed { q, a }[] passes through unchanged.
    expect(parseFaqItems(SAMPLE_FAQS)).toEqual(SAMPLE_FAQS)
  })

  it('throws when the value is not an array', () => {
    // Guards against a catalog misconfiguration that returns an object or string.
    expect(() => parseFaqItems({ q: 'x', a: 'y' })).toThrow('faq.items catalog shape mismatch')
  })

  it('throws when an item is missing the `q` field', () => {
    // Catches partial objects that would silently emit { name: undefined } in JSON-LD.
    expect(() => parseFaqItems([{ a: 'answer only' }])).toThrow('faq.items catalog shape mismatch')
  })

  it('throws when an item is missing the `a` field', () => {
    // Mirrors the above — both fields are required for a valid FAQPage entry.
    expect(() => parseFaqItems([{ q: 'question only' }])).toThrow(
      'faq.items catalog shape mismatch'
    )
  })

  it('throws when items have non-string fields', () => {
    // A wrong catalog shape (e.g. numeric id) must not slip through.
    expect(() => parseFaqItems([{ q: 1, a: 'answer' }])).toThrow('faq.items catalog shape mismatch')
  })
})

describe('softwareApplicationLd', () => {
  it('sets the required schema.org SoftwareApplication fields', () => {
    // Ensures Rich Results test will see the mandatory fields.
    const ld = softwareApplicationLd('A tracker app.')
    expect(ld['@type']).toBe('SoftwareApplication')
    expect(ld['applicationCategory']).toBe('HealthApplication')
    expect(ld['operatingSystem']).toBe('iOS, Android')
    expect(ld['description']).toBe('A tracker app.')
  })

  it('omits aggregateRating to avoid fabricated data', () => {
    // No fake rating values must appear in the structured data.
    expect(softwareApplicationLd('desc')).not.toHaveProperty('aggregateRating')
  })
})

describe('organizationLd', () => {
  it('identifies the publisher as Bymax at bymax.one', () => {
    // The Organization block must point to the parent company, not the product domain.
    const ld = organizationLd()
    expect(ld['name']).toBe('Bymax')
    expect(ld['url']).toBe('https://bymax.one')
  })
})

describe('faqPageLd', () => {
  it('maps each FaqItem to a Question/Answer pair in mainEntity', () => {
    // Validates the exact schema.org FAQPage shape expected by Google Rich Results.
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
