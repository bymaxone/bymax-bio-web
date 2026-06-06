import { describe, expect, it } from 'vitest'

import { diffPaths, leafPaths } from './check-i18n-parity.mjs'

/**
 * Unit tests for the i18n parity gate's pure helpers. These protect the
 * invariant the build relies on: en/es must expose exactly pt-BR's leaf key set,
 * including array lengths — so the gate must enumerate paths down to array
 * indices and report any divergence both ways.
 */
describe('leafPaths', () => {
  it('returns the dotted path of every leaf in a nested object', () => {
    /*
     * Scenario: an object with nested objects and scalar leaves.
     * Rule: each scalar leaf is enumerated by its full dotted path; intermediate
     * objects are not themselves leaves.
     */
    const paths = leafPaths({ nav: { brand: 'Bymax', cta: 'Go' }, hero: { title: 'Hi' } })
    expect([...paths].sort()).toEqual(['hero.title', 'nav.brand', 'nav.cta'])
  })

  it('indexes array elements so list length is part of the key set', () => {
    /*
     * Scenario: an array of objects (e.g. faq.items).
     * Rule: arrays descend by index (`items[0].q`), so adding or dropping an
     * element changes the path set — the gate catches list-length drift.
     */
    const paths = leafPaths({ items: [{ q: 'a' }, { q: 'b' }] })
    expect([...paths].sort()).toEqual(['items[0].q', 'items[1].q'])
  })

  it('treats a bare array of strings as indexed leaves', () => {
    /*
     * Scenario: a string array (e.g. marquee.items / pricing features).
     * Rule: primitive array members are leaves at their index path.
     */
    const paths = leafPaths({ marquee: ['Ozempic', 'Wegovy'] })
    expect([...paths].sort()).toEqual(['marquee[0]', 'marquee[1]'])
  })

  it('does not treat null as a descendable object', () => {
    /*
     * Scenario: a null value among real leaves.
     * Rule: null is a leaf (typeof null === 'object' must not recurse), so it is
     * recorded at its own path rather than crashing or being skipped.
     */
    const paths = leafPaths({ a: null, b: 'x' })
    expect([...paths].sort()).toEqual(['a', 'b'])
  })
})

describe('diffPaths', () => {
  it('reports nothing when the two path sets are identical', () => {
    /*
     * Scenario: a target locale that mirrors the reference exactly.
     * Rule: identical key sets produce zero missing and zero extra — the gate
     * passes.
     */
    const reference = new Set(['nav.brand', 'hero.title'])
    const target = new Set(['hero.title', 'nav.brand'])
    expect(diffPaths(reference, target)).toEqual({ missing: [], extra: [] })
  })

  it('flags a key the target is missing relative to the reference', () => {
    /*
     * Scenario: the target dropped a key the reference has.
     * Rule: the dropped key appears under `missing` so the gate fails with a
     * clear pointer to the gap.
     */
    const reference = new Set(['nav.brand', 'nav.cta'])
    const target = new Set(['nav.brand'])
    expect(diffPaths(reference, target)).toEqual({ missing: ['nav.cta'], extra: [] })
  })

  it('flags an extra key the target adds that the reference lacks', () => {
    /*
     * Scenario: the target introduced a key not present in the reference.
     * Rule: the surplus key appears under `extra` so accidental drift in a
     * translation is caught, not just omissions.
     */
    const reference = new Set(['nav.brand'])
    const target = new Set(['nav.brand', 'nav.bogus'])
    expect(diffPaths(reference, target)).toEqual({ missing: [], extra: ['nav.bogus'] })
  })
})
