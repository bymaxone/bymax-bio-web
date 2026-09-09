/**
 * @file `Accept-Language` negotiation.
 *
 * The site serves three languages and the mobile app links to legal pages
 * without one, so those requests have to pick a translation from the header.
 * RFC 9110 gives that header two rules a fixed list of patterns cannot express:
 * entries are ranked by their `q` weight rather than by the order they appear,
 * and `q=0` means the visitor explicitly refuses that language. Both are
 * honoured here.
 *
 * Layer: lib (pure).
 */

/** The weight an entry carries when it omits `;q=`, per RFC 9110. */
const DEFAULT_QUALITY = 1

/** Below this the entry is a refusal, not a preference. */
const REFUSED = 0

/** One parsed `Accept-Language` entry. */
interface LanguageRange {
  /** Primary subtag, lower-cased: `pt` from `pt-BR`. */
  language: string
  /** Quality weight from 0 to 1. */
  quality: number
}

/**
 * Reads one `Accept-Language` entry, e.g. `pt-BR;q=0.8`.
 *
 * @param part - a single comma-separated entry, with or without a weight.
 * @returns the parsed range, or `undefined` when the entry is malformed.
 */
function parseRange(part: string): LanguageRange | undefined {
  const [tag, ...parameters] = part.trim().split(';')
  const language = tag?.trim().toLowerCase().split('-')[0]

  if (!language) return undefined

  // A `q` that is present but unreadable is treated as absent, which is what
  // the specification's "ignore what you cannot parse" leaves us with.
  const weight = parameters
    .map(parameter => /^\s*q\s*=\s*([0-9.]+)\s*$/i.exec(parameter)?.[1])
    .find(value => value !== undefined)
  const quality = weight === undefined ? DEFAULT_QUALITY : Number.parseFloat(weight)

  return { language, quality: Number.isNaN(quality) ? DEFAULT_QUALITY : quality }
}

/**
 * Picks the best served language for an `Accept-Language` header.
 *
 * Entries are ranked by weight, ties keep the order the visitor wrote them in,
 * and anything at `q=0` is refused outright rather than ranked last: the
 * visitor said they do not accept it, so no path here may return it — not the
 * wildcard, and not the final fallback.
 *
 * Matching is on the primary subtag alone, because the site serves one page per
 * language family: `en-US` and `en-GB` both get the English page, and `pt-PT`
 * gets the Brazilian one, which is far closer to that reader than the default.
 *
 * Two deliberate departures from a literal reading of RFC 9110 §12.5.4, both
 * because the site's pages are families rather than regional variants:
 *
 * - A language the header never mentions is treated as available, not as
 *   refused. Strictly, `pt-BR;q=0` accepts nothing at all; here it refuses
 *   Portuguese and leaves English and Spanish standing, which is the only
 *   reading that still serves the visitor a page they did not object to.
 * - A refusal binds the whole family, so `en-US;q=1, en;q=0` resolves to the
 *   fallback rather than to English. The longest-match rule would accept
 *   `en-US`, but the page on offer is tagged `en` — the very range the header
 *   refuses — and no real client sends this shape.
 *
 * Both are pinned by tests, so a future change of mind has to be deliberate.
 *
 * @param header - the raw `Accept-Language` value; may be null or empty.
 * @param served - the languages available, as primary subtags.
 * @param fallback - returned when the header names none of them.
 * @returns the chosen entry of `served`, or `fallback`.
 */
export function pickLanguage<T extends string>(
  header: string | null | undefined,
  served: readonly T[],
  fallback: T
): T {
  if (!header) return fallback

  const ranges = header
    .split(',')
    .map(parseRange)
    .filter((range): range is LanguageRange => range !== undefined)

  const refused = new Set(
    ranges.filter(range => range.quality <= REFUSED).map(range => range.language)
  )

  /**
   * The answer when the header names no served language it accepts: the
   * default if it survived the refusals, otherwise the first served language
   * that did. If every one of them was refused there is nothing acceptable
   * left, and a redirect still has to resolve, so the default answers.
   */
  const bestRemaining = (): T =>
    [fallback, ...served].find(candidate => !refused.has(candidate)) ?? fallback

  // A language refused anywhere in the header stays refused, even if another
  // entry also accepts it: a contradictory header is safer read as a refusal.
  // Sort is stable in every runtime this targets, so equal weights keep the
  // visitor's own order — which is the tie-break the header intends.
  const ranked = ranges
    .filter(range => range.quality > REFUSED && !refused.has(range.language))
    .sort((a, b) => b.quality - a.quality)

  for (const { language } of ranked) {
    // `*` accepts everything the header did not name, so it may not hand back
    // a language named at `q=0`.
    if (language === '*') return bestRemaining()

    const match = served.find(candidate => candidate === language)
    if (match !== undefined) return match
  }

  return bestRemaining()
}
