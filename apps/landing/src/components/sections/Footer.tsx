import { type ReactNode } from 'react'

import Image from 'next/image'

import { useTranslations } from 'next-intl'

import { Container } from '@/components/ui/Container'
import { CopyrightLine } from '@/components/ui/CopyrightLine'
import { StoreBadge } from '@/components/ui/StoreBadge'
import { Link } from '@/i18n/routing'
import { SOCIAL_LINKS, type SocialNetwork } from '@/lib/seo'

/** Human-readable text for one footer link, read from the catalog. */
type FooterLinkText = { label: string }

/** One footer column's text content (heading + ordered link labels). */
type FooterColumnText = { heading: string; links: FooterLinkText[] }

/**
 * Href targets for each footer column, paired by index to the catalog's
 * `footer.columns` array: first the in-page product anchors, then the real legal
 * routes (root-relative, so they render as Next `<Link>`).
 *
 * A column belongs here only once its pages exist: a footer link that silently
 * does nothing costs more trust than the SEO surface it is meant to hold, so a
 * "Trackers" or "Tools" column waits for real routes rather than pointing every
 * entry at an inert `#`.
 */
const LINK_HREFS: ReadonlyArray<readonly string[]> = [
  ['#recursos', '#nivel', '#privacidade', '#precos', '#faq'],
  ['/privacidade', '/termos', '/aviso-medico']
]

/** Brand glyph per social network, keyed to {@link SOCIAL_LINKS}. */
const SOCIAL_GLYPHS: Record<SocialNetwork, ReactNode> = {
  instagram: (
    <>
      <rect x="2" y="2" width="20" height="20" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1.2" fill="currentColor" stroke="none" />
    </>
  ),
  tiktok: <path d="M15.5 3v9.9a3.6 3.6 0 1 1-3-3.55M15.5 3c.4 2.2 1.9 3.7 4.2 3.9" />,
  x: <path d="M4 3l7.2 9.3L4.3 21M20 3l-7 8.1M9.6 12.4L20 21h-3.6L4 3h3.6" />
}

/**
 * The follow row — one icon link per social profile, using the same accounts the
 * mobile app opens from Settings › About. Each anchor carries its own label, so
 * the glyphs stay decorative.
 *
 * @returns the social links list.
 */
function SocialRow() {
  const t = useTranslations('footer.social')

  return (
    <div>
      <h3 className="mb-2 font-mono text-[11px] font-medium uppercase tracking-[2px] text-mute">
        {t('heading')}
      </h3>
      <ul className="flex items-center gap-2">
        {(Object.keys(SOCIAL_LINKS) as SocialNetwork[]).map(network => (
          <li key={network}>
            <a
              href={SOCIAL_LINKS[network]}
              aria-label={t(network)}
              target="_blank"
              rel="noreferrer noopener"
              className="inline-flex size-9 items-center justify-center rounded-sm border border-hairline text-body transition-colors duration-150 hover:border-primary-soft hover:text-ink"
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth={1.6}
                aria-hidden="true"
                className="size-[18px]"
              >
                {SOCIAL_GLYPHS[network]}
              </svg>
            </a>
          </li>
        ))}
      </ul>
    </div>
  )
}

/**
 * The footer's wide first column: logo and wordmark, the blurb and the two
 * app-store badges. The follow row is a sibling grid item rather than part of
 * this column, so the stacked mobile order can slot the product links between
 * the badges and it.
 *
 * The badges render without an `href` while the store listings do not exist, so
 * they show as labelled "coming soon" graphics rather than links that go
 * nowhere (see {@link StoreBadge}). The block carries the `download` anchor
 * that every download button on the page points at.
 *
 * @returns the brand column.
 */
