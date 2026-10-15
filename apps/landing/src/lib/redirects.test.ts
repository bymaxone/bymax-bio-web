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
  buildLegalRewrites,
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
   * The default locale's old addresses are the ones redirected: one per
   * retired slug, nothing for the prefixed locales, which buildLegalRewrites
   * answers instead.
   */
  it('emits one redirect per retired slug, in the default locale only', () => {
    const redirects = buildLegalRedirects()

    expect(redirects).toHaveLength(RETIRED_COUNT)
    expect(redirects.every(entry => entry.source.split('/').length === 2)).toBe(true)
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
   * The old pt-BR addresses — indexed, registered in the app stores and linked
   * by the app — land on the English pages.
   */
  it('maps every retired slug to the English slug the site serves', () => {
    const bySource = new Map(buildLegalRedirects().map(entry => [entry.source, entry.destination]))

    expect(bySource.get('/privacidade')).toBe('/privacy')
    expect(bySource.get('/termos')).toBe('/terms')
    expect(bySource.get('/aviso-medico')).toBe('/disclaimer')
    expect(bySource.get('/suporte')).toBe('/support')
    expect(bySource.has(`/${DEFAULT_LOCALE}/termos`)).toBe(false)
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
})

describe('buildLegalRewrites', () => {
  /**
   * Every prefixed locale's old address renders its English page in the same
   * locale: `/en/termos` must never show the pt-BR `/terms`.
   */
  it('serves every prefixed retired slug as the English page in the same locale', () => {
    const prefixed = LOCALES.filter(candidate => candidate !== DEFAULT_LOCALE)
    const bySource = new Map(buildLegalRewrites().map(entry => [entry.source, entry.destination]))

    expect(bySource.size).toBe(RETIRED_COUNT * prefixed.length)
    for (const locale of prefixed) {
      for (const [retired, slug] of Object.entries(RETIRED_LEGAL_SLUGS)) {
        expect(bySource.get(`/${locale}/${retired}`)).toBe(`/${locale}/${slug}`)
      }
    }
  })
})

describe('the retired slugs that were once 308 destinations', () => {
  /**
   * Before the rename, production answered `/en/privacy` with a permanent 308
   * to `/en/privacidade` (and so for every prefixed locale and page). Browsers
   * keep such a 308 indefinitely, so a redirect from `/en/privacidade` back to
   * `/en/privacy` would loop for anyone who followed the old one. Those
   * addresses must answer with the page, never with a redirect.
   */
  it('never redirects a prefixed retired slug', () => {
    const sources = buildLegalRedirects().map(entry => entry.source)

    for (const locale of LOCALES.filter(candidate => candidate !== DEFAULT_LOCALE)) {
      for (const retired of Object.keys(RETIRED_LEGAL_SLUGS)) {
        expect(sources).not.toContain(`/${locale}/${retired}`)
      }
    }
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
