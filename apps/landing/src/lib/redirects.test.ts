/**
 * Unit tests for the legal-slug redirect table.
 *
 * Layer: unit.
 * Goal: prove every address the legal and support pages were published at
 * keeps answering — every locale covered, the default locale unprefixed, and
 * each old slug pointing at the English slug the site serves.
 * Mocks: none — `buildLegalRedirects` is pure.
 */
import { readdirSync } from 'node:fs'
import { join } from 'node:path'

import { describe, expect, it } from 'vitest'

import { DEFAULT_LOCALE, LOCALES } from '@/i18n/locales'
import {
  buildLegalRedirects,
  buildRedirects,
  buildRetiredFileRedirects,
  prefixFor,
  RETIRED_LEGAL_SLUGS
} from '@/lib/redirects'

/** The route segments actually served under `app/[locale]/(legal)`, read from the tree. */
const SERVED_SLUGS = readdirSync(join(import.meta.dirname, '..', 'app', '[locale]', '(legal)'), {
  withFileTypes: true
})
  .filter(entry => entry.isDirectory())
  .map(entry => entry.name)

/** The four Portuguese slugs the legal and support pages were first served at. */
const RETIRED_COUNT = 4

describe('buildLegalRedirects', () => {
  /**
   * Coverage of the locale × retired-slug matrix.
   *
   * A missing locale is the failure this guards: an old link would 404 for the
   * readers of exactly that language, silently, because nothing else in the
   * build references these paths.
   */
  it('emits one redirect per locale for each retired slug', () => {
    expect(buildLegalRedirects()).toHaveLength(RETIRED_COUNT * LOCALES.length)
  })

  /**
   * Every entry maps one source to one destination for good: each old address
   * had one language, so nothing in the request decides where it goes.
   */
  it('is deterministic and permanent throughout', () => {
    const redirects = buildLegalRedirects()
    const sources = redirects.map(entry => entry.source)

    expect(new Set(sources).size).toBe(sources.length)
    expect(redirects.every(entry => entry.permanent)).toBe(true)
  })

  /**
   * The old Portuguese addresses — indexed, registered in the app stores and
   * linked by the app — land on the English pages, the default locale's
   * unprefixed ones included.
   */
  it('maps every retired slug to the English slug the site serves', () => {
    const bySource = new Map(buildLegalRedirects().map(entry => [entry.source, entry.destination]))

    expect(bySource.get('/privacidade')).toBe('/privacy')
    expect(bySource.get('/termos')).toBe('/terms')
    expect(bySource.get('/aviso-medico')).toBe('/disclaimer')
    expect(bySource.get('/suporte')).toBe('/support')
    expect(bySource.get('/en/privacidade')).toBe('/en/privacy')
    expect(bySource.get('/es/suporte')).toBe('/es/support')
  })

  /**
   * A destination that is not a served page turns a working link into a 404,
   * and a source that is a served page would redirect the page away from
   * itself. The table is checked against the route folders themselves.
   */
  it('points only at served slugs and never redirects one', () => {
    expect(SERVED_SLUGS.length).toBeGreaterThan(0)

    for (const [retired, slug] of Object.entries(RETIRED_LEGAL_SLUGS)) {
      expect(SERVED_SLUGS).toContain(slug)
      expect(SERVED_SLUGS).not.toContain(retired)
    }
  })

  /**
   * Every locale keeps its own prefix on both sides.
   *
   * Redirecting `/en/termos` to the unprefixed `/terms` would silently switch
   * the visitor's language.
   */
  it('preserves the locale prefix on both sides', () => {
    const redirects = buildLegalRedirects()

    for (const locale of LOCALES) {
      const entry = redirects.find(candidate => candidate.source === `${prefixFor(locale)}/termos`)

      expect(entry?.destination).toBe(`${prefixFor(locale)}/terms`)
    }
    expect(redirects.map(entry => entry.source)).not.toContain(`/${DEFAULT_LOCALE}/termos`)
  })
})

describe('buildRetiredFileRedirects', () => {
  /**
   * A static file that was linked from outside keeps answering.
   *
   * `/llms-full.txt` is referenced by external links. Without a redirect the
   * request reaches the locale route with the file name as the locale, and a
   * crawler holding a cached 200 keeps retrying instead of retiring the URL.
   */
  it('sends the retired llms-full.txt to the generated llms.txt', () => {
    expect(buildRetiredFileRedirects()).toEqual([
      { source: '/llms-full.txt', destination: '/llms.txt', permanent: true }
    ])
  })
})

describe('buildRedirects', () => {
  /**
   * The table next.config.ts consumes is the two lists, legal first.
   */
  it('concatenates the legal and retired-file redirects', () => {
    expect(buildRedirects()).toEqual([...buildLegalRedirects(), ...buildRetiredFileRedirects()])
  })
})

describe('prefixFor', () => {
  /**
   * The `as-needed` prefix rule, shared by the redirect table and the
   * middleware's `/app` short link so the two cannot build different URLs for
   * the same locale.
   */
  it('drops the prefix for the default locale and keeps it for the others', () => {
    expect(prefixFor(DEFAULT_LOCALE)).toBe('')

    for (const locale of LOCALES.filter(candidate => candidate !== DEFAULT_LOCALE)) {
      expect(prefixFor(locale)).toBe(`/${locale}`)
    }
  })
})
