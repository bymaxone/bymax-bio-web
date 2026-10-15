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
 * English slug, mapped to the route segment this site actually serves under
 * `app/[locale]/(legal)`. The first three are the slugs the mobile app links
 * to; `support` is the one the store-readiness contract documents. Adding a
 * page that anything links to by an English name means adding its pair here.
 */
export const LEGAL_SLUG_ALIASES: Readonly<Record<string, string>> = {
  privacy: 'privacidade',
  terms: 'termos',
  disclaimer: 'aviso-medico',
  support: 'suporte'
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
 * middleware, which builds the same paths for the alias it negotiates.
 *
 * @param locale - one of {@link LOCALES}.
 * @returns the path prefix, possibly empty.
 */
export const prefixFor = (locale: string): string => (locale === DEFAULT_LOCALE ? '' : `/${locale}`)

/**
 * Expands {@link LEGAL_SLUG_ALIASES} across the locales that name themselves in
 * the URL.
 *
 * The unprefixed alias — the one the mobile app's compiled-in links actually
 * use — is deliberately absent. Next resolves `redirects()` before the
 * middleware runs, so an entry here would answer `/privacy` first and the
 * middleware could never negotiate it; and a request-header redirect does not
 * belong in this table anyway, since `redirects()` cannot rank the header's
 * `q` weights and its 308 would cache one visitor's language for good. The
 * middleware owns that path, default locale included.
 *
 * @returns one permanent redirect per prefixed locale × alias.
 */
export function buildLegalRedirects(): SiteRedirect[] {
  return Object.entries(LEGAL_SLUG_ALIASES).flatMap(([alias, slug]) =>
    LOCALES.filter(locale => locale !== DEFAULT_LOCALE).map(locale => ({
      source: `${prefixFor(locale)}/${alias}`,
      destination: `${prefixFor(locale)}/${slug}`,
      permanent: true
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
