import { type HTMLAttributes, type ReactNode } from 'react'

import { cn } from '@/lib/cn'

type GlassHudProps = Omit<HTMLAttributes<HTMLDivElement>, 'children'> & {
  /** Mono uppercase caption (`.hud-label`). */
  label: ReactNode
  /** Serif value (`.hud-value`) — wrap units in `<small>` to render them lime. */
  value: ReactNode
  /**
   * Extra classes for the value span, merged last via {@link cn}. The default is
   * the hero's 24px; the reminder HUDs in the register section pass a smaller
   * `text-[17px]` so a longer label fits the chip.
   */
  valueClassName?: string
}

/**
 * Frosted floating HUD card reproducing `.hud`: a translucent dark surface with
 * a 13px backdrop blur, a lime-faint border, and a layered drop + inset
 * highlight shadow. Holds a mono uppercase `label` over an Instrument-Serif
 * `value`; a `<small>` inside `value` renders lime (e.g. a unit). Server
 * Component — no JS, pure compositing.
 *
 * The frosted surface is `bg-surface-1/62` — the surface-1 token at 62% alpha,
 * equal to the preview's `rgba(19,16,21,0.62)`; the border uses the
 * `--color-lime-a18` token. The explicit `-webkit-backdrop-filter` keeps the
 * blur in older Safari.
 *
 * @param props.label - the mono caption.
 * @param props.value - the serif value (optionally with a `<small>` unit).
 * @param props.className - position/extra classes merged last via {@link cn}.
 * @returns the frosted HUD card.
 */
export function GlassHud({ label, value, valueClassName, className, ...rest }: GlassHudProps) {
  return (
    <div
      className={cn(
        'flex flex-col gap-[3px] rounded-lg border border-lime-a18 bg-surface-1/62 px-[15px] py-[11px] shadow-[0_12px_36px_rgba(0,0,0,0.5),inset_0_1px_0_rgba(255,255,255,0.04)] backdrop-blur-[13px] [-webkit-backdrop-filter:blur(13px)]',
        className
      )}
      {...rest}
    >
      <span className="font-mono text-[9.5px] uppercase tracking-[1.6px] text-mute">{label}</span>
      <span
        className={cn(
          'font-display text-[24px] leading-none text-ink-strong [&_small]:text-[13px] [&_small]:text-primary',
          valueClassName
        )}
      >
        {value}
      </span>
    </div>
  )
}
