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
import { buildLegalRedirects } from '@/lib/redirects'

describe('buildLegalRedirects', () => {
  /**
   * Coverage of the locale × alias matrix.
   *
   * A missing locale is the failure this guards: the app's link would 404 for
   * the users of exactly that language, silently, because nothing else in the
   * build references these paths.
   */
  it('emits one redirect per locale for each aliased slug', () => {
    const redirects = buildLegalRedirects()

    expect(redirects).toHaveLength(LOCALES.length * 3)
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
    const redirects = buildLegalRedirects()
    const bySource = new Map(redirects.map(entry => [entry.source, entry.destination]))

    expect(bySource.get('/privacy')).toBe('/privacidade')
    expect(bySource.get('/terms')).toBe('/termos')
    expect(bySource.get('/disclaimer')).toBe('/aviso-medico')
  })

  /**
   * Default locale is served unprefixed.
   *
   * `localePrefix: 'as-needed'` puts pt-BR at the bare origin, so a prefixed
   * `/pt-BR/privacy` source would never match the URL the app actually opens.
   */
  it('leaves the default locale unprefixed', () => {
    const sources = buildLegalRedirects().map(entry => entry.source)

    expect(sources).toContain('/privacy')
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

  /**
   * Permanence and uniqueness.
   *
   * A duplicated source would make one of the two entries dead config, and a
   * temporary redirect would keep search engines indexing the legacy slug as a
   * separate URL.
   */
  it('emits unique sources and marks every redirect permanent', () => {
    const redirects = buildLegalRedirects()
    const sources = redirects.map(entry => entry.source)

    expect(new Set(sources).size).toBe(sources.length)
    expect(redirects.every(entry => entry.permanent)).toBe(true)
  })
})
