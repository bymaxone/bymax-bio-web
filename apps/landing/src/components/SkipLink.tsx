import { useTranslations } from 'next-intl'

/**
 * Skip-to-content link — the first focusable element in the document.
 *
 * The landing runs past twelve sections before the footer, and the sticky nav
 * repeats five anchors on every page, so a keyboard or screen-reader user had to
 * tab through the whole navigation on each load to reach the content. This link
 * is visually hidden until it takes focus, at which point it paints as a normal
 * focus ring in the top-left corner and jumps to `#main`.
 *
 * It lives in the root layout rather than in a page so every route — the home
 * page, the three legal pages, and the 404 — gets it from one place.
 *
 * @returns the skip link.
 */
export function SkipLink() {
  const t = useTranslations('nav')

  return (
    <a
      href="#main"
      className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-200 focus:rounded-sm focus:border focus:border-primary focus:bg-canvas focus:px-4 focus:py-2 focus:font-body focus:text-sm focus:font-semibold focus:text-ink"
    >
      {t('skipToContent')}
    </a>
  )
}
