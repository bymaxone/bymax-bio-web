/**
 * Pure keyboard-navigation math for an ARIA tablist (used by the app-tour
 * carousel). Kept framework-free and side-effect-free so it is unit-testable in
 * the Node environment and reused by the `'use client'` tablist controller,
 * which only has to apply the returned index to state + focus.
 */

/**
 * Resolve the tab index a navigation key should move selection to, following the
 * WAI-ARIA "tabs" keyboard pattern with wrap-around: `ArrowRight`/`ArrowLeft`
 * step by one (wrapping at the ends), `Home`/`End` jump to the first/last tab.
 *
 * Returns `null` for any non-navigation key so the caller knows not to
 * `preventDefault` (letting `Enter`/`Space`/`Tab` behave natively), and for an
 * empty tablist (`count <= 0`) where there is no valid target.
 *
 * @param current - the currently selected index (clamped into range defensively).
 * @param key - the `KeyboardEvent.key` value to interpret.
 * @param count - the number of tabs in the list.
 * @returns the next selected index, or `null` when the key is not a navigation key (or there are no tabs).
 */
export function nextTabIndex(current: number, key: string, count: number): number | null {
  if (count <= 0) return null

  // Clamp `current` so a stale/out-of-range value can never produce an
  // out-of-range result after the modular step.
  const safeCurrent = Math.min(Math.max(current, 0), count - 1)

  if (key === 'ArrowRight') return (safeCurrent + 1) % count
  if (key === 'ArrowLeft') return (safeCurrent - 1 + count) % count
  if (key === 'Home') return 0
  if (key === 'End') return count - 1

  // Any other key (Enter, Space, Tab, printable characters, …) is not tablist
  // navigation — let the browser handle it.
  return null
}
