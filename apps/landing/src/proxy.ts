/**
 * @file i18n middleware — the i18n layer's edge entry (Next 16 `proxy` convention).
 * Negotiates the request locale and applies the `as-needed` prefix before routes
 * render; the only piece of i18n wiring that runs on every matched request.
 */
import createMiddleware from 'next-intl/middleware'

import { routing } from './i18n/routing'

/**
 * Locale-negotiation middleware. Next 16 names this entry `proxy.ts` (not
 * `middleware.ts`); it rewrites and redirects requests to the resolved locale
 * using the `as-needed` prefix strategy declared in {@link routing}.
 */
export default createMiddleware(routing)

/**
 * Paths the middleware runs on. The first matcher excludes API routes, Next
 * internals (`_next`, `_vercel`), and any path containing a dot (static files);
 * the second explicitly includes the prefixed locale roots so `/en` and `/es`
 * are negotiated. The locale alternation is a static regex Next must analyze at
 * build time, so it is written out here even though {@link routing} owns the
 * canonical locale list.
 */
export const config = {
  matcher: ['/((?!api|_next|_vercel|.*\\..*).*)', '/(pt-BR|en|es)/:path*']
}
