#!/usr/bin/env node
// @ts-check
/**
 * Renders the Open Graph and Twitter cards from the message catalogs.
 *
 * Layer: build script. It runs by hand and writes into `public/`; nothing in
 * the app imports it, and it ships no code to the bundle.
 *
 * The cards carry the page's own headline, so they are generated from the
 * catalogs the page reads rather than drawn by hand — a hand-drawn card goes
 * stale the moment the copy changes, and the reader who sees the stale one is
 * the reader who never visited the site.
 *
 * Generated cards can go stale the same way, so the render also writes
 * {@link MANIFEST_PATH}: a digest of the exact strings each card was built
 * from. `build-social-cards.test.mjs` recomputes those digests from the
 * catalogs and fails when they diverge, which turns "someone edited the copy
 * and forgot the cards" from a silent drift into a red gate.
 *
 * One card per locale per format. A shared link carries a URL and the URL
 * carries a locale, so `/en` unfurls in English; no card can follow the
 * reader's own language, because the preview is fetched once by the sharing
 * platform's crawler and cached for everyone who sees that message.
 *
 * Run via `pnpm --filter @bymax/landing run build:social-cards`. Plain Node ESM
 * with zero dependencies; the rasteriser is any local Chromium (see
 * {@link findChromium}). The pure helpers are exported for the unit test, and
 * `main` only auto-runs when this file is the entry point.
 */

import { execFileSync } from 'node:child_process'
import { createHash } from 'node:crypto'
import {
  copyFileSync,
  existsSync,
  mkdtempSync,
  readdirSync,
  readFileSync,
  realpathSync,
  rmSync,
  statSync,
  writeFileSync
} from 'node:fs'
import { tmpdir } from 'node:os'
import { dirname, join } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const SCRIPT_DIR = dirname(fileURLToPath(import.meta.url))
const APP_DIR = join(SCRIPT_DIR, '..')
const MESSAGES_DIR = join(APP_DIR, 'messages')
const PUBLIC_DIR = join(APP_DIR, 'public')
const HELIX = join(PUBLIC_DIR, 'assets', 'logo-helix-cut.png')

/** Digest of the copy behind the committed cards, checked by the unit test. */
export const MANIFEST_PATH = join(SCRIPT_DIR, 'social-cards.manifest.json')

/** The two card shapes the metadata references, at the sizes each platform crops to. */
export const FORMATS = [
  { name: 'og-image', width: 1200, height: 630 },
  { name: 'twitter-card', width: 1200, height: 675 }
]

/**
 * A correct card is ~95 KB of photographic gradient. Chromium exits 0 even when
 * the helix or the webfonts fail to load, and that render lands near 1 KB — so
 * a floor well above it is what separates a bad card from a good one.
 */
const MIN_CARD_BYTES = 20_000

/** Theme tokens, copied from `globals.css` so the card matches the page it links to. */
const THEME = {
  canvas: '#08070d',
  inkStrong: '#ffffff',
  body: '#bdbdbd',
  primary: '#a3ff3c',
  primarySoft: '#c6f36b',
  hairline: '#26252e'
}

/** Binary layouts a Playwright browser directory can hold, per platform. */
const CHROMIUM_LAYOUTS = [
  'chrome-mac-arm64/Google Chrome for Testing.app/Contents/MacOS/Google Chrome for Testing',
  'chrome-mac/Google Chrome for Testing.app/Contents/MacOS/Google Chrome for Testing',
  'chrome-linux/chrome',
  'chrome-headless-shell-mac-arm64/chrome-headless-shell',
  'chrome-headless-shell-linux/chrome-headless-shell'
]

/** Chromium builds a developer is likely to already have, tried after Playwright's. */
const SYSTEM_CHROMIUM = [
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/Applications/Chromium.app/Contents/MacOS/Chromium',
  '/Applications/Brave Browser.app/Contents/MacOS/Brave Browser',
  '/usr/bin/google-chrome',
  '/usr/bin/chromium'
]

