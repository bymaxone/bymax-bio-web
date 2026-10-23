/**
 * @file Typed JSON-LD builders for the structured data injected into the
 * landing page. These are pure functions that return plain objects; the page
 * serializes them with {@link serializeJsonLd} into one
 * `<script type="application/ld+json">` tag. No external schema library is used.
 *
 * App and image URLs are derived from {@link SITE_URL} (env-driven). The
 * Organization `url` field is the parent company's domain, intentionally
 * different from the product's {@link SITE_URL}; the two nodes reference each
 * other by `@id` inside a single `@graph` so a crawler reads them as one entity
 * pair rather than two unrelated blocks. No `aggregateRating` is included — it
 * would require real, verifiable review counts and must not be fabricated.
 */

import { screenAsset } from '@/lib/screens'
import {
  OFFER_CURRENCY,
  ogImage,
  PUBLISHER_NAME,
  PUBLISHER_URL,
  SITE_NAME,
  SITE_URL,
  SOCIAL_LINKS,
  SUPPORT_EMAIL
} from '@/lib/seo'
import type { Locale } from '@/lib/seo'

/** One FAQ question–answer pair, matching the shape of the `faq.items` catalog. */
export type FaqItem = { q: string; a: string }

/** A plain JSON-LD node: string keys, JSON values. */
export type JsonLdNode = Record<string, unknown>

/** Stable node identifiers so the graph's nodes can reference one another. */
const ORGANIZATION_ID = `${PUBLISHER_URL}/#organization`
const APP_ID = `${SITE_URL}/#app`

/** Free tier: the app is free during launch, so the offer price is zero. */
const LAUNCH_PRICE = '0'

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
 * Runtime guard for a catalog array of strings (the pricing feature list).
 * Same contract as {@link parseFaqItems}: a wrong shape fails the build
 * instead of shipping `featureList: [object Object]`.
 *
 * @param raw - the value returned by `t.raw(...)` for a string-array key.
 * @param key - the catalog key, named in the error for a fast diagnosis.
 * @returns the validated string array.
 * @throws {Error} when the raw value is not an array of strings.
 */
export function parseStringList(raw: unknown, key: string): string[] {
  if (Array.isArray(raw) && raw.every(item => typeof item === 'string')) {
    return raw as string[]
  }
  throw new Error(`${key} catalog shape mismatch — expected string[]`)
}

/**
 * Builds the `SoftwareApplication` node for Bymax Bio.
 * `@type` is `SoftwareApplication` (the broadest schema.org type that covers
 * cross-platform iOS + Android apps; `MobileApplication` is a subtype but has
 * narrower tooling support in Rich Results).
 *
 * @param locale - the page's locale; selects the language, currency and screenshot.
 * @param description - the localized one-sentence definition of the app.
 * @param featureList - the localized feature bullets shown in the pricing card.
 * @returns the schema.org `SoftwareApplication` node.
 */
export const softwareApplicationLd = (
  locale: Locale,
  description: string,
  featureList: string[]
): JsonLdNode => ({
  '@type': 'SoftwareApplication',
  '@id': APP_ID,
  name: SITE_NAME,
  applicationCategory: 'HealthApplication',
  operatingSystem: 'iOS, Android',
  inLanguage: locale,
  url: SITE_URL,
  image: `${SITE_URL}${ogImage(locale)}`,
  logo: `${SITE_URL}/logo-mark-512.png`,
  screenshot: `${SITE_URL}${screenAsset(locale, 'home')}`,
  description,
  featureList,
  publisher: { '@id': ORGANIZATION_ID },
  offers: {
    '@type': 'Offer',
    price: LAUNCH_PRICE,
    priceCurrency: OFFER_CURRENCY[locale]
  }
  // aggregateRating is intentionally omitted — no fabricated values.
})

/**
 * Builds the `Organization` node for the Bymax publisher.
 *
 * @returns the schema.org `Organization` node.
 */
export const organizationLd = (): JsonLdNode => ({
  '@type': 'Organization',
  '@id': ORGANIZATION_ID,
  name: PUBLISHER_NAME,
  url: PUBLISHER_URL,
  email: SUPPORT_EMAIL,
  logo: `${SITE_URL}/logo-mark-512.png`,
  sameAs: Object.values(SOCIAL_LINKS)
})

/**
 * Builds the `FAQPage` node from the locale-specific FAQ catalog items.
 * Each item becomes a `Question` / `Answer` pair under `mainEntity`. The caller
 * must supply the catalog items for the **current locale** so that the structured
 * data language matches the rendered page language — never hard-code a single
 * locale here.
 *
 * @param faqs - the FAQ items read from the `faq.items` message catalog.
 * @returns the schema.org `FAQPage` node.
 */
