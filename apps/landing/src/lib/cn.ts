import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'

/**
 * Compose conditional class names and resolve Tailwind utility conflicts.
 *
 * Runs the inputs through clsx (strings, arrays, and conditional objects) and
 * then tailwind-merge, so conflicting utilities collapse last-wins
 * (`cn('p-2', 'p-4')` → `'p-4'`) while distinct ones are preserved.
 *
 * @param inputs - any clsx ClassValue: strings, arrays, or `{ [className: string]: boolean }` maps.
 * @returns the merged, conflict-free class string (`''` when nothing applies).
 */
export function cn(...inputs: ClassValue[]): string {
  return twMerge(clsx(inputs))
}
