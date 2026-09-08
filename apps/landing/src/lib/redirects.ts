/**
 * @file Permanent redirects — the URL contracts this site keeps with things
 * that link to it by a fixed address.
 *
 * The mobile app links to `bymax.bio/privacy` and `bymax.bio/terms` from
 * Settings, and those links are compiled into builds already installed on
 * users' devices. The site serves the Portuguese slugs its routes are named
 * after (`/privacidade`, `/termos`, `/aviso-medico`), so without these
 * redirects every installed build sends the user to a 404. They are permanent
 * because the Portuguese slug is the canonical one, and they keep working for
 * old builds long after the app itself is updated.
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
 * Legacy slug the mobile app links to, mapped to the route segment this site
 * actually serves under `app/[locale]/(legal)`. Adding a legal page that the
 * app links to by an English name means adding its pair here.
 */
const LEGAL_SLUG_ALIASES: Readonly<Record<string, string>> = {
  privacy: 'privacidade',
  terms: 'termos',
  disclaimer: 'aviso-medico'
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

/** A request-header condition, in the shape Next.js `redirects()` accepts. */
export type HeaderCondition = {
  type: 'header'
  /** Header name, lower-case. */
  key: string
  /** Regular expression the whole header value must match. */
  value: string
}

/** One entry of the Next.js `redirects()` table. */
export type SiteRedirect = {
  /** Incoming path, locale prefix included. */
  source: string
  /** Path to send the visitor to, same locale prefix. */
  destination: string
  /**
   * `true` (308) only when this source has exactly one destination forever.
   * A 308 is cached by the browser indefinitely and is not keyed by request
   * headers, so an entry whose destination depends on `Accept-Language` must be
   * `false` (307): otherwise the first language a visitor arrives with is the
   * one that browser keeps, and changing the phone's language never reaches the
   * other translation.
   */
  permanent: boolean
  /** Optional request conditions; the entry applies only when all match. */
  has?: HeaderCondition[]
}

/**
 * Builds the locale prefix for a locale under `localePrefix: 'as-needed'`:
 * empty for the default locale, `/<locale>` for the others.
 *
 * @param locale - one of {@link LOCALES}.
 * @returns the path prefix, possibly empty.
 */
const prefixFor = (locale: string): string => (locale === DEFAULT_LOCALE ? '' : `/${locale}`)

/**
 * Expands {@link LEGAL_SLUG_ALIASES} across every locale the site serves.
 *
 * The app's links carry no locale, so the unprefixed alias is the one every
 * app user hits. Site-wide locale detection is off (see `i18n/routing.ts`),
 * which would send every one of them to Portuguese; instead, and only for
 * these aliases, the visitor's `Accept-Language` picks the translation. Those
 * header-conditioned entries come first so they win over the plain fallback,
 * which keeps the default locale for everyone else. Prefixed aliases keep
 * their language as-is.
 *
 * Every entry on an unprefixed alias is temporary, the fallback included: they
 * share one source whose destination varies by header, and a 308 there would
 * freeze the first visitor's language into that browser's cache (see
 * {@link SiteRedirect.permanent}). The prefixed aliases name their locale in
 * the URL, so they are permanent. Nothing is lost by that: these paths are not
 * in the sitemap, and each destination carries its own canonical.
 *
 * @returns the redirects for one locale × alias matrix, language-aware entries
 *   first so they are evaluated before the fallback.
 */
export function buildLegalRedirects(): SiteRedirect[] {
  return Object.entries(LEGAL_SLUG_ALIASES).flatMap(([alias, slug]) => {
    const byLanguage: SiteRedirect[] = LOCALES.filter(locale => locale !== DEFAULT_LOCALE).map(
      locale => ({
        source: `/${alias}`,
        destination: `${prefixFor(locale)}/${slug}`,
        permanent: false,
        // A language tag's primary subtag opens the header: `en-US,en;q=0.9`.
        has: [{ type: 'header', key: 'accept-language', value: `${locale.slice(0, 2)}.*` }]
      })
    )

    const byPrefix: SiteRedirect[] = LOCALES.map(locale => ({
      source: `${prefixFor(locale)}/${alias}`,
      destination: `${prefixFor(locale)}/${slug}`,
      // The unprefixed source is the one the language conditions above share.
      permanent: locale !== DEFAULT_LOCALE
    }))

    return [...byLanguage, ...byPrefix]
  })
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
