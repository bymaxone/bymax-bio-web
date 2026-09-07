import type { NextConfig } from 'next'
import createNextIntlPlugin from 'next-intl/plugin'

import { buildLegalRedirects } from './src/lib/redirects'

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
 * `next/font`. `images.formats` opts the optimizer into AVIF (then WebP) so the
 * multi-megabyte source logo PNGs are served as kilobyte-scale responsive
 * images sized to their render box via `next/image`. `optimizeCss` enables
 * additional CSS dead-code elimination and minification beyond the default
 * PostCSS pipeline. `headers()` applies the baseline security headers above
 * to all responses, and `redirects()` keeps the legal URLs the mobile app has
 * compiled into installed builds pointing at the pages this site serves (see
 * `src/lib/redirects.ts`).
 */
const nextConfig: NextConfig = {
  images: {
    formats: ['image/avif', 'image/webp']
  },
  experimental: {
    optimizeCss: true /* enables additional CSS dead-code elimination + minification passes */
  },
  async headers() {
    return [{ source: '/:path*', headers: SECURITY_HEADERS }]
  },
  async redirects() {
    return buildLegalRedirects()
  }
}

export default withNextIntl(nextConfig)
