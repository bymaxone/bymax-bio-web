import { Container } from '@/components/ui/Container'
import { IcoNo, IcoYes } from '@/components/ui/icons'
import { Reveal } from '@/components/ui/Reveal'
import { Section } from '@/components/ui/Section'
import { SectionHead } from '@/components/ui/SectionHead'

/** The Bymax (`us`) cell: a lime check, or the price highlight on the last row. */
type UsCell = { kind: 'yes' } | { kind: 'price'; amount: string; per: string }

/** The competitors (`them`) cell: a subtle cross, or short muted text. */
type ThemCell = { kind: 'no' } | { kind: 'text'; value: string }

/** One comparison row: the feature label and the two verdict cells. */
type CompareRow = { feature: string; us: UsCell; them: ThemCell }

/** The seven comparison rows, verbatim and in order from the preview. */
const COMPARE_ROWS: readonly CompareRow[] = [
  {
    feature: 'Multi-protocolo (GLP-1 + peptídeos + TRT + vitaminas)',
    us: { kind: 'yes' },
    them: { kind: 'text', value: 'Só GLP-1' }
  },
  {
    feature: 'Nível do medicamento na corrente',
    us: { kind: 'yes' },
    them: { kind: 'text', value: 'Às vezes (pago)' }
  },
  {
    feature: 'Sem cadastro · 100% no aparelho',
    us: { kind: 'yes' },
    them: { kind: 'no' }
  },
  {
    feature: 'PDF/CSV pronto pro médico, sem paywall',
    us: { kind: 'yes' },
    them: { kind: 'text', value: 'Geralmente pago' }
  },
  {
    feature: 'Mapa 2D de sítio de injeção',
    us: { kind: 'yes' },
    them: { kind: 'no' }
  },
  {
    feature: 'Português nativo (não tradução automática)',
    us: { kind: 'yes' },
    them: { kind: 'text', value: 'Raro' }
  },
  {
    feature: 'Premium',
    us: { kind: 'price', amount: 'R$ 14,90', per: '/mês' },
    them: { kind: 'text', value: 'R$ 30–60/mês' }
  }
]

/** Shared cell padding/border/size, shrinking below 768px (preview parity). */
const CELL =
  'border-b border-hairline px-5 py-4 text-[15px] max-[768px]:px-3 max-[768px]:py-3 max-[768px]:text-[13px]'

/**
 * "O que nenhum outro tracker junta." — the comparison section (Server
 * Component). A centered head precedes a real `<table>` (wrapped in a
 * horizontally-scrollable container) that contrasts Bymax Bio against generic
 * trackers across seven features. The Bymax column is the highlighted lime
 * column; rows resolve to a lime check, a subtle cross, or short muted text, and
 * the last row swaps the check for the "R$ 14,90/mês" price highlight. Fully
 * static; fades up on scroll via `Reveal`. Verdict icons are decorative
 * (`aria-hidden`) — the row's feature label and the `them` text carry the meaning.
 *
 * @returns the comparison section.
 */
export function Comparison() {
  return (
    <Section>
      <Container>
        <Reveal>
          <SectionHead
            center
            eyebrow="Onde o Bymax é diferente"
            title="O que nenhum outro tracker junta."
          />
        </Reveal>

        <Reveal className="overflow-x-auto">
          <table className="w-full border-collapse overflow-hidden rounded-lg border border-hairline [&>tbody>tr:last-child>td]:border-b-0">
            <thead>
              <tr>
                <th className={`${CELL} bg-surface-1 text-left font-body font-semibold text-ink`}>
                  Recurso
                </th>
                <th
                  className={`${CELL} bg-primary text-center font-display text-[22px] font-normal text-on-primary max-[768px]:text-[17px]`}
                >
                  Bymax Bio
                </th>
                <th
                  className={`${CELL} bg-surface-1 text-center font-body font-semibold text-mute`}
                >
                  Outros trackers
                </th>
              </tr>
            </thead>
            <tbody>
              {COMPARE_ROWS.map(row => (
                <tr key={row.feature}>
                  <td className={`${CELL} text-left text-body`}>{row.feature}</td>
                  <td className={`${CELL} border-x border-primary-faint bg-lime-a05 text-center`}>
                    {row.us.kind === 'yes' ? (
                      <IcoYes className="inline-block size-[18px] align-middle" />
                    ) : (
                      <span className="font-display text-[22px] text-primary">
                        {row.us.amount}
                        <small className="text-[13px] text-mute">{row.us.per}</small>
                      </span>
                    )}
                  </td>
                  <td className={`${CELL} text-center text-mute`}>
                    {row.them.kind === 'no' ? (
                      <IcoNo className="inline-block size-[18px] align-middle" />
                    ) : (
                      row.them.value
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </Reveal>
      </Container>
    </Section>
  )
}
