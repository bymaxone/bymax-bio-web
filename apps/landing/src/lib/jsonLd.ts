/**
 * @file Typed JSON-LD builders for the three structured-data blocks injected
 * into the landing page. These are pure functions that return plain objects;
 * the caller serializes them with `JSON.stringify` into a
 * `<script type="application/ld+json">` tag. No external schema library is used.
 *
 * App and image URLs are derived from {@link SITE_URL} (env-driven). The
 * Organization `url` field is `https://bymax.one` — the parent company's domain —
 * which is intentionally different from the product's {@link SITE_URL}.
 * No `aggregateRating` is included — it would require real, verifiable review
 * counts and must not be fabricated.
 */

import { SITE_NAME, SITE_URL, SOCIAL_LINKS } from '@/lib/seo'

/** One FAQ question–answer pair, matching the shape of the `faq.items` catalog. */
export type FaqItem = { q: string; a: string }

/**
 * Runtime guard that validates an unknown value from `t.raw('items')` against
 * the {@link FaqItem} shape. Throws if the catalog structure is unexpected so
 * a misconfigured message file fails loudly at build time rather than silently
 * emitting malformed structured data.
 *
 * @param raw - the value returned by `t.raw('items')` (typed as `unknown`).
 * @returns the validated array of {@link FaqItem}.
 * @throws {Error} when the raw value is not an array of `{ q, a }` objects.
 */
export function parseFaqItems(raw: unknown): FaqItem[] {
  if (
    Array.isArray(raw) &&
    raw.every(
      item =>
        item !== null &&
        typeof item === 'object' &&
        typeof (item as Record<string, unknown>).q === 'string' &&
        typeof (item as Record<string, unknown>).a === 'string'
    )
  ) {
    return raw as FaqItem[]
  }
  throw new Error('faq.items catalog shape mismatch — expected Array<{ q: string; a: string }>')
}

/**
 * Builds a `SoftwareApplication` JSON-LD object for Bymax Bio.
 * `@type` is `SoftwareApplication` (the broadest schema.org type that covers
 * cross-platform iOS + Android apps; `MobileApplication` is a subtype but has
 * narrower tooling support in Rich Results).
 *
 * @param description - a localized short description of the app.
 * @returns the schema.org `SoftwareApplication` object (ready for `JSON.stringify`).
 */
export const softwareApplicationLd = (description: string): Record<string, unknown> => ({
  '@context': 'https://schema.org',
  '@type': 'SoftwareApplication',
  name: SITE_NAME,
  applicationCategory: 'HealthApplication',
  operatingSystem: 'iOS, Android',
  url: SITE_URL,
  image: `${SITE_URL}/og-image.png`,
  logo: `${SITE_URL}/logo-mark-512.png`,
  description,
  offers: {
    '@type': 'Offer',
    price: '0',
    priceCurrency: 'USD'
  }
  // aggregateRating is intentionally omitted — no fabricated values.
})

/**
 * Builds an `Organization` JSON-LD object for the Bymax publisher.
 *
 * @returns the schema.org `Organization` object (ready for `JSON.stringify`).
 */
export const organizationLd = (): Record<string, unknown> => ({
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'Bymax',
  url: 'https://bymax.one',
  logo: `${SITE_URL}/logo-mark-512.png`,
  sameAs: Object.values(SOCIAL_LINKS)
})

/**
 * Builds a `FAQPage` JSON-LD object from the locale-specific FAQ catalog items.
 * Each item becomes a `Question` / `Answer` pair under `mainEntity`. The caller
 * must supply the catalog items for the **current locale** so that the structured
 * data language matches the rendered page language — never hard-code a single
 * locale here.
 *
 * @param faqs - the 7 FAQ items read from the `faq.items` message catalog.
 * @returns the schema.org `FAQPage` object (ready for `JSON.stringify`).
 */
export const faqPageLd = (faqs: FaqItem[]): Record<string, unknown> => ({
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqs.map(({ q, a }) => ({
    '@type': 'Question',
    name: q,
    acceptedAnswer: {
      '@type': 'Answer',
      text: a
    }
  }))
})
