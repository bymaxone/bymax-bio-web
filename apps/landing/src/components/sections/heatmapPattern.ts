/**
 * Adherence heatmap pattern — the 90-day grid (15 columns × 6 rows) the
 * preview hardcodes. Each value is an intensity level `0–4`: `0` is an empty
 * (unlogged) day and `1–4` map to the lime alpha ladder (`l1`–`l4`) when the
 * cell fills in. Ported verbatim from the preview's inline heatmap script so the
 * rendered pattern matches pixel-for-pixel.
 */
export const HEATMAP_PATTERN: readonly number[] = [
  0, 2, 3, 4, 1, 0, 3, 4, 2, 3, 4, 4, 1, 2, 3, 4, 3, 2, 0, 4, 3, 4, 2, 1, 3, 4, 4, 2, 3, 4, 2, 4, 3,
  4, 1, 0, 3, 4, 4, 2, 3, 1, 4, 3, 4, 3, 2, 4, 4, 3, 4, 2, 1, 3, 4, 0, 2, 4, 3, 4, 4, 3, 2, 4, 4, 1,
  3, 4, 2, 3, 4, 4, 3, 0, 2, 3, 4, 4, 2, 3, 4, 4, 1, 2, 4, 3, 4, 2, 3, 4
] as const
