import { useTranslations } from 'next-intl'

import { Container } from '@/components/ui/Container'
import { IcoNo, IcoYes } from '@/components/ui/icons'
import { Reveal } from '@/components/ui/Reveal'
import { Section } from '@/components/ui/Section'
import { SectionHead } from '@/components/ui/SectionHead'

/** The Bymax Bio (`us`) cell discriminator: a lime check, or the price highlight on the last row. */
type UsCell = { kind: 'yes' } | { kind: 'price' }

/** The competitors (`them`) cell discriminator: a subtle cross, or short muted text. */
type ThemCell = { kind: 'no' } | { kind: 'text' }

/** One comparison row's structure: the two verdict-cell discriminators. Text lives in the catalog. */
type CompareRow = { us: UsCell; them: ThemCell }

/**
 * Translated copy for one comparison row, paired to {@link COMPARE_ROWS} by index.
 * `label` is the feature; `them` the competitors' muted text (when `them.kind`
 * is `text`); `amount`/`per` the price highlight (when `us.kind` is `price`).
 */
type CompareRowCopy = { label: string; them?: string; amount?: string; per?: string }

/** The seven comparison rows' verdict discriminators, in order from the preview. */
const COMPARE_ROWS: readonly CompareRow[] = [
  { us: { kind: 'yes' }, them: { kind: 'text' } },
  { us: { kind: 'yes' }, them: { kind: 'text' } },
  { us: { kind: 'yes' }, them: { kind: 'no' } },
  { us: { kind: 'yes' }, them: { kind: 'text' } },
  { us: { kind: 'yes' }, them: { kind: 'no' } },
  { us: { kind: 'yes' }, them: { kind: 'text' } },
  { us: { kind: 'price' }, them: { kind: 'text' } }
]

/** Shared cell padding/border/size, shrinking below 768px (preview parity). */
const CELL =
  'border-b border-hairline px-5 py-4 text-[15px] max-[768px]:px-3 max-[768px]:py-3 max-[768px]:text-[13px]'

/**
 * The comparison section (Server Component). A centered head precedes a real
 * `<table>` (wrapped in a horizontally-scrollable container) that contrasts
 * Bymax Bio against generic trackers across seven features. The Bymax column is
 * the highlighted lime column; rows resolve to a lime check, a subtle cross, or
 * short muted text, and the last row swaps the check for the R$ 14,90 monthly
 * price highlight. Fully static; fades up on scroll via `Reveal`. Verdict icons
 * are decorative
 * (`aria-hidden`) — the row's feature label and the `them` text carry the meaning.
 *
 * @returns the comparison section.
 */
export function Comparison() {
  const t = useTranslations('compare')
  const rows = t.raw('rows') as CompareRowCopy[]

  return (
    <Section>
      <Container>
        <Reveal>
          <SectionHead center eyebrow={t('eyebrow')} title={t('title')} />
        </Reveal>

        <Reveal className="overflow-x-auto">
          <table className="w-full border-collapse overflow-hidden rounded-lg border border-hairline [&>tbody>tr:last-child>td]:border-b-0">
            <thead>
              <tr>
                <th className={`${CELL} bg-surface-1 text-left font-body font-semibold text-ink`}>
                  {t('colFeature')}
                </th>
                <th
                  className={`${CELL} bg-primary text-center font-display text-[22px] font-normal text-on-primary max-[768px]:text-[17px]`}
                >
                  {t('colUs')}
                </th>
                <th
                  className={`${CELL} bg-surface-1 text-center font-body font-semibold text-mute`}
                >
                  {t('colThem')}
                </th>
              </tr>
            </thead>
            <tbody>
              {COMPARE_ROWS.map((row, index) => {
                const copy = rows[index]
                return (
                  <tr key={copy?.label ?? index}>
                    <td className={`${CELL} text-left text-body`}>{copy?.label}</td>
                    <td className={`${CELL} border-x border-primary-faint bg-lime-a05 text-center`}>
                      {row.us.kind === 'yes' ? (
                        <IcoYes className="inline-block size-[18px] align-middle" />
                      ) : (
                        <span className="font-display text-[22px] text-primary">
                          {copy?.amount}
                          <small className="text-[13px] text-mute">{copy?.per}</small>
                        </span>
                      )}
                    </td>
                    <td className={`${CELL} text-center text-mute`}>
                      {row.them.kind === 'no' ? (
                        <IcoNo className="inline-block size-[18px] align-middle" />
                      ) : (
                        copy?.them
                      )}
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </Reveal>
      </Container>
    </Section>
  )
}
