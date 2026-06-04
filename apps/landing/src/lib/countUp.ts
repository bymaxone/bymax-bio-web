/**
 * Pure count-up math for `MetricCounter`, extracted here so it is unit-testable
 * without a DOM. Mirrors the design preview's `landing.js` count animation:
 * a cubic ease-out applied to scroll-triggered metric counters.
 */

/**
 * Cubic ease-out — `1 - (1 - p)^3`. Maps linear progress `p ∈ [0, 1]` to an
 * eased value that starts fast and settles gently, matching the preview's
 * `eased` term so the counter decelerates into its final number.
 *
 * @param progress - linear progress, expected in `[0, 1]`.
 * @returns the eased progress (also in `[0, 1]` for inputs in `[0, 1]`).
 */
export function easeOutCubic(progress: number): number {
  return 1 - Math.pow(1 - progress, 3)
}

/**
 * Format a counter value the way the preview does: fixed decimals with an
 * optional prefix and suffix (e.g. `formatCount(86, 0, '', '%') → '86%'`).
 *
 * @param value - the numeric value to render.
 * @param decimals - fixed decimal places (default `0`).
 * @param prefix - text prepended before the number (default `''`).
 * @param suffix - text appended after the number (default `''`).
 * @returns the formatted display string.
 */
export function formatCount(value: number, decimals = 0, prefix = '', suffix = ''): string {
  return `${prefix}${value.toFixed(decimals)}${suffix}`
}
