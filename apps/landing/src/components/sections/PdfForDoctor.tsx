import { useTranslations } from 'next-intl'

import { Container } from '@/components/ui/Container'
import { Eyebrow } from '@/components/ui/Eyebrow'
import { CheckIcon } from '@/components/ui/icons'
import { Pill } from '@/components/ui/Pill'
import { Reveal } from '@/components/ui/Reveal'
import { Section } from '@/components/ui/Section'

/** One printed protocol summary row (key / value), read from the `pdf.rows` catalog list. */
type PdfRow = {
  /** Row label. */
  k: string
  /** Row value. */
  v: string
}

/** The weight mini-chart bar heights (%); the last bar is highlighted (`.hi`). */
const PDF_BARS: readonly number[] = [88, 80, 72, 66, 58, 52, 44]

/**
 * The doctor-ready report section — a Server Component. A two-column grid
 * (collapsing to one < 768px) pairs the export copy (headline, feature list, and
 * the mono logs-not-prescribes disclaimer pill) with a rotated light `.pdf-mock`
 * card: a faux printed report with a header, four
 * summary rows, and a weight mini bar-chart. Fully static; the columns reveal via
 * the shared `Reveal` wrapper.
 *
 * The PDF card uses the intentional non-brand print palette scoped to `.pdf-mock`
 * in `globals.css` (the sanctioned light-paper exception); its bars are
 * decorative (`aria-hidden`).
 *
 * @returns the PDF-for-doctor section.
 */
export function PdfForDoctor() {
  const t = useTranslations('pdf')
  const features = t.raw('features') as string[]
  const rows = t.raw('rows') as PdfRow[]

  return (
    <Section>
      <Container className="grid grid-cols-2 items-center gap-24 max-[768px]:grid-cols-1">
        <Reveal>
          <Eyebrow className="mb-4 block">{t('eyebrow')}</Eyebrow>
          <h2 className="mb-4 text-balance font-display text-[clamp(34px,4.6vw,56px)] font-normal leading-[1.12] tracking-tight text-ink">
            {t('headline')}
          </h2>
          <p className="mb-6 font-body text-[18px] leading-[1.55] text-body">{t('lead')}</p>
          <ul className="mb-6 mt-2 flex flex-col gap-3">
            {features.map(feature => (
              <li key={feature} className="flex items-start gap-2 text-[14px] text-body">
                <CheckIcon strokeWidth={2.4} className="mt-0.5 size-4 shrink-0 text-primary" />
                <span>{feature}</span>
              </li>
            ))}
          </ul>
          <Pill variant="tag" className="font-mono">
            {t('disclaimer')}
          </Pill>
        </Reveal>

        <Reveal delay="d1" className="p-4">
          <div className="pdf-mock">
            <div className="pdf-head">
              <div className="pdf-title">{t('mockTitle')}</div>
              <div className="pdf-meta">
                {t('mockBrand')}
                <br />
                {t('mockPeriod')}
                <br />
                {t('mockGenerated')}
              </div>
            </div>
            {rows.map(row => (
              <div key={row.k} className="pdf-row">
                <span className="k">{row.k}</span>
                <span className="v">{row.v}</span>
              </div>
            ))}
            <div className="pdf-section-label">{t('mockWeightLabel')}</div>
            <div className="pdf-bars" aria-hidden="true">
              {PDF_BARS.map((height, i) => (
                <span
                  key={height}
                  className={i === PDF_BARS.length - 1 ? 'hi' : undefined}
                  style={{ height: `${height}%` }}
                />
              ))}
            </div>
          </div>
        </Reveal>
      </Container>
    </Section>
  )
}
