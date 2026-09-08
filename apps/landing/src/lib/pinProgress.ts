/**
 * Pure scroll-progress math for the pharmacokinetic sticky-pin, extracted here
 * so it is unit-testable without a DOM. Mirrors the design preview's
 * `landing.js` sticky-pin frame switcher: a 300vh section whose scroll progress
 * selects which of N stacked text frames (and progress dots) is active.
 */

/**
 * Upper clamp for scroll progress. The preview caps progress at `0.999` (not
 * `1`) so that `floor(prog * frameCount)` lands on the **last** frame index
 * (`frameCount - 1`) instead of overshooting to `frameCount` at the very bottom
 * of the pinned range.
 */
const PROGRESS_CLAMP_MAX = 0.999

/**
 * Compute the active frame index from the pinned section's scroll position.
 * Reproduces the preview exactly:
 *
 * ```
 * total = sectionHeight - viewportHeight
 * prog  = clamp(-rectTop / total, 0, 0.999)
 * idx   = floor(prog * frameCount)
 * ```
 *
 * The section scrolls through `total` pixels while pinned; `-rectTop` is how far
 * its top has travelled above the viewport. The result is always a valid index
 * in `[0, frameCount - 1]` for `frameCount >= 1`.
 *
 * @param rectTop - the section's `getBoundingClientRect().top` (px; negative once pinned).
 * @param sectionHeight - the section's `offsetHeight` (px; the 300vh container).
 * @param viewportHeight - the viewport height (`window.innerHeight`, px).
 * @param frameCount - the number of stacked text frames (e.g. `3`).
 * @returns the active frame index; `0` when there are no frames or the pin range is non-positive (mobile/auto-height).
 */
export function computePinIndex(
  rectTop: number,
  sectionHeight: number,
  viewportHeight: number,
  frameCount: number
): number {
  // No frames → no valid index; the first (0) is the safe default.
  if (frameCount <= 0) return 0

  const total = sectionHeight - viewportHeight
  // On mobile the section collapses to auto height, so `total` is <= 0 and the
  // scroll math is meaningless (and would divide by zero / go negative) — the
  // static stack shows every frame, so the active index is simply the first.
  if (total <= 0) return 0

  const prog = Math.min(Math.max(-rectTop / total, 0), PROGRESS_CLAMP_MAX)
  return Math.floor(prog * frameCount)
}

/**
 * The document scroll position that makes a given frame the active one — the
 * inverse of {@link computePinIndex}, used by the clickable progress steps.
 *
 * Targets the MIDDLE of the frame's band (`(index + 0.5) / frameCount`) rather
 * than its start. Landing exactly on a boundary is a coin flip between two
 * frames once the browser rounds the scroll position, and a step that sometimes
 * activates its neighbour reads as broken.
 *
 * @param sectionTop - the section's distance from the top of the document (px).
 * @param sectionHeight - the section's `offsetHeight` (px; the 300vh container).
 * @param viewportHeight - the viewport height (`window.innerHeight`, px).
 * @param frameCount - the number of stacked text frames (e.g. `3`).
 * @param index - the frame to scroll to.
 * @returns the target `window.scrollY`; `sectionTop` when there is no pin range
 *   to scroll through (the collapsed mobile stack) or no frames, which simply
 *   brings the section into view.
 */
export function pinScrollTarget(
  sectionTop: number,
  sectionHeight: number,
  viewportHeight: number,
  frameCount: number,
  index: number
): number {
  if (frameCount <= 0) return sectionTop

  const total = sectionHeight - viewportHeight
  if (total <= 0) return sectionTop

  const progress = (index + 0.5) / frameCount
  return sectionTop + progress * total
}
