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
 * Matches an `Accept-Language` header whose **first** tag is this language:
 * `en`, `en-US,…`, `en;q=0.9`. Next anchors a `has.value` regex at both ends,
 * so the optional group has to cover whatever follows the tag.
 *
 * @param code - a two-letter language subtag.
 * @returns the regex source for a `has` condition.
 */
const primaryIs = (code: string): string => `${code}([-;,].*)?`

/**
 * Matches a header that names this language somewhere after the first tag, as
 * in `de-DE,en;q=0.9`. Used as a second tier: a visitor whose own language the
 * site does not serve still reaches one they listed instead of the default.
 *
 * @param code - a two-letter language subtag.
 * @returns the regex source for a `has` condition.
 */
const listsLater = (code: string): string => `.*[,;]\\s*${code}([-;,].*)?`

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
 * Matching runs in two tiers, because Next evaluates `has` conditions in order
 * and each one is a plain regex: first the visitor's own primary language, then
 * any served language they listed further down. Without the second tier a
 * header like `de-DE,en;q=0.9` matches nothing and lands on Portuguese, when
 * the visitor did say they read English. What the tiers cannot do is compare
 * `q` values across two served languages — `fr,es;q=0.9,en;q=0.5` picks English
 * because English is listed first here — which needs a parser rather than a
 * table, and buys a case no real visitor of this site hits.
 *
 * Every entry on an unprefixed alias is temporary, the fallback included: they
 * share one source whose destination varies by header, and a 308 there would
 * freeze the first visitor's language into that browser's cache (see
 * {@link SiteRedirect.permanent}). The prefixed aliases name their locale in
 * the URL, so they are permanent. Nothing is lost by that: these paths are not
 * in the sitemap, and each destination carries its own canonical.
 *
 * @returns the redirects for one locale × alias matrix, in evaluation order:
 *   primary-language entries, then listed-language entries, then the fallback.
 */
export function buildLegalRedirects(): SiteRedirect[] {
  const served = LOCALES.filter(locale => locale !== DEFAULT_LOCALE)

  return Object.entries(LEGAL_SLUG_ALIASES).flatMap(([alias, slug]) => {
    const negotiated = (match: (code: string) => string): SiteRedirect[] =>
      served.map(locale => ({
        source: `/${alias}`,
        destination: `${prefixFor(locale)}/${slug}`,
        permanent: false,
        has: [{ type: 'header', key: 'accept-language', value: match(locale.slice(0, 2)) }]
      }))

    const byPrefix: SiteRedirect[] = LOCALES.map(locale => ({
      source: `${prefixFor(locale)}/${alias}`,
      destination: `${prefixFor(locale)}/${slug}`,
      // The unprefixed source is the one the language conditions above share.
      permanent: locale !== DEFAULT_LOCALE
    }))

    return [...negotiated(primaryIs), ...negotiated(listsLater), ...byPrefix]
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
