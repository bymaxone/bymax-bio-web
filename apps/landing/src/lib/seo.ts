/**
 * @file SEO constants — the single source of truth for the production host and
 * every derived URL used in metadata, sitemap, robots, and JSON-LD. The literal
 * `'https://bymax.bio'` appears only as the env-fallback here; all consumers
 * import {@link SITE_URL} or {@link localeUrl} instead so P10's Vercel
 * `NEXT_PUBLIC_SITE_URL` var takes effect automatically.
 */

import { routing } from '@/i18n/routing'

/** Locale type derived from the single-source routing config. */
export type Locale = (typeof routing.locales)[number]

/**
 * Production origin — env-driven so Vercel preview deploys can override it.
 * No trailing slash; no `www`. The `|| fallback` guard (not `??`) handles the
 * edge case where the var is explicitly set to an empty string in a Vercel
 * environment config, which `??` would silently pass through.
 */
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL?.trim() || 'https://bymax.bio').replace(
  /\/$/,
  ''
)

/** Brand name used in `<title>`, OpenGraph `siteName`, and JSON-LD. */
export const SITE_NAME = 'Bymax Bio'

/** Absolute path to the 1200×630 OG image (resolved via `metadataBase`). */
export const OG_IMAGE = '/og-image.png'

/** Standard OG image width in pixels (Facebook / Open Graph spec). */
export const OG_IMAGE_WIDTH = 1200

/** Standard OG image height in pixels (Facebook / Open Graph spec). */
export const OG_IMAGE_HEIGHT = 630

/** Absolute path to the Twitter/X card image (resolved via `metadataBase`). */
export const TWITTER_IMAGE = '/twitter-card.png'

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
  languages: Object.fromEntries(
    routing.locales.map(loc => [loc, legalUrl(loc as Locale, slug)])
  ) as Record<string, string>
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
      alt: 'Logo Bymax Bio: hélice DNA em lime sobre fundo escuro'
    }
  ]
})

/**
 * Robots and GoogleBot directives for every page — allow full indexing with no
 * snippet/image/video limits.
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

/** Per-locale SEO copy: page title, description, and grouped keyword list. */
export const LOCALE_META: Record<
  Locale,
  { title: string; description: string; keywords: string[] }
> = {
  'pt-BR': {
    title: 'Bymax Bio — Seu protocolo de biohacking, em tempo real',
    description:
      'Tracker de biohacking para peptídeos, hormônios e injetáveis. Local-first, privacidade radical, pronto pra consulta médica. Em breve na App Store e no Google Play.',
    keywords: [
      // GLP-1 generic terms
      'semaglutida',
      'tirzepatida',
      'GLP-1',
      'agonista de GLP-1',
      'análogo GLP-1',
      'liraglutida',
      // Drug brand names
      'Ozempic',
      'Wegovy',
      'Mounjaro',
      'Zepbound',
      'Rybelsus',
      'Saxenda',
      // Peptides / TRT / hormones
      'BPC-157',
      'TB-500',
      'CJC-1295',
      'Ipamorelin',
      'TRT',
      'testosterona',
      'HGH',
      'peptídeos',
      'hormônios injetáveis',
      // Product terms
      'biohacking',
      'tracker de aplicação',
      'adesão a tratamento',
      'injetáveis tracker',
      'protocolo injetável',
      'rastreamento medicamentos',
      'exportação PDF médico'
    ]
  },
  en: {
    title: 'Bymax Bio — Your biohacking protocol, in real time',
    description:
      'Biohacking tracker for peptides, hormones and injectables. Local-first, radical privacy, ready for your medical appointment. Coming soon to the App Store and Google Play.',
    keywords: [
      // GLP-1 generic terms
      'semaglutide',
      'tirzepatide',
      'GLP-1',
      'GLP-1 agonist',
      'GLP-1 analog',
      'liraglutide',
      // Drug brand names
      'Ozempic',
      'Wegovy',
      'Mounjaro',
      'Zepbound',
      'Rybelsus',
      'Saxenda',
      // Peptides / TRT / hormones
      'BPC-157',
      'TB-500',
      'CJC-1295',
      'Ipamorelin',
      'TRT',
      'testosterone',
      'HGH',
      'peptides',
      'injectable hormones',
      // Product terms
      'biohacking',
      'injection tracker',
      'medication adherence',
      'injectable tracker',
      'injection protocol',
      'medication tracking',
      'PDF export doctor'
    ]
  },
  es: {
    title: 'Bymax Bio — Tu protocolo de biohacking, en tiempo real',
    description:
      'Tracker de biohacking para péptidos, hormonas e inyectables. Local-first, privacidad radical, listo para tu consulta médica. Próximamente en App Store y Google Play.',
    keywords: [
      // GLP-1 generic terms
      'semaglutida',
      'tirzepatida',
      'GLP-1',
      'agonista GLP-1',
      'análogo GLP-1',
      'liraglutida',
      // Drug brand names
      'Ozempic',
      'Wegovy',
      'Mounjaro',
      'Zepbound',
      'Rybelsus',
      'Saxenda',
      // Peptides / TRT / hormones
      'BPC-157',
      'TB-500',
      'CJC-1295',
      'Ipamorelin',
      'TRT',
      'testosterona',
      'HGH',
      'péptidos',
      'hormonas inyectables',
      // Product terms
      'biohacking',
      'tracker de aplicación',
      'adherencia tratamiento',
      'tracker inyectables',
      'protocolo inyectable',
      'seguimiento medicamentos',
      'exportación PDF médico'
    ]
  }
}
