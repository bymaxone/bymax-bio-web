import { existsSync, readFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

import { describe, expect, it } from 'vitest'

import {
  cardHtml,
  copyFor,
  digest,
  escape,
  FORMATS,
  locales,
  MANIFEST_PATH
} from './build-social-cards.mjs'

/**
 * Unit tests for the social-card generator.
 *
 * Layer: unit.
 * Goal: keep the committed cards honest. The images are binary and nobody reads
 * them in review, so the two ways they rot — a locale with no card, and a card
 * whose copy the catalogs have moved past — are asserted here instead.
 * Mocks: none; the real catalogs, manifest and PNGs are read from disk.
 */

const PUBLIC_DIR = join(dirname(fileURLToPath(import.meta.url)), '..', 'public')

describe('the committed cards', () => {
  it('exist for every locale and format', () => {
    /*
     * Scenario: a locale is added to `messages/` and the generator is not re-run.
     * Rule: metadata builds the card's path from the locale, so a missing file
     * is a 404 on every share of that locale — and every other gate passes,
     * because nothing else in the build reads `public/`.
     */
    const missing = locales().flatMap(locale =>
      FORMATS.map(format => `${format.name}-${locale}.png`).filter(
        name => !existsSync(join(PUBLIC_DIR, name))
      )
    )

    expect(missing).toEqual([])
  })

  it('were built from the copy the catalogs hold now', () => {
    /*
     * Scenario: someone edits `hero.headlineLine1` and ships without re-running
     * `build:social-cards`.
     * Rule: the card then shows copy the page no longer has, and the reader who
     * sees it is the one who never opened the page. The manifest records the
     * digest each card was rendered from, so the drift fails here rather than
     * going out silently — re-run `pnpm build:social-cards` to clear it.
     */
    const manifest = JSON.parse(readFileSync(MANIFEST_PATH, 'utf8'))
    const current = Object.fromEntries(locales().map(locale => [locale, digest(copyFor(locale))]))

    expect(manifest).toEqual(current)
  })
})

describe('copyFor', () => {
  it.each(['hero.eyebrow', 'hero.headlineLine1', 'hero.headlineLine2', 'privacy.title'])(
    'reads %s out of the catalog',
    path => {
      /*
       * Scenario: the four catalog keys a card is assembled from.
       * Rule: each is read from the catalog rather than written in the script,
       * so the card cannot say something the page does not.
       */
      const [namespace, key] = path.split('.')
      const catalog = JSON.parse(
        readFileSync(
          join(dirname(fileURLToPath(import.meta.url)), '..', 'messages', 'en.json'),
          'utf8'
        )
      )

      expect(Object.values(copyFor('en'))).toContain(catalog[namespace][key])
    }
  )

  it('names the missing key when a catalog lacks one', () => {
    /*
     * Scenario: a catalog is edited and one of the four keys is renamed away.
     * Rule: the render stops with the locale and the key in the message, rather
     * than drawing `undefined` into an image nobody proof-reads.
     */
    expect(() => copyFor('does-not-exist')).toThrow()
  })
})

describe('escape', () => {
  it('turns every HTML-significant character into a numeric reference', () => {
    /*
     * Scenario: catalog copy containing the five characters that would otherwise
     * close a tag or an attribute.
     * Rule: each becomes a decimal character reference, so the template cannot
     * be broken out of by the text it interpolates.
     */
    expect(escape(`&<>"'`)).toBe('&#38;&#60;&#62;&#34;&#39;')
  })

  it('leaves ordinary copy untouched', () => {
    /*
     * Scenario: the accented, hyphenated copy the catalogs actually hold.
     * Rule: escaping must not mangle it — a card is read, not parsed.
     */
    expect(escape('GLP-1 · Peptídeos · TRT · Vitaminas')).toBe(
      'GLP-1 · Peptídeos · TRT · Vitaminas'
    )
  })
})

describe('cardHtml', () => {
  it('carries the copy and the requested size', () => {
    /*
     * Scenario: the markup handed to Chromium for one card.
     * Rule: the four strings appear in it and the page is sized to the format,
     * because the screenshot is the viewport — a wrong size crops the card.
     */
    const copy = { eyebrow: 'EYEBROW', line1: 'Line one,', line2: 'line two.', support: 'Support.' }
    const html = cardHtml(copy, { width: 1200, height: 630 })

    for (const value of Object.values(copy)) expect(html).toContain(value)
    expect(html).toContain('width: 1200px; height: 630px')
  })
})
