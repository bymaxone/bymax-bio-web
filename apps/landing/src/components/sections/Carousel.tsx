import { useTranslations } from 'next-intl'

import { Container } from '@/components/ui/Container'
import { Reveal } from '@/components/ui/Reveal'
import { Section } from '@/components/ui/Section'
import { SectionHead } from '@/components/ui/SectionHead'
import { useAppLocale } from '@/i18n/useAppLocale'

import { CarouselClient } from './Carousel.client'
import { CAROUSEL_SLIDES } from './carouselSlides'

/**
 * "Uma volta pelo app." — the app-tour carousel section (Server Component). It
 * renders the left-aligned section head and hands the five slides to the
 * {@link CarouselClient} island, which is the only interactive part: a
 * keyboard-operable WAI-ARIA tablist that cross-fades the phone screenshot and
 * swaps the caption as the active tab changes. Both the head and the carousel
 * block fade up on scroll via the shared `Reveal` (instant under reduced motion).
 *
 * @returns the app-tour carousel section.
 */
export function Carousel() {
  const locale = useAppLocale()
  const t = useTranslations('carousel')

  return (
    <Section>
      <Container>
        <Reveal>
          <SectionHead eyebrow={t('eyebrow')} title={t('title')} />
        </Reveal>
        <Reveal>
          <CarouselClient slides={CAROUSEL_SLIDES} locale={locale} />
        </Reveal>
      </Container>
    </Section>
  )
}
