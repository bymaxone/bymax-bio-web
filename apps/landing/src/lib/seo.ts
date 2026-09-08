/**
 * @file SEO constants — the single source of truth for the production host and
 * every derived URL used in metadata, sitemap, robots, and JSON-LD. The literal
 * `'https://bymax.bio'` appears only as the env-fallback here; all consumers
 * import {@link SITE_URL} or {@link localeUrl} instead so the Workers Builds
 * `NEXT_PUBLIC_SITE_URL` var takes effect automatically.
 */

import type { Metadata } from 'next'

import { routing } from '@/i18n/routing'

/** Locale type derived from the single-source routing config. */
export type Locale = (typeof routing.locales)[number]

/**
 * Production origin — env-driven so preview deploys can override it.
 * No trailing slash; no `www`. The `|| fallback` guard (not `??`) handles the
 * edge case where the var is explicitly set to an empty string in a build
 * environment config, which `??` would silently pass through.
 */
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL?.trim() || 'https://bymax.bio').replace(
  /\/$/,
  ''
)

/** Brand name used in `<title>`, OpenGraph `siteName`, and JSON-LD. */
export const SITE_NAME = 'Bymax Bio'

/** The publisher behind the app, as named in the Organization JSON-LD. */
export const PUBLISHER_NAME = 'Bymax'

/**
 * The publisher's own site. Intentionally a different origin from
 * {@link SITE_URL}: the product lives at bymax.bio, the company at bymax.one.
 */
export const PUBLISHER_URL = 'https://bymax.one'

/**
 * Support address published on the legal pages and in the Organization
 * JSON-LD. One constant so the two never drift apart.
 */
export const SUPPORT_EMAIL = 'support@bymax.one'

/**
 * Brand canvas colour, shared by the `theme-color` viewport meta and the
 * Windows tile meta so the two cannot disagree.
 */
export const THEME_COLOR = '#08070D'

/** Absolute path to the 1200×630 OG image (resolved via `metadataBase`). */
export const OG_IMAGE = '/og-image.png'

/** Standard OG image width in pixels (Facebook / Open Graph spec). */
export const OG_IMAGE_WIDTH = 1200

/** Standard OG image height in pixels (Facebook / Open Graph spec). */
export const OG_IMAGE_HEIGHT = 630

/** Absolute path to the Twitter/X card image (resolved via `metadataBase`). */
export const TWITTER_IMAGE = '/twitter-card.png'

/** The brand's X / Twitter handle, used as both `site` and `creator`. */
export const TWITTER_HANDLE = '@bymaxbio'

/**
 * Maps each next-intl locale code to the OpenGraph locale string required by
 * the OG protocol (`og:locale` / `og:locale:alternate`).
 */
export const OG_LOCALE: Record<Locale, string> = {
  'pt-BR': 'pt_BR',
  en: 'en_US',
  es: 'es_ES'
}

/**
 * Currency the pricing section quotes in each locale. The JSON-LD `Offer`
 * follows the visible price, so a Brazilian reader and a crawler reading the
 * same page agree on the currency.
 */
export const OFFER_CURRENCY: Record<Locale, 'BRL' | 'USD'> = {
  'pt-BR': 'BRL',
  en: 'USD',
  es: 'USD'
}

/**
 * Builds the canonical / hreflang URL for a given locale.
 * The default locale (`pt-BR`) maps to the bare origin (no prefix) because
 * `localePrefix: 'as-needed'` omits the prefix for the default locale.
 *
 * @param locale - a locale from {@link routing.locales}.
 * @returns the absolute canonical URL for that locale.
 */
export const localeUrl = (locale: Locale): string =>
  locale === routing.defaultLocale ? SITE_URL : `${SITE_URL}/${locale}`

/**
 * The Bymax Bio social profiles, mirroring the ones the mobile app opens from
 * Settings › About. Declared once here because three consumers need them: the
 * footer's follow row, the `Organization` JSON-LD `sameAs` array, and any future
 * share metadata. Adding a network means adding it here and to `footer.social`.
 */
export const SOCIAL_LINKS = {
  instagram: 'https://www.instagram.com/bymax.bio/',
  tiktok: 'https://www.tiktok.com/@bymax.bio',
  x: 'https://x.com/bymaxbio'
} as const

/** A social network key, derived from {@link SOCIAL_LINKS}. */
export type SocialNetwork = keyof typeof SOCIAL_LINKS

