import type { ReactNode } from 'react'

import { notFound } from 'next/navigation'

import type { Metadata, Viewport } from 'next'
import { hasLocale, NextIntlClientProvider } from 'next-intl'
import { getMessages, setRequestLocale } from 'next-intl/server'

import { SkipLink } from '@/components/SkipLink'
import { routing } from '@/i18n/routing'
import { withoutGuideProse } from '@/lib/clientMessages'
import {
  LOCALE_META,
  SITE_NAME,
  SITE_URL,
  THEME_COLOR,
  buildIconsMeta,
  buildLanguages,
  buildOpenGraph,
  buildRobotsMeta,
  buildTwitter,
  localeUrl
} from '@/lib/seo'
import type { Locale } from '@/lib/seo'

import { fontBody, fontDisplay, fontMono } from '../fonts'

import '../globals.css'

/**
 * Viewport-level metadata. `themeColor` lives here rather than in a JSX
 * `<meta>` because Next 16 emits it from this export; width and initial scale
 * keep the framework defaults.
 */
export const viewport: Viewport = { themeColor: THEME_COLOR }

/**
 * Per-locale page metadata — titles, descriptions, canonical, hreflang, OpenGraph,
 * Twitter card, PWA names, and icons. The production host comes from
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
  const { title, description } = LOCALE_META[l]
  const canonical = localeUrl(l)

  return {
    metadataBase: new URL(SITE_URL),
    title,
    description,
    applicationName: SITE_NAME,
    alternates: { canonical, languages: buildLanguages(localeUrl) },
    openGraph: buildOpenGraph(l, canonical, title, description),
    twitter: buildTwitter(l, title, description),
    robots: buildRobotsMeta(),
    icons: buildIconsMeta(),
    appleWebApp: { capable: true, title: SITE_NAME, statusBarStyle: 'black-translucent' },
    // `appleWebApp.capable` renders as the un-prefixed `mobile-web-app-capable`;
    // iOS Safari before 17.4 only honours the `apple-` prefixed key.
    other: {
      'apple-mobile-web-app-capable': 'yes',
      'msapplication-TileColor': THEME_COLOR,
      'msapplication-config': '/browserconfig.xml'
    }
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
  // Guide prose is read by server components only; keep it out of every client payload.
  const messages = withoutGuideProse(await getMessages({ locale }))

  return (
    <html
      lang={locale}
      className={`${fontDisplay.variable} ${fontBody.variable} ${fontMono.variable}`}
    >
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
