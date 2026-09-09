/**
 * Source-invariant tests keeping route prefetching switched off app-wide.
 *
 * Layer: unit.
 * Goal: every `<Link>` in the app goes through `components/ui/AppLink`, which
 *   drops `prefetch` from its props and passes `false` to the routing Link.
 *   Next.js 16 loops a `<Link>`'s prefetch — the same `?_rsc=` request several
 *   times a second, never settling — which trips the zone's rate limit and
 *   answers real visitors with a Cloudflare 1015 page. Measured on the deployed
 *   site: 354 requests in ten seconds from the legal nav, and 215 in nine from
 *   the home footer once it is scrolled into view. Upstream:
 *   https://github.com/vercel/next.js/issues/97329.
 * Mocks: none. The modules are read from disk as text: the suite runs in the
 *   `node` environment with no DOM, and an import graph is visible in source.
 *
 * The rule is enforced at the import, not at the call site. A `prefetch` prop
 * repeated on every Link is a prop someone can forget or flip back; routing
 * every Link through one wrapper makes the guarantee structural, and this file
 * is what keeps the wrapper from being bypassed.
 */
import { readdirSync, readFileSync } from 'node:fs'
import path from 'node:path'

import { describe, expect, it } from 'vitest'

/** Absolute path of `src/`, the root every scanned path is stated against. */
const SRC = path.resolve(import.meta.dirname, '..')

/** Directories whose `.tsx` files may render a `<Link>`. */
const ROOTS = ['components', 'app'] as const

/** The one module allowed to reach the routing Link directly. */
const WRAPPER = 'components/ui/AppLink.tsx'

/** An import of `Link` from the locale-aware routing module. */
const ROUTING_LINK_IMPORT = /import\s*\{[^}]*\bLink\b[^}]*\}\s*from\s*'@\/i18n\/routing'/

/** `<Link`, but not `<LinkColumn` — the tree has components whose names extend it. */
const LINK_TAG = /<Link(?![\w$])/

/**
 * Every `.tsx` file under a directory, recursively.
 *
 * @param root - directory under `src/` to walk.
 * @returns paths relative to `src/`, in directory order.
 */
function tsxFilesUnder(root: string): string[] {
  return readdirSync(path.join(SRC, root), { recursive: true, withFileTypes: true })
    .filter(entry => entry.isFile() && entry.name.endsWith('.tsx'))
    .map(entry => path.relative(SRC, path.join(entry.parentPath, entry.name)))
}

/**
 * Reads a source file.
 *
 * @param file - path relative to `src/`.
 * @returns the file's text.
 */
function read(file: string): string {
  return readFileSync(path.join(SRC, file), 'utf8')
}

const allFiles = ROOTS.flatMap(tsxFilesUnder)

describe('route prefetching', () => {
  /**
   * Guards the scan itself. If the walk stopped finding files — a moved
   * directory, a renamed extension — the assertions below would pass over an
   * empty set and report a rule that nothing had actually been checked against.
   */
  it('scans the component tree it is meant to check', () => {
    expect(allFiles).toContain(WRAPPER)
    expect(allFiles.filter(file => LINK_TAG.test(read(file))).length).toBeGreaterThan(1)
  })

  /**
   * The wrapper is the single point where prefetching is refused, so it has to
   * keep refusing it. Both halves matter: passing `false` is what disables the
   * loop, and omitting `prefetch` from the props is what stops a caller turning
   * it back on one link at a time.
   */
  it('has the wrapper drop prefetch and pass false', () => {
    const source = read(WRAPPER)
    expect(source).toContain('prefetch={false}')
    // Non-greedy across `>`: the omitted-from type is itself generic.
    expect(source).toMatch(/Omit<[\s\S]*?,\s*'prefetch'>/)
  })

  /**
   * The bypass this file exists to catch. Importing `Link` straight from
   * `@/i18n/routing` produces a link that prefetches, which is exactly the
   * loop — and it is the natural thing to write, because that is where every
   * other navigation helper comes from.
   */
  it('routes every Link through the wrapper', () => {
    const bypasses = allFiles
      .filter(file => file !== WRAPPER)
      .filter(file => ROUTING_LINK_IMPORT.test(read(file)))

    expect(bypasses).toEqual([])
  })
})
