/**
 * @file i18n middleware — the i18n layer's edge entry. Negotiates the request
 * locale and applies the `as-needed` prefix before routes render; the only
 * piece of i18n wiring that runs on every matched request.
 *
 * This is deliberately the `middleware.ts` convention, not Next 16's newer
 * `proxy.ts`. The two differ in runtime: `proxy.ts` always runs on Node.js,
 * while `middleware.ts` runs on the Edge runtime. The site deploys to
 * Cloudflare Workers through the OpenNext adapter, whose Node-middleware
 * support is experimental and copies a `.next/static/css` directory that
 * Turbopack builds do not produce, so the build fails outright. Edge
 * middleware is the adapter's first-class path, and `next-intl`'s middleware
 * uses no Node API, so nothing is lost by staying on it. Next 16.3 still
 * accepts both conventions.
 */
import createMiddleware from 'next-intl/middleware'

import { routing } from './i18n/routing'

/**
 * Locale-negotiation middleware. Rewrites and redirects requests to the
 * resolved locale using the `as-needed` prefix strategy declared in
 * {@link routing}.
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
