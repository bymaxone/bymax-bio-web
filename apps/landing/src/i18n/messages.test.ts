/**
 * Catalog-content tests for the copy invariants that live inside a string.
 *
 * Layer: i18n (test).
 * Goal: guard the layout rules a translator carries in the text itself, which
 * the key-parity gate cannot see because the key set is unchanged.
 * Mocks: none — the real catalogs are read from disk.
 */

import { readFileSync } from 'node:fs'
import { join } from 'node:path'

import { describe, expect, it } from 'vitest'

import { LOCALES } from '@/i18n/locales'

const MESSAGES_DIR = join(import.meta.dirname, '..', '..', 'messages')

/**
 * Whitespace a browser may break a line at: every space character except
 * U+00A0, plus the zero-width spaces, which offer a break while looking like
 * nothing at all.
 */
const BREAKABLE_SPACE = /[^\S\u00a0]|[\u200b-\u200d]/u

/** The slice of a catalog these tests read. */
interface TaglineCatalog {
  nav: { stickyTagline: string }
}

/**
 * Loads one locale catalog straight from `messages/`.
 *
 * Reading the file rather than importing the module keeps the assertion on the
 * bytes a translator edits, which is where the non-breaking spaces live. The
 * shape is checked rather than asserted, following `@/lib/catalogGuards`: a
 * renamed key must fail naming itself, not as a confusing `undefined`.
 *
 * @param locale - the catalog file basename (e.g. `pt-BR`).
 * @returns the parsed catalog.
 * @throws {Error} when the catalog has no `nav.stickyTagline` string.
 */
function load(locale: string): TaglineCatalog {
  const raw: unknown = JSON.parse(readFileSync(join(MESSAGES_DIR, `${locale}.json`), 'utf8'))
  const nav = (raw as { nav?: { stickyTagline?: unknown } }).nav
  if (typeof nav?.stickyTagline !== 'string') {
    throw new Error(`${locale}.json: expected a string at nav.stickyTagline`)
  }
  return { nav: { stickyTagline: nav.stickyTagline } }
}

describe('nav.stickyTagline', () => {
  it.each(LOCALES)('keeps the closing clause unbreakable in %s', locale => {
    /*
     * Scenario: on a phone the sticky bar wraps the tagline beside the download
     * button, and which line the break falls on moves with the viewport.
     * Rule: wherever it falls, it never falls inside the closing clause. Only
     * U+00A0 enforces that, and it is invisible in the catalog and in a diff —
     * a re-translation or a search-and-replace drops it with every other gate
     * still green. A single-word clause satisfies the rule with nothing to
     * bind; a locale written without a comma fails here on purpose, having no
     * safe break point for its wrap to take.
     */
    const clauses = load(locale).nav.stickyTagline.split(', ')
    expect(clauses.length).toBeGreaterThan(1)
    expect(clauses.at(-1)).not.toMatch(BREAKABLE_SPACE)
  })
})
