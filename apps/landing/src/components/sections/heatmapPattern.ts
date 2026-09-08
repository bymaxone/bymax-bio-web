/**
 * Adherence heatmap pattern — the 90-day grid (15 columns × 6 rows) drawn
 * beside the section's two counters. Each value is an intensity level `0-4`:
 * `0` is an empty (unlogged) day and `1-4` map to the lime alpha ladder
 * (`l1`-`l4`) when the cell fills in.
 *
 * Exactly 80 of the 90 cells are filled, because the counter beside the grid
 * reads 80 logged days over the same window and the two must not contradict
 * each other in one eyeful. The ten blanks sit every ninth day, where the
 * seeded protocol skips its daily peptide.
 *
 * The adherence counter is a DIFFERENT measure and is deliberately NOT the fill
 * ratio: the app weighs each day against the doses expected that day, so these
 * 80 logged days out of 90 read as 79% adherence, not 89%. Recapture the screens
 * and both counters move with the app.
 */
export const HEATMAP_PATTERN: readonly number[] = [
  3, 2, 4, 1, 0, 1, 1, 3, 1, 2, 1, 1, 4, 0, 4, 1, 2, 1, 4, 1, 1, 2, 0, 1, 4, 1, 2, 1, 2, 3, 4, 0, 2,
  1, 3, 2, 1, 2, 3, 1, 0, 1, 1, 2, 4, 4, 3, 4, 4, 0, 3, 3, 2, 2, 2, 1, 3, 4, 0, 3, 4, 3, 1, 1, 4, 2,
  3, 0, 2, 4, 4, 1, 1, 3, 3, 3, 0, 4, 4, 1, 1, 3, 4, 1, 1, 0, 3, 4, 3, 4
] as const
