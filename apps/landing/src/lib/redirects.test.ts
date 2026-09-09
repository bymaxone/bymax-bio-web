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
  it('emits the prefixed entries plus two negotiation tiers per served language', () => {
    const redirects = buildLegalRedirects()

    // Per alias: one plain entry per locale, plus a primary-language and a
    // listed-language entry for every locale but the default.
    const served = LOCALES.length - 1
    expect(redirects).toHaveLength(ALIAS_COUNT * (LOCALES.length + served * 2))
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
    const forPrivacy = buildLegalRedirects().filter(entry => entry.source === '/privacy')
    const destinations = forPrivacy.map(entry => entry.destination)

    // Order is the contract: Next takes the first entry whose conditions match,
    // so both primary-language tests must precede both listed-language ones,
    // and the unconditional fallback must come last.
    expect(destinations).toEqual([
      '/en/privacidade',
      '/es/privacidade',
      '/en/privacidade',
      '/es/privacidade',
      '/privacidade'
    ])
    expect(forPrivacy.at(-1)).toEqual({
      source: '/privacy',
      destination: '/privacidade',
      permanent: false
    })
  })

  /**
   * The conditions must decide a real `Accept-Language` header correctly.
   *
   * Next anchors each `has.value` at both ends and takes the first entry that
   * matches, so these regexes are the whole negotiation. The case that drove
   * the second tier is a visitor whose own language the site does not serve:
   * `de-DE,en;q=0.9` matched nothing under a first-tag-only rule and landed on
   * Portuguese, though they had said they read English.
   */
  it('picks the language a real header asks for, first tag or not', () => {
    const forPrivacy = buildLegalRedirects().filter(entry => entry.source === '/privacy')

    /** Mirrors how Next resolves the table: first entry whose regex matches. */
    const negotiate = (header: string) =>
      forPrivacy.find(entry => {
        const pattern = entry.has?.[0]?.value
        return pattern === undefined || new RegExp(`^${pattern}$`).test(header)
      })?.destination

    expect(negotiate('en-US,en;q=0.9')).toBe('/en/privacidade')
    expect(negotiate('es-ES,es;q=0.9')).toBe('/es/privacidade')
    expect(negotiate('pt-BR,pt;q=0.9')).toBe('/privacidade')
    // The primary language wins over one listed behind it.
    expect(negotiate('es-ES,en;q=0.5')).toBe('/es/privacidade')
    // Unserved primary, served fallback: the second tier catches both of these.
    expect(negotiate('de-DE,en;q=0.9')).toBe('/en/privacidade')
    expect(negotiate('fr-FR,es;q=0.9')).toBe('/es/privacidade')
    // Nothing served anywhere in the header: the default locale.
    expect(negotiate('ja-JP,ja;q=0.9')).toBe('/privacidade')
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
   * Uniqueness of source and conditions together.
   *
   * Two entries with the same source AND the same conditions would make one of
   * them dead config; a source may repeat only with a different Accept-Language
   * condition, which is how the unprefixed aliases fan out.
   */
  it('emits unique source/condition pairs', () => {
    const redirects = buildLegalRedirects()
    const keys = redirects.map(entry => `${entry.source}|${JSON.stringify(entry.has ?? null)}`)

    expect(new Set(keys).size).toBe(keys.length)
  })

  /**
   * A redirect whose destination depends on a request header must not be 308.
   *
   * A browser caches a permanent redirect indefinitely and keys it by URL
   * alone, so a 308 on `/privacy` would freeze whichever language the visitor
   * happened to arrive with: changing the phone's language would never again
   * reach the other translation. Every entry sharing that source is therefore
   * temporary, the header-free fallback included, while the prefixed aliases
   * name their locale in the URL and stay permanent.
   */
  it('keeps every language-negotiated alias temporary and the prefixed ones permanent', () => {
    const redirects = buildLegalRedirects()

    const unprefixed = redirects.filter(entry => entry.source === '/privacy')
    expect(unprefixed).not.toHaveLength(0)
    expect(unprefixed.every(entry => entry.permanent)).toBe(false)
    expect(unprefixed.some(entry => entry.permanent)).toBe(false)

    const prefixed = redirects.filter(entry => entry.source.startsWith('/en/'))
    expect(prefixed).not.toHaveLength(0)
    expect(prefixed.every(entry => entry.permanent)).toBe(true)
    expect(prefixed.every(entry => entry.has === undefined)).toBe(true)
  })

  /**
   * Nothing may carry a header condition and a permanent status at once.
   *
   * The rule above stated for the whole table rather than one alias, so a slug
   * added to the alias map cannot reintroduce the cache trap unnoticed.
   */
  it('never marks a header-conditioned redirect permanent', () => {
    const trapped = buildLegalRedirects().filter(entry => entry.has && entry.permanent)

    expect(trapped).toEqual([])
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
