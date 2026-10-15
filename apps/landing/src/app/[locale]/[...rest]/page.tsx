import { notFound } from 'next/navigation'

/**
 * Catch-all for unmatched paths inside a locale.
 *
 * The locale middleware rewrites every unknown URL into the `[locale]` segment, and without
 * a route to land on Next.js answers with its own top-level error page — English
 * and unstyled, whatever language the visitor was reading. This segment matches
 * only what no real route claimed (Next.js always prefers the more specific
 * route), and immediately calls `notFound()` so the localized `not-found.tsx`
 * renders, with its own title, and the correct 404 status.
 *
 * @returns never — `notFound()` always throws.
 */
export default function CatchAllPage(): never {
  notFound()
}
