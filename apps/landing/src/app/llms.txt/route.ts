/**
 * @file `/llms.txt` route handler. Renders the llmstxt.org summary from the
 * English catalog and the SEO constants at build time, so the file and the page
 * always describe the same product. Prerendered as a static file: the locale
 * middleware skips dotted paths, and the OpenNext adapter serves it as an asset
 * like `robots.txt`.
 */

import { getTranslations } from 'next-intl/server'

import { parseLocaleNames } from '@/lib/catalogGuards'
import { publishedGuides } from '@/lib/guides'
import { parseFaqItems, parseStringList } from '@/lib/jsonLd'
import { buildLlmsTxt, FILE_LOCALE } from '@/lib/llmsTxt'
import { LOCALE_META } from '@/lib/seo'

/** Prerender once at build; the content only changes with the catalogs. */
export const dynamic = 'force-static'

/**
 * Serves the llms.txt document, reading every string from the English catalog
 * the same way the page does, so both always describe the same product.
 *
 * @returns a `text/plain` response with the generated file.
 */
export async function GET(): Promise<Response> {
  const [nav, pricing, faq, legal, guidesCatalog] = await Promise.all([
    getTranslations({ locale: FILE_LOCALE, namespace: 'nav' }),
    getTranslations({ locale: FILE_LOCALE, namespace: 'pricing' }),
    getTranslations({ locale: FILE_LOCALE, namespace: 'faq' }),
    getTranslations({ locale: FILE_LOCALE, namespace: 'legal' }),
    getTranslations({ locale: FILE_LOCALE, namespace: 'guides' })
  ])

  const body = buildLlmsTxt({
    definition: LOCALE_META[FILE_LOCALE].definition,
    features: parseStringList(pricing.raw('freeFeatures'), 'pricing.freeFeatures'),
    faq: parseFaqItems(faq.raw('items')),
    localeNames: parseLocaleNames(nav.raw('localeNames')),
    legalTitles: {
      privacidade: legal('privacy.title'),
      termos: legal('terms.title'),
      'aviso-medico': legal('disclaimer.title'),
      // The page's own title is a question; the link reads better as its name.
      suporte: legal('footer.links.support')
    },
    guidesTitle: guidesCatalog('hub.title'),
    guides: publishedGuides().map(guide => ({
      slug: guide.slug,
      title: guidesCatalog(`items.${guide.slug}.title`)
    }))
  })

  return new Response(body, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' }
  })
}
