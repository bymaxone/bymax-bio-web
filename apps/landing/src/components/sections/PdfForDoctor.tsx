import { Container } from '@/components/ui/Container'
import { Eyebrow } from '@/components/ui/Eyebrow'
import { CheckIcon } from '@/components/ui/icons'
import { Pill } from '@/components/ui/Pill'
import { Reveal } from '@/components/ui/Reveal'
import { Section } from '@/components/ui/Section'

/** The three export bullets (copy verbatim from the preview). */
const PDF_FEATURES: readonly string[] = [
  'PDF formatado + 5 arquivos CSV',
  'Filtro por período: 30 / 90 / 180 dias',
  'Compartilhe por WhatsApp, e-mail ou AirDrop'
]

/** The four protocol summary rows of the printed report (key / value). */
const PDF_ROWS: ReadonlyArray<{ k: string; v: string }> = [
  { k: 'Medicamento', v: 'Retatrutida' },
  { k: 'Aplicações', v: '12' },
  { k: 'Adesão', v: '86%' },
  { k: 'Variação de peso', v: '−2,2 kg' }
]

/** The weight mini-chart bar heights (%); the last bar is highlighted (`.hi`). */
const PDF_BARS: readonly number[] = [88, 80, 72, 66, 58, 52, 44]

/**
 * "Um relatório pronto pro seu médico" section — a Server Component. A
 * two-column grid (collapsing to one < 768px) pairs the export copy (headline,
 * feature list, and the mono "registra, não prescreve" disclaimer pill) with a
 * rotated light `.pdf-mock` card: a faux printed report with a header, four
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
  return (
    <Section>
      <Container className="grid grid-cols-2 items-center gap-24 max-[768px]:grid-cols-1">
        <Reveal>
          <Eyebrow className="mb-4 block">Pronto pra consulta</Eyebrow>
          <h2 className="mb-4 text-balance font-display text-[clamp(34px,4.6vw,56px)] font-normal leading-[1.12] tracking-tight text-ink">
            Um relatório pronto pro seu médico.
          </h2>
          <p className="mb-6 font-body text-[18px] leading-[1.55] text-body">
            Exporte tudo — aplicações, peso, medidas e efeitos — em um PDF limpo ou em CSV. Sem
            fricção, sem paywall escondendo seus próprios dados.
          </p>
          <ul className="mb-6 mt-2 flex flex-col gap-3">
            {PDF_FEATURES.map(feature => (
              <li key={feature} className="flex items-start gap-2 text-[14px] text-body">
                <CheckIcon strokeWidth={2.4} className="mt-0.5 size-4 shrink-0 text-primary" />
                <span>{feature}</span>
              </li>
            ))}
          </ul>
          <Pill variant="tag" className="font-mono">
            Bymax Bio registra, não prescreve.
          </Pill>
        </Reveal>

        <Reveal delay="d1" className="p-4">
          <div className="pdf-mock">
            <div className="pdf-head">
              <div className="pdf-title">Relatório de protocolo</div>
              <div className="pdf-meta">
                BYMAX BIO
                <br />
                01 mar – 30 mai 2026
                <br />
                Gerado no aparelho
              </div>
            </div>
            {PDF_ROWS.map(row => (
              <div key={row.k} className="pdf-row">
                <span className="k">{row.k}</span>
                <span className="v">{row.v}</span>
              </div>
            ))}
            <div className="pdf-section-label">Peso · últimos 90 dias</div>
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
