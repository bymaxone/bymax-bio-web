import { type ComponentType } from 'react'

import Image from 'next/image'

import { useLocale, useTranslations } from 'next-intl'

import { Card, CardTitle } from '@/components/ui/Card'
import { Container } from '@/components/ui/Container'
import { DocIcon, type IconProps, ShieldCheckIcon, TrashIcon } from '@/components/ui/icons'
import { Reveal } from '@/components/ui/Reveal'
import { Section } from '@/components/ui/Section'
import { SectionHead } from '@/components/ui/SectionHead'

/** Reveal stagger key, or `undefined` for the first card (no delay). */
type RevealDelay = 'd1' | 'd2' | undefined

/** Translated copy for one privacy card, paired to {@link PRIVACY_CARDS} by index. */
type PrivacyCardCopy = { title: string; body: string }

/** Translated copy for one onboarding step, paired to {@link ONBOARDING_STEPS} by index. */
type OnboardingStepCopy = { label: string; alt: string }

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

/**
 * The seven onboarding screens — step number and screenshot filename, shared by
 * every locale (each locale ships the same set under
 * `/assets/onboarding/<locale>/`). Labels and alt text live in the catalog.
 */
const ONBOARDING_STEPS: ReadonlyArray<{ num: string; file: string }> = [
  { num: '01', file: '01-welcome.jpg' },
  { num: '02', file: '02-language.jpg' },
  { num: '03', file: '03-how-it-works.jpg' },
  { num: '04', file: '04-privacy.jpg' },
  { num: '05', file: '05-disclaimer.jpg' },
  { num: '06', file: '06-first-medication.jpg' },
  { num: '07', file: '07-done.jpg' }
]

/**
 * The onboarding gallery: the seven real app screenshots of the first-run flow,
 * one figure per step with a mono `NN Label` caption. The screenshots are
 * locale-specific — the active locale picks the folder under
 * `/assets/onboarding/`, so switching language swaps every screen. Four per row
 * on desktop with the incomplete final row centered, two per row below 1024px.
 *
 * @returns the seven-step onboarding screenshot grid.
 */
function OnboardingGallery() {
  const t = useTranslations('privacy')
  const locale = useLocale()
  const steps = t.raw('steps') as OnboardingStepCopy[]

  return (
    // flex-wrap instead of grid so the incomplete last row centers itself
    <div className="mt-6 flex flex-wrap justify-center gap-6">
      {ONBOARDING_STEPS.map((step, index) => (
        <figure key={step.num} className="w-[calc(25%-18px)] max-[1024px]:w-[calc(50%-12px)]">
          <Image
            src={`/assets/onboarding/${locale}/${step.file}`}
            alt={steps[index]?.alt || steps[index]?.label || `Onboarding screen ${step.num}`}
            width={718}
            height={1564}
            loading="lazy"
            sizes="(max-width: 1024px) 45vw, 22vw"
            className="w-full rounded-[18px] border border-hairline"
          />
          <figcaption className="mt-3 text-center font-mono text-xs tracking-[1px]">
            <span className="text-primary">{step.num}</span>{' '}
            <span className="text-mute">{steps[index]?.label}</span>
          </figcaption>
        </figure>
      ))}
    </div>
  )
}

/**
 * The privacy section (`#privacidade`, Server Component). A centered head
 * introduces three icon cards (no account /
 * local-only / wipe) and an onboarding panel holding the seven-screen
 * onboarding gallery. Fully static; each block fades up on scroll via the
 * shared `Reveal` (no new observer), and is shown statically under reduced
 * motion.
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
            <OnboardingGallery />
          </div>
        </Reveal>
      </Container>
    </Section>
  )
}
