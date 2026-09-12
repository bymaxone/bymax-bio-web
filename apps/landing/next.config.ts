import type { NextConfig } from 'next'
import createNextIntlPlugin from 'next-intl/plugin'

import { buildRedirects } from './src/lib/redirects'

/**
 * Wraps the Next config so next-intl can load the per-request locale + messages.
 * The argument points at the request-config module that default-exports
 * `getRequestConfig` (see `src/i18n/request.ts`).
 */
const withNextIntl = createNextIntlPlugin('./src/i18n/request.ts')

/**
 * Baseline security headers applied to every route. This is the safe,
 * framework-agnostic set (clickjacking, MIME-sniffing, referrer leakage, and
 * unused powerful-feature lockdown); a Content-Security-Policy is intentionally
 * deferred until it can be authored and tested against the font/image origins.
 */
const SECURITY_HEADERS = [
  { key: 'X-Frame-Options', value: 'DENY' },
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' }
]

/**
 * Next.js configuration for the Bymax Bio landing app.
 * Tailwind v4 is wired through PostCSS (`postcss.config.mjs`) and fonts through
 * `next/font`. `images.formats` opts the optimizer into AVIF (then WebP); no
 * image on the site reaches it today, since every one ships pre-sized and in
 * its delivery format (see `AGENTS.md` §3 for why, and for when a transform
 * would pay), but the setting stays so that an image added without
 * `unoptimized` is negotiated rather than served raw. `headers()` applies the
 * baseline security headers above to all responses, and `redirects()` keeps
 * the legal URLs the mobile app has compiled into installed builds pointing at
 * the pages this site serves, and the retired static files pointing at their
 * replacements (see `src/lib/redirects.ts`).
 *
 * `experimental.optimizeCss` is deliberately absent. Under Turbopack the option
 * emits nothing — the single stylesheet lands in `.next/static/chunks` either
 * way — but it makes the OpenNext adapter copy a `.next/static/css` directory
 * that Turbopack never creates, which fails the Cloudflare build outright
 * (opennextjs-cloudflare#1372). Nothing is lost: the stylesheet is 55 KB and
 * Tailwind already tree-shakes it.
 */
const nextConfig: NextConfig = {
  images: {
    formats: ['image/avif', 'image/webp']
  },
  async headers() {
    return [{ source: '/:path*', headers: SECURITY_HEADERS }]
  },
  async redirects() {
    return buildRedirects()
  }
}

export default withNextIntl(nextConfig)
