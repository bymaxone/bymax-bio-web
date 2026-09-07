import { Fragment } from 'react'

import type { Metadata } from 'next'
import { useTranslations } from 'next-intl'
import { getTranslations, setRequestLocale } from 'next-intl/server'

import { LegalCard, LegalFooter } from '@/components/legal'
import { Eyebrow } from '@/components/ui/Eyebrow'
import { Link } from '@/i18n/routing'
import type { Locale } from '@/lib/seo'
import { buildLegalAlternates } from '@/lib/seo'

/**
 * Per-locale page metadata (title + description) read from the `legal.terms`
 * catalog, so the browser tab and SEO snippet are localized for each locale.
 *
 * @param props.params - resolved route params carrying the `[locale]` segment.
 * @returns the localized metadata for the terms-of-use page.
 */
export async function generateMetadata({
  params
}: {
  params: Promise<{ locale: string }>
}): Promise<Metadata> {
  const { locale } = await params
  const t = await getTranslations({ locale, namespace: 'legal.terms' })
  return {
    title: t('metaTitle'),
    description: t('metaDescription'),
    alternates: buildLegalAlternates(locale as Locale, 'termos')
  }
}

/** One terms card as stored in the `legal.terms.cards` catalog array. */
type TermsCard = {
  /** Uppercase card heading. */
  title: string
  /** Ordered prose blocks; each carries its own `<p>` wrapper. */
  paragraphs: string[]
}

/**
 * `/termos` — the terms-of-use page. A static Server Component composing the
 * `(legal)` chrome: the legal head (eyebrow + serif title + last-updated meta,
 * no pill), the intro (with the inline `<Link>` to `/privacidade`), the 16
 * verbatim terms cards (read from the `legal.terms` catalog, in order, with the
 * document glyph), and the legal footer with the terms link active.
 *
 * `setRequestLocale` runs before the body's locale-aware `<Link>` so the page
 * stays statically rendered (SSG) instead of reading request headers.
 *
 * @param props.params - resolved route params carrying the `[locale]` segment.
 * @returns the terms-of-use page.
 */
export default async function TermosPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params
  setRequestLocale(locale)

  return <TermosContent />
}

/**
 * Renders the translated body of the terms page. Split out so the page's
 * `async`/`setRequestLocale` shell stays separate from the synchronous
 * `useTranslations` reads. The intro and each card block are rendered through
 * `t.rich` so the inline `<link>` to `/privacidade`, `<strong>` runs and the
 * `<mail>` support address are reproduced as real DOM, byte-identical.
 *
 * @returns the terms page's translated `<main>` and footer.
 */
function TermosContent() {
  const t = useTranslations('legal')
  const cards = t.raw('terms.cards') as TermsCard[]

  return (
    <>
      <main id="main" className="mx-auto w-full max-w-[800px] px-4 pt-24 pb-16">
        <header className="mb-8 text-center">
          <Eyebrow className="mb-4 block">{t('terms.eyebrow')}</Eyebrow>
          <h1 className="mb-3 text-balance font-display text-[clamp(40px,7vw,64px)] font-normal leading-[1.05] tracking-[-0.03em] text-ink-strong">
            {t('terms.title')}
          </h1>
          <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1 font-mono text-[12.5px] text-mute">
            <span>{t('terms.lastUpdated')}</span>
          </div>
        </header>

        <p className="mx-auto mb-8 max-w-[720px] text-[17px] leading-[1.65] text-body [&_a]:text-primary-soft [&_strong]:text-ink">
          {t.rich('terms.intro', {
            link: chunks => <Link href="/privacidade">{chunks}</Link>
          })}
        </p>

        <div className="flex flex-col gap-4">
          {cards.map((card, index) => (
            <LegalCard key={card.title} title={card.title} variant="document">
              {card.paragraphs.map((_, paragraphIndex) => (
                <Fragment key={paragraphIndex}>
                  {t.rich(`terms.cards.${index}.paragraphs.${paragraphIndex}`, {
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

      <LegalFooter current="terms" />
    </>
  )
}
