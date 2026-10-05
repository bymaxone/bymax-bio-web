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
  iphoneGoogleApp:
    'Mozilla/5.0 (iPhone; CPU iPhone OS 18_5 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) GSA/380.0.762145024 Mobile/15E148 Safari/604.1',
  androidGoogleApp:
    'Mozilla/5.0 (Linux; Android 15; Pixel 9 Build/AP4A.250105.002; wv) AppleWebKit/537.36 (KHTML, like Gecko) Version/4.0 Chrome/138.0.0.0 Mobile Safari/537.36 GSA/16.1.38.ve.arm64',
  androidCubot:
    'Mozilla/5.0 (Linux; Android 10; CUBOT X30) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/138.0.0.0 Mobile Safari/537.36',
  googlebot: 'Mozilla/5.0 (compatible; Googlebot/2.1; +http://www.google.com/bot.html)',
  googlebotSmartphone:
    'Mozilla/5.0 (Linux; Android 6.0.1; Nexus 5X Build/MMB29P) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/138.0.7204.183 Mobile Safari/537.36 (compatible; Googlebot/2.1; +http://www.google.com/bot.html)',
  bingbotMobile:
    'Mozilla/5.0 (iPhone; CPU iPhone OS 7_0 like Mac OS X) AppleWebKit/537.51.1 (KHTML, like Gecko) Version/7.0 Mobile/11A465 Safari/9537.53 (compatible; bingbot/2.0; +http://www.bing.com/bingbot.htm)',
  bytespider:
    'Mozilla/5.0 (Linux; Android 5.0) AppleWebKit/537.36 (KHTML, like Gecko) Mobile Safari/537.36 (compatible; Bytespider; spider-feedback@bytedance.com)',
  adsBotMobile:
    'Mozilla/5.0 (iPhone; CPU iPhone OS 14_7_1 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/14.1.2 Mobile/15E148 Safari/604.1 (compatible; AdsBot-Google-Mobile; +http://www.google.com/mobile/adsbot.html)',
  googleInspectionTool:
    'Mozilla/5.0 (Linux; Android 6.0.1; Nexus 5X Build/MMB29P) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/138.0.7204.183 Mobile Safari/537.36 (compatible; Google-InspectionTool/1.0;)',
  googleOther:
    'Mozilla/5.0 (Linux; Android 6.0.1; Nexus 5X Build/MMB29P) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/138.0.7204.183 Mobile Safari/537.36 (compatible; GoogleOther)',
  storebotGoogle:
    'Mozilla/5.0 (Linux; Android 8.0; Pixel 2 Build/OPD3.170816.012; Storebot-Google/1.0) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/138.0.7204.183 Mobile Safari/537.36',
  duplexWebGoogle:
    'Mozilla/5.0 (Linux; Android 11; Pixel 2; DuplexWeb-Google/1.0) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/86.0.4240.193 Mobile Safari/537.36',
  applebot:
    'Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1 (Applebot/0.1; +http://www.apple.com/go/applebot)'
} as const

describe('storeForUserAgent', () => {
  it('sends iPhones and iPads to the App Store, in-app browsers included', () => {
    /*
     * Scenario: Safari on an iPhone, Instagram's in-app browser (where a bio
     * link is opened), the Google app, and an iPad that still identifies as one.
     * Rule: every iOS device reaches the store it can install from — the
     * in-app browser is where most taps on the short link happen.
     */
    expect(storeForUserAgent(USER_AGENTS.iphoneSafari)).toBe('apple')
    expect(storeForUserAgent(USER_AGENTS.iphoneInstagram)).toBe('apple')
    expect(storeForUserAgent(USER_AGENTS.iphoneGoogleApp)).toBe('apple')
    expect(storeForUserAgent(USER_AGENTS.ipadLegacy)).toBe('apple')
  })

  it('sends Android browsers and web views to Google Play', () => {
    /*
     * Scenario: Chrome on a Pixel, the system web view an Android app embeds,
     * the Google app, and a phone whose brand name ends in "BOT".
     * Rule: all are Android devices and install from Google Play — neither a
     * Google-made browser nor a model name containing "bot" is a crawler.
     */
    expect(storeForUserAgent(USER_AGENTS.androidChrome)).toBe('google')
    expect(storeForUserAgent(USER_AGENTS.androidWebView)).toBe('google')
    expect(storeForUserAgent(USER_AGENTS.androidGoogleApp)).toBe('google')
    expect(storeForUserAgent(USER_AGENTS.androidCubot)).toBe('google')
  })

  it('leaves crawlers that impersonate a phone to the site', () => {
    /*
     * Scenario: crawlers whose header names Android or an iPhone, one per way
     * a crawler signs itself — a `(compatible; …)` comment (Googlebot, Bingbot,
     * AdsBot, Bytespider, Google-InspectionTool, GoogleOther), only a contact
     * URL (Applebot), only a `-Google` product token (Storebot, DuplexWeb).
     * Rule: a crawler is never a device that installs anything, whatever phone
     * its header imitates. Mobile-first indexing makes Googlebot Smartphone the
     * crawler Google reads the site with, so it must see the page, not a store.
     */
    expect(storeForUserAgent(USER_AGENTS.googlebotSmartphone)).toBeUndefined()
    expect(storeForUserAgent(USER_AGENTS.bingbotMobile)).toBeUndefined()
    expect(storeForUserAgent(USER_AGENTS.adsBotMobile)).toBeUndefined()
    expect(storeForUserAgent(USER_AGENTS.bytespider)).toBeUndefined()
    expect(storeForUserAgent(USER_AGENTS.googleInspectionTool)).toBeUndefined()
    expect(storeForUserAgent(USER_AGENTS.googleOther)).toBeUndefined()
    expect(storeForUserAgent(USER_AGENTS.applebot)).toBeUndefined()
    expect(storeForUserAgent(USER_AGENTS.storebotGoogle)).toBeUndefined()
    expect(storeForUserAgent(USER_AGENTS.duplexWebGoogle)).toBeUndefined()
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
