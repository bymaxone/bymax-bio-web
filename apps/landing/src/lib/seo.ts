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
    title: 'Bymax Bio — Seu protocolo, em tempo real',
    description:
      'Tracker de peptídeos, hormônios e injetáveis. Local-first, privacidade radical, pronto pra consulta médica. Disponível na App Store e Google Play.',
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
      'tracker de aplicação',
      'adesão a tratamento',
      'injetáveis tracker',
      'protocolo injetável',
      'rastreamento medicamentos',
      'exportação PDF médico'
    ]
  },
  en: {
    title: 'Bymax Bio — Your protocol, in real time',
    description:
      'Tracker for peptides, hormones and injectables. Local-first, radical privacy, ready for your medical appointment. Available on the App Store and Google Play.',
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
      'injection tracker',
      'medication adherence',
      'injectable tracker',
      'injection protocol',
      'medication tracking',
      'PDF export doctor'
    ]
  },
  es: {
    title: 'Bymax Bio — Tu protocolo, en tiempo real',
    description:
      'Tracker de péptidos, hormonas e inyectables. Local-first, privacidad radical, listo para tu consulta médica. Disponible en App Store y Google Play.',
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
      'tracker de aplicación',
      'adherencia tratamiento',
      'tracker inyectables',
      'protocolo inyectable',
      'seguimiento medicamentos',
      'exportación PDF médico'
    ]
  }
}
