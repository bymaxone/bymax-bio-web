import { Container } from '@/components/ui/Container'
import { Eyebrow } from '@/components/ui/Eyebrow'
import { TrendUpIcon } from '@/components/ui/icons'
import { MetricCounter } from '@/components/ui/MetricCounter'
import { Reveal } from '@/components/ui/Reveal'
import { Section } from '@/components/ui/Section'

import { HeatmapGrid } from './HeatmapGrid'

/** The five legend swatches, "Menos" → "Mais" (empty surface then the lime ladder). */
const LEGEND_SWATCHES = ['bg-surface-2', 'bg-lime-a20', 'bg-lime-a42', 'bg-lime-a68', 'bg-primary']

/**
 * Adherence-heatmap section ("90 dias de protocolo, em um relance") — a Server
 * Component. A two-column grid (collapsing to one < 768px) pairs the heatmap card
 * (the 90-cell {@link HeatmapGrid} plus its header and Menos→Mais legend) with
 * the copy and a two-metric row. The metrics reuse the `MetricCounter` primitive,
 * which counts up on scroll and shows final values under reduced motion; the
 * heatmap fill is delegated to its client grid. Columns reveal via the shared
 * `Reveal` wrapper.
 *
 * @returns the adherence heatmap section.
 */
export function AdherenceHeatmap() {
  return (
    <Section>
      <Container className="grid grid-cols-2 items-center gap-24 max-[768px]:grid-cols-1">
        <Reveal className="rounded-xl border border-hairline bg-surface-1 p-8 shadow-[0_24px_64px_rgba(0,0,0,0.6)]">
          <div className="mb-4 flex items-center justify-between gap-3">
            <h3 className="whitespace-nowrap font-display text-[26px] font-normal leading-tight text-ink">
              Adesão diária
            </h3>
            <span className="inline-flex items-center gap-1 whitespace-nowrap font-mono text-[13px] text-primary">
              <TrendUpIcon className="size-2.5" />
              12%
            </span>
          </div>

          <HeatmapGrid />

          <div className="mt-3 flex items-center gap-1.5 font-mono text-[11px] text-mute">
            Menos
            {LEGEND_SWATCHES.map(swatch => (
              <span
                key={swatch}
                aria-hidden="true"
                className={`size-[11px] rounded-[3px] ${swatch}`}
              />
            ))}
            Mais
          </div>
        </Reveal>

        <Reveal delay="d1">
          <Eyebrow className="mb-4 block">Consistência vira evidência</Eyebrow>
          <h2 className="mb-4 text-balance font-display text-[clamp(34px,4.6vw,56px)] font-normal leading-[1.12] tracking-tight text-ink">
            90 dias de protocolo, em um relance.
          </h2>
          <p className="mb-8 font-body text-[18px] leading-[1.55] text-body">
            Cada célula acende quando você registra. O heatmap transforma sua disciplina em um
            padrão visível — e em prova objetiva pra levar ao consultório.
          </p>

          <div className="flex flex-col gap-6">
            <div className="border-l-2 border-hairline pl-4">
              <MetricCounter value={86} suffix="%" />
              <span className="mt-1 block font-body text-[12px] font-medium leading-[1.4] text-mute">
                Adesão média · últimos 90 dias
              </span>
            </div>
            <div className="border-l-2 border-hairline pl-4">
              <MetricCounter value={78} suffix=" dias" />
              <span className="mt-1 block font-body text-[12px] font-medium leading-[1.4] text-mute">
                Registrados sem falhar
              </span>
            </div>
          </div>
        </Reveal>
      </Container>
    </Section>
  )
}
