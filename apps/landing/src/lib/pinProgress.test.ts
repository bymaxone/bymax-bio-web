import { describe, expect, it } from 'vitest'

import { computePinIndex } from './pinProgress'

/** A 300vh section in an 800px viewport: pin range = 2400 - 800 = 1600px. */
const SECTION_HEIGHT = 2400
const VIEWPORT_HEIGHT = 800
const PIN_RANGE = SECTION_HEIGHT - VIEWPORT_HEIGHT // 1600
const FRAME_COUNT = 3

describe('computePinIndex()', () => {
  it('returns 0 before the section is pinned (top still below the viewport top)', () => {
    /*
     * Scenario: the section top is still positive (not yet scrolled to the top),
     * so `-rectTop` is negative.
     * Rule: progress clamps at 0, so the first frame is active.
     */
    expect(computePinIndex(500, SECTION_HEIGHT, VIEWPORT_HEIGHT, FRAME_COUNT)).toBe(0)
  })

  it('returns 0 exactly at the start of the pin range (rectTop === 0)', () => {
    /*
     * Scenario: the section top sits exactly at the viewport top.
     * Rule: progress is 0 → floor(0 * 3) = 0.
     */
    expect(computePinIndex(0, SECTION_HEIGHT, VIEWPORT_HEIGHT, FRAME_COUNT)).toBe(0)
  })

  it('advances to the middle frame around one third of the pin range', () => {
    /*
     * Scenario: scrolled just past 1/3 of the range (rectTop = -PIN_RANGE/3 - ε).
     * Rule: prog slightly over 1/3 → floor(>1 ) = 1, the second frame.
     */
    expect(
      computePinIndex(-(PIN_RANGE / 3) - 1, SECTION_HEIGHT, VIEWPORT_HEIGHT, FRAME_COUNT)
    ).toBe(1)
  })

  it('reaches the last frame just past two thirds of the pin range', () => {
    /*
     * Scenario: scrolled a little past 2/3 of the range.
     * Rule: prog just over 2/3 → floor(>2) = 2, the third (last) frame.
     */
    expect(
      computePinIndex(-((PIN_RANGE * 2) / 3) - 1, SECTION_HEIGHT, VIEWPORT_HEIGHT, FRAME_COUNT)
    ).toBe(2)
  })

  it('clamps to the last frame at and past the bottom of the pin range', () => {
    /*
     * Scenario: scrolled to (and beyond) the end of the pinned range.
     * Rule: progress clamps at 0.999 so floor(0.999 * 3) = 2 = frameCount - 1,
     * never overshooting to 3.
     */
    expect(computePinIndex(-PIN_RANGE, SECTION_HEIGHT, VIEWPORT_HEIGHT, FRAME_COUNT)).toBe(2)
    expect(computePinIndex(-99999, SECTION_HEIGHT, VIEWPORT_HEIGHT, FRAME_COUNT)).toBe(2)
  })

  it('keeps the index within [0, frameCount - 1] across a full sweep', () => {
    /*
     * Scenario: sweep rectTop from above the viewport to well past the bottom.
     * Rule: the active index must never leave the valid frame range.
     */
    for (let rectTop = 1000; rectTop >= -3000; rectTop -= 25) {
      const idx = computePinIndex(rectTop, SECTION_HEIGHT, VIEWPORT_HEIGHT, FRAME_COUNT)
      expect(idx).toBeGreaterThanOrEqual(0)
      expect(idx).toBeLessThanOrEqual(FRAME_COUNT - 1)
    }
  })

  it('returns 0 for a non-positive frame count', () => {
    /*
     * Scenario: defensive — a caller passes zero frames.
     * Rule: with no frames there is no valid active index, so the function falls
     * back to the first (0) rather than computing `floor(prog * 0)` by accident.
     */
    expect(computePinIndex(-500, SECTION_HEIGHT, VIEWPORT_HEIGHT, 0)).toBe(0)
  })

  it('returns 0 when the pin range is non-positive (mobile/auto-height collapse)', () => {
    /*
     * Scenario: the section is shorter than the viewport (collapsed static stack
     * on mobile), so `total <= 0`.
     * Rule: the guard short-circuits to the first frame instead of dividing by a
     * non-positive range.
     */
    expect(computePinIndex(-200, 600, 800, FRAME_COUNT)).toBe(0)
    expect(computePinIndex(0, 800, 800, FRAME_COUNT)).toBe(0)
  })
})
