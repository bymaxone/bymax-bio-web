/**
 * @file Shape of one bibliography entry, shared by the files that hold the
 * bibliography. Layer: lib (types).
 */

import type { Locale } from '@/lib/seo'

/** One bibliographic source. */
export interface GuideSource {
  /** Full citation as printed in the reference list. */
  readonly citation: string
  /** Absolute https URL of the source. */
  readonly url: string
  /** Locales whose version of a guide cites it; a guide cites a different regulator or label per language. */
  readonly locales: readonly Locale[]
}