/**
 * Discovers the locales to render from the catalogs on disk.
 *
 * Read rather than listed because `src/i18n/locales.ts` declares itself the
 * single source of truth and forbids another module hard-coding the set — and a
 * list that drifts here fails invisibly, since the metadata would then point at
 * a card this script never rendered.
 *
 * @returns {string[]} catalog basenames, sorted for stable output.
 */
export const locales = () =>
  readdirSync(MESSAGES_DIR)
    .filter(name => name.endsWith('.json'))
    .map(name => name.slice(0, -'.json'.length))
    .sort()

/**
 * Finds a Chromium to rasterise with.
 *
 * Playwright's cache is scanned for any `chromium*` directory rather than a
 * pinned one: the revision changes with every upgrade and the layout under it
 * changes with the platform, and neither is what pins the output — the HTML is,
 * and any current Chromium renders it the same.
 *
 * @returns {string} absolute path to the browser binary.
 * @throws {Error} when no Chromium can be found, naming every way to supply one.
 */
export function findChromium() {
  const fromEnv = process.env.CHROMIUM_PATH
  if (fromEnv) {
    if (existsSync(fromEnv)) return fromEnv
    throw new Error(`CHROMIUM_PATH is set but there is nothing at ${fromEnv}`)
  }

  const home = process.env.HOME ?? ''
  const caches = [join(home, 'Library/Caches/ms-playwright'), join(home, '.cache/ms-playwright')]
  for (const cache of caches.filter(existsSync)) {
    for (const dir of readdirSync(cache).filter(name => name.startsWith('chromium'))) {
      const found = CHROMIUM_LAYOUTS.map(layout => join(cache, dir, layout)).find(existsSync)
      if (found) return found
    }
  }

  const system = SYSTEM_CHROMIUM.find(existsSync)
  if (system) return system

  throw new Error(
    'No Chromium found. Point CHROMIUM_PATH at a Chrome or Chromium binary, or ' +
      'install one with `npx playwright install chromium`.'
  )
}

/**
 * Escapes text for interpolation into HTML.
 *
 * The copy comes from the catalogs, which are ours — but a card is rendered
 * from a template, and a template that concatenates unescaped text is the habit
 * that breaks the day the source is not ours.
 *
 * @param {string} value - raw catalog text.
 * @returns {string} the same text, safe between tags.
 */
export const escape = value => value.replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`)

/**
 * Reads the card copy for one locale out of its catalog.
 *
 * @param {string} locale - catalog basename.
 * @returns {{eyebrow: string, line1: string, line2: string, support: string}} the card's text.
 * @throws {Error} when a key the card needs is missing or is not a string.
 */
export function copyFor(locale) {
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
 * Digests the copy a card was built from.
 *
 * @param {{eyebrow: string, line1: string, line2: string, support: string}} copy - catalog text.
 * @returns {string} a hex digest that changes whenever any of the four strings does.
 */
export const digest = copy =>
  createHash('sha256')
    .update(JSON.stringify([copy.eyebrow, copy.line1, copy.line2, copy.support]))
    .digest('hex')

/**
 * Builds the card's stylesheet at a given size.
 *
 * The type scale and colours restate the page's own, so a reader who follows the
 * link lands on something that looks like what they clicked.
 *
 * @param {{width: number, height: number}} format - target pixel size.
 * @returns {string} the contents of a `<style>` element.
 */
function cardCss(format) {
  return `
  * { margin: 0; padding: 0; box-sizing: border-box; }
  html, body { width: ${format.width}px; height: ${format.height}px; }
  body {
    background: ${THEME.canvas};
    display: flex; align-items: center;
    padding: 0 72px;
    overflow: hidden;
  }
  /* min-width: 0 because a flex item's automatic minimum is its min-content
     width: without it a locale whose longest word outgrows the column pushes
     the row wider than the card and the render clips silently — still a
     ~95 KB PNG, so the size floor would pass it. */
  .copy { flex: 1; min-width: 0; max-width: 720px; }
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
`
}

/**
 * Builds the card markup for one locale and format.
 *
 * @param {{eyebrow: string, line1: string, line2: string, support: string}} copy - catalog text.
 * @param {{width: number, height: number}} format - target pixel size.
 * @returns {string} a complete HTML document.
 */
export function cardHtml(copy, format) {
  const helixUrl = pathToFileURL(HELIX).href
  return `<!doctype html>
