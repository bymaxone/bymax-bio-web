/**
 * @file Builder for `/llms.txt`, the llmstxt.org summary an LLM agent reads
 * before (or instead of) the HTML. Generated from the same catalogs the page
 * renders, so the two cannot disagree, and written in English, the file's
 * lingua franca, with links to every locale. Layer: lib (pure).
 */

import { routing } from '@/i18n/routing'
import type { FaqItem } from '@/lib/jsonLd'
import {
  guideUrl,
  guidesHubUrl,
  LEGAL_SLUGS,
  legalUrl,
  localeUrl,
  PUBLISHER_NAME,
  PUBLISHER_URL,
  SITE_NAME
} from '@/lib/seo'
import type { LegalSlug, Locale } from '@/lib/seo'

/** The file is written in English, so its legal links point at the English pages. */
export const FILE_LOCALE: Locale = 'en'

/** The inputs the file is built from, all read from catalogs by the caller. */
export interface LlmsTxtInput {
  /** The canonical one-sentence definition of the product, in English. */
  definition: string
  /** The English feature bullets from the pricing card. */
  features: string[]
  /** The English FAQ items, in page order. */
  faq: FaqItem[]
  /** Human-readable locale names, keyed by locale, for the link list. */
  localeNames: Record<Locale, string>
  /** English legal page titles, keyed by route segment. */
  legalTitles: Record<LegalSlug, string>
  /** The published guides' English titles, in display order; empty hides the section. */
  guides?: { slug: string; title: string }[]
  /** English title of the guides hub, used when `guides` is not empty. */
  guidesTitle?: string
}

/**
 * The Guides link list, or nothing while no guide is published, so the file
 * never links to a 404.
 *
 * @param input - catalog-sourced content, see {@link LlmsTxtInput}.
 * @returns the section's lines, empty when there is nothing to list.
 */
function guidesSection(input: LlmsTxtInput): string[] {
  if (input.guides === undefined || input.guides.length === 0) return []
  return [
    '## Guides',
    '',
    `- [${input.guidesTitle ?? 'Guides'}](${guidesHubUrl(FILE_LOCALE)})`,
    ...input.guides.map(guide => `- [${guide.title}](${guideUrl(FILE_LOCALE, guide.slug)})`),
    ''
  ]
}

/**
 * Renders the llms.txt document. Follows the spec's shape: H1, blockquote
 * summary, prose sections, then H2 link lists with `[name](url): description`.
 *
 * @param input - catalog-sourced content, see {@link LlmsTxtInput}.
 * @returns the complete file body.
 */
export function buildLlmsTxt(input: LlmsTxtInput): string {
  const faq = input.faq.map(({ q, a }) => `**Q: ${q}**\nA: ${a}`).join('\n\n')
  const features = input.features.map(feature => `- ${feature}`).join('\n')
  const homes = routing.locales
    .map(
      locale => `- [Home (${input.localeNames[locale as Locale]})](${localeUrl(locale as Locale)})`
    )
    .join('\n')
  const legal = LEGAL_SLUGS.map(
    slug => `- [${input.legalTitles[slug]}](${legalUrl(FILE_LOCALE, slug)})`
  ).join('\n')

  const guides = guidesSection(input)

  return [
    `# ${SITE_NAME}`,
    '',
    `> ${input.definition}`,
    '',
    '## What it is',
    '',
    `${SITE_NAME} is a mobile app for iOS and Android. There is no account or login: health records are stored on the device and the app works offline; exports the user shares, usage data and crash reports (on by default, can be turned off; off until turned on in the European Union, Norway, Iceland, Liechtenstein and the United Kingdom), RevenueCat (when active; the current version does not connect to it) and the update check use the network. It logs, it does not prescribe — nothing in it is medical advice.`,
    '',
    '## Features',
    '',
    features,
    '',
    '## FAQ',
    '',
    faq,
    '',
    ...guides,
    '## Publisher',
    '',
    `- [${PUBLISHER_NAME}](${PUBLISHER_URL})`,
    '',
    '## Pages',
    '',
    homes,
    legal,
    ''
  ].join('\n')
}
