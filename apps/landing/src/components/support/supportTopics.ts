/**
 * @file The support page's question set, shared by its index and its sections.
 *
 * Layer: UI configuration. Each id is both the catalog key under
 * `legal.support.topics` and the fragment the index links to, so the two can
 * only drift by renaming one of them, which the catalog parity check and the
 * missing-message error both report.
 */

/** The answered questions, in reading order. */
export const SUPPORT_TOPICS = [
  'records',
  'export',
  'erase',
  'telemetry',
  'privacy',
  'medical'
] as const

/** One answered question's id. */
export type SupportTopic = (typeof SUPPORT_TOPICS)[number]

/** Fragment of the contact panel, the page's close. */
export const CONTACT_ANCHOR = 'contact'
