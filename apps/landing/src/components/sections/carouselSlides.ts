/**
 * The five app-tour carousel slides — the structural source of truth for the
 * stable ids and the cross-fading phone screenshots. The visible copy (tab
 * label, frame label, headline, body, and alt text) lives in the `carousel`
 * message catalog as a parallel `slides` array, indexed by position; this array
 * keeps only the non-string structure so ordering stays in one place. The
 * `Carousel` Server Component pairs each entry with its catalog slide by index
 * and resolves the screenshot for the page's locale via `screenAsset`.
 */

import { type AppScreen } from '@/lib/screens'

/** One carousel slide's structure: a stable id and its phone screenshot. */
export type CarouselSlide = {
  /** Stable id used to build the tab/panel `id` + `aria-controls` pair. */
  readonly id: string
  /** Which app screen the slide shows; the locale picks the actual file. */
  readonly screen: AppScreen
}

/** Document order: dashboard · dose-log · progress · metrics · catalog. */
export const CAROUSEL_SLIDES: readonly CarouselSlide[] = [
  { id: 'dashboard', screen: 'home' },
  { id: 'aplicacao', screen: 'register' },
  { id: 'progresso', screen: 'progress' },
  { id: 'metricas', screen: 'metrics' },
  { id: 'catalogo', screen: 'catalog' }
] as const
