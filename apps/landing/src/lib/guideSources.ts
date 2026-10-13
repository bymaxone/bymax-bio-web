/**
 * @file Typed bibliography of the guides. One entry per source a guide cites:
 * the citation text, the URL a reader can open and the locales whose version
 * of a guide cites it (a guide cites a different regulator or label per
 * language). Guides reference entries by id in the guide registry; the reference list
 * under each article and the JSON-LD `citation` are rendered from here, so a
 * source is written once. The entries live in three files by kind of source.
 * Layer: lib (pure data).
 */

import { LAW_AND_PLATFORM_SOURCES } from '@/lib/guideSourcesLaw'
import { OFFICIAL_SOURCES } from '@/lib/guideSourcesOfficial'
import { RESEARCH_SOURCES } from '@/lib/guideSourcesResearch'

export type { GuideSource } from '@/lib/guideSourceTypes'

/** Every source the guides cite, keyed by a stable id. */
export const GUIDE_SOURCES = {
  ...OFFICIAL_SOURCES,
  ...LAW_AND_PLATFORM_SOURCES,
  ...RESEARCH_SOURCES
} as const

/** Id of one bibliography entry. */
export type GuideSourceId = keyof typeof GUIDE_SOURCES
