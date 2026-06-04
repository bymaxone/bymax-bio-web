import type { NextConfig } from 'next'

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
 * images sized to their render box via `next/image`. `headers()` applies the
 * baseline security headers above to all responses.
 */
const nextConfig: NextConfig = {
  images: {
    formats: ['image/avif', 'image/webp']
  },
  async headers() {
    return [{ source: '/:path*', headers: SECURITY_HEADERS }]
  }
}

export default nextConfig
