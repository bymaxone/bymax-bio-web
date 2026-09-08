import { describe, expect, it } from 'vitest'

import { computePinIndex, pinScrollTarget } from './pinProgress'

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

describe('pinScrollTarget', () => {
  /**
   * Round trip: the position a step scrolls to must select that same step.
   *
   * The two functions are each other's inverse, and nothing else checks that
   * they agree — a step that scrolls to a position `computePinIndex` reads as a
   * different frame would light up the wrong bar the moment the scroll settles.
   */
  it('lands on the frame it was asked for, for every frame', () => {
    const sectionTop = 4000
    const sectionHeight = 3000
    const viewportHeight = 1000
    const frameCount = 3

    for (let index = 0; index < frameCount; index += 1) {
      const scrollY = pinScrollTarget(sectionTop, sectionHeight, viewportHeight, frameCount, index)
      // Once scrolled, the section's rect.top is its document offset minus scrollY.
      const rectTop = sectionTop - scrollY
      expect(computePinIndex(rectTop, sectionHeight, viewportHeight, frameCount)).toBe(index)
    }
  })

  /**
   * Boundary: the target sits at the middle of the frame's band.
   *
   * Frame 1 of 3 over a 2000px pin range spans 666.7..1333.3; its middle is
   * 1000. Pinning the exact number protects the "middle, not the edge" choice —
   * a target at the band's start is one rounded pixel away from the frame before.
   */
  it('targets the middle of the band, not its edge', () => {
    expect(pinScrollTarget(0, 3000, 1000, 3, 1)).toBe(1000)
  })

  /**
   * Collapsed mobile stack edge case.
   *
   * With no pin range (section height <= viewport) there is nothing to scroll
   * through, so the target is the section itself — clicking still brings it into
   * view instead of jumping to a computed negative offset.
   */
  it('returns the section top when there is no pin range', () => {
    expect(pinScrollTarget(500, 800, 1000, 3, 2)).toBe(500)
    expect(pinScrollTarget(500, 3000, 1000, 0, 0)).toBe(500)
  })
})
