import { useTranslations } from 'next-intl'

import { Pill } from '@/components/ui/Pill'

import { PkLine } from './PkLine'

/**
 * Card header: the mono label, the 38px estimated-level gauge value, and the
 * status pill with the gauge's level label (the app's "High" reading).
 *
 * @returns the PK gauge header row.
 */
function PkChartGauge() {
  const t = useTranslations('nivel')

  return (
    <div className="mb-4 flex items-start justify-between">
      <div>
        <div className="mb-1 font-mono text-[10px] uppercase tracking-[1.6px] text-mute">
          {t('gaugeLabel')}
        </div>
        <div className="font-display text-[38px] leading-none text-ink-strong [&_small]:text-[16px] [&_small]:text-primary">
          {t.rich('gaugeValue', { small: chunks => <small>{chunks}</small> })}
        </div>
      </div>
      <Pill variant="success">{t('gaugeStatus')}</Pill>
    </div>
  )
}

/** The y-positions of the four horizontal grid lines (preview coordinates). */
const GRID_Y = [40, 90, 140, 190]

/**
 * The four horizontal hairline grid lines, spanning the chart's x-extent.
 *
 * @returns the decorative grid `<line>`s.
 */
function PkGrid() {
  return (
    <>
      {GRID_Y.map(y => (
        <line key={y} className="stroke-hairline" x1="20" y1={y} x2="440" y2={y} />
      ))}
    </>
  )
}

/**
 * The labelled chart SVG: grid lines, the estimated-activity curve (the
 * {@link PkLine} client island), the dot marking the current moment, and the
 * dose/today/next axis labels.
 *
 * What is deliberately absent is what the app does not draw. There is no
 * confidence band: the app publishes a single curve and computes no uncertainty
 * interval. There is no dashed projection series and no legend telling the two
 * apart: the app plots one line over a window that already runs into the future,
 * so a second, differently-styled series here would illustrate a distinction the
 * product does not make. `role="img"` + the `aria-label` make the decorative
 * inner shapes presentational.
 *
 * @returns the PK chart SVG.
 */
function PkChartSvg() {
  const t = useTranslations('nivel')

  return (
    <svg
      role="img"
      aria-label={t('chartAriaLabel')}
      viewBox="0 0 460 240"
      width="100%"
      preserveAspectRatio="xMidYMid meet"
    >
      <PkGrid />
      {/* the estimated-activity curve — draws on scroll */}
      <PkLine />
      {/* Current moment. The app marks "now" with a dot on the curve and nothing
          else — no rule, no second series — so this dot is the whole marker. */}
      <circle
        className="fill-primary filter-[drop-shadow(0_0_5px_var(--color-lime-a70))]"
        cx="250"
        cy="79"
        r="5"
      />
      <text className="fill-mute font-mono" fontSize="9" x="248" y="216" textAnchor="middle">
        {t('axisToday')}
      </text>
      <text className="fill-mute font-mono" fontSize="9" x="20" y="216">
        {t('axisDose')}
      </text>
      <text className="fill-mute font-mono" fontSize="9" x="440" y="216" textAnchor="end">
        {t('axisNext')}
      </text>
    </svg>
  )
}

/**
 * Pharmacokinetic activity chart card (`.pk-card`). A static Server
 * Component composing the gauge header and the labelled SVG; the single
 * interactive element — the curve that draws on scroll — is delegated to the
 * {@link PkLine} client island inside {@link PkChartSvg}.
 *
 * @returns the PK chart card filling the sticky-pin's `.pin-visual` slot.
 */
export function PkChart() {
  return (
    <div className="rounded-xl border border-hairline bg-surface-1 p-6 shadow-[0_24px_64px_rgba(0,0,0,0.55)]">
      <PkChartGauge />
      <PkChartSvg />
    </div>
  )
}
