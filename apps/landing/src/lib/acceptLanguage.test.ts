/**
 * @file Unit tests for `Accept-Language` negotiation.
 *
 * Layer: unit.
 * Goal: hold the two rules a pattern list cannot express — entries rank by `q`
 * weight rather than by position, and `q=0` is a refusal rather than a last
 * resort — plus the fallbacks a header with nothing served must reach.
 * Mocks: none; the function is pure.
 */
import { describe, expect, it } from 'vitest'

import { pickLanguage } from './acceptLanguage'

/** The site's served languages, in menu order, as primary subtags. */
const SERVED = ['pt', 'en', 'es'] as const

/**
 * Negotiates against the site's real language set.
 *
 * @param header - the `Accept-Language` value to negotiate.
 * @returns the chosen language.
 */
const pick = (header: string | null | undefined) => pickLanguage(header, SERVED, 'pt')

describe('pickLanguage', () => {
  it('returns the language a single-tag header asks for', () => {
    /*
     * Scenario: the ordinary header a phone sends for each of the three locales.
     * Rule: a served language named by the header is the answer, matched on the
     * primary subtag so a regional variant still resolves.
     */
    expect(pick('en-US,en;q=0.9')).toBe('en')
    expect(pick('es-ES,es;q=0.9')).toBe('es')
    expect(pick('pt-BR,pt;q=0.9')).toBe('pt')
    expect(pick('pt-PT')).toBe('pt')
  })

  it('ranks by q weight, not by the order the entries appear', () => {
    /*
     * Scenario: an unserved primary language followed by two served ones whose
     * weights disagree with their position.
     * Rule: the header's own preference decides. This is the case a fixed list
     * of patterns gets wrong, because it can only test entries in its own order.
     */
    expect(pick('ca,es;q=0.9,en;q=0.5')).toBe('es')
    expect(pick('ca,en;q=0.5,es;q=0.9')).toBe('es')
    expect(pick('de-DE,en;q=0.9')).toBe('en')
    expect(pick('fr-FR,es;q=0.9')).toBe('es')
  })

  it('treats q=0 as a refusal rather than a last preference', () => {
    /*
     * Scenario: a header that names English only to reject it.
     * Rule: `q=0` means the visitor does not accept that language, so it must
     * never be selected — not even when it is the only served language present.
     */
    expect(pick('en;q=0')).toBe('pt')
    expect(pick('ca,en;q=0,es;q=0.5')).toBe('es')
    expect(pick('es;q=0,en;q=0.1')).toBe('en')
  })

  it('keeps the visitor’s order when weights tie', () => {
    /*
     * Scenario: two served languages at the same implicit weight.
     * Rule: equal weights fall back to the order written, which is the only
     * signal left about which the visitor prefers.
     */
    expect(pick('es,en')).toBe('es')
    expect(pick('en,es')).toBe('en')
  })

  it('falls back when the header names nothing served, or nothing at all', () => {
    /*
     * Scenario: a language the site does not have, an absent header, an empty
     * one, and unreadable entries.
     * Rule: the default locale answers. A visitor is never left without a page,
     * and a malformed header cannot throw on the edge.
     */
    expect(pick('ja-JP,ja;q=0.9')).toBe('pt')
    expect(pick(null)).toBe('pt')
    expect(pick(undefined)).toBe('pt')
    expect(pick('')).toBe('pt')
    expect(pick(',,;q=')).toBe('pt')
    expect(pick('en;q=nonsense')).toBe('en')
    // `.` satisfies the weight pattern but parses to NaN, so it falls back to
    // the default weight rather than poisoning the ranking with a NaN.
    expect(pick('en;q=.')).toBe('en')
    expect(pick('ca;q=.,en;q=0.5')).toBe('en')
  })

  it('answers a wildcard with the default language', () => {
    /*
     * Scenario: a client that accepts anything.
     * Rule: `*` matches whatever is left, so the site's own default answers it
     * — and a `*` cannot revive a language refused at q=0.
     */
    expect(pick('*')).toBe('pt')
    expect(pick('ja,*;q=0.5')).toBe('pt')
    expect(pickLanguage('*', ['en', 'es'], 'en')).toBe('en')
  })

  it('never lets a wildcard hand back a language the header refused', () => {
    /*
     * Scenario: a header that accepts anything except the site's default.
     * Rule: `*` covers what the header did not name, so it cannot resurrect a
     * language named at q=0. The default is skipped and the first served
     * language that survived the refusal answers instead.
     */
    expect(pick('pt;q=0,*;q=0.5')).toBe('en')
    expect(pick('pt;q=0,en;q=0,*;q=0.5')).toBe('es')
  })

  it('honours a refusal with no wildcard at all', () => {
    /*
     * Scenario: a header that refuses the default and names nothing else the
     * site serves, with no wildcard to fall through.
     * Rule: the same refusal that binds the wildcard path binds the ordinary
     * one. Returning the default here would send the single language the
     * visitor ruled out, while two others they never objected to sit unused.
     */
    expect(pick('pt-BR;q=0')).toBe('en')
    expect(pick('fr,pt;q=0')).toBe('en')
    expect(pick('fr,pt;q=0,en;q=0')).toBe('es')
  })

  it('reads a language both refused and accepted as refused', () => {
    /*
     * Scenario: a contradictory header naming one language twice, once at q=0.
     * Rule: a refusal anywhere wins. The header cannot be satisfied as written,
     * and declining to send a language the visitor explicitly rejected is the
     * safer of the two readings.
     */
    expect(pick('en;q=0,en;q=0.9')).toBe('pt')
    expect(pick('pt;q=0,pt;q=0.9,es;q=0.5')).toBe('es')
  })

  it('lets a refusal bind the whole language family', () => {
    /*
     * Scenario: a header accepting one regional variant while refusing the
     * bare family it belongs to.
     * Rule: the site serves one page per family, and that page is tagged `en`,
     * which is exactly what this header refuses — so it is not offered. The
     * longest-match rule of RFC 9110 would accept `en-US` instead; this is a
     * deliberate departure, recorded here so changing it has to be a decision
     * rather than an accident. No real client sends this shape.
     */
    expect(pick('en-US;q=1,en;q=0')).toBe('pt')
  })

  it('treats a language the header never mentions as available', () => {
    /*
     * Scenario: a header that refuses the default and names nothing else.
     * Rule: read strictly, `pt-BR;q=0` accepts nothing at all and there would
     * be no page to serve. Treating an unmentioned language as available is
     * the second deliberate departure, and the only reading that still hands
     * the visitor something they did not object to.
     */
    expect(pick('pt-BR;q=0')).toBe('en')
  })

  it('falls back when a wildcard is left with nothing acceptable', () => {
    /*
     * Scenario: every served language refused, with a wildcard still present.
     * Rule: there is no acceptable page left to serve, and a redirect still has
     * to resolve somewhere, so the default answers rather than the request
     * failing.
     */
    expect(pick('pt;q=0,en;q=0,es;q=0,*;q=0.5')).toBe('pt')
    expect(pick('pt;q=0,en;q=0,es;q=0')).toBe('pt')
  })
})