/**
 * Route segments of the three legal pages, in footer order. The sitemap and the
 * per-page `generateMetadata` both derive their URLs from this list, so a new
 * legal page is indexed and gets hreflang by adding one entry.
 */
export const LEGAL_SLUGS = ['privacidade', 'termos', 'aviso-medico'] as const

/** One legal page's route segment. */
export type LegalSlug = (typeof LEGAL_SLUGS)[number]

/**
 * Builds the absolute URL of a legal page in a given locale, honoring the
 * `as-needed` prefix (pt-BR unprefixed, the others under `/en` and `/es`).
 *
 * @param locale - the locale the page is rendered in.
 * @param slug - the legal page's route segment.
 * @returns the absolute URL for that page in that locale.
 */
export const legalUrl = (locale: Locale, slug: LegalSlug): string => `${localeUrl(locale)}/${slug}`

/**
 * Builds the hreflang map for one page: every locale's URL plus `x-default`,
 * which names the URL a search engine should show when none of the listed
 * languages matches the searcher. Google asks for it explicitly on home pages
 * with a language selector; without it the page has no answer for a visitor
 * from Portugal or Mexico. Points at the default locale, which is what an
 * unmatched request receives anyway.
 *
 * @param urlFor - maps a locale to that page's absolute URL in that locale.
 * @returns the `alternates.languages` map, `x-default` included.
 */
export const buildLanguages = (urlFor: (locale: Locale) => string): Record<string, string> => ({
  ...Object.fromEntries(routing.locales.map(loc => [loc, urlFor(loc as Locale)])),
  'x-default': urlFor(routing.defaultLocale as Locale)
})

/**
 * Builds the `alternates` metadata block for a legal page: its own canonical
 * URL plus the hreflang map covering every locale. Without this the legal pages
 * ship with neither a canonical nor hreflang, which lets search engines treat
 * the three translations as duplicates of one another.
 *
 * @param locale - the locale the page is rendered in.
 * @param slug - the legal page's route segment.
 * @returns the `alternates` sub-object for `generateMetadata`.
 */
export const buildLegalAlternates = (locale: Locale, slug: LegalSlug) => ({
  canonical: legalUrl(locale, slug),
  languages: buildLanguages(loc => legalUrl(loc, slug))
})

/**
 * Builds the typed OpenGraph metadata block for a given locale.
 * Extracted here so `generateMetadata` stays under 50 lines.
 *
 * @param locale - the active locale.
 * @param canonical - the canonical URL for this locale (from {@link localeUrl}).
 * @param title - localized page title.
 * @param description - localized page description.
 * @returns the OpenGraph metadata sub-object.
 */
export const buildOpenGraph = (
  locale: Locale,
  canonical: string,
  title: string,
  description: string
) => ({
  type: 'website' as const,
  locale: OG_LOCALE[locale],
  alternateLocale: routing.locales.filter(l => l !== locale).map(l => OG_LOCALE[l as Locale]),
  url: canonical,
  siteName: SITE_NAME,
  title,
  description,
  images: [
    {
      url: OG_IMAGE,
      width: OG_IMAGE_WIDTH,
      height: OG_IMAGE_HEIGHT,
      alt: LOCALE_META[locale].ogImageAlt
    }
  ]
})

/**
 * Builds the Twitter/X card block for a given locale. Every page that sets its
 * own title must call this too: the Metadata API merges by top-level key, so a
 * page that returns only `title` inherits the layout's whole `twitter` object,
 * home title included.
 *
 * @param locale - the active locale (selects the image alt text).
 * @param title - localized page title.
 * @param description - localized page description.
 * @returns the Twitter metadata sub-object.
 */
export const buildTwitter = (locale: Locale, title: string, description: string) => ({
  card: 'summary_large_image' as const,
  site: TWITTER_HANDLE,
  creator: TWITTER_HANDLE,
  title,
  description,
  images: [{ url: TWITTER_IMAGE, alt: LOCALE_META[locale].ogImageAlt }]
})

/**
 * Complete metadata for one legal page. Title, description and canonical are
 * the page's own; the social cards are rebuilt here because the Metadata API
 * merges by top-level key — a page that returned only `title` would inherit
 * the layout's whole `openGraph`, home title and URL included.
 *
 * @param locale - the locale the page is rendered in.
 * @param slug - the legal page's route segment.
 * @param title - the localized page title.
 * @param description - the localized meta description.
 * @returns the `Metadata` object for `generateMetadata`.
 */
