/**
 * @file The app's store listings, and which one a device should be sent to.
 *
 * Two things link to the stores: the footer badges, one per store, and the
 * `bymax.bio/app` short link, which is the single address printed in bios, QR
 * codes and e-mails and has to pick a store for the visitor. Both read the
 * listing URLs from here, so a changed listing is a one-line edit.
 *
 * Layer: lib (pure).
 */

/** The two stores the app ships to. */
export type Store = 'apple' | 'google'

/**
 * The public store listings.
 *
 * The App Store URL names the Brazilian storefront on purpose: a web URL
 * without a country segment resolves against the US storefront, which answers
 * 404 for an app not offered there. On an iPhone the App Store app opens the
 * listing in the account's own storefront whatever the segment says.
 */
export const STORE_URLS: Readonly<Record<Store, string>> = {
  apple: 'https://apps.apple.com/br/app/bymax-bio/id6792296420',
  google: 'https://play.google.com/store/apps/details?id=one.bymax.bio'
}

/** The short link that sends each device to its own store. */
export const APP_LINK_PATH = '/app'

/**
 * iPhone, iPad and iPod touch. iPadOS 13+ Safari reports itself as a Mac by
 * default, so those iPads read as desktop and land on the site's badges —
 * which still offer the App Store, one tap further.
 */
const IOS_DEVICE = /\b(?:iPhone|iPad|iPod)\b/

/** Every Android browser, Chrome and in-app web views included. */
const ANDROID_DEVICE = /\bAndroid\b/i

/**
 * A crawler, by one of the three ways crawlers sign a header that otherwise
 * imitates a phone: a `(compatible; …)` comment, which no phone browser sends
 * (Googlebot, Bingbot, AdsBot, Bytespider, Google-InspectionTool, GoogleOther);
 * a `+https://…` contact URL (Applebot); or a `-Google` product token
 * (Storebot-Google, DuplexWeb-Google). Tested before either device pattern.
 * A bare "bot" is not a mark: phone models such as `CUBOT X30` contain it.
 */
const CRAWLER = /\(compatible;|\+https?:\/\/|-Google\b/i

/**
 * Picks the store a device installs from, read from its `User-Agent`.
 *
 * @param userAgent - the request's `User-Agent` header, if any.
 * @returns the device's store, or `undefined` for a desktop, a crawler or an
 *   absent header — a visitor the short link sends to the site instead.
 */
export function storeForUserAgent(userAgent: string | null): Store | undefined {
  if (userAgent === null || CRAWLER.test(userAgent)) return undefined
  if (IOS_DEVICE.test(userAgent)) return 'apple'
  if (ANDROID_DEVICE.test(userAgent)) return 'google'
  return undefined
}
