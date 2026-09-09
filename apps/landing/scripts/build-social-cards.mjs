#!/usr/bin/env node
// @ts-check
import { execFileSync } from 'node:child_process'
import { existsSync, mkdtempSync, readFileSync, renameSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { dirname, join } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

/**
 * Renders the Open Graph and Twitter cards from the message catalogs.
 *
 * These images are what a link preview shows, and every word on them also
 * appears on the page — so they are generated from the same catalogs the page
 * reads rather than drawn by hand. Hand-drawn cards drift silently: nothing
 * fails when the headline changes and the card keeps the old one, and the
 * reader who sees the stale card is the one who never visited the site.
 *
 * One card per locale per format. A shared link carries a URL, and the URL
 * carries a locale, so `/en` unfurls in English. No card can follow the
 * reader's own language: the preview is fetched once by the platform's crawler
 * and cached for everyone who sees that message.
 *
 * Run via `pnpm --filter @bymax/landing run build:social-cards`. Plain Node ESM
 * with zero dependencies; the rasteriser is the Chromium that Playwright
 * already installs for the Lighthouse runs.
 */

const SCRIPT_DIR = dirname(fileURLToPath(import.meta.url))
const APP_DIR = join(SCRIPT_DIR, '..')
const MESSAGES_DIR = join(APP_DIR, 'messages')
const PUBLIC_DIR = join(APP_DIR, 'public')
const HELIX = join(PUBLIC_DIR, 'assets', 'logo-helix-cut.png')

/** Locales to render, mirroring `src/i18n/locales.ts`. */
const LOCALES = ['pt-BR', 'en', 'es']

/** The two card shapes the metadata references, at the sizes each platform crops to. */
const FORMATS = [
  { name: 'og-image', width: 1200, height: 630 },
  { name: 'twitter-card', width: 1200, height: 675 }
]

/** Theme tokens, copied from `globals.css` so the card matches the page it links to. */
const THEME = {
  canvas: '#08070d',
  ink: '#f2f2f2',
  inkStrong: '#ffffff',
  body: '#bdbdbd',
  primary: '#a3ff3c',
  primarySoft: '#c6f36b',
  hairline: '#26252e'
}

/**
 * Locates the Chromium that Playwright installs.
 *
 * @returns {string} absolute path to the browser binary.
 * @throws {Error} when no Playwright Chromium is installed.
 */
function findChromium() {
  const base = join(
    process.env.HOME ?? '',
    'Library/Caches/ms-playwright/chromium-1234/chrome-mac-arm64',
    'Google Chrome for Testing.app/Contents/MacOS/Google Chrome for Testing'
  )
  if (existsSync(base)) return base
  throw new Error(
    'No Playwright Chromium found. Install it with `pnpm exec playwright install chromium`.'
  )
}

/**
 * Escapes text for interpolation into HTML.
 *
 * The copy comes from the catalogs, which are ours — but a card is rendered
 * from a template, and a template that concatenates unescaped text is the
 * habit that breaks the day the source is not ours.
 *
 * @param {string} value - raw catalog text.
 * @returns {string} the same text, safe between tags.
 */
const escape = value => value.replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`)

/**
 * Builds the card markup for one locale and format.
 *
 * @param {{eyebrow: string, line1: string, line2: string, support: string}} copy - catalog text.
 * @param {{width: number, height: number}} format - target pixel size.
 * @returns {string} a complete HTML document.
 */
function cardHtml(copy, format) {
  const helixUrl = pathToFileURL(HELIX).href
  return `<!doctype html>
<html lang="en"><head><meta charset="utf-8">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=DM+Sans:wght@400;500&family=JetBrains+Mono:wght@500&display=block">
<style>
  * { margin: 0; padding: 0; box-sizing: border-box; }
  html, body { width: ${format.width}px; height: ${format.height}px; }
  body {
    background: ${THEME.canvas};
    display: flex; align-items: center;
    padding: 0 72px;
    overflow: hidden;
  }
  .copy { flex: 1; max-width: 720px; }
  .eyebrow {
    display: inline-block;
    font-family: 'JetBrains Mono', monospace; font-weight: 500;
    font-size: 20px; letter-spacing: 2.5px; text-transform: uppercase;
    color: ${THEME.primarySoft};
    border: 1px solid ${THEME.hairline}; border-radius: 999px;
    padding: 10px 22px; margin-bottom: 34px;
  }
  h1 {
    font-family: 'Instrument Serif', Georgia, serif; font-weight: 400;
    font-size: 76px; line-height: 1.04; letter-spacing: -0.03em;
    color: ${THEME.inkStrong};
  }
  h1 em { font-style: italic; color: ${THEME.primary}; }
  .support {
    font-family: 'DM Sans', sans-serif; font-size: 27px; line-height: 1.4;
    color: ${THEME.body}; margin-top: 26px;
  }
  .domain {
    font-family: 'JetBrains Mono', monospace; font-size: 20px;
    letter-spacing: 1px; color: ${THEME.body}; opacity: 0.75;
    position: absolute; left: 72px; bottom: 56px;
  }
  .helix { width: 260px; flex: none; margin-left: 40px; }
</style></head>
<body>
  <div class="copy">
    <span class="eyebrow">${escape(copy.eyebrow)}</span>
    <h1>${escape(copy.line1)}<br><em>${escape(copy.line2)}</em></h1>
    <p class="support">${escape(copy.support)}</p>
  </div>
  <img class="helix" src="${helixUrl}" alt="">
  <span class="domain">bymax.bio</span>
</body></html>`
}

/**
 * Reads the card copy for one locale out of its catalog.
 *
 * @param {string} locale - catalog basename.
 * @returns {{eyebrow: string, line1: string, line2: string, support: string}} the card's text.
 * @throws {Error} when a key the card needs is missing or is not a string.
 */
function copyFor(locale) {
  const catalog = JSON.parse(readFileSync(join(MESSAGES_DIR, `${locale}.json`), 'utf8'))
  const copy = {
    eyebrow: catalog?.hero?.eyebrow,
    line1: catalog?.hero?.headlineLine1,
    line2: catalog?.hero?.headlineLine2,
    support: catalog?.privacy?.title
  }
  for (const [key, value] of Object.entries(copy)) {
    if (typeof value !== 'string') {
      throw new Error(`${locale}.json: expected a string for the card's ${key}`)
    }
  }
  return /** @type {{eyebrow: string, line1: string, line2: string, support: string}} */ (copy)
}

