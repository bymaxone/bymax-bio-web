/**
 * Unit tests for the screenshot path helpers.
 *
 * Layer: unit.
 * Goal: every locale resolves to its own folder, the home screen resolves to
 * its time-of-day variant, and the day boundaries match the mobile app's.
 * Mocks: none.
 */

import { describe, expect, it } from 'vitest'

import { LOCALES } from '@/i18n/locales'

import {
  APP_SCREENS,
  daypartFor,
  guideScreenAsset,
  ONBOARDING_SCREENS,
  onboardingAsset,
  screenAsset
} from './screens'

describe('screenAsset', () => {
  /**
   * The locale is part of the path.
   *
   * Three locales must produce three distinct paths for the same screen; a
   * shared path would mean one language's screenshot serving every page.
   */
  it('keys the path by locale', () => {
    // Arrange / Act
    const paths = LOCALES.map(locale => screenAsset(locale, 'progress'))

    // Assert
    expect(new Set(paths).size).toBe(LOCALES.length)
    expect(paths[0]).toBe('/assets/screens/pt-BR/screen-progress.png')
  })

  /**
   * Every screen name maps to a file name of the same shape.
   *
   * Protects the capture script's naming contract: the file on disk is
   * `screen-<name>.png`, except home, which carries its greeting variant.
   */
  it('names the file after the screen', () => {
    for (const screen of APP_SCREENS.filter(s => s !== 'home')) {
      expect(screenAsset('en', screen)).toBe(`/assets/screens/en/screen-${screen}.png`)
    }
    expect(screenAsset('en', 'home', 'evening')).toBe('/assets/screens/en/screen-home-evening.png')
  })

  /**
   * Home defaults to the morning variant.
   *
   * The server has no clock to consult for the visitor, so the first paint
   * must be deterministic; morning is the variant the hero was designed on.
   */
  it('defaults home to morning', () => {
    expect(screenAsset('es', 'home')).toBe('/assets/screens/es/screen-home-morning.png')
  })
})

describe('daypartFor', () => {
  /**
   * Boundary cases, mirroring the mobile app's `pickGreetingKey`.
   *
   * 11 is still morning and 12 is afternoon; 17 is still afternoon and 18 is
   * evening. Drifting from the app's thresholds would make the page greet a
   * visitor differently from their own phone.
   */
  it('switches at noon and at six', () => {
    expect(daypartFor(0)).toBe('morning')
    expect(daypartFor(11)).toBe('morning')
    expect(daypartFor(12)).toBe('afternoon')
    expect(daypartFor(17)).toBe('afternoon')
    expect(daypartFor(18)).toBe('evening')
    expect(daypartFor(23)).toBe('evening')
  })
})

describe('onboardingAsset', () => {
  /**
   * The locale is part of the onboarding path too.
   *
   * Three locales must produce three distinct paths. The rule lives here, and
   * not at the call site, because a path assembled inline in a component is one
   * no test can reach.
   */
  it('keys the path by locale', () => {
    // Arrange / Act
    const paths = LOCALES.map(locale => onboardingAsset(locale, '04-privacy'))

    // Assert
    expect(new Set(paths).size).toBe(LOCALES.length)
    expect(paths[0]).toBe('/assets/onboarding/pt-BR/04-privacy.png')
  })

  /**
   * The file name is the screen name.
   *
   * Protects the capture script's naming contract for the onboarding tree, and
   * with it the step numbers the gallery reads off these same names.
   */
  it('names the file after the step', () => {
    for (const screen of ONBOARDING_SCREENS) {
      expect(onboardingAsset('en', screen)).toBe(`/assets/onboarding/en/${screen}.png`)
    }
  })

  /**
   * The seven steps are ordered and numbered from 01.
   *
   * The gallery derives its `NN` caption from the name, so a step whose name
   * lost its prefix would silently caption itself with two letters.
   */
  it('numbers the steps in order', () => {
    expect(ONBOARDING_SCREENS.map(screen => screen.slice(0, 2))).toEqual([
      '01',
      '02',
      '03',
      '04',
      '05',
      '06',
      '07'
    ])
  })
})

describe('guideScreenAsset', () => {
  it.each(LOCALES)('serves a guide screen from its own folder in %s', locale => {
    /*
     * Scenario: a screen captured for the guides, e.g. the application form.
     * Rule: guide screens live under /assets/guides/<locale>/<id>.png, one
     * folder per language, so a locale can never show another's capture.
     */
    expect(guideScreenAsset(locale, '71-application-form-1')).toBe(
      `/assets/guides/${locale}/71-application-form-1.png`
    )
  })

  it.each(LOCALES)('reuses the onboarding privacy screen the site already ships in %s', locale => {
    /*
     * Scenario: the privacy guide's first screen is the onboarding privacy step.
     * Rule: it resolves to the existing onboarding asset instead of a copy.
     */
    expect(guideScreenAsset(locale, 'onboarding-04-privacy')).toBe(
      onboardingAsset(locale, '04-privacy')
    )
  })
})
