#!/usr/bin/env node
// @ts-check
/**
 * Key-parity gate for the trilingual message catalogs. `pt-BR` is the
 * authority: every other catalog in `messages/` must expose the EXACT same set
 * of leaf key paths — same namespaces, same nesting, and the same array
 * lengths/positions. The target locales are discovered from the catalog files
 * on disk (this standalone Node script can't import the TS `routing` module),
 * so a new locale is covered automatically with no list to keep in sync. Run via
 * `pnpm --filter @bymax/landing run check:i18n`; it exits non-zero (failing the
 * verification gate) with a per-locale diff when any catalog drifts. The pure
 * helpers (`leafPaths`, `diffPaths`) are exported for unit testing; `main` only
 * auto-runs when this file is the process entry point. Plain Node ESM with zero
 * dependencies to keep the supply chain minimal.
 *
 * Layer: verification script. It runs from `package.json` as a gate, reads
 * `messages/` and reports; nothing in the app imports it, and it ships no
 * code to the bundle.
 */

import { readdirSync, readFileSync, realpathSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const SCRIPT_DIR = dirname(fileURLToPath(import.meta.url))
const MESSAGES_DIR = join(SCRIPT_DIR, '..', 'messages')
const REFERENCE = 'pt-BR'

/**
 * Loads and parses a locale catalog from the messages directory.
 *
 * @param {string} locale - the catalog file basename (e.g. `pt-BR`).
 * @returns {unknown} the parsed JSON catalog.
 */
const load = locale => JSON.parse(readFileSync(join(MESSAGES_DIR, `${locale}.json`), 'utf8'))

/**
 * Discovers the target locales: every `*.json` catalog in `messages/` except the
 * reference, sorted for stable output.
 *
 * @returns {string[]} the non-reference locale basenames.
 */
const targetLocales = () =>
  readdirSync(MESSAGES_DIR)
    .filter(name => name.endsWith('.json'))
    .map(name => name.slice(0, -'.json'.length))
    .filter(locale => locale !== REFERENCE)
    .sort()

/**
 * Recursively collects the leaf key paths of a catalog node into `out`. Objects
 * descend by key and arrays descend by index (`foo.bar[0]`), so a missing array
 * element or a renamed object key both surface as a missing path — letting the
 * diff catch list-length drift, not just renamed keys.
 *
 * @param {unknown} node - the current catalog node.
 * @param {string} prefix - the dotted path accumulated so far.
 * @param {Set<string>} out - accumulator of discovered leaf paths.
 * @returns {Set<string>} the same `out` set, for chaining.
 */
const collectPaths = (node, prefix, out) => {
  if (Array.isArray(node)) {
    node.forEach((item, index) => collectPaths(item, `${prefix}[${index}]`, out))
  } else if (node !== null && typeof node === 'object') {
    for (const key of Object.keys(node)) {
      collectPaths(
        /** @type {Record<string, unknown>} */ (node)[key],
        prefix ? `${prefix}.${key}` : key,
        out
      )
    }
  } else {
    out.add(prefix)
  }
  return out
}

/**
 * Returns the full set of leaf key paths for a catalog (objects by key, arrays
 * by index).
 *
 * @param {unknown} catalog - a parsed message catalog.
 * @returns {Set<string>} every leaf path in the catalog.
 */
export const leafPaths = catalog => collectPaths(catalog, '', new Set())

/**
 * Diffs a target locale's leaf paths against the reference, listing the paths
 * the target is missing and the extra ones it adds.
 *
 * @param {Set<string>} reference - the authority locale's leaf paths.
 * @param {Set<string>} target - the candidate locale's leaf paths.
 * @returns {{ missing: string[], extra: string[] }} per-locale path divergences.
 */
export const diffPaths = (reference, target) => ({
  missing: [...reference].filter(path => !target.has(path)),
  extra: [...target].filter(path => !reference.has(path))
})

/**
 * Verifies every target locale has exactly the reference locale's leaf key
 * paths, printing the per-locale diff and exiting non-zero on any divergence.
 *
 * @returns {void}
 */
const main = () => {
  const reference = leafPaths(load(REFERENCE))
  const targets = targetLocales()
  let isParityOk = true

  for (const locale of targets) {
    const { missing, extra } = diffPaths(reference, leafPaths(load(locale)))

    if (missing.length || extra.length) {
      isParityOk = false
      console.error(
        `${locale}: ${missing.length} missing, ${extra.length} extra key(s) vs ${REFERENCE}`
      )
      missing.forEach(path => console.error(`    missing: ${path}`))
      extra.forEach(path => console.error(`    extra:   ${path}`))
    }
  }

  if (!isParityOk) {
    console.error('\ni18n parity FAILED')
    process.exit(1)
  }
  console.log(`i18n parity OK — ${targets.join(', ')} match ${REFERENCE} (${reference.size} keys)`)
}

/**
 * True only when this module is the executed entry point (`node …`), false when
 * imported (e.g. by the unit test) — so importing the pure helpers never
 * triggers a real parity check. Both sides are resolved through `realpathSync`
 * so a symlinked invocation path still matches.
 *
 * @returns {boolean} whether this file is the process entry script.
 */
const isEntryPoint = () => {
  const entry = process.argv[1]
  return Boolean(entry) && realpathSync(entry) === realpathSync(fileURLToPath(import.meta.url))
}

if (isEntryPoint()) main()
