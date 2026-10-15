/**
 * @file `/guides/<slug>`, one guide: static params for the published guides,
 * metadata, Article and BreadcrumbList JSON-LD and the article itself.
 * Layer: route (Server Component).
 */

import { notFound } from 'next/navigation'

import type { Metadata } from 'next'
import { getTranslations, setRequestLocale } from 'next-intl/server'

import { GuideArticle } from '@/components/guides/GuideArticle'
import { Footer } from '@/components/sections/Footer'
import { routing } from '@/i18n/routing'
import { parseGuideContent } from '@/lib/guideContent'
import { citedSources, findPublishedGuide, publishedGuides } from '@/lib/guides'
import { GUIDE_SOURCES } from '@/lib/guideSources'
import { articleLd, breadcrumbLd, jsonLdGraph, organizationLd, serializeJsonLd } from '@/lib/jsonLd'
import { buildPageMetadata, guideUrl, guidesHubUrl, localeUrl } from '@/lib/seo'
import type { Locale } from '@/lib/seo'

/*
 * `dynamicParams` stays at its default on purpose. An unknown slug has to reach
 * the page, whose `notFound()` renders the localized `not-found.tsx`: with
 * `dynamicParams = false`, the Cloudflare adapter answers it with Next's
 * generic English 404 instead.
 */

/**
 * Pre-renders one page per published guide and locale.
 *
 * @returns the `{ locale, slug }` pairs of every published guide.
 */
export function generateStaticParams() {
  return routing.locales.flatMap(locale =>
    publishedGuides().map(guide => ({ locale, slug: guide.slug }))
  )
}

/**
 * Per-guide metadata read from the catalog: own title, description, canonical
 * and reciprocal hreflang.
 *
 * @param props.params - resolved route params.
 * @returns the localized metadata of the guide, or an empty object for a 404.
 */
export async function generateMetadata({
  params
}: {
  params: Promise<{ locale: string; slug: string }>
}): Promise<Metadata> {
  const { locale, slug } = await params
  const guide = findPublishedGuide(slug)
  if (guide === undefined) return {}
  const t = await getTranslations({ locale, namespace: 'guides' })
  const content = parseGuideContent(t.raw(`items.${slug}`), guide)
  return buildPageMetadata(
    locale as Locale,
    loc => guideUrl(loc, slug),
    content.metaTitle,
    content.metaDescription
  )
}

/**
 * `/guides/<slug>` — one guide. An unknown or unpublished slug is a real 404.
 *
 * @param props.params - resolved route params.
 * @returns the article page.
 */
export default async function GuidePage({
  params
}: {
  params: Promise<{ locale: string; slug: string }>
}) {
  const { locale, slug } = await params
  setRequestLocale(locale)
  const guide = findPublishedGuide(slug)
  if (guide === undefined) notFound()

  const t = await getTranslations({ locale, namespace: 'guides' })
  const content = parseGuideContent(t.raw(`items.${slug}`), guide)
  const relatedText = Object.fromEntries(
    guide.related.map(related => [
      related,
      { title: t(`items.${related}.title`), description: t(`items.${related}.metaDescription`) }
    ])
  )
  const l = locale as Locale
  const structuredData = serializeJsonLd(
    jsonLdGraph([
      organizationLd(),
      breadcrumbLd([
        { name: t('ui.breadcrumbHome'), url: localeUrl(l) },
        { name: t('ui.breadcrumbGuides'), url: guidesHubUrl(l) },
        { name: content.title, url: guideUrl(l, slug) }
      ]),
      articleLd({
        headline: content.title,
        description: content.metaDescription,
        url: guideUrl(l, slug),
        inLanguage: locale,
        datePublished: guide.publishedOn,
        dateModified: guide.reviewedOn,
        citations: citedSources(guide, l).map(id => GUIDE_SOURCES[id])
      })
    ])
  )

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: structuredData }} />
      <GuideArticle locale={l} guide={guide} content={content} relatedText={relatedText} />
      <Footer onHome={false} />
    </>
  )
}
