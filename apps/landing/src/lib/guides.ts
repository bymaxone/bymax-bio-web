/**
 * @file Typed registry of the guides section. Structure lives here (slugs,
 * order, hub group, section anchors and screens, cited sources, related
 * guides, review date, publication flag); every word a visitor reads lives in
 * the three message catalogs under `guides`. A guide is shown in navigation,
 * the hub, the sitemap and `llms.txt` only when `published` is true, so a
 * draft never leaks. Layer: lib (pure data and lookups).
 */

import { MEDICATION_GUIDES } from '@/lib/guidesMedications'
import { GUIDE_SOURCES, type GuideSourceId } from '@/lib/guideSources'
import { REPORT_AND_PRIVACY_GUIDES } from '@/lib/guidesReportAndPrivacy'
import { TRACKING_GUIDES } from '@/lib/guidesTracking'
import { GUIDE_GROUPS, type Guide, type GuideGroup } from '@/lib/guideTypes'
import type { Locale } from '@/lib/seo'

export { GUIDE_GROUPS } from '@/lib/guideTypes'
export type { Guide, GuideGroup, GuideSection } from '@/lib/guideTypes'

/**
 * Every guide. The order is the order each hub group lists its guides in.
 */
export const GUIDES: readonly Guide[] = [
  ...MEDICATION_GUIDES,
  ...TRACKING_GUIDES,
  ...REPORT_AND_PRIVACY_GUIDES
]

/**
 * The guides a visitor may see: navigation, hub, sitemap and `llms.txt` all
 * read this list, never {@link GUIDES}, so an unpublished guide cannot leak.
 *
 * @param guides - the registry to filter; defaults to {@link GUIDES}.
 * @returns the published guides, in display order.
 */
export const publishedGuides = (guides: readonly Guide[] = GUIDES): readonly Guide[] =>
  guides.filter(guide => guide.published)

/**
 * Looks up a published guide by its URL segment. An unknown or unpublished
 * slug yields `undefined`, which the route turns into a real 404.
 *
 * @param slug - the `[slug]` route segment.
 * @param guides - the registry to search; defaults to {@link GUIDES}.
 * @returns the guide, or `undefined` when no published guide has that slug.
 */
export const findPublishedGuide = (
  slug: string,
  guides: readonly Guide[] = GUIDES
): Guide | undefined => publishedGuides(guides).find(guide => guide.slug === slug)

/**
 * Groups the published guides for the hub, in {@link GUIDE_GROUPS} order,
 * dropping groups that have nothing published yet.
 *
 * @param guides - the registry to group; defaults to {@link GUIDES}.
 * @returns each non-empty group with its published guides.
 */
export const publishedGuidesByGroup = (
  guides: readonly Guide[] = GUIDES
): { group: GuideGroup; guides: readonly Guide[] }[] =>
  GUIDE_GROUPS.map(group => ({
    group,
    guides: publishedGuides(guides).filter(guide => guide.group === group)
  })).filter(entry => entry.guides.length > 0)

/**
 * The related guides of one guide that are themselves published, so an article
 * never links to a guide that returns 404.
 *
 * @param guide - the guide whose related list is resolved.
 * @param guides - the registry to resolve against; defaults to {@link GUIDES}.
 * @returns the published related guides, in the guide's own order.
 */
export const relatedPublishedGuides = (
  guide: Guide,
  guides: readonly Guide[] = GUIDES
): readonly Guide[] =>
  guide.related.flatMap(slug => publishedGuides(guides).filter(other => other.slug === slug))

/**
 * The sources a guide cites for one locale, in first-cited order, without
 * repeats. A source whose locales exclude the page's is skipped: each language
 * cites its own regulator, label or guideline.
 *
 * @param guide - the registry entry.
 * @param locale - the page locale.
 * @returns the cited source ids.
 */
export const citedSources = (guide: Guide, locale: Locale): GuideSourceId[] =>
  [...new Set(guide.sections.flatMap(section => section.sources))].filter(id =>
    (GUIDE_SOURCES[id].locales as readonly string[]).includes(locale)
  )

/**
 * Formats an ISO calendar date the way the reader's language writes it. The
 * date is read as UTC so the day never shifts with the server's time zone.
 *
 * @param isoDate - a `YYYY-MM-DD` date, such as {@link Guide.reviewedOn}.
 * @param locale - the page locale.
 * @returns the long date, e.g. "10 de outubro de 2026" or "October 10, 2026".
 */
export const formatGuideDate = (isoDate: string, locale: Locale): string =>
  new Intl.DateTimeFormat(locale, { dateStyle: 'long', timeZone: 'UTC' }).format(
    new Date(`${isoDate}T00:00:00Z`)
  )
