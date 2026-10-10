/**
 * @file Layout of the `guides` segment: the guides' compact nav over the dark
 * canvas. Layer: route (Server Component).
 */

import { type ReactNode } from 'react'

import { setRequestLocale } from 'next-intl/server'

import { GuidesNav } from '@/components/guides/GuidesNav'

/**
 * Layout for the `guides` segment: the guides' compact nav over the dark canvas
 * the root body provides. Each page renders its own `<main>` and the site
 * `<Footer />` as siblings, so the footer keeps its `contentinfo` landmark and
 * the download badges (`#download`) every guide call to action points at.
 * `setRequestLocale` re-asserts the locale for this nested segment so its
 * locale-aware links stay statically rendered.
 *
 * @param props.children - the active guides page.
 * @param props.params - resolved route params carrying the `[locale]` segment.
 * @returns the guides route shell.
 */
export default async function GuidesLayout({
  children,
  params
}: {
  children: ReactNode
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params
  setRequestLocale(locale)
  return (
    <>
      <GuidesNav />
      {children}
    </>
  )
}
