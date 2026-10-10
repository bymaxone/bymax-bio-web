/**
 * @file `/guides`, the hub: metadata, the CollectionPage JSON-LD and the guides
 * grouped by the need a visitor arrives with. Layer: route (Server Component).
 */

import { notFound } from 'next/navigation'

import type { Metadata } from 'next'
import { useTranslations } from 'next-intl'
import { getTranslations, setRequestLocale } from 'next-intl/server'

import { GuideCard } from '@/components/guides/GuideCard'
import { Footer } from '@/components/sections/Footer'
import { Eyebrow } from '@/components/ui/Eyebrow'
import { publishedGuides, publishedGuidesByGroup, type GuideGroup } from '@/lib/guides'
import type { Guide } from '@/lib/guides'
import { collectionPageLd, jsonLdGraph, organizationLd, serializeJsonLd } from '@/lib/jsonLd'
import { buildPageMetadata, guideUrl, guidesHubUrl } from '@/lib/seo'
import type { Locale } from '@/lib/seo'

/**
 * Per-locale hub metadata: own title, description, canonical, hreflang and
 * social cards.
 *
 * @param props.params - resolved route params carrying the `[locale]` segment.
 * @returns the localized metadata of the guides hub.
 */
export async function generateMetadata({
  params
}: {
  params: Promise<{ locale: string }>
}): Promise<Metadata> {
  const { locale } = await params
  const t = await getTranslations({ locale, namespace: 'guides.hub' })
  return buildPageMetadata(locale as Locale, guidesHubUrl, t('metaTitle'), t('metaDescription'))
}

/**
 * One hub group: its title, description and the cards of its published guides.
 * The section id is the anchor the footer links to.
 *
 * @param props.group - the hub group.
 * @param props.guides - the group's published guides.
 * @returns the group section.
 */
function HubGroup({ group, guides }: { group: GuideGroup; guides: readonly Guide[] }) {
  const t = useTranslations('guides')
  return (
    <section aria-labelledby={`group-${group}`} className="mb-10 scroll-mt-24">
      <h2
        id={`group-${group}`}
        className="mb-1 font-display text-[26px] leading-tight text-ink-strong"
      >
        {t(`hub.groups.${group}.title`)}
      </h2>
      <p className="mb-4 text-sm text-mute">{t(`hub.groups.${group}.description`)}</p>
      <ul className="grid grid-cols-2 gap-4 max-[768px]:grid-cols-1">
        {guides.map(guide => (
          <li key={guide.slug}>
            <GuideCard
              slug={guide.slug}
              title={t(`items.${guide.slug}.title`)}
              description={t(`items.${guide.slug}.metaDescription`)}
              action={t('hub.read')}
            />
          </li>
        ))}
      </ul>
    </section>
  )
}

/**
 * `/guides` — the hub, grouped by the need a visitor arrives with. With no
 * published guide the route is a real 404, so an empty hub is never indexed.
 *
 * @param props.params - resolved route params carrying the `[locale]` segment.
 * @returns the hub page.
 */
export default async function GuidesHubPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params
  setRequestLocale(locale)
  if (publishedGuides().length === 0) notFound()

  const t = await getTranslations({ locale, namespace: 'guides' })
  const groups = publishedGuidesByGroup()
  const structuredData = serializeJsonLd(
    jsonLdGraph([
      organizationLd(),
      collectionPageLd(
        t('hub.title'),
        guidesHubUrl(locale as Locale),
        groups.flatMap(({ guides }) =>
          guides.map(guide => ({
            name: t(`items.${guide.slug}.title`),
            url: guideUrl(locale as Locale, guide.slug)
          }))
        )
      )
    ])
  )

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: structuredData }} />
      <main id="main" className="mx-auto w-full max-w-190 px-4 pt-24 pb-16">
        <header className="mb-10">
          <Eyebrow className="mb-4 block">{t('hub.eyebrow')}</Eyebrow>
          <h1 className="mb-4 text-balance font-display text-[clamp(38px,7vw,60px)] font-normal leading-[1.05] tracking-[-0.03em] text-ink-strong">
            {t('hub.title')}
          </h1>
          <p className="text-[17px] leading-[1.65] text-body">{t('hub.lead')}</p>
        </header>
        {groups.map(({ group, guides }) => (
          <HubGroup key={group} group={group} guides={guides} />
        ))}
      </main>
      <Footer onHome={false} />
    </>
  )
}
