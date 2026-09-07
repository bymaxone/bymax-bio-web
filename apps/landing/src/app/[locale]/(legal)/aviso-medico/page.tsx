import { Fragment } from 'react'

import type { Metadata } from 'next'
import { useTranslations } from 'next-intl'
import { getTranslations, setRequestLocale } from 'next-intl/server'

import { LegalCard, LegalFooter } from '@/components/legal'
import { Eyebrow } from '@/components/ui/Eyebrow'
import { buildLegalAlternates } from '@/lib/seo'
import type { Locale } from '@/lib/seo'

/**
 * Per-locale page metadata (title + description) read from the `legal.disclaimer`
 * catalog, so the browser tab and SEO snippet are localized for each locale.
 *
 * @param props.params - resolved route params carrying the `[locale]` segment.
 * @returns the localized metadata for the medical-disclaimer page.
 */
export async function generateMetadata({
  params
}: {
  params: Promise<{ locale: string }>
}): Promise<Metadata> {
  const { locale } = await params
  const t = await getTranslations({ locale, namespace: 'legal.disclaimer' })
  return {
    title: t('metaTitle'),
    description: t('metaDescription'),
    alternates: buildLegalAlternates(locale as Locale, 'aviso-medico')
  }
}

/** One disclaimer card as stored in the `legal.disclaimer.cards` catalog array. */
type DisclaimerCard = {
  /** Uppercase card heading. */
  title: string
  /** Ordered prose blocks; each carries its own `<p>` wrapper. */
  paragraphs: string[]
}

/**
 * `/aviso-medico` — the medical-disclaimer page. A static Server Component
 * composing the `(legal)` chrome: the legal head (eyebrow + serif title +
 * last-updated meta), the intro, the 13 verbatim disclaimer cards (read from the
 * `legal.disclaimer` catalog, in order, with the `alert` info-circle glyph), and
 * the legal footer with the disclaimer link active. Safety-critical copy (e.g.
 * the SAMU 192 line) is reproduced verbatim from the catalog.
 *
 * @param props.params - resolved route params carrying the `[locale]` segment.
 * @returns the medical-disclaimer page.
 */
export default async function AvisoMedicoPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params
  setRequestLocale(locale)

  return <AvisoMedicoContent />
}

/**
 * Renders the translated body of the disclaimer page. Split out so the page's
 * `async`/`setRequestLocale` shell stays separate from the synchronous
 * `useTranslations` reads. Each card block is rendered through `t.rich` so the
 * inline `<strong>` runs and the `<mail>` support address are reproduced as real
 * DOM, byte-identical to the source copy.
 *
 * @returns the disclaimer page's translated `<main>` and footer.
 */
function AvisoMedicoContent() {
  const t = useTranslations('legal')
  const cards = t.raw('disclaimer.cards') as DisclaimerCard[]

  return (
    <>
      <main id="main" className="mx-auto w-full max-w-[800px] px-4 pt-24 pb-16">
        <header className="mb-8 text-center">
          <Eyebrow className="mb-4 block">{t('disclaimer.eyebrow')}</Eyebrow>
          <h1 className="mb-3 text-balance font-display text-[clamp(40px,7vw,64px)] font-normal leading-[1.05] tracking-[-0.03em] text-ink-strong">
            {t('disclaimer.title')}
          </h1>
          <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1 font-mono text-[12.5px] text-mute">
            <span>{t('disclaimer.lastUpdated')}</span>
          </div>
        </header>

        <p className="mx-auto mb-8 max-w-[720px] text-[17px] leading-[1.65] text-body [&_a]:text-primary-soft [&_strong]:text-ink">
          {t('disclaimer.intro')}
        </p>

        <div className="flex flex-col gap-4">
          {cards.map((card, index) => (
            <LegalCard key={card.title} title={card.title} variant="alert">
              {card.paragraphs.map((_, paragraphIndex) => (
                <Fragment key={paragraphIndex}>
                  {t.rich(`disclaimer.cards.${index}.paragraphs.${paragraphIndex}`, {
                    p: chunks => <p>{chunks}</p>,
                    strong: chunks => <strong>{chunks}</strong>,
                    mail: chunks => <a href="mailto:support@bymax.one">{chunks}</a>
                  })}
                </Fragment>
              ))}
            </LegalCard>
          ))}
        </div>
      </main>

      <LegalFooter current="disclaimer" />
    </>
  )
}
