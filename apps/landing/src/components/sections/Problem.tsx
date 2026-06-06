import { useTranslations } from 'next-intl'

import { Card, CardNum, CardTitle } from '@/components/ui/Card'
import { Container } from '@/components/ui/Container'
import { Eyebrow } from '@/components/ui/Eyebrow'
import { Reveal } from '@/components/ui/Reveal'
import { Section } from '@/components/ui/Section'

/** Reveal stagger key, or `undefined` for the first card of a row (no delay). */
type RevealDelay = 'd1' | 'd2' | undefined

/** Human-readable text for one numbered problem card, read from the catalog. */
type ProblemCardText = { title: string; body: string }

/**
 * Per-card structural metadata (the `01`..`05` numeral and the repeating
 * `—/d1/d2` reveal stagger), paired by index to the catalog `problem.cards`
 * array. These are computed/layout concerns, so they stay in the component.
 */
const CARD_META: ReadonlyArray<{ num: string; delay: RevealDelay }> = [
  { num: '01', delay: undefined },
  { num: '02', delay: 'd1' },
  { num: '03', delay: 'd2' },
  { num: '04', delay: undefined },
  { num: '05', delay: 'd1' }
]

/**
 * Problem / agitation section — a Server Component reproducing the preview's
 * `<section id="recursos">`. A revealed section head (mono eyebrow + display
 * headline + lead) introduces a responsive grid (3 → 2 → 1 columns) of six
 * cards: the five numbered problem cards plus an emphasized bridge card holding
 * the italic pay-off line. The `recursos` id is the nav "Recursos" anchor and
 * the secondary hero CTA target.
 *
 * The section head is composed inline (rather than via `SectionHead`) so the
 * whole block is itself the `Reveal` host — the preview merges `.section-head`
 * and `.reveal` onto one element. Cards fade up with the preview's repeating
 * `—/d1/d2` stagger; the reveal is instant under reduced motion.
 *
 * @returns the problem section.
 */
export function Problem() {
  const t = useTranslations('problem')
  const cards = t.raw('cards') as ProblemCardText[]

  return (
    <Section id="recursos">
      <Container>
        <Reveal className="mb-12 max-w-[720px]">
          <Eyebrow className="mb-4 block">{t('eyebrow')}</Eyebrow>
          <h2 className="mb-4 text-balance font-display text-[clamp(34px,4.6vw,56px)] font-normal leading-[1.12] tracking-tight text-ink">
            {t('title')}
          </h2>
          <p className="font-body text-[18px] leading-[1.55] text-body">{t('lead')}</p>
        </Reveal>

        <div className="grid grid-cols-3 gap-4 max-[1024px]:grid-cols-2 max-[640px]:grid-cols-1">
          {CARD_META.map((meta, index) => {
            const card = cards[index]
            if (!card) return null
            return (
              <Reveal key={meta.num} delay={meta.delay}>
                <Card className="h-full">
                  <CardNum>{meta.num}</CardNum>
                  <CardTitle>{card.title}</CardTitle>
                  <p className="font-body text-sm leading-normal text-body">{card.body}</p>
                </Card>
              </Reveal>
            )
          })}
          <Reveal delay="d2">
            <Card variant="emphasized" className="flex h-full items-center">
              <p className="m-0 font-display text-[clamp(20px,2.4vw,26px)] italic text-ink">
                {t('bridge')}
              </p>
            </Card>
          </Reveal>
        </div>
      </Container>
    </Section>
  )
}
