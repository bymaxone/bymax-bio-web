/**
 * @file The catalog subset sent to the browser. The guides' prose lives under
 * `guides.items` and is read only by server components, so shipping it inside
 * every page's client payload would put unpublished drafts in the HTML of the
 * home and legal pages and multiply their weight. Layer: lib (pure).
 */

import type { AbstractIntlMessages } from 'next-intl'

/**
 * Returns the catalog without the guides' prose.
 *
 * @param messages - the full catalog for one locale.
 * @returns a copy whose `guides` namespace has no `items`; the input is untouched.
 */
export function withoutGuideProse(messages: AbstractIntlMessages): AbstractIntlMessages {
  const { guides, ...rest } = messages
  if (typeof guides !== 'object') return messages
  const { items: _items, ...guideChrome } = guides
  return { ...rest, guides: guideChrome }
}
