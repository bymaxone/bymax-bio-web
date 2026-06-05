import { describe, expect, it } from 'vitest'

import { nextTabIndex } from './tablist'

/** A five-tab carousel (Dashboard · Aplicação · Progresso · Métricas · Catálogo). */
const COUNT = 5

describe('nextTabIndex()', () => {
  it('moves one tab right on ArrowRight', () => {
    /*
     * Scenario: focus on the first tab, user presses ArrowRight.
     * Rule: selection advances by one.
     */
    expect(nextTabIndex(0, 'ArrowRight', COUNT)).toBe(1)
  })

  it('wraps to the first tab when ArrowRight is pressed on the last tab', () => {
    /*
     * Scenario: focus on the last tab, user presses ArrowRight.
     * Rule: the WAI-ARIA tabs pattern wraps around to the first tab.
     */
    expect(nextTabIndex(COUNT - 1, 'ArrowRight', COUNT)).toBe(0)
  })

  it('moves one tab left on ArrowLeft', () => {
    /*
     * Scenario: focus on the third tab, user presses ArrowLeft.
     * Rule: selection steps back by one.
     */
    expect(nextTabIndex(2, 'ArrowLeft', COUNT)).toBe(1)
  })

  it('wraps to the last tab when ArrowLeft is pressed on the first tab', () => {
    /*
     * Scenario: focus on the first tab, user presses ArrowLeft.
     * Rule: the pattern wraps backward to the last tab.
     */
    expect(nextTabIndex(0, 'ArrowLeft', COUNT)).toBe(COUNT - 1)
  })

  it('jumps to the first tab on Home', () => {
    /*
     * Scenario: focus mid-list, user presses Home.
     * Rule: Home selects the first tab.
     */
    expect(nextTabIndex(3, 'Home', COUNT)).toBe(0)
  })

  it('jumps to the last tab on End', () => {
    /*
     * Scenario: focus mid-list, user presses End.
     * Rule: End selects the last tab.
     */
    expect(nextTabIndex(1, 'End', COUNT)).toBe(COUNT - 1)
  })

  it('returns null for a non-navigation key', () => {
    /*
     * Scenario: user presses a printable/other key (e.g. "a", Enter, Tab).
     * Rule: the function signals "not tablist navigation" so the caller does not
     * preventDefault and lets the browser handle the key natively.
     */
    expect(nextTabIndex(2, 'a', COUNT)).toBeNull()
    expect(nextTabIndex(2, 'Enter', COUNT)).toBeNull()
  })

  it('returns null when there are no tabs', () => {
    /*
     * Scenario: defensive — an empty tablist (count <= 0).
     * Rule: there is no valid target index, so the function returns null instead
     * of computing a modulo against zero.
     */
    expect(nextTabIndex(0, 'ArrowRight', 0)).toBeNull()
  })

  it('clamps an out-of-range current index before stepping', () => {
    /*
     * Scenario: a stale `current` beyond the valid range is passed in.
     * Rule: it is clamped to [0, count - 1] first, so ArrowRight from a too-large
     * index wraps from the last tab (→ 0) rather than overshooting, and a
     * negative index is treated as the first tab.
     */
    expect(nextTabIndex(99, 'ArrowRight', COUNT)).toBe(0)
    expect(nextTabIndex(-5, 'ArrowLeft', COUNT)).toBe(COUNT - 1)
  })
})
