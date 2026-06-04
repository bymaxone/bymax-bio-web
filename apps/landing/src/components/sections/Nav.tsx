import Image from 'next/image'

import { Button } from '@/components/ui/Button'
import { Container } from '@/components/ui/Container'
import { GlobeIcon } from '@/components/ui/icons'

/** Primary navigation links — labels and their in-page anchor targets. */
const NAV_LINKS: ReadonlyArray<{ label: string; href: string }> = [
  { label: 'Recursos', href: '#recursos' },
  { label: 'Nível na corrente', href: '#nivel' },
  { label: 'Privacidade', href: '#privacidade' },
  { label: 'Preços', href: '#precos' },
  { label: 'FAQ', href: '#faq' }
]

/**
 * Sticky, frosted-glass top navigation — a Server Component reproducing the
 * preview's `.nav`. The bar pins to the top with a translucent canvas tint and a
 * 14px backdrop blur over scrolled content, a 1px bottom hairline, and a 66px
 * inner height. Left: the brand (helix logo + serif wordmark). Centre: five
 * anchor links. Right: a decorative "PT" language badge and the primary CTA.
 *
 * Below 900px the link row and the language badge collapse (the preview has no
 * hamburger — the brand and CTA stay, and sections are reached via the mobile
 * sticky CTA + footer). The `rgba(8,7,13,0.78)` frosted tint is reproduced
 * verbatim (it is a one-off glass value the preview hardcodes), with the
 * `-webkit-` prefix so the blur holds in older Safari.
 *
 * @returns the sticky navigation bar.
 */
export function Nav() {
  return (
    <nav
      aria-label="Principal"
      className="sticky top-0 z-100 border-b border-hairline bg-[rgba(8,7,13,0.78)] backdrop-blur-[14px] [-webkit-backdrop-filter:blur(14px)]"
    >
      <Container className="flex h-[66px] items-center justify-between">
        <a
          href="#top"
          className="flex items-center gap-2 font-display text-[22px] tracking-[-0.5px] text-ink-strong"
        >
          <Image
            src="/assets/logo-helix-cut.png"
            alt="Bymax Bio"
            width={30}
            height={30}
            className="rounded-[7px] object-cover"
          />
          <span>Bymax Bio</span>
        </a>

        <div className="flex gap-6 max-[900px]:hidden">
          {NAV_LINKS.map(link => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm text-body transition-colors duration-150 hover:text-ink"
            >
              {link.label}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-3">
          <span className="flex items-center gap-1.5 rounded-sm border border-hairline px-2.5 py-1.5 font-mono text-xs text-mute max-[900px]:hidden">
            <GlobeIcon className="size-[14px]" />
            PT
          </span>
          <Button variant="primary" href="#precos">
            Baixar grátis
          </Button>
        </div>
      </Container>
    </nav>
  )
}
