import { type ReactNode } from 'react'

import Image from 'next/image'
import Link from 'next/link'

import { Container } from '@/components/ui/Container'

/** One footer link with its label and href. */
type FooterLink = { label: string; href: string }

/**
 * The four footer link columns. The Legal column points at the real legal
 * routes (`/privacidade`, `/termos`, `/aviso-medico`); the remaining columns
 * are in-page hash anchors (`#…`) or inert `#` placeholders for routes that do
 * not exist yet (trackers, tools). Root-relative hrefs render as Next `<Link>`.
 */
const LINK_COLUMNS: ReadonlyArray<{ heading: string; links: readonly FooterLink[] }> = [
  {
    heading: 'Trackers',
    links: [
      { label: 'Tracker de Ozempic', href: '#' },
      { label: 'Tracker de Wegovy', href: '#' },
      { label: 'Tracker de Mounjaro', href: '#' },
      { label: 'Tracker de Zepbound', href: '#' },
      { label: 'Tracker de Peptídeos', href: '#' },
      { label: 'Tracker de TRT', href: '#' }
    ]
  },
  {
    heading: 'Produto',
    links: [
      { label: 'Recursos', href: '#recursos' },
      { label: 'Nível na corrente', href: '#nivel' },
      { label: 'Privacidade', href: '#privacidade' },
      { label: 'Preços', href: '#precos' },
      { label: 'FAQ', href: '#faq' }
    ]
  },
  {
    heading: 'Ferramentas',
    links: [
      { label: 'Calculadora de reconstituição', href: '#' },
      { label: 'Plotter de nível', href: '#' }
    ]
  },
  {
    heading: 'Legal',
    links: [
      { label: 'Privacidade', href: '/privacidade' },
      { label: 'Termos de Uso', href: '/termos' },
      { label: 'Aviso Médico', href: '/aviso-medico' }
    ]
  }
]

/**
 * One app-store download badge — a hairline chip with a brand glyph and the
 * two-line "Download on the / App Store" caption. Hrefs are inert `#`
 * placeholders until the real App Store / Google Play listing URLs exist.
 *
 * @param props.href - the store listing URL (`#` placeholder for now).
 * @param props.label - accessible label naming the store (icon is decorative).
 * @param props.icon - the brand glyph SVG.
 * @param props.caption - small top line (e.g. "Download on the").
 * @param props.name - bold store name (e.g. "App Store").
 * @returns the store badge anchor.
 */
function StoreBadge({
  href,
  label,
  icon,
  caption,
  name
}: {
  href: string
  label: string
  icon: ReactNode
  caption: string
  name: string
}) {
  return (
    <a
      href={href}
      aria-label={label}
      className="inline-flex min-w-[152px] items-center gap-3 rounded-md border border-hairline bg-surface-2 px-4 py-2.5 transition-[border-color,background] duration-200 hover:border-primary-soft hover:bg-surface-3"
    >
      {icon}
      <span className="flex flex-col gap-px">
        <span className="font-body text-[10px] leading-[1.2] text-mute">{caption}</span>
        <span className="font-body text-sm font-semibold leading-[1.2] text-ink-strong">
          {name}
        </span>
      </span>
    </a>
  )
}

/** Apple logo glyph for the App Store badge (decorative; fill follows color). */
const AppleGlyph = (
  <svg
    viewBox="0 0 24 24"
    fill="currentColor"
    aria-hidden="true"
    className="size-5 shrink-0 text-ink-strong"
  >
    <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z" />
  </svg>
)

/** Google Play glyph for the Play Store badge (decorative; fill follows color). */
const PlayGlyph = (
  <svg
    viewBox="0 0 24 24"
    fill="currentColor"
    aria-hidden="true"
    className="size-5 shrink-0 text-ink-strong"
  >
    <path d="M3.18 23.76c.3.17.64.24.99.2l11.94-11.94L12 8l-8.82 8.82v6.14c0 .3.08.58.22.8zM20.06 9.6L17.5 8.1l-3.21 3.21 3.21 3.21 2.59-1.52a1.74 1.74 0 000-3.4zM3.18.24C3.04.46 2.96.74 2.96 1.04v6.14L12 10.5l4.11-4.11L4.17.04a1.74 1.74 0 00-.99.2z" />
  </svg>
)

/**
 * Site footer — a Server Component reproducing the preview's `.footer`. A
 * five-column grid (brand + four link columns) collapses to two columns below
 * 900px; the brand column carries the logo, wordmark, blurb, and the two
 * app-store badges. Below the grid sit the medical disclaimer and the bottom
 * meta row. Column headings are mono uppercase; copy is verbatim pt-BR.
 *
 * @returns the site footer.
 */
export function Footer() {
  return (
    <footer className="border-t border-hairline pt-16 pb-8">
      <Container>
        <div className="grid grid-cols-[2fr_1fr_1fr_1fr_1fr] gap-8 max-[900px]:grid-cols-2 max-[900px]:gap-6">
          <div>
            <div className="mb-3 flex items-center gap-2">
              <Image
                src="/assets/logo-helix-cut.png"
                alt="Bymax Bio"
                width={34}
                height={34}
                className="rounded-md object-cover"
              />
              <span className="font-display text-[22px] text-primary">Bymax Bio</span>
            </div>
            <p className="max-w-[280px] font-body text-sm leading-normal text-body">
              Seu protocolo, em tempo real. Tracker privacy-first para GLP-1, peptídeos, TRT e
              vitaminas injetáveis.
            </p>
            <div className="mt-4 flex flex-col gap-2">
              <StoreBadge
                href="#"
                label="Download on the App Store"
                icon={AppleGlyph}
                caption="Download on the"
                name="App Store"
              />
              <StoreBadge
                href="#"
                label="Get it on Google Play"
                icon={PlayGlyph}
                caption="Get it on"
                name="Google Play"
              />
            </div>
          </div>

          {LINK_COLUMNS.map(column => (
            <div key={column.heading}>
              <h4 className="mb-3 font-mono text-[11px] font-medium uppercase tracking-[2px] text-mute">
                {column.heading}
              </h4>
              <ul className="flex flex-col gap-2">
                {column.links.map(link => {
                  const className =
                    'text-sm text-body transition-colors duration-150 hover:text-ink'
                  // Root-relative hrefs are real routes (the legal pages) — use
                  // Next `<Link>` for client-side nav; hash anchors stay `<a>`.
                  return (
                    <li key={link.label}>
                      {link.href.startsWith('/') ? (
                        <Link href={link.href} className={className}>
                          {link.label}
                        </Link>
                      ) : (
                        <a href={link.href} className={className}>
                          {link.label}
                        </a>
                      )}
                    </li>
                  )
                })}
              </ul>
            </div>
          ))}
        </div>

        <p className="mt-12 max-w-[760px] border-t border-hairline pt-4 text-[13px] text-mute">
          Bymax Bio registra, não prescreve. O app é uma ferramenta de organização pessoal e não
          substitui aconselhamento, diagnóstico ou tratamento médico. Marcas como Ozempic®, Wegovy®,
          Mounjaro® e Zepbound® pertencem aos seus respectivos detentores e são citadas apenas para
          fins de compatibilidade.
        </p>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 font-mono text-xs text-subtle">
          <span>© 2026 Bymax Bio</span>
          <span>Feito com privacidade no Brasil · pt · en · es</span>
        </div>
      </Container>
    </footer>
  )
}