function BrandColumn() {
  const t = useTranslations('footer')

  return (
    <div>
      <div className="mb-3 flex items-center gap-2">
        <Image
          src="/assets/logo-helix-cut.png"
          alt=""
          aria-hidden="true"
          width={34}
          height={34}
          loading="lazy"
          className="rounded-md object-cover"
        />
        <span className="font-display text-[22px] text-primary">{t('brand')}</span>
      </div>
      <p className="max-w-[280px] font-body text-sm leading-normal text-body">{t('blurb')}</p>
      {/* Every download call to action on the page lands here — the one place
          the store badges live, so the sticky nav's height is compensated for
          when the anchor is followed. */}
      <div id="download" className="mt-4 flex scroll-mt-24 flex-col gap-2">
        <StoreBadge store="apple" />
        <StoreBadge store="google" />
      </div>
    </div>
  )
}

/**
 * One heading-plus-links footer column. Hrefs come from {@link LINK_HREFS},
 * paired to the catalog by column and link index.
 *
 * A root-relative href is a real route (the legal pages) and renders as a Next
 * `<Link>` for client-side navigation; a hash anchor stays a plain `<a>`.
 *
 * @param props.column - the column's heading and ordered link labels.
 * @param props.columnIndex - its position, which selects the matching href row.
 * @param props.className - optional grid-placement classes for the column.
 * @returns the footer column.
 */
function LinkColumn({
  column,
  columnIndex,
  className
}: {
  column: FooterColumnText
  columnIndex: number
  className?: string
}) {
  const linkClassName = 'text-sm text-body transition-colors duration-150 hover:text-ink'

  return (
    <div className={className}>
      <h3 className="mb-3 font-mono text-[11px] font-medium uppercase tracking-[2px] text-mute">
        {column.heading}
      </h3>
      <ul className="flex flex-col gap-2">
        {column.links.map((link, linkIndex) => {
          const href = LINK_HREFS[columnIndex]?.[linkIndex] ?? '#'

          return (
            <li key={link.label}>
              {href.startsWith('/') ? (
                <Link href={href} className={linkClassName}>
                  {link.label}
                </Link>
              ) : (
                <a href={href} className={linkClassName}>
                  {link.label}
                </a>
              )}
            </li>
          )
        })}
      </ul>
    </div>
  )
}

/**
 * Site footer — a Server Component reproducing the preview's `.footer`. A
 * three-column grid ({@link BrandColumn} + product + legal, with the follow row
 * wrapping under the brand column) collapses to a single stacked column below
 * 900px, reordered so the product links sit right under the store badges and
 * above the follow row: brand, product, follow, legal. Below the grid sit the
 * medical disclaimer and the bottom meta row. Column headings are mono uppercase.
 *
 * @returns the site footer.
 */
export function Footer() {
  const t = useTranslations('footer')
  const columns = t.raw('columns') as FooterColumnText[]

  // Below 768px StickyCta is fixed to the bottom of the viewport, so the
  // footer's closing rows need clearance to stay readable beneath it. 112px
  // covers the bar at its tallest: 93px, the three-line tagline a 320px screen
  // produces.
  return (
    <footer className="border-t border-hairline pt-16 pb-8 max-[768px]:pb-28">
      <Container>
        <div className="grid grid-cols-[2fr_1fr_1fr] gap-8 max-[900px]:grid-cols-1 max-[900px]:gap-7">
          <BrandColumn />

          {columns.map((column, columnIndex) => (
            <LinkColumn
              key={column.heading}
              column={column}
              columnIndex={columnIndex}
              className={columnIndex === columns.length - 1 ? 'max-[900px]:order-last' : undefined}
            />
          ))}

          {/* Fourth grid item: wraps under the brand column on desktop, sits
              between the product links and the legal column when stacked. */}
          <SocialRow />
        </div>

        <p className="mt-12 max-w-[760px] border-t border-hairline pt-4 text-[13px] text-mute">
          {t('disclaimer')}
        </p>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 font-mono text-xs text-subtle">
          <CopyrightLine namespace="footer" serverYear={new Date().getFullYear()} />
        </div>
      </Container>
    </footer>
  )
}
