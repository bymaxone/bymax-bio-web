/**
 * @file The article reading layout of one guide: breadcrumb, header, direct
 * answer, anchor index, sections with their screen, FAQ, download call to
 * action, references, related guides and the medical and trademark notes.
 * Each block is its own component so the page reads top to bottom as the
 * visitor does. Layer: component (Server Component).
 */

import { useTranslations } from 'next-intl'

import { GuideCard } from '@/components/guides/GuideCard'
import { Inline } from '@/components/guides/Inline'
import { Link } from '@/components/ui/AppLink'
import { Button } from '@/components/ui/Button'
import { Eyebrow } from '@/components/ui/Eyebrow'
import { PhoneFrame } from '@/components/ui/PhoneFrame'
import type { GuideContent, GuideSectionContent } from '@/lib/guideContent'
import {
  citedSources,
  formatGuideDate,
  relatedPublishedGuides,
  type Guide,
  type GuideSection
} from '@/lib/guides'
import { GUIDE_SOURCES } from '@/lib/guideSources'
import { guideScreenAsset } from '@/lib/screens'
import type { Locale } from '@/lib/seo'

type GuideArticleProps = {
  locale: Locale
  guide: Guide
  content: GuideContent
  /** Title and description of each related guide, by slug, from the catalog. */
  relatedText: Record<string, { title: string; description: string }>
}

/** Heading style shared by the article's second-level headings. */
const H2_CLASS = 'font-display text-2xl text-ink-strong'

/**
 * Breadcrumb back to the home page and the guides hub.
 *
 * @returns the breadcrumb navigation.
 */
function Breadcrumb() {
  const t = useTranslations('guides.ui')
  return (
    <nav aria-label={t('breadcrumbGuides')} className="mb-6 text-sm text-mute">
      <Link href="/" className="hover:text-ink">
        {t('breadcrumbHome')}
      </Link>
      <span aria-hidden="true"> / </span>
      <Link href="/guides" className="hover:text-ink">
        {t('breadcrumbGuides')}
      </Link>
    </nav>
  )
}

/**
 * Eyebrow, title and byline with the review date in the page language.
 *
 * @param props.title - the guide title.
 * @param props.reviewedOn - ISO date the facts were last checked.
 * @param props.locale - the page locale.
 * @returns the article header.
 */
function ArticleHeader({
  title,
  reviewedOn,
  locale
}: {
  title: string
  reviewedOn: string
  locale: Locale
}) {
  const t = useTranslations('guides.ui')
  return (
    <header className="mb-8">
      <Eyebrow className="mb-4 block">{t('breadcrumbGuides')}</Eyebrow>
      <h1 className="mb-4 text-balance font-display text-[clamp(34px,6vw,54px)] font-normal leading-[1.08] tracking-[-0.02em] text-ink-strong">
        {title}
      </h1>
      <p className="font-mono text-[12.5px] text-mute">
        {t('byline')} · {t('reviewedOn')}{' '}
        <time dateTime={reviewedOn}>{formatGuideDate(reviewedOn, locale)}</time>
      </p>
    </header>
  )
}

/**
 * The direct answer, shown before anything else.
 *
 * @param props.paragraphs - the summary paragraphs.
 * @returns the summary block.
 */
function Summary({ paragraphs }: { paragraphs: string[] }) {
  return (
    <div className="mb-8 space-y-4 text-[17px] leading-[1.65] text-body [&_strong]:text-ink">
      {paragraphs.map((paragraph, index) => (
        <p key={index}>
          <Inline text={paragraph} />
        </p>
      ))}
    </div>
  )
}

/**
 * Anchor index of the sections.
 *
 * @param props.headings - the section headings, in order.
 * @param props.registered - the registry sections, in the same order.
 * @returns the table of contents.
 */
