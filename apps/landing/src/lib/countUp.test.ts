import { describe, expect, it } from 'vitest'

import { easeOutCubic, formatCount } from './countUp'

describe('easeOutCubic()', () => {
  it('maps the endpoints 0 and 1 to themselves', () => {
    /*
     * Scenario: progress at the start and end of the animation.
     * Rule: the easing must pin 0→0 and 1→1 so the counter starts at 0 and lands
     * exactly on its target.
     */
    expect(easeOutCubic(0)).toBe(0)
    expect(easeOutCubic(1)).toBe(1)
  })

  it('eases out — the midpoint is already past halfway', () => {
    /*
     * Scenario: progress at 0.5.
     * Rule: cubic ease-out is front-loaded (1 - (1-0.5)^3 = 0.875), so the number
     * climbs fast then decelerates.
     */
    expect(easeOutCubic(0.5)).toBeCloseTo(0.875, 10)
  })
})

describe('formatCount()', () => {
  it('formats with all defaults (0 decimals, no prefix/suffix)', () => {
    /*
     * Scenario: only a value is supplied.
     * Rule: defaults render an integer with no affixes.
     */
    expect(formatCount(86)).toBe('86')
  })

  it('applies decimals, prefix, and suffix when provided', () => {
    /*
     * Scenario: every optional argument is supplied.
     * Rule: the output is prefix + value.toFixed(decimals) + suffix, matching the
     * preview's per-frame text.
     */
    expect(formatCount(78.5, 1, 'R$ ', ' dias')).toBe('R$ 78.5 dias')
  })

  it('rounds to the requested decimal places', () => {
    /*
     * Scenario: a fractional value at 2 decimals.
     * Rule: toFixed rounds half-up at the requested precision.
     */
    expect(formatCount(12.345, 2)).toBe('12.35')
  })
})
