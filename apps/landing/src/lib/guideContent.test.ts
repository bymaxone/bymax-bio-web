/**
 * @file Unit tests for the guide-content guard.
 *
 * Layer: unit.
 * Goal: prove a well-formed catalog entry passes and that each way a guide can
 * fall out of step with the registry fails the build naming the key.
 * Mocks: none.
 */
import { describe, it, expect } from 'vitest'

import { parseGuideContent, META_DESCRIPTION_MAX, META_TITLE_MAX } from './guideContent'
import type { Guide } from './guides'

const GUIDE: Guide = {
  slug: 'demo',
  group: 'register',
  wave: 1,
  sections: [
    { anchor: 'one', screen: '10-home-1', sources: [] },
    { anchor: 'two', screen: null, sources: [] }
  ],
  related: [],
  mentionsBrands: false,
  reviewedOn: '2026-10-09',
  publishedOn: null,
  published: false
}

/** A catalog entry that satisfies GUIDE. */
const valid = () => ({
  title: 'Title',
  metaTitle: 'Meta title',
  metaDescription: 'A description.',
  summary: ['Direct <strong>answer</strong>.'],
  sections: [
    { heading: 'One', paragraphs: ['p'], steps: ['s'], screenAlt: 'alt', screenCaption: 'cap' },
    { heading: 'Two', paragraphs: ['p'] }
  ],
  faq: [{ q: 'Q?', a: 'A.' }]
})

describe('parseGuideContent', () => {
  it('accepts an entry that matches the registry', () => {
    /*
     * Scenario: the catalog follows the registry exactly.
     * Rule: the typed content comes back unchanged, steps only where present.
     */
    const parsed = parseGuideContent(valid(), GUIDE)
    expect(parsed.sections[0]?.steps).toEqual(['s'])
    expect(parsed.sections[1]).not.toHaveProperty('steps')
    expect(parsed.sections[1]).not.toHaveProperty('screenAlt')
  })

  it.each([
    ['a missing title', (g: Record<string, unknown>) => delete g.title, 'guides.items.demo.title'],
    ['a blank summary item', (g: Record<string, unknown>) => (g.summary = [' ']), 'summary[0]'],
    ['no summary', (g: Record<string, unknown>) => (g.summary = []), 'summary'],
    ['no faq', (g: Record<string, unknown>) => (g.faq = []), 'faq'],
    [
      'a faq item without answer',
      (g: Record<string, unknown>) => (g.faq = [{ q: 'Q?' }]),
      'faq[0].a'
    ],
    ['a non-object faq item', (g: Record<string, unknown>) => (g.faq = [null]), 'faq[0].q'],
    [
      'markup other than strong',
      (g: Record<string, unknown>) => (g.summary = ['<a href="x">y</a>']),
      'only <strong>'
    ],
    [
      'a stray angle bracket',
      (g: Record<string, unknown>) => (g.summary = ['a < b']),
      'only <strong>'
    ],
    [
      'a section missing from the catalog',
      (g: Record<string, unknown>) => (g.sections = [(g.sections as unknown[])[0]]),
      '1 in the catalog, 2 in the registry'
    ],
    ['no sections at all', (g: Record<string, unknown>) => delete g.sections, '0 in the catalog'],
    [
      'a long meta title',
      (g: Record<string, unknown>) => (g.metaTitle = 'x'.repeat(META_TITLE_MAX + 1)),
      'metaTitle: over'
    ],
    [
      'a long meta description',
      (g: Record<string, unknown>) => (g.metaDescription = 'x'.repeat(META_DESCRIPTION_MAX + 1)),
      'metaDescription: over'
    ],
    [
      'an empty step list',
      (g: Record<string, unknown>) => ((g.sections as Record<string, unknown>[])[0]!.steps = []),
      'steps'
    ],
    [
      'a null section',
      (g: Record<string, unknown>) => ((g.sections as unknown[])[1] = null),
      'sections[1].heading'
    ],
    [
      'a screen without alt text',
      (g: Record<string, unknown>) =>
        ((g.sections as Record<string, unknown>[])[0]!.screenAlt = undefined),
      'sections[0].screenAlt: expected a non-empty string'
    ],
    [
      'alt text on a text-only section',
      (g: Record<string, unknown>) =>
        ((g.sections as Record<string, unknown>[])[1]!.screenAlt = 'alt'),
      'screenAlt/screenCaption must be present'
    ],
    [
      'a caption but no alt on a screen',
      (g: Record<string, unknown>) =>
        ((g.sections as Record<string, unknown>[])[0]!.screenAlt = ''),
      'screenAlt'
    ]
  ])('fails the build on %s', (_name, mutate, message) => {
    /*
     * Scenario: one way the catalog drifts from the registry or breaks the shape.
     * Rule: the error names the key, so the fix is one search away.
     */
    const g = valid() as unknown as Record<string, unknown>
    mutate(g)
    expect(() => parseGuideContent(g, GUIDE)).toThrow(message)
  })

  it('rejects a value that is not an object', () => {
    /*
     * Scenario: t.raw returned nothing for the slug.
     * Rule: a clear error, not a TypeError.
     */
    expect(() => parseGuideContent(undefined, GUIDE)).toThrow('guides.items.demo.title')
  })
})
