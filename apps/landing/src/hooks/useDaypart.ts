'use client'

/**
 * The visitor's current time of day, for choosing which home screenshot the
 * page shows.
 *
 * Layer: hook. It lives here rather than in `src/lib/` because that directory
 * is the pure-helper tree the coverage gate holds at 100%, and the testable
 * half of this behaviour — `daypartFor` — already lives there and is covered.
 * What remains here is `useSyncExternalStore` wiring, which the Node test
 * environment cannot exercise.
 *
 * Built on `useSyncExternalStore` so the server and the first client render
 * agree on `'morning'` (no hydration mismatch), and the real value takes over
 * immediately after hydration without a flash of the wrong greeting turning
 * into a second one later.
 */

import { useSyncExternalStore } from 'react'

import { type Daypart, daypartFor } from '@/lib/screens'

/** No subscription: the value only needs to be right at hydration time. */
function subscribe(): () => void {
  return () => {}
}

function getSnapshot(): Daypart {
  return daypartFor(new Date().getHours())
}

function getServerSnapshot(): Daypart {
  return 'morning'
}

/**
 * Returns the {@link Daypart} matching the visitor's local clock.
 *
 * @returns `'morning'` during server rendering and hydration, then the real
 *   value.
 */
export function useDaypart(): Daypart {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot)
}
