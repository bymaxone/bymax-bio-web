import { useTranslations } from 'next-intl'

import { Container } from '@/components/ui/Container'
import { Eyebrow } from '@/components/ui/Eyebrow'
import { CheckIcon } from '@/components/ui/icons'
import { Pill } from '@/components/ui/Pill'
import { Reveal } from '@/components/ui/Reveal'
import { Section } from '@/components/ui/Section'

/** One printed table row: the cell texts in column order (read from the catalog). */
type MockTableRow = readonly string[]

/**
 * A faux printed data table, mirroring the app PDF's `.data-table` (a header
 * row over a few excerpted rows). Purely presentational — the cells are catalog
 * text, so every locale carries its own dates, units and site labels.
 *
 * @param props.columns - the column headers, in order.
 * @param props.rows - the excerpted rows, cells in column order.
 * @param props.variant - which column-width set to apply (the two tables carry
 *   different column counts).
 * @returns the table.
 */
function MockTable({
  columns,
  rows,
  variant
}: {
  columns: MockTableRow
  rows: readonly MockTableRow[]
  variant: 'applications' | 'weight'
}) {
  return (
    <table className={`pdf-table pdf-table--${variant}`}>
      <thead>
        <tr>
          {columns.map(column => (
            <th key={column} scope="col">
              {column}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {/* Keyed on the whole row, not its first cell: two applications logged
            at the same timestamp are ordinary in the app, and the date alone
            would then repeat. Serialized rather than joined on a separator,
            which a localized cell may itself contain — `['a|b', 'c']` and
            `['a', 'b|c']` join to one string but serialize to two. */}
        {rows.map(row => (
          <tr key={JSON.stringify(row)}>
            {row.map((cell, i) => (
              <td key={columns[i]}>{cell}</td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  )
}

/**
 * The doctor-ready report section — a Server Component. A two-column grid
 * (collapsing to one < 1024px, where a half column no longer fits the report
 * excerpt's tables) pairs the export copy (headline, feature list, and
 * the mono logs-not-prescribes disclaimer pill) with a rotated light `.pdf-mock`
 * card: an excerpt of the report the app actually exports — brand row, title,
 * period / generated-at meta, the summary box, and the Applications and Weight
 * tables. Every string and figure in the card is catalog text copied from a
 * report generated in the app over the seeded 90-day protocol (only the
 * tirzepatide rows are excerpted), so the card stays faithful per locale.
 *
 * The card uses the app PDF's own print palette scoped to `.pdf-mock` in
 * `globals.css` (the sanctioned light-paper exception).
 *
 * @returns the PDF-for-doctor section.
 */
export function PdfForDoctor() {
  const t = useTranslations('pdf')
  const features = t.raw('features') as string[]
  const summary = t.raw('mock.summary') as string[]
  const applicationsColumns = t.raw('mock.applicationsColumns') as MockTableRow
  const applications = t.raw('mock.applications') as MockTableRow[]
  const weightColumns = t.raw('mock.weightColumns') as MockTableRow
  const weights = t.raw('mock.weights') as MockTableRow[]

  return (
    <Section>
      <Container className="grid grid-cols-2 items-center gap-24 max-[1200px]:gap-12 max-[1024px]:grid-cols-1">
        <Reveal>
          <Eyebrow className="mb-4 block">{t('eyebrow')}</Eyebrow>
          <h2 className="mb-4 text-balance font-display text-[clamp(34px,4.6vw,56px)] font-normal leading-[1.12] tracking-tight text-ink">
            {t('headline')}
          </h2>
          <p className="mb-6 font-body text-lg leading-[1.55] text-body">{t('lead')}</p>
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
          <div className="pdf-mock" role="img" aria-label={t('mock.ariaLabel')}>
            <div className="pdf-brand">
              {/* The app icon, not a coloured placeholder: the exported report
                  is branded, and the rounded corners match the icon as iOS and
                  Android render it. Decorative — the wordmark beside it names
                  the brand.

                  The PWA icon rather than the transparent `logo-helix-cut`:
                  this mark sits on the card's white paper, and a transparent
                  helix there loses the dark tile the icon has everywhere else —
                  in the app's own Settings header included. The PWA icon
                  carries that tile baked in, so the card shows the icon as the
                  app does. It ships here pre-sized to 96px, three times the box
                  it is drawn in, for the reason every other image on this page
                  does: see `AppScreenshot`. */}
              <picture>
                <source srcSet="/assets/pdf-brand-mark.avif" type="image/avif" />
                <img
                  src="/assets/pdf-brand-mark.webp"
                  alt=""
                  width={32}
                  height={32}
                  loading="lazy"
                  decoding="async"
                  className="pdf-brand-mark"
                />
              </picture>
              <span>{t('mock.brand')}</span>
            </div>
            <div className="pdf-title">{t('mock.title')}</div>
            <div className="pdf-meta">
              {t('mock.period')}
              <br />
              {t('mock.generated')}
            </div>
            <div className="pdf-summary">
              <div className="pdf-summary-title">{t('mock.summaryTitle')}</div>
              <ul>
                {summary.map(item => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
            <div className="pdf-h2">{t('mock.applicationsHeading')}</div>
            <MockTable columns={applicationsColumns} rows={applications} variant="applications" />
            <div className="pdf-h2">{t('mock.weightHeading')}</div>
            <div className="pdf-avg">{t('mock.weightAverage')}</div>
            <MockTable columns={weightColumns} rows={weights} variant="weight" />
          </div>
        </Reveal>
      </Container>
    </Section>
  )
}