export const buildLegalMetadata = (
  locale: Locale,
  slug: LegalSlug,
  title: string,
  description: string
): Metadata => {
  const alternates = buildLegalAlternates(locale, slug)
  return {
    title,
    description,
    alternates,
    openGraph: buildOpenGraph(locale, alternates.canonical, title, description),
    twitter: buildTwitter(locale, title, description)
  }
}

/**
 * Robots and GoogleBot directives for every page — allow full indexing with no
 * snippet/image/video limits. The not-found route still ends up `noindex`:
 * Next.js injects that directive on every 404 render regardless of metadata.
 *
 * @returns the `robots` metadata sub-object.
 */
export const buildRobotsMeta = () =>
  ({
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large' as const,
      'max-snippet': -1
    }
  }) as const

/**
 * Favicon and PWA icons block — paths align with the assets copied into
 * `apps/landing/public/` during task 8.5. The manifest link is included here
 * so Next.js emits it via the Metadata API (avoiding a duplicate in the JSX `<head>`).
 *
 * @returns the `icons` metadata sub-object.
 */
export const buildIconsMeta = () => ({
  icon: [
    { url: '/favicon.ico', sizes: 'any' },
    { url: '/favicon-96x96.png', sizes: '96x96', type: 'image/png' }
  ],
  apple: [{ url: '/apple-touch-icon.png', sizes: '180x180' }],
  other: [{ rel: 'manifest', url: '/manifest.json' }]
})

/** Per-locale SEO copy, one entry per surface that describes the product. */
export interface LocaleMeta {
  /** `<title>`: the search term first, the brand second, under 60 characters. */
  title: string
  /** Meta description — what the SERP snippet shows, under 160 characters. */
  description: string
  /**
   * The one-sentence definition of the product. Repeated verbatim in the
   * JSON-LD description and `llms.txt` so every machine reader meets the same
   * entity; the store listings should carry the same sentence.
   */
  definition: string
  /** Alt text of the OG / Twitter card image, in the page's language. */
  ogImageAlt: string
}

/**
 * Per-locale SEO copy. The wording deliberately names what people search for
 * ("tracker", GLP-1, peptides, TRT) rather than the brand tagline alone: the
 * tagline stays in the visible H1, the query terms live here.
 */
export const LOCALE_META: Record<Locale, LocaleMeta> = {
  'pt-BR': {
    title: 'Bymax Bio: tracker de GLP-1, peptídeos e TRT',
    description:
      'Tracker de protocolos injetáveis — GLP-1, peptídeos, TRT e vitaminas — 100% no seu aparelho, com PDF pronto pro médico. Em breve na App Store e no Google Play.',
    definition:
      'Bymax Bio é um tracker privacy-first para protocolos injetáveis — GLP-1, peptídeos, TRT e vitaminas — que guarda tudo no seu aparelho e exporta um PDF pronto pro médico.',
    ogImageAlt: 'Logo Bymax Bio: hélice DNA em lime sobre fundo escuro'
  },
  en: {
    title: 'Bymax Bio: GLP-1, peptide & TRT tracker',
    description:
      'Injectable-protocol tracker — GLP-1, peptides, TRT and vitamins — 100% on your device, with a doctor-ready PDF. Coming soon to the App Store and Google Play.',
    definition:
      'Bymax Bio is a privacy-first tracker for injectable protocols — GLP-1, peptides, TRT and vitamins — that keeps everything on your device and exports a doctor-ready PDF.',
    ogImageAlt: 'Bymax Bio logo: lime DNA helix on a dark background'
  },
  es: {
    title: 'Bymax Bio: tracker de GLP-1, péptidos y TRT',
    description:
      'Tracker de protocolos inyectables — GLP-1, péptidos, TRT y vitaminas — 100% en tu dispositivo, con PDF para tu médico. Próximamente en App Store y Google Play.',
    definition:
      'Bymax Bio es un tracker privacy-first para protocolos inyectables — GLP-1, péptidos, TRT y vitaminas — que guarda todo en tu dispositivo y exporta un PDF listo para tu médico.',
    ogImageAlt: 'Logo de Bymax Bio: hélice de ADN lima sobre fondo oscuro'
  }
}
