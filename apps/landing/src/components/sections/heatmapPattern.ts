/**
 * Adherence heatmap pattern — the 90-day grid (15 columns × 6 rows) drawn
 * beside the section's two counters. Each value is an intensity level `0–4`:
 * `0` is an empty (unlogged) day and `1–4` map to the lime alpha ladder
 * (`l1`–`l4`) when the cell fills in.
 *
 * Exactly 72 of the 90 cells are filled, because the counters next to the grid
 * read 79% adherence over 72 logged days from the seeded protocol the carousel
 * screenshots show. The fill count is not decorative: it is the same figure the
 * card states, drawn, so a grid whose filled count drifts from the counter
 * contradicts it in the same eyeful. Recapture the screens and all three move
 * together.
 */
export const HEATMAP_PATTERN: readonly number[] = [
  1, 4, 1, 4, 3, 3, 0, 3, 4, 3, 2, 0, 3, 4, 0, 1, 4, 4, 3, 4, 2, 4, 0, 4, 3, 0, 4, 3, 4, 4, 4, 4, 4,
  0, 3, 4, 2, 1, 0, 4, 0, 4, 1, 4, 0, 1, 4, 4, 4, 3, 4, 0, 1, 4, 0, 4, 2, 3, 2, 4, 0, 4, 2, 4, 4, 3,
  0, 1, 4, 2, 0, 4, 2, 0, 0, 1, 2, 0, 3, 0, 4, 1, 1, 1, 3, 1, 4, 4, 3, 3
] as const
