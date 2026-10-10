/**
 * Locale-aware paths for the app screenshots the landing shows inside phone
 * frames. The app ships in three languages and a screenshot carries its own UI
 * text, so each screen exists once per locale under
 * `public/assets/screens/<locale>/`, and a page rendered for `es` must never
 * show a Portuguese phone.
 *
 * The home screen exists three times per locale on top of that, because its
 * greeting depends on the time of day: the page picks the one matching the
 * visitor's clock, so the phone says good morning to someone reading at 9am.
 *
 * Layer: utility.
 */

import { type Locale } from '@/i18n/locales'

/** The five app screens the landing shows, in the order the carousel uses. */
export const APP_SCREENS = ['home', 'register', 'progress', 'metrics', 'catalog'] as const

/** One of {@link APP_SCREENS}. */
export type AppScreen = (typeof APP_SCREENS)[number]

/** The three greetings the app's home screen can open with. */
export const DAYPARTS = ['morning', 'afternoon', 'evening'] as const

/** One of {@link DAYPARTS}. */
export type Daypart = (typeof DAYPARTS)[number]

/**
 * Intrinsic size of every screenshot: an iPhone 17 screen at 2x, so
 * `next/image` knows the aspect before the file loads.
 */
export const APP_SCREEN_SIZE = { width: 804, height: 1748 } as const

/**
 * Maps an hour of the day to the greeting the app would show.
 *
 * The boundaries are the app's own — `DashboardHeader` in the mobile repo
 * switches at noon and at 6pm — so the phone on the page and a phone in the
 * visitor's hand would greet them the same way.
 *
 * @param hour - Local hour, 0–23.
 * @returns The matching {@link Daypart}.
 */
export function daypartFor(hour: number): Daypart {
  if (hour < 12) return 'morning'
  if (hour < 18) return 'afternoon'
  return 'evening'
}

/** The seven first-run onboarding screens, in the order the gallery shows them. */
export const ONBOARDING_SCREENS = [
  '01-welcome',
  '02-language',
  '03-how-it-works',
  '04-privacy',
  '05-disclaimer',
  '06-first-medication',
  '07-done'
] as const

/** One of {@link ONBOARDING_SCREENS}. */
export type OnboardingScreen = (typeof ONBOARDING_SCREENS)[number]

/**
 * Builds the public path of one onboarding screenshot for one locale.
 *
 * Separate from {@link screenAsset} because the two trees are captured and
 * named differently — onboarding files carry their step number and have no
 * daypart variants — but it lives here for the same reason: a path built inline
 * at a call site is a path no test can protect.
 *
 * @param locale - The page's locale; decides which language the phone shows.
 * @param screen - Which of the seven onboarding steps.
 * @returns A root-relative path under `/assets/onboarding/`.
 */
export function onboardingAsset(locale: Locale, screen: OnboardingScreen): string {
  return `/assets/onboarding/${locale}/${screen}.png`
}

/**
 * Builds the public path of one app screenshot for one locale.
 *
 * @param locale - The page's locale; decides which language the phone shows.
 * @param screen - Which of the five screens.
 * @param daypart - For `home` only: which greeting variant. Ignored otherwise.
 * @returns A root-relative path under `/assets/screens/`.
 */
export function screenAsset(
  locale: Locale,
  screen: AppScreen,
  daypart: Daypart = 'morning'
): string {
  const file = screen === 'home' ? `screen-home-${daypart}` : `screen-${screen}`
  return `/assets/screens/${locale}/${file}.png`
}

/**
 * Builds the public path of one screen used by a guide. Guide screens live
 * under `/assets/guides/<locale>/`; the onboarding privacy screen already ships
 * with the site, so its guide id resolves to that file instead of a copy.
 *
 * @param locale - The page's locale; decides which language the phone shows.
 * @param screenId - The screen id registered for the guide section.
 * @returns A root-relative path to the PNG.
 */
export function guideScreenAsset(locale: Locale, screenId: string): string {
  const onboarding = ONBOARDING_SCREENS.find(screen => `onboarding-${screen}` === screenId)
  return onboarding === undefined
    ? `/assets/guides/${locale}/${screenId}.png`
    : onboardingAsset(locale, onboarding)
}