function TableOfContents({
  headings,
  registered
}: {
  headings: string[]
  registered: readonly GuideSection[]
}) {
  const t = useTranslations('guides.ui')
  return (
    <nav aria-label={t('tocLabel')} className="mb-10 rounded-md border border-hairline p-5">
      <p className="mb-2 font-mono text-[11px] uppercase tracking-[2px] text-mute">
        {t('tocLabel')}
      </p>
      <ol className="list-decimal space-y-1 pl-5 text-[15px] text-body marker:text-mute">
        {headings.map((heading, index) => (
          <li key={registered[index]!.anchor}>
            <a href={`#${registered[index]!.anchor}`} className="hover:text-ink">
              {heading}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  )
}

/**
 * One section: heading, paragraphs, optional steps and the optional screen in
 * the phone frame with its caption.
 *
 * @param props.section - the section prose from the catalog.
 * @param props.registered - the section's registry entry.
 * @param props.locale - the page locale, which picks the screen's folder.
 * @returns the section.
 */
function ArticleSection({
  section,
  registered,
  locale
}: {
  section: GuideSectionContent
  registered: GuideSection
  locale: Locale
}) {
  return (
    <section
      id={registered.anchor}
      className="mb-10 scroll-mt-24 text-[16px] leading-[1.7] text-body [&_strong]:text-ink"
    >
      <h2 className="mb-3 font-display text-[28px] leading-tight text-ink-strong">
        {section.heading}
      </h2>
      <div className="space-y-3">
        {section.paragraphs.map((paragraph, i) => (
          <p key={i}>
            <Inline text={paragraph} />
          </p>
        ))}
      </div>
      {section.steps === undefined ? null : (
        <ol className="mt-4 list-decimal space-y-2 pl-6 marker:text-primary-soft">
          {section.steps.map((step, i) => (
            <li key={i}>
              <Inline text={step} />
            </li>
          ))}
        </ol>
      )}
      {registered.screen === null ? null : (
        <figure className="mt-6 flex flex-col items-center gap-3">
          <PhoneFrame
            src={guideScreenAsset(locale, registered.screen)}
            alt={section.screenAlt ?? ''}
            className="relative w-52.5"
          />
          <figcaption className="max-w-100 text-center text-sm text-mute">
            {section.screenCaption}
          </figcaption>
        </figure>
      )}
    </section>
  )
}

/**
 * The questions and answers.
 *
 * @param props.items - the FAQ entries from the catalog.
 * @returns the FAQ section.
 */
function ArticleFaq({ items }: { items: GuideContent['faq'] }) {
  const t = useTranslations('guides.ui')
  return (
    <section className="mb-10">
      <h2 className="mb-4 font-display text-[28px] leading-tight text-ink-strong">
        {t('faqTitle')}
      </h2>
      <dl className="space-y-5">
        {items.map(item => (
          <div key={item.q}>
            <dt className="font-semibold text-ink">{item.q}</dt>
            <dd className="mt-1 text-[16px] leading-[1.65] text-body [&_strong]:text-ink">
              <Inline text={item.a} />
            </dd>
          </div>
        ))}
      </dl>
    </section>
  )
}

/**
 * The call to action that points at the footer's store badges.
 *
 * @returns the download block.
 */
function DownloadCta() {
  const t = useTranslations('guides.ui')
  return (
    <aside className="mb-10 rounded-md border border-hairline bg-surface-1 p-6">
      <h2 className="mb-2 font-display text-2xl text-ink-strong">{t('downloadTitle')}</h2>
      <p className="mb-4 text-body">{t('downloadBody')}</p>
      <Button href="#download">{t('downloadCta')}</Button>
    </aside>
  )
}

/**
 * The bibliography of the sources this locale's version cites.
 *
 * @param props.ids - the cited source ids, in first-cited order.
 * @returns the reference list, or nothing when the guide cites none.
 */
function References({ ids }: { ids: ReturnType<typeof citedSources> }) {
  const t = useTranslations('guides.ui')
  if (ids.length === 0) return null
  return (
    <section aria-labelledby="references" className="mb-10">
      <h2 id="references" className={`mb-3 ${H2_CLASS}`}>
        {t('referencesTitle')}
      </h2>
      <ol className="list-decimal space-y-2 pl-6 text-sm leading-normal text-mute">
        {ids.map(id => (
          <li key={id}>
            <a
              href={GUIDE_SOURCES[id].url}
              target="_blank"
              rel="noreferrer noopener"
              className="break-words hover:text-ink"
            >
              {GUIDE_SOURCES[id].citation}
            </a>
          </li>
        ))}
      </ol>
    </section>
  )
}

/**
 * Cards of the related guides that are themselves published.
 *
 * @param props.related - the published related guides.
 * @param props.text - title and description by slug, from the catalog.
 * @returns the related list, or nothing when none is published.
 */
function RelatedGuides({
  related,
  text
}: {
  related: readonly Guide[]
  text: GuideArticleProps['relatedText']
}) {
  const t = useTranslations('guides.ui')
  const hub = useTranslations('guides.hub')
  if (related.length === 0) return null
  return (
    <section aria-labelledby="related" className="mb-10">
      <h2 id="related" className={`mb-4 ${H2_CLASS}`}>
        {t('relatedTitle')}
      </h2>
      <ul className="grid grid-cols-2 gap-4 max-[768px]:grid-cols-1">
        {related.map(other => (
          <li key={other.slug}>
            <GuideCard
              slug={other.slug}
              title={text[other.slug]!.title}
              description={text[other.slug]!.description}
              action={hub('read')}
            />
          </li>
        ))}
      </ul>
    </section>
  )
}

/**
 * The medical note with its disclaimer link, plus the trademark footnote when
 * the prose names a registered brand.
 *
 * @param props.mentionsBrands - whether the guide names a registered brand.
 * @returns the closing notes.
 */
function ClosingNotes({ mentionsBrands }: { mentionsBrands: boolean }) {
  const t = useTranslations('guides.ui')
  return (
    <p className="border-t border-hairline pt-4 text-[13px] text-mute">
      {t('medicalNote')}{' '}
      <Link href="/aviso-medico" className="text-primary-soft hover:text-primary">
        {t('medicalLink')}
      </Link>
      {mentionsBrands ? <span className="mt-2 block">{t('brandNote')}</span> : null}
    </p>
  )
}

/**
 * The article reading layout for one guide, assembled from the blocks above.
 * Server Component.
 *
 * @param props - {@link GuideArticleProps}.
 * @returns the article body.
 */
export function GuideArticle({ locale, guide, content, relatedText }: GuideArticleProps) {
  return (
    <main id="main" className="mx-auto w-full max-w-190 px-4 pt-24 pb-16">
      <Breadcrumb />
      <article>
        <ArticleHeader title={content.title} reviewedOn={guide.reviewedOn} locale={locale} />
        <Summary paragraphs={content.summary} />
        <TableOfContents
          headings={content.sections.map(section => section.heading)}
          registered={guide.sections}
        />
        {content.sections.map((section, index) => (
          <ArticleSection
            key={guide.sections[index]!.anchor}
            section={section}
            registered={guide.sections[index]!}
            locale={locale}
          />
        ))}
        <ArticleFaq items={content.faq} />
        <DownloadCta />
        <References ids={citedSources(guide, locale)} />
      </article>
      <RelatedGuides related={relatedPublishedGuides(guide)} text={relatedText} />
      <ClosingNotes mentionsBrands={guide.mentionsBrands} />
    </main>
  )
}