<html lang="en"><head><meta charset="utf-8">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=DM+Sans:wght@400;500&family=JetBrains+Mono:wght@500&display=block">
<style>${cardCss(format)}</style></head>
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
 * Rasterises one card into `dir` and proves the result is usable.
 *
 * Chromium exits 0 even when the helix or the webfonts fail to load, so exit
 * status alone would let a card rendered in fallback type overwrite a good one.
 * The size floor is what catches that.
 *
 * @param {string} chromium - browser binary.
 * @param {string} dir - working directory for the HTML and the PNG.
 * @param {{eyebrow: string, line1: string, line2: string, support: string}} copy - catalog text.
 * @param {{name: string, width: number, height: number}} format - card shape.
 * @param {string} locale - catalog basename, used in the file name.
 * @returns {string} path to the rendered PNG.
 * @throws {Error} when Chromium wrote nothing, or wrote a degraded render.
 */
function render(chromium, dir, copy, format, locale) {
  const html = join(dir, `${format.name}-${locale}.html`)
  const png = join(dir, `${format.name}-${locale}.png`)
  writeFileSync(html, cardHtml(copy, format), 'utf8')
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
      `--screenshot=${png}`,
      pathToFileURL(html).href
    ],
    // stderr is inherited so a hard failure says why, not "Command failed".
    { stdio: ['ignore', 'ignore', 'inherit'], cwd: dir }
  )
  if (!existsSync(png)) throw new Error(`${format.name}-${locale}: Chromium wrote no screenshot`)
  const bytes = statSync(png).size
  if (bytes < MIN_CARD_BYTES) {
    throw new Error(
      `${format.name}-${locale}: ${bytes} bytes is below the ${MIN_CARD_BYTES} floor — ` +
        'the helix or the webfonts did not load, so the card would ship in fallback type'
    )
  }
  return png
}

/**
 * Renders every locale and format, then publishes them together.
 *
 * Everything is rendered into a temp directory first and copied into `public/`
 * only once the last card succeeds: a failure halfway through a
 * publish-as-you-go loop would leave the committed set half new and half old,
 * with nothing in `git status` to say the six no longer agree.
 *
 * @returns {void}
 */
export function main() {
  const chromium = findChromium()
  const work = mkdtempSync(join(tmpdir(), 'social-cards-'))
  try {
    const rendered = []
    /** @type {Record<string, string>} */
    const manifest = {}
    for (const locale of locales()) {
      const copy = copyFor(locale)
      manifest[locale] = digest(copy)
      for (const format of FORMATS) {
        rendered.push({ png: render(chromium, work, copy, format, locale), format, locale })
      }
    }
    for (const { png, format, locale } of rendered) {
      // copy rather than rename: the temp dir and the repo sit on different
      // filesystems under Docker, on a Linux tmpfs and on an external drive,
      // where rename raises EXDEV.
      copyFileSync(png, join(PUBLIC_DIR, `${format.name}-${locale}.png`))
      process.stdout.write(`  ${format.name}-${locale}.png  ${format.width}x${format.height}\n`)
    }
    writeFileSync(MANIFEST_PATH, `${JSON.stringify(manifest, null, 2)}\n`, 'utf8')
  } finally {
    rmSync(work, { recursive: true, force: true })
  }
}

/**
 * True only when this module is the executed entry point, so importing the
 * helpers from the unit test never launches a browser.
 *
 * @returns {boolean} whether this file is the process entry script.
 */
const isEntryPoint = () => {
  const entry = process.argv[1]
  return Boolean(entry) && realpathSync(entry) === realpathSync(fileURLToPath(import.meta.url))
}

if (isEntryPoint()) main()
