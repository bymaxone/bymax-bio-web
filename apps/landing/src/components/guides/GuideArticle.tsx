import { useTranslations } from 'next-intl'

import { GuideCard } from '@/components/guides/GuideCard'
import { Inline } from '@/components/guides/Inline'
import { Link } from '@/components/ui/AppLink'
import { Button } from '@/components/ui/Button'
import { Eyebrow } from '@/components/ui/Eyebrow'
import { PhoneFrame } from '@/components/ui/PhoneFrame'
import type { GuideContent } from '@/lib/guideContent'
import { citedSources, formatGuideDate, relatedPublishedGuides, type Guide } from '@/lib/guides'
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

/**
 * The article reading layout: breadcrumb, title, byline with the review date,
 * the direct answer, an anchor index, the sections (with their screen in the
 * phone frame), the FAQ, the download call to action, the references, the
 * related guides and the medical and trademark notes. Server Component.
 *
 * @param props - {@link GuideArticleProps}.
 * @returns the article body.
 */
export function GuideArticle({ locale, guide, content, relatedText }: GuideArticleProps) {
  const t = useTranslations('guides.ui')
  const hub = useTranslations('guides.hub')
  const related = relatedPublishedGuides(guide)
  const sources = citedSources(guide, locale)
  return (
    <main id="main" className="mx-auto w-full max-w-190 px-4 pt-24 pb-16">
      <nav aria-label={t('breadcrumbGuides')} className="mb-6 text-sm text-mute">
        <Link href="/" className="hover:text-ink">
          {t('breadcrumbHome')}
        </Link>
        <span aria-hidden="true"> / </span>
        <Link href="/guides" className="hover:text-ink">
          {t('breadcrumbGuides')}
        </Link>
      </nav>

      <article>
        <header className="mb-8">
          <Eyebrow className="mb-4 block">{t('breadcrumbGuides')}</Eyebrow>
          <h1 className="mb-4 text-balance font-display text-[clamp(34px,6vw,54px)] font-normal leading-[1.08] tracking-[-0.02em] text-ink-strong">
            {content.title}
          </h1>
          <p className="font-mono text-[12.5px] text-mute">
            {t('byline')} · {t('reviewedOn')}{' '}
            <time dateTime={guide.reviewedOn}>{formatGuideDate(guide.reviewedOn, locale)}</time>
          </p>
        </header>

        <div className="mb-8 space-y-4 text-[17px] leading-[1.65] text-body [&_strong]:text-ink">
          {content.summary.map((paragraph, index) => (
            <p key={index}>
              <Inline text={paragraph} />
            </p>
          ))}
        </div>

        <nav aria-label={t('tocLabel')} className="mb-10 rounded-md border border-hairline p-5">
          <p className="mb-2 font-mono text-[11px] uppercase tracking-[2px] text-mute">
            {t('tocLabel')}
          </p>
          <ol className="list-decimal space-y-1 pl-5 text-[15px] text-body marker:text-mute">
            {content.sections.map((section, index) => (
              <li key={guide.sections[index]!.anchor}>
                <a href={`#${guide.sections[index]!.anchor}`} className="hover:text-ink">
                  {section.heading}
                </a>
              </li>
            ))}
          </ol>
        </nav>

        {content.sections.map((section, index) => {
          const registered = guide.sections[index]!
          return (
            <section
              key={registered.anchor}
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
        })}

        <section className="mb-10">
          <h2 className="mb-4 font-display text-[28px] leading-tight text-ink-strong">FAQ</h2>
          <dl className="space-y-5">
            {content.faq.map(item => (
              <div key={item.q}>
                <dt className="font-semibold text-ink">{item.q}</dt>
                <dd className="mt-1 text-[16px] leading-[1.65] text-body [&_strong]:text-ink">
                  <Inline text={item.a} />
                </dd>
              </div>
            ))}
          </dl>
        </section>

        <aside className="mb-10 rounded-md border border-hairline bg-surface-1 p-6">
          <h2 className="mb-2 font-display text-2xl text-ink-strong">{t('downloadTitle')}</h2>
          <p className="mb-4 text-body">{t('downloadBody')}</p>
          <Button href="#download">{t('downloadCta')}</Button>
        </aside>

        {sources.length === 0 ? null : (
          <section aria-labelledby="references" className="mb-10">
            <h2 id="references" className="mb-3 font-display text-2xl text-ink-strong">
              {t('referencesTitle')}
            </h2>
            <ol className="list-decimal space-y-2 pl-6 text-sm leading-normal text-mute">
              {sources.map(id => (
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
        )}
      </article>

      {related.length === 0 ? null : (
        <section aria-labelledby="related" className="mb-10">
          <h2 id="related" className="mb-4 font-display text-2xl text-ink-strong">
            {t('relatedTitle')}
          </h2>
          <ul className="grid grid-cols-2 gap-4 max-[768px]:grid-cols-1">
            {related.map(other => (
              <li key={other.slug}>
                <GuideCard
                  slug={other.slug}
                  title={relatedText[other.slug]!.title}
                  description={relatedText[other.slug]!.description}
                  action={hub('read')}
                />
              </li>
            ))}
          </ul>
        </section>
      )}

      <p className="border-t border-hairline pt-4 text-[13px] text-mute">
        {t('medicalNote')}{' '}
        <Link href="/aviso-medico" className="text-primary-soft hover:text-primary">
          {t('medicalLink')}
        </Link>
        {guide.mentionsBrands ? <span className="mt-2 block">{t('brandNote')}</span> : null}
      </p>
    </main>
  )
}
