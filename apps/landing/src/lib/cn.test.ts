import { describe, expect, it } from 'vitest'

import { cn } from './cn'

describe('cn()', () => {
  it('joins multiple class strings into one space-separated string', () => {
    /*
     * Scenario: plain string args.
     * Rule: cn composes class names like clsx — order preserved, single-spaced.
     */
    expect(cn('a', 'b', 'c')).toBe('a b c')
  })

  it('drops falsy and conditional-false entries', () => {
    /*
     * Scenario: conditional classes where some conditions are falsy.
     * Rule: false/null/undefined/'' contribute nothing (clsx semantics).
     */
    expect(cn('a', false, null, undefined, '', 'b')).toBe('a b')
  })

  it('resolves conflicting Tailwind utilities last-wins', () => {
    /*
     * Scenario: two utilities target the same property (padding).
     * Rule: tailwind-merge keeps only the last of a conflicting pair.
     */
    expect(cn('p-2', 'p-4')).toBe('p-4')
  })

  it('keeps non-conflicting Tailwind utilities', () => {
    /*
     * Scenario: utilities on different properties.
     * Rule: tailwind-merge collapses true conflicts only, not distinct ones.
     */
    expect(cn('px-2', 'py-4', 'text-ink')).toBe('px-2 py-4 text-ink')
  })

  it('flattens arrays and conditional objects', () => {
    /*
     * Scenario: mixed array + conditional-object input (clsx forms).
     * Rule: cn accepts any ClassValue shape and flattens it.
     */
    expect(cn(['a', 'b'], { c: true, d: false })).toBe('a b c')
  })

  it('returns an empty string when no class applies', () => {
    /*
     * Scenario: only falsy inputs.
     * Rule: cn always returns a string, never null/undefined.
     */
    expect(cn(false, null, undefined)).toBe('')
  })
})
