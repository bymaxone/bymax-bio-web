import { type ComponentType, Fragment } from 'react'

import { useTranslations } from 'next-intl'

import { Card, CardTitle } from '@/components/ui/Card'
import { Container } from '@/components/ui/Container'
import { DocIcon, type IconProps, ShieldCheckIcon, TrashIcon } from '@/components/ui/icons'
import { Reveal } from '@/components/ui/Reveal'
import { Section } from '@/components/ui/Section'
import { SectionHead } from '@/components/ui/SectionHead'
import { cn } from '@/lib/cn'

/** Reveal stagger key, or `undefined` for the first card (no delay). */
type RevealDelay = 'd1' | 'd2' | undefined

/** Translated copy for one privacy card, paired to {@link PRIVACY_CARDS} by index. */
type PrivacyCardCopy = { title: string; body: string }

/** Translated copy for one onboarding step, paired to {@link ONBOARDING_STEPS} by index. */
type OnboardingStepCopy = { label: string }

/** The three privacy cards — icon glyph and Reveal stagger; copy lives in the catalog. */
const PRIVACY_CARDS: ReadonlyArray<{
  id: string
  Icon: ComponentType<IconProps>
  delay: RevealDelay
}> = [
  { id: 'no-account', Icon: ShieldCheckIcon, delay: undefined },
  { id: 'local-only', Icon: DocIcon, delay: 'd1' },
  { id: 'wipe', Icon: TrashIcon, delay: 'd2' }
]

/** The five onboarding steps' numbers; the last (the done step) is highlighted. Labels live in the catalog. */
const ONBOARDING_STEPS: ReadonlyArray<{ num: string }> = [
  { num: '01' },
  { num: '02' },
  { num: '03' },
  { num: '04' },
  { num: '05' }
]

/**
 * The `.privacy-flow` onboarding strip: five numbered steps separated by arrows,
 * with the final done step highlighted (lime-faint border + surface-2 fill).
 * Steps wrap, and the arrows rotate to vertical below 640px so the flow reads
 * top-to-bottom on narrow screens — matching the preview. Arrows are decorative
 * (`aria-hidden`).
 *
 * @returns the five-step onboarding flow strip.
 */
function PrivacyFlow() {
  const t = useTranslations('privacy')
  const steps = t.raw('steps') as OnboardingStepCopy[]

  return (
    <div className="mt-6 flex flex-wrap items-center gap-3">
      {ONBOARDING_STEPS.map((step, index) => {
        const isLast = index === ONBOARDING_STEPS.length - 1
        return (
          <Fragment key={step.num}>
            <div
              className={cn(
                'min-w-[130px] flex-1 rounded-md border p-4',
                isLast ? 'border-primary-faint bg-surface-2' : 'border-hairline bg-surface-1'
              )}
            >
              <span className="font-mono text-[11px] tracking-[1px] text-primary">{step.num}</span>
              <div className="mt-1.5 text-sm font-semibold text-ink">{steps[index]?.label}</div>
            </div>
            {!isLast && (
              <span aria-hidden="true" className="text-subtle max-[640px]:rotate-90">
                →
              </span>
            )}
          </Fragment>
        )
      })}
    </div>
  )
}

/**
 * The privacy section (`#privacidade`, Server Component). A centered head
 * introduces three icon cards (no account /
 * local-only / wipe) and an onboarding panel holding the five-step privacy flow.
 * Fully static; each block fades up on scroll via the shared `Reveal` (no new
 * observer), and is shown statically under reduced motion.
 *
 * @returns the privacy section.
 */
export function Privacy() {
  const t = useTranslations('privacy')
  const cards = t.raw('cards') as PrivacyCardCopy[]

  return (
    <Section id="privacidade">
      <Container>
        <Reveal>
          <SectionHead center eyebrow={t('eyebrow')} title={t('title')} body={t('body')} />
        </Reveal>

        <div className="mb-8 grid grid-cols-3 gap-6 max-[1024px]:grid-cols-2 max-[768px]:grid-cols-1">
          {PRIVACY_CARDS.map(({ id, Icon, delay }, index) => (
            <Reveal key={id} delay={delay}>
              <Card className="h-full">
                <div className="mb-4 flex size-10 items-center justify-center rounded-md border border-hairline bg-surface-2 text-primary [&_svg]:size-5">
                  <Icon />
                </div>
                <CardTitle>{cards[index]?.title}</CardTitle>
                <p className="font-body text-sm leading-normal text-body">{cards[index]?.body}</p>
              </Card>
            </Reveal>
          ))}
        </div>

        <Reveal>
          <div className="rounded-lg border border-hairline bg-surface-1 p-6">
            <span className="font-mono text-xs font-medium uppercase leading-[1.4] tracking-[1.5px] text-mute">
              {t('onboardingLabel')}
            </span>
            <PrivacyFlow />
          </div>
        </Reveal>
      </Container>
    </Section>
  )
}
