import { type ReactNode } from 'react'

import { LegalNav } from '@/components/legal'

/**
 * Layout for the `(legal)` route group — frames every legal page with the
 * shared sticky {@link LegalNav} over the dark canvas (inherited from the root
 * `<body>`). Each page renders its OWN `<main>` reading column and
 * `<LegalFooter current=…/>`: the footer must sit as a sibling of `<main>` to
 * keep its `contentinfo` landmark (a `<footer>` nested inside `<main>` loses
 * it), and `current` is per-page, which a shared layout cannot derive without
 * client-side routing. Static, zero JS.
 *
 * @param props.children - the active legal page (its `<main>` + `<LegalFooter>`).
 * @returns the legal route-group shell.
 */
export default function LegalLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <LegalNav />
      {children}
    </>
  )
}
