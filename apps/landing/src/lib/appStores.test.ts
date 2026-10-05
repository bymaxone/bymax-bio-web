/**
 * Unit tests for the store listings and the device-to-store pick behind the
 * `bymax.bio/app` short link.
 *
 * Layer: unit.
 * Goal: prove each device family reaches the store it can install from, and
 * that everything else — desktops, crawlers, a missing header — is left for the
 * site to answer instead of being sent to a store it cannot use.
 * Mocks: none — `storeForUserAgent` is pure.
 */
import { describe, expect, it } from 'vitest'

import { APP_LINK_PATH, STORE_URLS, storeForUserAgent } from '@/lib/appStores'

/** Real `User-Agent` strings, one per device family the short link sees. */
const USER_AGENTS = {
  iphoneSafari:
    'Mozilla/5.0 (iPhone; CPU iPhone OS 18_5 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.5 Mobile/15E148 Safari/604.1',
  iphoneInstagram:
    'Mozilla/5.0 (iPhone; CPU iPhone OS 18_5 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Mobile/22F76 Instagram 390.0.0.28.85 (iPhone15,3; iOS 18_5; pt_BR; pt; scale=3.00; 1290x2796; 742862233)',
  ipadLegacy:
    'Mozilla/5.0 (iPad; CPU OS 12_5 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/12.1.2 Mobile/15E148 Safari/604.1',
  androidChrome:
    'Mozilla/5.0 (Linux; Android 15; Pixel 9) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/138.0.0.0 Mobile Safari/537.36',
  androidWebView:
    'Mozilla/5.0 (Linux; Android 14; SM-S921B Build/UP1A.231005.007; wv) AppleWebKit/537.36 (KHTML, like Gecko) Version/4.0 Chrome/138.0.0.0 Mobile Safari/537.36',
  macSafari:
    'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.5 Safari/605.1.15',
  windowsChrome:
    'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/138.0.0.0 Safari/537.36',
  googlebot: 'Mozilla/5.0 (compatible; Googlebot/2.1; +http://www.google.com/bot.html)'
} as const

describe('storeForUserAgent', () => {
  it('sends iPhones and iPads to the App Store, in-app browsers included', () => {
    /*
     * Scenario: Safari on an iPhone, Instagram's in-app browser (where a bio
     * link is opened), and an iPad that still identifies as one.
     * Rule: every iOS device reaches the store it can install from — the
     * in-app browser is where most taps on the short link happen.
     */
    expect(storeForUserAgent(USER_AGENTS.iphoneSafari)).toBe('apple')
    expect(storeForUserAgent(USER_AGENTS.iphoneInstagram)).toBe('apple')
    expect(storeForUserAgent(USER_AGENTS.ipadLegacy)).toBe('apple')
  })

  it('sends Android browsers and web views to Google Play', () => {
    /*
     * Scenario: Chrome on a Pixel and the system web view an Android app embeds.
     * Rule: both are Android devices and install from Google Play.
     */
    expect(storeForUserAgent(USER_AGENTS.androidChrome)).toBe('google')
    expect(storeForUserAgent(USER_AGENTS.androidWebView)).toBe('google')
  })

  it('leaves desktops, crawlers and a missing header to the site', () => {
    /*
     * Scenario: a Mac (also what iPadOS Safari reports), a Windows PC, a search
     * crawler, and a request without the header.
     * Rule: none of these can install from a phone store, so no store is picked
     * and the short link shows the site's badges instead. A Mac must not match
     * the iOS pattern although its header says "like Gecko… Safari".
     */
    expect(storeForUserAgent(USER_AGENTS.macSafari)).toBeUndefined()
    expect(storeForUserAgent(USER_AGENTS.windowsChrome)).toBeUndefined()
    expect(storeForUserAgent(USER_AGENTS.googlebot)).toBeUndefined()
    expect(storeForUserAgent('')).toBeUndefined()
    expect(storeForUserAgent(null)).toBeUndefined()
  })
})

describe('STORE_URLS', () => {
  it('points each store at the published listing of this app', () => {
    /*
     * Scenario: the two listing URLs the badges and the short link share.
     * Rule: both name this app's identifiers — the App Store id and the
     * `one.bymax.bio` package — over HTTPS, so a typo cannot ship a badge that
     * opens another app or a search page.
     */
    expect(STORE_URLS.apple).toBe('https://apps.apple.com/br/app/bymax-bio/id6792296420')
    expect(STORE_URLS.google).toBe('https://play.google.com/store/apps/details?id=one.bymax.bio')
  })

  it('serves the short link from a path no locale or page claims', () => {
    /*
     * Scenario: the short link's path.
     * Rule: it is a single root segment, which the middleware matches before
     * the locale layer would read it as a page.
     */
    expect(APP_LINK_PATH).toBe('/app')
  })
})
