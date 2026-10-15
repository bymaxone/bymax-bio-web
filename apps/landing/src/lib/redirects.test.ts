/**
 * Unit tests for the legal-slug redirect table.
 *
 * Layer: unit.
 * Goal: prove the table keeps the mobile app's hard-coded legal links working —
 * every locale covered, the default locale unprefixed, and the mapping pointing
 * at slugs the site actually serves.
 * Mocks: none — `buildLegalRedirects` is pure.
 */
import { describe, expect, it } from 'vitest'

import { DEFAULT_LOCALE, LOCALES } from '@/i18n/locales'
import {
  buildLegalRedirects,
  buildRedirects,
  buildRetiredFileRedirects,
  prefixFor
} from '@/lib/redirects'

/** The four aliases external links point at: the app's three legal slugs and `support`. */
const ALIAS_COUNT = 4

describe('buildLegalRedirects', () => {
  /**
   * Coverage of the locale × alias matrix.
   *
   * A missing locale is the failure this guards: the app's link would 404 for
   * the users of exactly that language, silently, because nothing else in the
   * build references these paths.
   */
  it('emits one redirect per prefixed locale for each aliased slug', () => {
    const prefixed = LOCALES.length - 1
    expect(buildLegalRedirects()).toHaveLength(ALIAS_COUNT * prefixed)
  })

  /**
   * Every entry maps one source to one destination for good.
   *
   * Language negotiation lives in the middleware precisely because a redirect
   * chosen from a request header must not be permanent — a 308 is cached by
   * URL alone. The type has no place for a request condition, so what is left
   * to hold here is that every source appears once and every entry is 308.
   */
  it('is deterministic and permanent throughout', () => {
    const redirects = buildLegalRedirects()
    const sources = redirects.map(entry => entry.source)

    expect(new Set(sources).size).toBe(sources.length)
    expect(redirects.every(entry => entry.permanent)).toBe(true)
  })

  /**
   * The three slugs the mobile app links to.
   *
   * `privacy` and `terms` are compiled into installed builds (Settings ›
   * Privacy); `disclaimer` matches the third legal page. If a destination here
   * ever stops matching a real route, the redirect turns a working link into a
   * 404 that no test but this one would notice.
   */
  it('maps every app-facing slug to the slug the site serves', () => {
    const bySource = new Map(buildLegalRedirects().map(entry => [entry.source, entry.destination]))

    expect(bySource.get('/en/privacy')).toBe('/en/privacidade')
    expect(bySource.get('/en/terms')).toBe('/en/termos')
    expect(bySource.get('/en/disclaimer')).toBe('/en/aviso-medico')
    // The store-readiness contract (docs/tasks/phase-11-store-readiness.md)
    // documents `/support`; the page is served at `/suporte`.
    expect(bySource.get('/en/support')).toBe('/en/suporte')
    expect(bySource.get('/es/support')).toBe('/es/suporte')
  })

  /**
   * The unprefixed alias belongs to the middleware, not to this table.
   *
   * Next resolves `redirects()` before the middleware, so an entry for
   * `/privacy` here would answer first and the language the visitor asked for
   * would never be consulted. `/pt-BR/privacy` is absent for a different
   * reason: `localePrefix: 'as-needed'` means that URL does not exist.
   */
  it('leaves the unprefixed alias to the middleware', () => {
    const sources = buildLegalRedirects().map(entry => entry.source)

    expect(sources).not.toContain('/privacy')
    expect(sources).not.toContain(`/${DEFAULT_LOCALE}/privacy`)
  })

  /**
   * Non-default locales keep their prefix on both sides.
   *
   * Redirecting `/en/privacy` to the unprefixed `/privacidade` would silently
   * switch the visitor's language — a worse outcome than the 404 it replaces.
   */
  it('preserves the locale prefix on both sides for non-default locales', () => {
    const redirects = buildLegalRedirects()

    for (const locale of LOCALES.filter(candidate => candidate !== DEFAULT_LOCALE)) {
      const entry = redirects.find(candidate => candidate.source === `/${locale}/terms`)

      expect(entry?.destination).toBe(`/${locale}/termos`)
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
   * middleware so the two cannot build different URLs for the same locale.
   */
  it('drops the prefix for the default locale and keeps it for the others', () => {
    expect(prefixFor(DEFAULT_LOCALE)).toBe('')

    for (const locale of LOCALES.filter(candidate => candidate !== DEFAULT_LOCALE)) {
      expect(prefixFor(locale)).toBe(`/${locale}`)
    }
  })
})
