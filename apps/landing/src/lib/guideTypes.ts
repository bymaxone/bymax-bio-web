/**
 * @file Types of the guides registry: hub groups, sections and one entry.
 * Layer: lib (types).
 */

import type { GuideSourceId } from '@/lib/guideSources'

/** Hub groups, by the need a visitor arrives with, in display order. */
export const GUIDE_GROUPS = ['register', 'appointment', 'privacy'] as const

/** One hub group. */
export type GuideGroup = (typeof GUIDE_GROUPS)[number]

/** One section of a guide: its anchor, optional screen and the sources it rests on. */
export interface GuideSection {
  /** Stable kebab-case anchor, the same in every locale. */
  readonly anchor: string
  /** Screen id from `docs/guides/telas.md`, or null for a text-only section. */
  readonly screen: string | null
  /** Sources cited by this section. */
  readonly sources: readonly GuideSourceId[]
}

/** Registry entry of one guide. */
export interface Guide {
  /** URL segment, identical in every locale. */
  readonly slug: string
  /** Hub group the guide is listed under. */
  readonly group: GuideGroup
  /** Publication wave from the guides plan. */
  readonly wave: 1 | 2 | 3
  /** Sections in reading order; catalogs hold one entry per section, same order. */
  readonly sections: readonly GuideSection[]
  /** Slugs of related guides shown at the end of the article. */
  readonly related: readonly string[]
  /** True when the prose names a registered brand, which adds the trademark footnote. */
  readonly mentionsBrands: boolean
  /** ISO date the facts and sources were last checked, never the build date. */
  readonly reviewedOn: string
  /** ISO date the guide went live, null while it is a draft; never the build date. */
  readonly publishedOn: string | null
  /** True only when the three locales, the screens and the sources are ready. */
  readonly published: boolean
}
