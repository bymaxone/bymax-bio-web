import { useTranslations } from 'next-intl'

import { Button } from '@/components/ui/Button'
import { Container } from '@/components/ui/Container'
import { Reveal } from '@/components/ui/Reveal'
import { Section } from '@/components/ui/Section'

/**
 * Closing call-to-action banner (Server Component). A surface-1 panel with a
 * serif `display-md` headline and a large primary CTA that jumps to the pricing
 * section. A soft lime radial glow is pinned off the right edge via a CSS
 * `::after` (no DOM node) and clipped by the panel's `overflow-hidden`; the
 * headline and button sit above it with `z-index: 1`. Fully static and fades up
 * on scroll via `Reveal`.
 *
 * @returns the closing CTA banner section.
 */
export function CtaBanner() {
  const t = useTranslations('cta')

  return (
    <Section>
      <Container>
        <Reveal>
          <div className="relative flex flex-wrap items-center justify-between gap-8 overflow-hidden rounded-xl border border-hairline bg-surface-1 p-16 after:pointer-events-none after:absolute after:-right-20 after:top-1/2 after:size-[360px] after:-translate-y-1/2 after:rounded-full after:bg-[radial-gradient(circle,var(--color-lime-a08),transparent_70%)] after:content-['']">
            <h2 className="relative z-1 max-w-[560px] font-display text-[clamp(27px,3.4vw,40px)] font-normal leading-[1.18] tracking-[-0.02em] text-balance text-ink">
              {t('title')}
            </h2>
            <Button href="#download" variant="primary" size="lg" className="relative z-1">
              {t('cta')}
            </Button>
          </div>
        </Reveal>
      </Container>
    </Section>
  )
}
