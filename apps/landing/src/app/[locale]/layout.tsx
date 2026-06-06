import type { ReactNode } from 'react'

import { notFound } from 'next/navigation'

import type { Metadata } from 'next'
import { hasLocale, NextIntlClientProvider } from 'next-intl'
import { getMessages, setRequestLocale } from 'next-intl/server'

import { routing } from '@/i18n/routing'

import { fontBody, fontDisplay, fontMono } from '../fonts'

import '../globals.css'

export const metadata: Metadata = {
  title: 'Bymax Bio',
  description: 'Privacy-first tracker for injectable protocols — GLP-1, peptides, TRT, vitamins.'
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
      <body>
        {/* Fixed fractal-noise film over the whole canvas (see `.noise-overlay`
            in globals.css) — decorative, sits above content but ignores input. */}
        <div className="noise-overlay" aria-hidden="true" />
        <NextIntlClientProvider messages={messages}>{children}</NextIntlClientProvider>
      </body>
    </html>
  )
}
