/**
 * The five app-tour carousel slides — the structural source of truth for the
 * stable ids and the cross-fading phone screenshots. The visible copy (tab
 * label, frame label, headline, body, and alt text) lives in the `carousel`
 * message catalog as a parallel `slides` array, indexed by position; this array
 * keeps only the non-string structure so ordering stays in one place. The
 * `Carousel` Server Component pairs each entry with its catalog slide by index.
 * Images resolve from `apps/landing/public/assets/`.
 */

/** One carousel slide's structure: a stable id and its phone screenshot. */
export type CarouselSlide = {
  /** Stable id used to build the tab/panel `id` + `aria-controls` pair. */
  readonly id: string
  /** Public path of the phone screenshot served via `next/image`. */
  readonly image: string
}

/** Document order: dashboard · dose-log · progress · metrics · catalog. */
export const CAROUSEL_SLIDES: readonly CarouselSlide[] = [
  { id: 'dashboard', image: '/assets/screen-home.png' },
  { id: 'aplicacao', image: '/assets/screen-register.png' },
  { id: 'progresso', image: '/assets/screen-progress.png' },
  { id: 'metricas', image: '/assets/screen-metrics.png' },
  { id: 'catalogo', image: '/assets/screen-settings.png' }
] as const
