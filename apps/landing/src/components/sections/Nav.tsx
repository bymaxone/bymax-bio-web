import { useTranslations } from 'next-intl'

import { LanguageSwitcher } from '@/components/LanguageSwitcher'
import { Link } from '@/components/ui/AppLink'
import { BrandLockup } from '@/components/ui/BrandLockup'
import { Button } from '@/components/ui/Button'
import { Container } from '@/components/ui/Container'
import { publishedGuides } from '@/lib/guides'

/** In-page anchor targets for the primary nav links, paired by index to `nav.links`. */
const NAV_HREFS: readonly string[] = ['#features', '#activity', '#privacy', '#pricing', '#faq']

/**
 * The centre link row: the five in-page anchors, then the guides route once a
 * guide is published. Hidden below 900px, where the guides link moves beside
 * the language switch.
 *
 * @param props.hasGuides - whether any guide is published.
 * @returns the link row.
 */
function NavLinks({ hasGuides }: { hasGuides: boolean }) {
  const t = useTranslations('nav')
  const links = t.raw('links') as { label: string }[]
  return (
    <div className="flex gap-6 max-[900px]:hidden">
      {NAV_HREFS.map((href, index) => (
        <a
          key={href}
          href={href}
          className="text-sm text-body transition-colors duration-150 hover:text-ink"
        >
          {links[index]?.label}
        </a>
      ))}
      {/* A route, not an anchor: it leads out of the page, so it closes the row. */}
      {hasGuides ? (
        <Link
          href="/guides"
          className="text-sm text-body transition-colors duration-150 hover:text-ink"
        >
          {t('guides')}
        </Link>
      ) : null}
    </div>
  )
}

/**
 * Sticky, frosted-glass top navigation — a Server Component reproducing the
 * preview's `.nav`. The bar pins to the top with a translucent canvas tint and a
 * 14px backdrop blur over scrolled content, a 1px bottom hairline, and a 66px
 * inner height. Left: the brand (helix logo + serif wordmark). Centre: five
 * anchor links, then the guides route once a guide is published. Right: the
 * functional {@link LanguageSwitcher} and the primary CTA.
 *
 * Below 900px the link row collapses and the switcher keeps only its globe (the
 * preview has no hamburger — sections are reached via the mobile sticky CTA +
 * footer), and the guides link moves from the row to sit beside the switcher.
 *
 * Below 768px the CTA goes too, at the width where {@link StickyCta} takes over.
 * Kept, it would only ever duplicate a button already in view — the hero's until
 * the hero scrolls away, the sticky bar's after — and two identical lime buttons
 * pinned to opposite edges split the page's focus. The bar is the one to keep on
 * a phone: thumb's reach, and a tagline beside the action.
 *
 * The frosted tint is `bg-canvas/78` — the canvas token
 * at 78% alpha, equal to the preview's one-off `rgba(8,7,13,0.78)` — and the
 * `-webkit-` prefix keeps the blur in older Safari.
 *
 * @returns the sticky navigation bar.
 */
export function Nav() {
  const t = useTranslations('nav')
  const hasGuides = publishedGuides().length > 0

  return (
    <nav
      aria-label={t('ariaLabel')}
      className="sticky top-0 z-100 border-b border-hairline bg-canvas/78 backdrop-blur-[14px] [-webkit-backdrop-filter:blur(14px)]"
    >
      <Container className="flex h-16.5 items-center justify-between">
        <a href="#top" className="inline-flex">
          <BrandLockup name={t('brand')} />
        </a>

        <NavLinks hasGuides={hasGuides} />

        <div className="flex items-center gap-3">
          {/* Below 900px the link row is gone, so the guides link stays within
              reach here, beside the language switch; above it, it joins the row. */}
          {hasGuides ? (
            <Link
              href="/guides"
              className="text-sm text-body transition-colors duration-150 hover:text-ink min-[901px]:hidden"
            >
              {t('guides')}
            </Link>
          ) : null}
          <LanguageSwitcher />
          <Button variant="primary" href="#download" className="max-[768px]:hidden">
            {t('cta')}
          </Button>
        </div>
      </Container>
    </nav>
  )
}
