import { type ReactNode } from 'react'

import { Pill } from '@/components/ui/Pill'

import { PkLine } from './PkLine'

/**
 * Card header: the mono label, the 38px estimated-level gauge value, and the
 * "No pico" status pill.
 *
 * @returns the PK gauge header row.
 */
function PkChartGauge() {
  return (
    <div className="mb-4 flex items-start justify-between">
      <div>
        <div className="mb-1 font-mono text-[10px] uppercase tracking-[1.6px] text-mute">
          Nível estimado · Retatrutida
        </div>
        <div className="font-display text-[38px] leading-none text-ink-strong [&_small]:text-[16px] [&_small]:text-primary">
          11,7<small> mg</small>
        </div>
      </div>
      <Pill variant="success">No pico</Pill>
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
 * The labelled chart SVG: grid lines, confidence band, the measured line (the
 * {@link PkLine} client island), the dashed projection, the "now" marker, the
 * data dot, and the Hoje/Dose/Próxima axis labels. `role="img"` + the
 * `aria-label` make the decorative inner shapes presentational. Coordinates and
 * `d` attributes are copied verbatim from the preview.
 *
 * @returns the PK chart SVG.
 */
function PkChartSvg() {
  return (
    <svg
      role="img"
      aria-label="Curva de concentração estimada do medicamento na corrente — sobe até o pico de hoje e decai até a próxima dose"
      viewBox="0 0 460 240"
      width="100%"
      preserveAspectRatio="xMidYMid meet"
    >
      <PkGrid />
      {/* confidence band */}
      <path
        className="fill-lime-a13"
        d="M20 175 L70 150 L120 95 L170 70 L220 58 Q235 56 250 62 L250 96 Q235 88 220 92 L170 104 L120 128 L70 172 L20 192 Z"
      />
      {/* measured line — draws on scroll */}
      <PkLine />
      {/* projected decay (dashed) */}
      <path
        className="fill-none stroke-primary-soft opacity-[0.85] [stroke-dasharray:6_6]"
        strokeWidth={2}
        d="M250 79 Q300 110 340 140 T440 178"
      />
      {/* now marker */}
      <line
        className="stroke-hairline-strong [stroke-dasharray:3_3]"
        x1="250"
        y1="30"
        x2="250"
        y2="200"
      />
      <circle
        className="fill-primary filter-[drop-shadow(0_0_5px_var(--color-lime-a70))]"
        cx="250"
        cy="79"
        r="5"
      />
      <text className="fill-mute font-mono" fontSize="9" x="248" y="216" textAnchor="middle">
        Hoje
      </text>
      <text className="fill-mute font-mono" fontSize="9" x="20" y="216">
        Dose
      </text>
      <text className="fill-mute font-mono" fontSize="9" x="440" y="216" textAnchor="end">
        Próxima
      </text>
    </svg>
  )
}

/**
 * One legend entry: a decorative line/dash/band marker followed by its label.
 *
 * @param props.marker - the decorative swatch element.
 * @param props.label - the entry text.
 * @returns the legend entry.
 */
function PkLegendItem({ marker, label }: { marker: ReactNode; label: string }) {
  return (
    <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-mute">
      {marker}
      {label}
    </span>
  )
}

/**
 * The three-item chart legend: solid "Medido", dashed "Projeção", and the band
 * swatch "Margem".
 *
 * @returns the legend row.
 */
function PkChartLegend() {
  return (
    <div className="mt-4 flex flex-wrap gap-4">
      <PkLegendItem
        label="Medido"
        marker={
          <span
            aria-hidden="true"
            className="inline-block h-0 w-[14px] border-t-2 border-primary"
          />
        }
      />
      <PkLegendItem
        label="Projeção"
        marker={
          <span
            aria-hidden="true"
            className="inline-block h-0 w-[14px] border-t-2 border-dashed border-primary-soft"
          />
        }
      />
      <PkLegendItem
        label="Margem"
        marker={
          <span
            aria-hidden="true"
            className="inline-block h-2 w-[14px] rounded-[2px] bg-lime-a18"
          />
        }
      />
    </div>
  )
}

/**
 * Pharmacokinetic concentration chart card (`.pk-card`). A static Server
 * Component composing the gauge header, the labelled SVG, and the legend; the
 * single interactive element — the measured curve that draws on scroll — is
 * delegated to the {@link PkLine} client island inside {@link PkChartSvg}.
 *
 * @returns the PK chart card filling the sticky-pin's `.pin-visual` slot.
 */
export function PkChart() {
  return (
    <div className="rounded-xl border border-hairline bg-surface-1 p-6 shadow-[0_24px_64px_rgba(0,0,0,0.55)]">
      <PkChartGauge />
      <PkChartSvg />
      <PkChartLegend />
    </div>
  )
}
