/**
 * The five app-tour carousel slides — the single source of truth for the tab
 * labels, the cross-fading phone screenshots, and the caption panels. The
 * `Carousel` Server Component renders the static markup from this array and the
 * client tablist controller drives selection over it, so the copy and ordering
 * live in exactly one place. Copy is verbatim pt-BR from the preview
 * (`docs/landing/preview/Bymax Bio Landing.html`); the copy is extracted into
 * the i18n message catalogs when localisation is wired. Images resolve from
 * `apps/landing/public/assets/`.
 */

/** One carousel slide: a tab, its phone screenshot, and the caption panel. */
export type CarouselSlide = {
  /** Stable id used to build the tab/panel `id` + `aria-controls` pair. */
  readonly id: string
  /** Tab label (the `.carousel-tab` text). */
  readonly tab: string
  /** Mono caption label above the panel headline (the `.frame-num`). */
  readonly frameNum: string
  /** Panel headline (`display-md`). */
  readonly title: string
  /** Panel body paragraph (`body-lg`). */
  readonly body: string
  /** Public path of the phone screenshot served via `next/image`. */
  readonly image: string
  /** Alt text for the screenshot (verbatim from the preview). */
  readonly alt: string
}

/** Document order: Dashboard · Aplicação · Progresso · Métricas · Catálogo. */
export const CAROUSEL_SLIDES: readonly CarouselSlide[] = [
  {
    id: 'dashboard',
    tab: 'Dashboard',
    frameNum: 'Dashboard',
    title: 'Veja o próximo passo do seu dia.',
    body: 'Próxima dose com countdown, resumo da semana, peso e efeitos — e o botão de registrar sempre à mão.',
    image: '/assets/screen-home.png',
    alt: 'Dashboard'
  },
  {
    id: 'aplicacao',
    tab: 'Aplicação',
    frameNum: 'Aplicação',
    title: 'Registre a aplicação e o sítio.',
    body: 'Quatro toques e um boneco 2D para rotacionar o local de injeção com inteligência.',
    image: '/assets/screen-register.png',
    alt: 'Aplicação'
  },
  {
    id: 'progresso',
    tab: 'Progresso',
    frameNum: 'Progresso',
    title: 'Acompanhe o peso e as medidas.',
    body: 'Heatmap de adesão, curva de peso e cintura, quadril, peito e braço — tudo correlacionado.',
    image: '/assets/screen-progress.png',
    alt: 'Progresso'
  },
  {
    id: 'metricas',
    tab: 'Métricas',
    frameNum: 'Métricas',
    title: 'Monitore efeitos e bem-estar.',
    body: 'Peso, medidas, efeitos colaterais (1–5), nutrição e ciclo — um menu radial para registrar em segundos.',
    image: '/assets/screen-metrics.png',
    alt: 'Métricas'
  },
  {
    id: 'catalogo',
    tab: 'Catálogo',
    frameNum: 'Catálogo',
    title: 'Não é só GLP-1.',
    body: '21 medicamentos curados — peptídeos, hormônios e injetáveis — além dos seus customizados.',
    image: '/assets/screen-settings.png',
    alt: 'Catálogo de medicamentos'
  }
] as const
