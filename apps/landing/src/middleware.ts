/**
 * @file i18n middleware — the i18n layer's edge entry. Negotiates the request
 * locale and applies the `as-needed` prefix before routes render; the only
 * piece of i18n wiring that runs on every matched request.
 *
 * It also answers the mobile app's unprefixed legal links. Those URLs are
 * compiled into installed builds and carry no locale, and site-wide locale
 * detection is off (see `i18n/routing.ts`), so without this they would all land
 * on Portuguese. `next.config.ts` cannot do it: `redirects()` matches a header
 * with a plain regex, which can neither rank the `q` weights that decide an
 * `Accept-Language` header nor honour a `q=0` refusal.
 *
 * This is deliberately the `middleware.ts` convention, not Next 16's newer
 * `proxy.ts`. The two differ in runtime: `proxy.ts` always runs on Node.js,
 * while `middleware.ts` runs on the Edge runtime. The site deploys to
 * Cloudflare Workers through the OpenNext adapter, whose Node-middleware
 * support is experimental and copies a `.next/static/css` directory that
 * Turbopack builds do not produce, so the build fails outright. Edge
 * middleware is the adapter's first-class path, and nothing here uses a Node
 * API, so nothing is lost by staying on it. Next 16.3 still accepts both
 * conventions.
 *
 * Layer: i18n (edge).
 */
import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

import createMiddleware from 'next-intl/middleware'

import { DEFAULT_LOCALE, LOCALES } from './i18n/locales'
import { routing } from './i18n/routing'
import { pickLanguage } from './lib/acceptLanguage'
import { LEGAL_SLUG_ALIASES, prefixFor } from './lib/redirects'

/**
 * Locale-negotiation middleware. Rewrites and redirects requests to the
 * resolved locale using the `as-needed` prefix strategy declared in
 * {@link routing}.
 */
const handleLocale = createMiddleware(routing)

/**
 * The served locales keyed by their primary subtag, so a negotiated language
 * maps back to the locale whose prefix the URL needs: `pt` to `pt-BR`.
 */
const LOCALE_BY_LANGUAGE = new Map(LOCALES.map(locale => [locale.split('-')[0], locale]))

/** The served primary subtags, in menu order. */
const SERVED_LANGUAGES = [...LOCALE_BY_LANGUAGE.keys()] as string[]

/** Primary subtag of the locale served without a URL prefix. */
const DEFAULT_LANGUAGE = DEFAULT_LOCALE.split('-')[0] as string

/**
 * Answers an unprefixed legal alias in the visitor's own language.
 *
 * The response is a 307: the destination depends on a request header, and a
 * permanent redirect is cached by URL alone, which would freeze whichever
 * language the first visitor arrived with into that browser.
 *
 * @param request - the incoming request.
 * @returns the redirect, or `undefined` when the path is not one of the aliases.
 */
function redirectLegalAlias(request: NextRequest): NextResponse | undefined {
  const slug = LEGAL_SLUG_ALIASES[request.nextUrl.pathname.slice(1)]

  if (slug === undefined) return undefined

  const language = pickLanguage(
    request.headers.get('accept-language'),
    SERVED_LANGUAGES,
    DEFAULT_LANGUAGE
  )
  const locale = LOCALE_BY_LANGUAGE.get(language) ?? DEFAULT_LOCALE
  const destination = new URL(`${prefixFor(locale)}/${slug}`, request.url)

  destination.search = request.nextUrl.search
  return NextResponse.redirect(destination, 307)
}

/**
 * Edge entry point: the legal aliases first, then the locale layer for
 * everything else.
 *
 * @param request - the incoming request.
 * @returns the middleware response.
 */
export default function middleware(request: NextRequest) {
  return redirectLegalAlias(request) ?? handleLocale(request)
}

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
