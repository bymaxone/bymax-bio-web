import { Fragment } from 'react'

import type { Metadata } from 'next'
import { useTranslations } from 'next-intl'
import { getTranslations, setRequestLocale } from 'next-intl/server'

import { LegalCard, LegalFooter } from '@/components/legal'
import { Eyebrow } from '@/components/ui/Eyebrow'
import { Pill } from '@/components/ui/Pill'
import type { Locale } from '@/lib/seo'
import { buildLegalAlternates } from '@/lib/seo'

/**
 * Per-locale page metadata (title + description) read from the `legal.privacy`
 * catalog, so the browser tab and SEO snippet are localized for each locale.
 *
 * @param props.params - resolved route params carrying the `[locale]` segment.
 * @returns the localized metadata for the privacy-policy page.
 */
export async function generateMetadata({
  params
}: {
  params: Promise<{ locale: string }>
}): Promise<Metadata> {
  const { locale } = await params
  const t = await getTranslations({ locale, namespace: 'legal.privacy' })
  return {
    title: t('metaTitle'),
    description: t('metaDescription'),
    alternates: buildLegalAlternates(locale as Locale, 'privacidade')
  }
}

/** One privacy card as stored in the `legal.privacy.cards` catalog array. */
type PrivacyCard = {
  /** Uppercase card heading. */
  title: string
  /** Ordered prose blocks; each carries its own `<p>` or `<list>` wrapper. */
  paragraphs: string[]
}

/**
 * `/privacidade` — the privacy-policy page. A static Server Component composing
 * the `(legal)` chrome: the legal head (eyebrow + serif title + the
 * `Privacy-first` success pill and last-updated meta), the intro, the 14
 * verbatim privacy cards (read from the `legal.privacy` catalog, in order), and
 * the legal footer with the privacy link active. The shield glyph and card order
 * stay in the component; only the copy is translated.
 *
 * @param props.params - resolved route params carrying the `[locale]` segment.
 * @returns the privacy-policy page.
 */
export default async function PrivacidadePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params
  setRequestLocale(locale)

  return <PrivacidadeContent />
}

/**
 * Renders the translated body of the privacy page. Split out so the page's
 * `async`/`setRequestLocale` shell stays separate from the synchronous
 * `useTranslations` reads. Each card block is rendered through `t.rich` so the
 * inline `<strong>`, `<mail>` (the support email) and the `<list>`/`<item>`
 * bullet block are reproduced as real DOM, byte-identical to the source copy.
 *
 * @returns the privacy page's translated `<main>` and footer.
 */
function PrivacidadeContent() {
  const t = useTranslations('legal')
  const cards = t.raw('privacy.cards') as PrivacyCard[]

  return (
    <>
      <main id="main" className="mx-auto w-full max-w-[800px] px-4 pt-24 pb-16">
        <header className="mb-8 text-center">
          <Eyebrow className="mb-4 block">{t('privacy.eyebrow')}</Eyebrow>
          <h1 className="mb-3 text-balance font-display text-[clamp(40px,7vw,64px)] font-normal leading-[1.05] tracking-[-0.03em] text-ink-strong">
            {t('privacy.title')}
          </h1>
          <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1 font-mono text-[12.5px] text-mute">
            <Pill variant="success">{t('privacy.pill')}</Pill>
            <span>{t('privacy.lastUpdated')}</span>
          </div>
        </header>

        <p className="mx-auto mb-8 max-w-[720px] text-[17px] leading-[1.65] text-body [&_a]:text-primary-soft [&_strong]:text-ink">
          {t('privacy.intro')}
        </p>

        <div className="flex flex-col gap-4">
          {cards.map((card, index) => (
            <LegalCard key={card.title} title={card.title}>
              {card.paragraphs.map((_, paragraphIndex) => (
                <Fragment key={paragraphIndex}>
                  {t.rich(`privacy.cards.${index}.paragraphs.${paragraphIndex}`, {
                    p: chunks => <p>{chunks}</p>,
                    strong: chunks => <strong>{chunks}</strong>,
                    mail: chunks => <a href="mailto:support@bymax.one">{chunks}</a>,
                    list: chunks => <ul>{chunks}</ul>,
                    item: chunks => <li>{chunks}</li>
                  })}
                </Fragment>
              ))}
            </LegalCard>
          ))}
        </div>
      </main>

      <LegalFooter current="privacy" />
    </>
  )
}
