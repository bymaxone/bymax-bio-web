import { type ReactNode } from 'react'

import { setRequestLocale } from 'next-intl/server'

import { LegalNav } from '@/components/legal'

/**
 * Layout for the `(legal)` route group — frames every legal page with the
 * shared sticky {@link LegalNav} over the dark canvas (inherited from the root
 * `<body>`). Each page renders its OWN `<main>` reading column and
 * `<LegalFooter current=…/>`: the footer must sit as a sibling of `<main>` to
 * keep its `contentinfo` landmark (a `<footer>` nested inside `<main>` loses
 * it), and `current` is per-page, which a shared layout cannot derive without
 * client-side routing. `setRequestLocale` re-asserts the active locale for this
 * nested segment so its locale-aware links stay statically rendered (SSG).
 *
 * @param props.children - the active legal page (its `<main>` + `<LegalFooter>`).
 * @param props.params - resolved route params carrying the `[locale]` segment.
 * @returns the legal route-group shell.
 */
export default async function LegalLayout({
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
      <LegalNav />
      {children}
    </>
  )
}
