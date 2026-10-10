/**
 * @file Unit tests for the guides registry and its lookups.
 *
 * Layer: unit.
 * Goal: hold the invariants the guides section depends on — unique slugs and
 * anchors, resolvable sources and related guides, one source list per section,
 * and the rule that nothing unpublished is reachable through the lookups.
 * Mocks: `@/i18n/routing` (next-intl navigation cannot load outside Next).
 */
import { describe, it, expect, vi } from 'vitest'

vi.mock('@/i18n/routing', () => ({
  routing: { locales: ['pt-BR', 'en', 'es'], defaultLocale: 'pt-BR', localePrefix: 'as-needed' }
}))

import * as registry from './guides'
import { GUIDE_SOURCES } from './guideSources'
import { guideUrl, guidesHubUrl } from './seo'

const { GUIDES, GUIDE_GROUPS } = registry

describe('registry invariants', () => {
  it('gives every guide a unique slug', () => {
    /*
     * Scenario: two guides share a slug.
     * Rule: a slug is the URL; a duplicate would shadow a guide.
     */
    const slugs = GUIDES.map(guide => guide.slug)
    expect(new Set(slugs).size).toBe(slugs.length)
  })

  it('keeps anchors unique inside a guide and kebab-case', () => {
    /*
     * Scenario: a guide repeats an anchor or uses a non-kebab one.
     * Rule: anchors are in-page link targets and heading ids.
     */
    for (const guide of GUIDES) {
      const anchors = guide.sections.map(section => section.anchor)
      expect(new Set(anchors).size, guide.slug).toBe(anchors.length)
      for (const anchor of anchors) expect(anchor, guide.slug).toMatch(/^[a-z0-9]+(-[a-z0-9]+)*$/)
    }
  })

  it('resolves every cited source and every related guide', () => {
    /*
     * Scenario: a section cites a source id that is not in the bibliography,
     * or a guide lists a related slug that does not exist or is itself.
     * Rule: both resolve, so no reference list or link is empty or dangling.
     */
    const slugs = new Set(GUIDES.map(guide => guide.slug))
    for (const guide of GUIDES) {
      for (const section of guide.sections) {
        for (const id of section.sources) expect(GUIDE_SOURCES, id).toHaveProperty(id)
      }
      for (const slug of guide.related) {
        expect(slugs.has(slug), `${guide.slug} -> ${slug}`).toBe(true)
        expect(slug).not.toBe(guide.slug)
      }
    }
  })

  it('places every guide in a known group and gives it a real review date', () => {
    /*
     * Scenario: a guide has an unknown group or a malformed/future review date.
     * Rule: the hub renders only known groups; dates are real ISO dates, never
     * derived from the build clock.
     */
    for (const guide of GUIDES) {
      expect(GUIDE_GROUPS).toContain(guide.group)
      expect(guide.reviewedOn).toMatch(/^\d{4}-\d{2}-\d{2}$/)
      expect(Number.isNaN(Date.parse(guide.reviewedOn))).toBe(false)
    }
  })

  it('dates a guide only when it is published', () => {
    /*
     * Scenario: a guide marked published without a publication date, or a draft
     * that already carries one.
     * Rule: publishedOn is a real ISO date exactly when the guide is live.
     */
    for (const guide of GUIDES) {
      if (guide.published) expect(guide.publishedOn, guide.slug).toMatch(/^\d{4}-\d{2}-\d{2}$/)
      else expect(guide.publishedOn, guide.slug).toBeNull()
    }
  })

  it('never dates the modification before the publication', () => {
    /*
     * Scenario: a guide published after the day its facts were last checked.
     * Rule: the Article dateModified and the sitemap lastmod come from
     * reviewedOn, so a live guide's review date is never earlier than its
     * publication date (crawlers would read contradictory freshness).
     */
    for (const guide of GUIDES) {
      if (guide.publishedOn !== null) {
        expect(guide.reviewedOn >= guide.publishedOn, guide.slug).toBe(true)
      }
    }
  })

  it('cites every bibliography entry from at least one section and over valid locales', () => {
    /*
     * Scenario: a source stays in the bibliography after the last section that
     * cited it was removed, or lists an unknown locale.
     * Rule: the bibliography holds only cited sources, https URLs, known locales.
     */
    const cited = new Set(GUIDES.flatMap(g => g.sections.flatMap(s => s.sources)))
    for (const [id, source] of Object.entries(GUIDE_SOURCES)) {
      expect(cited.has(id as never), id).toBe(true)
      expect(source.url, id).toMatch(/^https:\/\//)
      for (const locale of source.locales) expect(['pt-BR', 'en', 'es'], id).toContain(locale)
    }
  })
})

describe('published-only lookups', () => {
  const draft = { ...GUIDES[0]!, slug: 'draft-one', published: false }
  const live = {
    ...GUIDES[1]!,
    slug: 'live-one',
    published: true,
    related: ['draft-one', 'live-two']
  }
  const liveTwo = { ...GUIDES[2]!, slug: 'live-two', group: 'privacy' as const, published: true }

  it('lists only published guides and finds only them by slug', () => {
    /*
     * Scenario: a draft and two published guides.
     * Rule: navigation, hub, sitemap and routes see only the published ones;
     * an unknown or unpublished slug is undefined (a real 404).
     */
    const all = [draft, live, liveTwo]
    expect(registry.publishedGuides(all).map(g => g.slug)).toEqual(['live-one', 'live-two'])
    expect(registry.findPublishedGuide('live-one', all)?.slug).toBe('live-one')
    expect(registry.findPublishedGuide('draft-one', all)).toBeUndefined()
    expect(registry.findPublishedGuide('nope', all)).toBeUndefined()
  })

  it('groups published guides in hub order and drops empty groups', () => {
    /*
     * Scenario: published guides in two of the three groups.
     * Rule: groups follow GUIDE_GROUPS order and an empty group is omitted.
     */
    const groups = registry.publishedGuidesByGroup([draft, live, liveTwo])
    expect(groups.map(entry => entry.group)).toEqual(
      [live.group, 'privacy'].sort(
        (a, b) => GUIDE_GROUPS.indexOf(a as never) - GUIDE_GROUPS.indexOf(b as never)
      )
    )
    expect(groups.flatMap(entry => entry.guides.map(g => g.slug))).toEqual(['live-one', 'live-two'])
  })

  it('resolves related guides to published ones only', () => {
    /*
     * Scenario: a guide relates to a draft and to a published guide.
     * Rule: the article never links to a guide that would 404.
     */
    expect(registry.relatedPublishedGuides(live, [draft, live, liveTwo]).map(g => g.slug)).toEqual([
      'live-two'
    ])
  })

  it('returns nothing when no guide is published', () => {
    /*
     * Scenario: a registry whose every guide is still a draft.
     * Rule: nothing reaches the hub, the sitemap or llms.txt.
     */
    expect(registry.publishedGuides([draft])).toEqual([])
    expect(registry.publishedGuidesByGroup([draft])).toEqual([])
  })

  it('keeps the two guides awaiting a human review out of the live set', () => {
    /*
     * Scenario: the testosterone guide waits for the Brazilian advertising
     * review and the wellbeing guide for a native read of its Spanish crisis
     * box (both in their briefs).
     * Rule: they stay drafts until those reviews are recorded; the rest of
     * the registry is live.
     */
    const live = registry.publishedGuides().map(guide => guide.slug)
    expect(live).not.toContain('testosterone-trt-log')
    expect(live).not.toContain('daily-wellbeing-check-in')
    expect(live).toHaveLength(registry.GUIDES.length - 2)
  })
})

describe('guide URLs', () => {
  it('shares one segment across locales and honors the as-needed prefix', () => {
    /*
     * Scenario: the hub and an article in each locale.
     * Rule: the slug never translates; only pt-BR is unprefixed.
     */
    expect(guidesHubUrl('pt-BR')).toMatch(/\/guides$/)
    expect(guidesHubUrl('en')).toMatch(/\/en\/guides$/)
    expect(guideUrl('es', 'doctor-report')).toMatch(/\/es\/guides\/doctor-report$/)
    expect(guideUrl('pt-BR', 'doctor-report')).toMatch(/[^/]\/guides\/doctor-report$/)
  })
})

describe('citedSources', () => {
  it('lists each cited source once, in first-cited order, for the locale that cites it', () => {
    /*
     * Scenario: a guide whose sections repeat a source, with one source that
     * only some locales cite.
     * Rule: no repeats, order of first citation, and a locale never lists a
     * source its version of the guide does not cite.
     */
    const first = (Object.keys(GUIDE_SOURCES) as (keyof typeof GUIDE_SOURCES)[]).find(
      id => GUIDE_SOURCES[id].locales.length === 3
    )
    const onlyEn = (Object.keys(GUIDE_SOURCES) as (keyof typeof GUIDE_SOURCES)[]).find(
      id => GUIDE_SOURCES[id].locales.length === 1 && GUIDE_SOURCES[id].locales[0] === 'en'
    )!
    const guide = {
      ...GUIDES[0]!,
      sections: [
        { anchor: 'a', screen: null, sources: [first!, onlyEn] },
        { anchor: 'b', screen: null, sources: [first!] }
      ]
    }
    expect(registry.citedSources(guide, 'en')).toEqual([first, onlyEn])
    expect(registry.citedSources(guide, 'pt-BR')).toEqual([first])
  })
})

describe('formatGuideDate', () => {
  it('writes the review date in the reader language, in UTC', () => {
    /*
     * Scenario: the same ISO date rendered for each locale.
     * Rule: the byline shows the long date of the page language, and the day
     * never shifts with the server's time zone (the date is read as UTC).
     */
    expect(registry.formatGuideDate('2026-10-10', 'pt-BR')).toBe('10 de outubro de 2026')
    expect(registry.formatGuideDate('2026-10-10', 'en')).toBe('October 10, 2026')
    expect(registry.formatGuideDate('2026-10-10', 'es')).toBe('10 de octubre de 2026')
    expect(registry.formatGuideDate('2026-01-01', 'en')).toBe('January 1, 2026')
  })
})