export const faqPageLd = (faqs: FaqItem[]): JsonLdNode => ({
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

/** One entry of a `BreadcrumbList`. */
export type Crumb = { name: string; url: string }

/**
 * Builds the `BreadcrumbList` node for a page's trail.
 *
 * @param crumbs - the trail from the home page to the current page.
 * @returns the schema.org `BreadcrumbList` node.
 */
export const breadcrumbLd = (crumbs: Crumb[]): JsonLdNode => ({
  '@type': 'BreadcrumbList',
  itemListElement: crumbs.map(({ name, url }, index) => ({
    '@type': 'ListItem',
    position: index + 1,
    name,
    item: url
  }))
})

/** What an `Article` node needs from one guide, resolved for one locale. */
export interface ArticleLdInput {
  headline: string
  description: string
  url: string
  /** BCP 47 tag of the page language. */
  inLanguage: string
  /** `YYYY-MM-DD` date the guide went live; omitted from the node while null. */
  datePublished: string | null
  /** `YYYY-MM-DD` date facts and sources were last checked. */
  dateModified: string
  /** The sources this locale's version cites. */
  citations: { citation: string; url: string }[]
}

/** UTC offset of America/Sao_Paulo, which has had no daylight saving since 2019. */
const ARTICLE_UTC_OFFSET = '-03:00'

/**
 * Turns a guide's calendar date into the ISO 8601 date-time Google's Article
 * guidelines ask for, with a time zone: midnight in São Paulo on that day.
 *
 * @param isoDate - a `YYYY-MM-DD` date.
 * @returns the date as `YYYY-MM-DDT00:00:00-03:00`.
 * @throws if `isoDate` is not a `YYYY-MM-DD` date.
 */
export const articleDateTime = (isoDate: string): string => {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(isoDate)) {
    throw new Error(`Expected a YYYY-MM-DD date, got "${isoDate}"`)
  }
  return `${isoDate}T00:00:00${ARTICLE_UTC_OFFSET}`
}

/**
 * Builds the `Article` node of one guide. The author and publisher are the
 * Bymax organization; no person or reviewer is named. `citation` lists the
 * sources the visible reference list shows. Both dates are published as
 * date-times through {@link articleDateTime}.
 *
 * @param input - the guide resolved for one locale.
 * @returns the schema.org `Article` node.
 */
export const articleLd = (input: ArticleLdInput): JsonLdNode => ({
  '@type': 'Article',
  headline: input.headline,
  description: input.description,
  url: input.url,
  mainEntityOfPage: input.url,
  inLanguage: input.inLanguage,
  ...(input.datePublished === null ? {} : { datePublished: articleDateTime(input.datePublished) }),
  dateModified: articleDateTime(input.dateModified),
  author: { '@id': ORGANIZATION_ID },
  publisher: { '@id': ORGANIZATION_ID },
  citation: input.citations.map(({ citation, url }) => ({
    '@type': 'CreativeWork',
    name: citation,
    url
  }))
})

/**
 * Builds the `CollectionPage` node of the guides hub, listing the visible items.
 *
 * @param name - the hub title.
 * @param url - the hub URL.
 * @param items - the guides listed on the page, in order.
 * @returns the schema.org `CollectionPage` node.
 */
export const collectionPageLd = (
  name: string,
  url: string,
  items: { name: string; url: string }[]
): JsonLdNode => ({
  '@type': 'CollectionPage',
  name,
  url,
  mainEntity: {
    '@type': 'ItemList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      url: item.url
    }))
  }
})

/**
 * Wraps the page's nodes in one `@graph` document sharing a single `@context`.
 *
 * @param nodes - the nodes to publish, in any order.
 * @returns the complete JSON-LD document for one `<script>` tag.
 */
export const jsonLdGraph = (nodes: JsonLdNode[]): JsonLdNode => ({
  '@context': 'https://schema.org',
  '@graph': nodes
})

/**
 * Serializes a JSON-LD document for `dangerouslySetInnerHTML`. Escapes `<` as
 * `\u003c` (the Next.js recommendation) so a `</script>` inside any string —
 * a FAQ answer, a feature name — cannot terminate the tag early.
 *
 * @param document - the JSON-LD document to serialize.
 * @returns the JSON text, safe to place inside a `<script>` element.
 */
export const serializeJsonLd = (document: JsonLdNode): string =>
  JSON.stringify(document).replace(/</g, '\\u003c')
