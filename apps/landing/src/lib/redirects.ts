/**
 * @file Permanent redirects — the URL contracts this site keeps with things
 * that link to it by a fixed address.
 *
 * The legal and support pages were first served at Portuguese slugs
 * (`/privacidade`, `/termos`, `/aviso-medico`, `/suporte`) and now live at the
 * English ones, identical in every locale. The old addresses are indexed,
 * registered in the app stores and shared, so each one keeps answering: the
 * unprefixed pt-BR one with a permanent redirect, the prefixed ones with the
 * page itself (see {@link buildLegalRewrites} for why not a redirect).
 *
 * Imports here are relative rather than `@/`-aliased on purpose: this module is
 * evaluated by `next.config.ts`, which resolves neither tsconfig path aliases
 * nor `next-intl` internals — hence the dependency-free `i18n/locales` import
 * instead of `i18n/routing`.
 *
 * Layer: configuration.
 */
import { DEFAULT_LOCALE, LOCALES } from '../i18n/locales'

/**
 * Retired Portuguese slug, mapped to the English route segment this site now
 * serves under `app/[locale]/(legal)`. Renaming one of those pages again means
 * adding its old slug here, so every address it was ever published at keeps
 * answering.
 */
export const RETIRED_LEGAL_SLUGS: Readonly<Record<string, string>> = {
  privacidade: 'privacy',
  termos: 'terms',
  'aviso-medico': 'disclaimer',
  suporte: 'support'
}

/**
 * Paths that outside links reference but that this site does not serve as
 * files, each mapped to the resource that answers for it. A dotted path
 * with no entry here reaches the locale route with the file name as the
 * locale, so every retired path needs a destination.
 */
const RETIRED_FILES: Readonly<Record<string, string>> = {
  '/llms-full.txt': '/llms.txt'
}

/** One entry of the Next.js `redirects()` table. */
export type SiteRedirect = {
  /** Incoming path, locale prefix included. */
  source: string
  /** Path to send the visitor to, same locale prefix. */
  destination: string
  /**
   * Always `true` here: every entry maps one source to one destination for
   * good. A redirect whose destination depends on a request header must not be
   * permanent — a 308 is cached indefinitely and keyed by URL alone — which is
   * why language negotiation lives in the middleware instead.
   */
  permanent: boolean
}

/**
 * Builds the locale prefix for a locale under `localePrefix: 'as-needed'`:
 * empty for the default locale, `/<locale>` for the others. Shared with the
 * middleware, which builds the same paths for the `/app` short link.
 *
 * @param locale - one of {@link LOCALES}.
 * @returns the path prefix, possibly empty.
 */
export const prefixFor = (locale: string): string => (locale === DEFAULT_LOCALE ? '' : `/${locale}`)

/**
 * Answers the default locale's retired slugs (`/privacidade` and the rest)
 * with a permanent redirect to the English page. Before the rename the reverse
 * edge, `/privacy` to `/privacidade`, was the middleware's 307, which no
 * browser keeps, so a 308 here cannot meet a cached one and loop.
 *
 * @returns one permanent redirect per retired slug.
 */
export function buildLegalRedirects(): SiteRedirect[] {
  return Object.entries(RETIRED_LEGAL_SLUGS).map(([retired, slug]) => ({
    source: `${prefixFor(DEFAULT_LOCALE)}/${retired}`,
    destination: `${prefixFor(DEFAULT_LOCALE)}/${slug}`,
    permanent: true
  }))
}

/** One entry of the Next.js `rewrites()` table. */
export type SiteRewrite = {
  /** Incoming path, locale prefix included. */
  source: string
  /** The path that is rendered in its place, same locale prefix. */
  destination: string
}

/**
 * Serves the prefixed retired slugs (`/en/privacidade`, `/es/termos`, …) as
 * the English page instead of redirecting them.
 *
 * Before the rename, production answered `/en/privacy` with a 308 to
 * `/en/privacidade`, and browsers keep a 308 indefinitely. A redirect back
 * from `/en/privacidade` would loop for every visitor holding that entry, and
 * nothing on the server can evict it. Rendering the page breaks the cycle;
 * its canonical names the English URL, so search engines still consolidate
 * on it.
 *
 * @returns one rewrite per prefixed locale × retired slug.
 */
export function buildLegalRewrites(): SiteRewrite[] {
  return Object.entries(RETIRED_LEGAL_SLUGS).flatMap(([retired, slug]) =>
    LOCALES.filter(locale => locale !== DEFAULT_LOCALE).map(locale => ({
      source: `${prefixFor(locale)}/${retired}`,
      destination: `${prefixFor(locale)}/${slug}`
    }))
  )
}

/**
 * Expands {@link RETIRED_FILES} into permanent redirects.
 *
 * @returns one permanent redirect per retired file.
 */
export function buildRetiredFileRedirects(): SiteRedirect[] {
  return Object.entries(RETIRED_FILES).map(([source, destination]) => ({
    source,
    destination,
    permanent: true
  }))
}

/**
 * The complete `redirects()` table for `next.config.ts`.
 *
 * @returns legal-slug redirects followed by retired-file redirects.
 */
export function buildRedirects(): SiteRedirect[] {
  return [...buildLegalRedirects(), ...buildRetiredFileRedirects()]
}
