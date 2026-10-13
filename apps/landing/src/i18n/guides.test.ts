/**
 * Catalog-content tests for the guides section.
 *
 * Layer: i18n (test).
 * Goal: every registered guide has well-formed prose in all three locales,
 * matching the registry section for section, and the catalogs carry no
 * guide the registry does not know. The key-parity gate cannot see a
 * section that is present in the catalog but missing from the registry.
 * Mocks: none — the real catalogs are read from disk.
 */

import { existsSync, readFileSync } from 'node:fs'
import { join } from 'node:path'

import { describe, expect, it } from 'vitest'

import { LOCALES } from '@/i18n/locales'
import { parseGuideContent } from '@/lib/guideContent'
import { GUIDES } from '@/lib/guides'
import { guideScreenAsset } from '@/lib/screens'

const MESSAGES_DIR = join(import.meta.dirname, '..', '..', 'messages')
const PUBLIC_DIR = join(import.meta.dirname, '..', '..', 'public')

/** Reads the `guides.items` map of one locale straight from `messages/`. */
function items(locale: string): Record<string, unknown> {
  const raw = JSON.parse(readFileSync(join(MESSAGES_DIR, `${locale}.json`), 'utf8')) as {
    guides?: { items?: Record<string, unknown> }
  }
  if (raw.guides?.items === undefined) throw new Error(`${locale}.json: expected guides.items`)
  return raw.guides.items
}

describe('guides catalog content', () => {
  it.each(LOCALES)('matches the registry section for section in %s', locale => {
    /*
     * Scenario: every guide in the registry, parsed against its catalog entry.
     * Rule: shape, screen/alt agreement and meta lengths hold for all of them,
     * so a published guide cannot render an empty or half-translated section.
     */
    const catalog = items(locale)
    for (const guide of GUIDES) {
      expect(
        () => parseGuideContent(catalog[guide.slug], guide),
        `${locale} ${guide.slug}`
      ).not.toThrow()
    }
  })

  it.each(LOCALES)('holds no guide the registry does not know in %s', locale => {
    /*
     * Scenario: a catalog entry whose slug is not registered.
     * Rule: prose without a registry entry is dead weight and a sign of a
     * rename that missed one side.
     */
    expect(Object.keys(items(locale)).sort()).toEqual(GUIDES.map(g => g.slug).sort())
  })

  it('keeps the same section structure across locales', () => {
    /*
     * Scenario: pt-BR, en and es entries of one guide.
     * Rule: same section count, same steps and screens per section — the
     * guides are written per language, but their skeleton is shared.
     */
    for (const guide of GUIDES) {
      const shapes = LOCALES.map(locale => {
        const entry = items(locale)[guide.slug] as {
          sections: { steps?: unknown[]; screenAlt?: string }[]
          faq: unknown[]
        }
        return JSON.stringify({
          sections: entry.sections.map(s => [s.steps?.length ?? 0, s.screenAlt !== undefined]),
          faq: entry.faq.length
        })
      })
      expect(new Set(shapes).size, guide.slug).toBe(1)
    }
  })

  it('ships the screens of every published guide in all three locales', () => {
    /*
     * Scenario: a guide marked published whose sections name a screen that has
     * no PNG in one locale.
     * Rule: a guide goes live only with every screen present in pt-BR, en and
     * es, so no article shows a broken image or another language's capture.
     * Drafts are exempt: their screens may still be missing.
     */
    const missing = GUIDES.filter(guide => guide.published).flatMap(guide =>
      guide.sections.flatMap(section =>
        LOCALES.filter(
          locale =>
            section.screen !== null &&
            !existsSync(join(PUBLIC_DIR, guideScreenAsset(locale, section.screen)))
        ).map(locale => `${guide.slug} ${section.screen} ${locale}`)
      )
    )
    expect(missing).toEqual([])
  })
})
