import { notFound } from 'next/navigation'

import type { Metadata } from 'next'
import { getTranslations } from 'next-intl/server'

/**
 * Builds the 404 title in the visitor's language.
 *
 * @param props.params - resolved route params carrying the `[locale]` segment.
 * @returns metadata for the not-found response.
 */
export async function generateMetadata({
  params
}: {
  params: Promise<{ locale: string }>
}): Promise<Metadata> {
  const { locale } = await params
  const t = await getTranslations({ locale, namespace: 'notFound' })

  return { title: t('metaTitle') }
}

/**
 * Catch-all for unmatched paths inside a locale.
 *
 * The locale middleware rewrites every unknown URL into the `[locale]` segment, and without
 * a route to land on Next.js answers with its own top-level error page — English
 * and unstyled, whatever language the visitor was reading. This segment matches
 * only what no real route claimed (Next.js always prefers the more specific
 * route), and immediately calls `notFound()` so the localized `not-found.tsx`
 * renders with the correct 404 status.
 *
 * @returns never — `notFound()` always throws.
 */
export default function CatchAllPage(): never {
  notFound()
}
