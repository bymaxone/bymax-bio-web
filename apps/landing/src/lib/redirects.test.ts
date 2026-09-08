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
import { buildLegalRedirects, buildRedirects, buildRetiredFileRedirects } from '@/lib/redirects'

/** The three legal aliases external links point at. */
const ALIAS_COUNT = 3

describe('buildLegalRedirects', () => {
  /**
   * Coverage of the locale × alias matrix.
   *
   * A missing locale is the failure this guards: the app's link would 404 for
   * the users of exactly that language, silently, because nothing else in the
   * build references these paths.
   */
  it('emits one redirect per locale for each aliased slug, plus one per other language', () => {
    const redirects = buildLegalRedirects()

    // Per alias: one plain entry per locale, and one Accept-Language entry for
    // every locale but the default.
    expect(redirects).toHaveLength(ALIAS_COUNT * (LOCALES.length + LOCALES.length - 1))
  })

  /**
   * The app's unprefixed links follow the phone's language.
   *
   * Site-wide detection is off, so without these entries every app user would
   * land on the Portuguese policy. The header-conditioned entries must come
   * before the plain fallback for the same source, or Next.js never reaches
   * them; and the regex must match a real header, which starts with the
   * language tag and goes on (`en-US,en;q=0.9`).
   */
  it('routes the unprefixed alias by Accept-Language before the plain fallback', () => {
    const redirects = buildLegalRedirects()
    const forPrivacy = redirects.filter(entry => entry.source === '/privacy')
    const [english, spanish, fallback] = forPrivacy

    expect(english).toMatchObject({
      destination: '/en/privacidade',
      has: [{ type: 'header', key: 'accept-language', value: 'en.*' }]
    })
    expect(spanish).toMatchObject({ destination: '/es/privacidade' })
    expect(fallback).toEqual({ source: '/privacy', destination: '/privacidade', permanent: true })
    expect(new RegExp(`^${english?.has?.[0]?.value}$`).test('en-US,en;q=0.9')).toBe(true)
    expect(new RegExp(`^${english?.has?.[0]?.value}$`).test('pt-BR,pt;q=0.9')).toBe(false)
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
    // Plain entries only — the header-conditioned ones share the source.
    const redirects = buildLegalRedirects().filter(entry => !entry.has)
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
   * Two entries with the same source AND the same conditions would make one of
   * them dead config (a source may repeat only with a different Accept-Language
   * condition), and a temporary redirect would keep search engines indexing the
   * legacy slug as a separate URL.
   */
  it('emits unique source/condition pairs and marks every redirect permanent', () => {
    const redirects = buildLegalRedirects()
    const keys = redirects.map(entry => `${entry.source}|${JSON.stringify(entry.has ?? null)}`)

    expect(new Set(keys).size).toBe(keys.length)
    expect(redirects.every(entry => entry.permanent)).toBe(true)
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
