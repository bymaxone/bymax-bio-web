import { type HTMLAttributes } from 'react'

import { cn } from '@/lib/cn'

/**
 * Small "live" status pill reproducing `.live-card`: a surface-2, hairline,
 * pill-radius chip with a leading 7px lime dot that pulses via the global
 * `live-pulse` keyframe (e.g. a pre-launch status label). Server Component — the pulse
 * is pure CSS and is neutralized under reduced motion (`motion-reduce`).
 *
 * @param props.className - extra classes merged last via {@link cn}.
 * @param props.children - the status label.
 * @returns the live-status pill span.
 */
export function LiveCard({ className, children, ...rest }: HTMLAttributes<HTMLSpanElement>) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-2 rounded-pill border border-hairline bg-surface-2 px-[15px] py-2 text-[13px] font-medium text-ink',
        className
      )}
      {...rest}
    >
      <span
        aria-hidden="true"
        className="size-[7px] rounded-full bg-primary shadow-[0_0_8px_var(--color-primary)] animate-[live-pulse_2s_ease-in-out_infinite] motion-reduce:animate-none"
      />
      {children}
    </span>
  )
}
