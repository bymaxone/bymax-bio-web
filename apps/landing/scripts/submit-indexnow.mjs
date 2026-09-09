#!/usr/bin/env node
// @ts-check

/**
 * @file IndexNow submitter. Reads the deployed sitemap, extracts every `<loc>`, and
 * submits the set in one request to `api.indexnow.org`, which fans it out to
 * the participating engines (Bing, Yandex, Naver, Seznam). Google does not
 * participate — it discovers changes through the sitemap alone.
 *
 * Layer: post-deploy script. It runs by hand once the site is live, reads the
 * deployed sitemap and notifies external engines; nothing in the app imports
 * it, and it ships no code to the bundle.
 *
 * The sitemap is the URL list rather than a second one kept here, so a locale
 * or a legal page added to `app/sitemap.ts` is submitted without an edit to
 * this file. That also means the site must be live and serving the sitemap
 * before this runs, which is why it belongs after a deploy and not in the
 * build.
 *
 * The key is public by design: IndexNow authenticates a submission by fetching
 * `https://<host>/<key>.txt` and comparing its contents to the key in the
 * payload. The protocol makes the file name the key, so the file in `public/`
 * is the single place it is written and this script reads it from there —
 * rotating the key means replacing that one file.
 *
 * Usage: `node scripts/submit-indexnow.mjs [origin]` (default `https://bymax.bio`).
 * Plain Node ESM, zero dependencies.
 *
 * Layer: operations (post-deploy tooling).
 */

import { readdirSync, readFileSync, realpathSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const SCRIPT_DIR = dirname(fileURLToPath(import.meta.url))
const PUBLIC_DIR = join(SCRIPT_DIR, '..', 'public')

/** An IndexNow key file: 8 to 128 hex characters, named for the key it holds. */
const KEY_FILE = /^[0-9a-f]{8,128}\.txt$/

/** Shared endpoint; it forwards the submission to every participating engine. */
const ENDPOINT = 'https://api.indexnow.org/indexnow'

/** One submission may carry this many URLs; the sitemap holds far fewer. */
const MAX_URLS = 10_000

/** Give the two network calls a bound so a hung request cannot stall a deploy. */
const TIMEOUT_MS = 30_000

/**
 * Extracts the submittable URLs from a sitemap document.
 *
 * Only `<loc>` is read. A sitemap with hreflang alternates repeats each
 * translated URL inside `<xhtml:link href=…>` as well, and submitting those
 * would send every URL as many times as there are locales.
 *
 * @param {string} xml - the sitemap document.
 * @returns {string[]} the `<loc>` values, in document order, capped at the
 *   protocol's per-submission limit.
 */
export function parseSitemapUrls(xml) {
  return [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map(match => match[1].trim()).slice(0, MAX_URLS)
}

/**
 * Fetches the sitemap and returns every URL it lists.
 *
 * @param {string} origin - the site origin, no trailing slash.
 * @returns {Promise<string[]>} the `<loc>` values, in document order.
 * @throws {Error} when the sitemap cannot be fetched or lists no URL.
 */
async function readSitemapUrls(origin) {
  const url = `${origin}/sitemap.xml`
  const response = await fetch(url, { signal: AbortSignal.timeout(TIMEOUT_MS) })

  if (!response.ok) {
    throw new Error(`${url} answered ${response.status} — is the site deployed?`)
  }

  const urls = parseSitemapUrls(await response.text())

  if (urls.length === 0) throw new Error(`${url} listed no <loc> entries`)
  return urls
}

/**
 * Reads the key from the file that carries it in `public/`, and checks that the
 * file says what its name claims — the endpoint fetches that URL and compares
 * the two, so a mismatch is a rejected submission rather than a local error.
 *
 * @returns {string} the IndexNow key.
 * @throws {Error} when the key file is missing, ambiguous, or disagrees with
 *   its own name.
 */
export function readKey() {
  const files = readdirSync(PUBLIC_DIR).filter(name => KEY_FILE.test(name))

  if (files.length !== 1) {
    throw new Error(`expected exactly one IndexNow key file in public/, found ${files.length}`)
  }

  const key = files[0].replace(/\.txt$/, '')
  const contents = readFileSync(join(PUBLIC_DIR, files[0]), 'utf8').trim()

  if (contents !== key) {
    throw new Error(`public/${files[0]} must contain exactly its own name, the key`)
  }
  return key
}

/**
 * Submits a URL set to IndexNow.
 *
 * @param {string} origin - the site origin, no trailing slash.
 * @param {string[]} urls - the URLs to submit; all must share the origin's host.
 * @returns {Promise<void>}
 * @throws {Error} when the endpoint rejects the submission.
 */
async function submit(origin, urls) {
  const { host } = new URL(origin)
  const key = readKey()
  const response = await fetch(ENDPOINT, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
    body: JSON.stringify({ host, key, keyLocation: `${origin}/${key}.txt`, urlList: urls }),
    signal: AbortSignal.timeout(TIMEOUT_MS)
  })

  // 200 accepts the set; 202 accepts it while the key is still being verified.
  if (response.status !== 200 && response.status !== 202) {
    throw new Error(`IndexNow answered ${response.status}: ${await response.text()}`)
  }
}

/**
 * Reads the sitemap and submits every URL in it.
 *
 * @returns {Promise<void>}
 */
async function main() {
  const origin = (process.argv[2] ?? 'https://bymax.bio').replace(/\/$/, '')
  const urls = await readSitemapUrls(origin)

  await submit(origin, urls)
  process.stdout.write(`IndexNow: submitted ${urls.length} URLs for ${origin}\n`)
}

/**
 * True only when this module is the executed entry point (`node …`), false when
 * imported (e.g. by the unit test) — so importing the pure helpers never
 * submits anything. Both sides are resolved through `realpathSync` so a
 * symlinked invocation path still matches.
 *
 * @returns {boolean} whether this file is the process entry script.
 */
const isEntryPoint = () => {
  const entry = process.argv[1]
  return Boolean(entry) && realpathSync(entry) === realpathSync(fileURLToPath(import.meta.url))
}

if (isEntryPoint()) {
  main().catch(error => {
    process.stderr.write(`IndexNow submission failed: ${error.message}\n`)
    process.exitCode = 1
  })
}