/**
 * Renders every locale and format, writing the PNGs into `public/`.
 *
 * @returns {void}
 */
function main() {
  const chromium = findChromium()
  const work = mkdtempSync(join(tmpdir(), 'social-cards-'))
  try {
    for (const locale of LOCALES) {
      const copy = copyFor(locale)
      for (const format of FORMATS) {
        const html = join(work, `${format.name}-${locale}.html`)
        writeFileSync(html, cardHtml(copy, format), 'utf8')
        const shot = join(work, 'screenshot.png')
        execFileSync(
          chromium,
          [
            '--headless',
            '--disable-gpu',
            '--hide-scrollbars',
            '--force-device-scale-factor=1',
            `--window-size=${format.width},${format.height}`,
            // Webfonts arrive over the network; without a virtual clock the
            // screenshot lands on the fallback face.
            '--virtual-time-budget=10000',
            `--screenshot=${shot}`,
            pathToFileURL(html).href
          ],
          { stdio: 'ignore', cwd: work }
        )
        const out = join(PUBLIC_DIR, `${format.name}-${locale}.png`)
        renameSync(shot, out)
        process.stdout.write(`  ${format.name}-${locale}.png  ${format.width}x${format.height}\n`)
      }
    }
  } finally {
    rmSync(work, { recursive: true, force: true })
  }
}

main()
