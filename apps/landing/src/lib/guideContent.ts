/**
 * @file Runtime guard for one guide's prose, read from the catalogs with
 * `t.raw()` (which next-intl types as `any`). It checks the shape against the
 * registry — one catalog section per registered section, a screen caption and
 * alt text exactly where the registry names a screen — and throws naming the
 * key, so a malformed or out-of-step guide fails the build instead of
 * rendering an empty section. Layer: lib (pure).
 */

import type { Guide } from '@/lib/guides'

/** One section's prose as stored in the catalogs. */
export interface GuideSectionContent {
  heading: string
  paragraphs: string[]
  steps?: string[]
  screenAlt?: string
  screenCaption?: string
}

/** One guide's prose as stored in the catalogs. */
export interface GuideContent {
  title: string
  metaTitle: string
  metaDescription: string
  summary: string[]
  sections: GuideSectionContent[]
  faq: { q: string; a: string }[]
}

/** Longest meta description search engines show without cutting. */
export const META_DESCRIPTION_MAX = 160

/** Longest meta title search engines show without cutting. */
export const META_TITLE_MAX = 60

/** The only inline tag guide prose may carry; anything else would render as text. */
const ALLOWED_TAG = /<\/?strong>/g

/**
 * Narrows a value to a non-empty string.
 *
 * @param value - the value read from the catalog.
 * @param key - the catalog path, used in the error message.
 * @returns the string.
 * @throws {Error} when the value is not a non-empty string.
 */
function text(value: unknown, key: string): string {
  if (typeof value !== 'string' || value.trim() === '') {
    throw new Error(`${key}: expected a non-empty string`)
  }
  if (/[<>]/.test(value.replace(ALLOWED_TAG, ''))) {
    throw new Error(`${key}: only <strong> markup is allowed`)
  }
  return value
}

/**
 * Narrows a value to a non-empty array of non-empty strings.
 *
 * @param value - the value read from the catalog.
 * @param key - the catalog path, used in the error message.
 * @returns the strings.
 * @throws {Error} when the value is not a non-empty array of strings.
 */
function texts(value: unknown, key: string): string[] {
  if (!Array.isArray(value) || value.length === 0) {
    throw new Error(`${key}: expected a non-empty list`)
  }
  return value.map((item, i) => text(item, `${key}[${i}]`))
}

/**
 * Validates one section against its registry entry.
 *
 * @param raw - the catalog section.
 * @param withScreen - whether the registry gives the section a screen.
 * @param key - the catalog path of the section.
 * @returns the typed section.
 * @throws {Error} on a missing field or an alt/caption that disagrees with the screen.
 */
function section(raw: unknown, withScreen: boolean, key: string): GuideSectionContent {
  const s = (raw ?? {}) as Record<string, unknown>
  const hasScreen = s.screenAlt !== undefined || s.screenCaption !== undefined
  if (hasScreen !== withScreen) {
    throw new Error(
      `${key}: screenAlt/screenCaption must be present exactly when the registry has a screen`
    )
  }
  return {
    heading: text(s.heading, `${key}.heading`),
    paragraphs: texts(s.paragraphs, `${key}.paragraphs`),
    ...(s.steps === undefined ? {} : { steps: texts(s.steps, `${key}.steps`) }),
    ...(withScreen
      ? {
          screenAlt: text(s.screenAlt, `${key}.screenAlt`),
          screenCaption: text(s.screenCaption, `${key}.screenCaption`)
        }
      : {})
  }
}

/**
 * Validates a guide's catalog entry against the registry.
 *
 * @param raw - the value returned by `t.raw('items.<slug>')`.
 * @param guide - the registry entry the catalog entry must match.
 * @returns the typed content.
 * @throws {Error} naming the first key that is missing, malformed or out of step.
 */
export function parseGuideContent(raw: unknown, guide: Guide): GuideContent {
  const key = `guides.items.${guide.slug}`
  const g = (raw ?? {}) as Record<string, unknown>
  const title = text(g.title, `${key}.title`)
  const metaTitle = text(g.metaTitle, `${key}.metaTitle`)
  const metaDescription = text(g.metaDescription, `${key}.metaDescription`)
  if (metaTitle.length > META_TITLE_MAX)
    throw new Error(`${key}.metaTitle: over ${META_TITLE_MAX} characters`)
  if (metaDescription.length > META_DESCRIPTION_MAX) {
    throw new Error(`${key}.metaDescription: over ${META_DESCRIPTION_MAX} characters`)
  }
  const sections = Array.isArray(g.sections) ? g.sections : []
  if (sections.length !== guide.sections.length) {
    throw new Error(
      `${key}.sections: ${sections.length} in the catalog, ${guide.sections.length} in the registry`
    )
  }
  const faq = g.faq
  if (!Array.isArray(faq) || faq.length === 0)
    throw new Error(`${key}.faq: expected a non-empty list`)
  return {
    title,
    metaTitle,
    metaDescription,
    summary: texts(g.summary, `${key}.summary`),
    sections: sections.map((s, i) =>
      section(s, guide.sections[i]!.screen !== null, `${key}.sections[${i}]`)
    ),
    faq: faq.map((item, i) => {
      const f = (item ?? {}) as Record<string, unknown>
      return { q: text(f.q, `${key}.faq[${i}].q`), a: text(f.a, `${key}.faq[${i}].a`) }
    })
  }
}
