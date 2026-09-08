import { useTranslations } from 'next-intl'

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
  // One ratio drawn three ways, over the 90-day window the labels name: 72 of
  // the grid's 90 cells are filled, the counter reads those 72 days, and 80% is
  // that same fraction. It is also the app's own Daily adherence figure in the
  // Progress screenshot this section illustrates. The hero's HUD chip quotes the
  // app's 180-day reading. Recapture the screens and all of these move together.
  const t = useTranslations('heatmap')

  return (
    <Section>
      <Container className="grid grid-cols-2 items-center gap-24 max-[768px]:grid-cols-1">
        <Reveal className="rounded-xl border border-hairline bg-surface-1 p-8 shadow-[0_24px_64px_rgba(0,0,0,0.6)]">
          <div className="mb-4 flex items-center justify-between gap-3">
            <h3 className="whitespace-nowrap font-display text-[26px] font-normal leading-tight text-ink">
              {t('cardTitle')}
            </h3>
            <span className="inline-flex items-center gap-1 whitespace-nowrap font-mono text-[13px] text-primary">
              <TrendUpIcon className="size-2.5" />
              {t('cardTrend')}
            </span>
          </div>

          <HeatmapGrid />

          <div className="mt-3 flex items-center gap-1.5 font-mono text-[11px] text-mute">
            {t('legendLess')}
            {LEGEND_SWATCHES.map(swatch => (
              <span
                key={swatch}
                aria-hidden="true"
                className={`size-[11px] rounded-[3px] ${swatch}`}
              />
            ))}
            {t('legendMore')}
          </div>
        </Reveal>

        <Reveal delay="d1">
          <Eyebrow className="mb-4 block">{t('eyebrow')}</Eyebrow>
          <h2 className="mb-4 text-balance font-display text-[clamp(34px,4.6vw,56px)] font-normal leading-[1.12] tracking-tight text-ink">
            {t('headline')}
          </h2>
          <p className="mb-8 font-body text-[18px] leading-[1.55] text-body">{t('lead')}</p>

          <div className="flex flex-col gap-6">
            <div className="border-l-2 border-hairline pl-4">
              <MetricCounter value={80} suffix={t('metricAdherenceUnit')} />
              <span className="mt-1 block font-body text-[12px] font-medium leading-[1.4] text-mute">
                {t('metricAdherenceLabel')}
              </span>
            </div>
            <div className="border-l-2 border-hairline pl-4">
              <MetricCounter value={72} suffix={` ${t('metricStreakUnit')}`} />
              <span className="mt-1 block font-body text-[12px] font-medium leading-[1.4] text-mute">
                {t('metricStreakLabel')}
              </span>
            </div>
          </div>
        </Reveal>
      </Container>
    </Section>
  )
}
