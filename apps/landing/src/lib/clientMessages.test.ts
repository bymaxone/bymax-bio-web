/**
 * Unit tests for withoutGuideProse.
 *
 * Layer: unit.
 * Goal: keep guide prose, drafts included, out of the client payload.
 * Mocks: none.
 */

import { describe, expect, it } from 'vitest'

import { withoutGuideProse } from './clientMessages'

describe('withoutGuideProse', () => {
  it('drops guides.items and keeps every other key', () => {
    /*
     * Scenario: a catalog with guide prose, guide chrome and unrelated copy.
     * Rule: only `guides.items` leaves; the browser still gets the rest, and
     * the input object is not mutated.
     */
    // Arrange
    const messages = {
      nav: { cta: 'Download' },
      guides: { hub: { title: 'Guides' }, ui: { read: 'Read' }, items: { draft: { title: 'x' } } }
    }

    // Act
    const result = withoutGuideProse(messages)

    // Assert
    expect(result).toEqual({
      nav: { cta: 'Download' },
      guides: { hub: { title: 'Guides' }, ui: { read: 'Read' } }
    })
    expect(JSON.stringify(result)).not.toContain('draft')
    expect(messages.guides.items).toBeDefined()
  })

  it('returns the catalog as is when it has no guides namespace', () => {
    /*
     * Scenario: a catalog without `guides`.
     * Rule: nothing to strip, the same object comes back.
     */
    const messages = { nav: { cta: 'Download' } }

    expect(withoutGuideProse(messages)).toBe(messages)
  })
})
