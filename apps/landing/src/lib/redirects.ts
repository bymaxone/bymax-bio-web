/**
 * @file Legal-slug redirects — the URL contract between the Bymax Bio mobile
 * app and this site.
 *
 * The app links to `bymax.bio/privacy` and `bymax.bio/terms` from Settings, and
 * those links are compiled into builds already installed on users' devices. The
 * site serves the Portuguese slugs its routes are named after (`/privacidade`,
 * `/termos`, `/aviso-medico`), so without these redirects every installed build
 * sends the user to a 404. They are permanent because the Portuguese slug is the
 * canonical one, and they keep working for old builds long after the app itself
 * is updated.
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

/** One entry of the Next.js `redirects()` table. */
export type LegalRedirect = {
  /** Incoming path, locale prefix included. */
  source: string
  /** Path to send the visitor to, same locale prefix. */
  destination: string
  /** Always `true` — the destination slug is the canonical one. */
  permanent: boolean
}

/**
 * Expands {@link LEGAL_SLUG_ALIASES} across every locale the site serves.
 *
 * The default locale is unprefixed and the others carry `/<locale>`, mirroring
 * `localePrefix: 'as-needed'`, so a visitor who lands on `/en/privacy` keeps
 * their language instead of being dropped into Portuguese.
 *
 * @returns one permanent redirect per locale × alias, ready for `next.config.ts`.
 */
export function buildLegalRedirects(): LegalRedirect[] {
  return LOCALES.flatMap(locale => {
    const prefix = locale === DEFAULT_LOCALE ? '' : `/${locale}`

    return Object.entries(LEGAL_SLUG_ALIASES).map(([alias, slug]) => ({
      source: `${prefix}/${alias}`,
      destination: `${prefix}/${slug}`,
      permanent: true
    }))
  })
}
