import type { ReactNode } from 'react'

import { notFound } from 'next/navigation'

import type { Metadata } from 'next'
import { hasLocale, NextIntlClientProvider } from 'next-intl'
import { getMessages, setRequestLocale } from 'next-intl/server'

import { SkipLink } from '@/components/SkipLink'
import { routing } from '@/i18n/routing'
import {
  LOCALE_META,
  SITE_URL,
  TWITTER_IMAGE,
  buildOpenGraph,
  buildRobotsMeta,
  buildIconsMeta,
  localeUrl
} from '@/lib/seo'
import type { Locale } from '@/lib/seo'

import { fontBody, fontDisplay, fontMono } from '../fonts'

import '../globals.css'

/**
 * Per-locale page metadata — titles, descriptions, canonical, hreflang, OpenGraph,
 * Twitter card, robots directives, and icons. The production host comes from
 * {@link SITE_URL} (env-driven), so the literal `'https://bymax.bio'` never
 * appears here. Hreflang alternates are derived by iterating `routing.locales`
 * so adding a fourth locale later requires zero changes in this file.
 *
 * @param params - resolved route params carrying the `[locale]` segment.
 * @returns the typed {@link Metadata} object for the active locale.
 */
export async function generateMetadata({
  params
}: {
  params: Promise<{ locale: string }>
}): Promise<Metadata> {
  const { locale } = await params

  if (!routing.locales.includes(locale as never)) notFound()

  const l = locale as Locale
  const { title, description, keywords } = LOCALE_META[l]
  const canonical = localeUrl(l)

  // Build hreflang map from routing.locales — zero edits needed if a locale is added.
  const languages: Record<string, string> = Object.fromEntries(
    routing.locales.map(loc => [loc, localeUrl(loc as Locale)])
  )

  return {
    metadataBase: new URL(SITE_URL),
    title,
    description,
    keywords,
    alternates: { canonical, languages },
    openGraph: buildOpenGraph(l, canonical, title, description),
    twitter: {
      card: 'summary_large_image',
      site: '@bymaxbio',
      creator: '@bymaxbio',
      title,
      description,
      images: [TWITTER_IMAGE]
    },
    robots: buildRobotsMeta(),
    icons: buildIconsMeta()
  }
}

/**
 * Statically pre-renders one route per configured locale at build time, so each
 * locale is emitted as SSG rather than rendered on demand.
 *
 * @returns one `{ locale }` param object for every locale in {@link routing}.
 */
export function generateStaticParams() {
  return routing.locales.map(locale => ({ locale }))
}

/**
 * Root layout for every localized route. It owns the single `<html>`/`<body>`
 * pair in the tree: `<html lang>` reflects the active locale, the brand fonts
 * are mounted as CSS variables, and the decorative fractal-noise film sits over
 * the canvas. Request messages are exposed to Client Components through
 * {@link NextIntlClientProvider}, and `setRequestLocale` keeps the subtree
 * statically rendered instead of opting into dynamic rendering.
 *
 * @param props.children - the active route's rendered tree.
 * @param props.params - resolved route params carrying the `[locale]` segment.
 * @returns the localized `<html>`/`<body>` document scaffold.
 */
export default async function LocaleLayout({
  children,
  params
}: {
  children: ReactNode
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params

  if (!hasLocale(routing.locales, locale)) notFound()

  setRequestLocale(locale)
  const messages = await getMessages({ locale })

  return (
    <html
      lang={locale}
      className={`${fontDisplay.variable} ${fontBody.variable} ${fontMono.variable}`}
    >
      <head>
        {/* manifest link is emitted by the Metadata API `icons.other` block above;
            only the non-Metadata-API PWA/theme tags live here. */}
        <meta name="theme-color" content="#08070D" />
        <meta name="mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent" />
        <meta name="apple-mobile-web-app-title" content="Bymax Bio" />
        <meta name="application-name" content="Bymax Bio" />
        <meta name="msapplication-TileColor" content="#08070D" />
        <meta name="msapplication-config" content="/browserconfig.xml" />
      </head>
      <body>
        {/* Fixed fractal-noise film over the whole canvas (see `.noise-overlay`
            in globals.css) — decorative, sits above content but ignores input. */}
        <div className="noise-overlay" aria-hidden="true" />
        <NextIntlClientProvider messages={messages}>
          <SkipLink />
          {children}
        </NextIntlClientProvider>
      </body>
    </html>
  )
}
