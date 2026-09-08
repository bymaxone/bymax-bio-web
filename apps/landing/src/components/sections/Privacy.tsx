import { type ComponentType } from 'react'

import Image from 'next/image'

import { useTranslations } from 'next-intl'

import { Card, CardTitle } from '@/components/ui/Card'
import { Container } from '@/components/ui/Container'
import { DocIcon, type IconProps, ShieldCheckIcon, TrashIcon } from '@/components/ui/icons'
import { Reveal } from '@/components/ui/Reveal'
import { Section } from '@/components/ui/Section'
import { SectionHead } from '@/components/ui/SectionHead'
import { useAppLocale } from '@/i18n/useAppLocale'
import {
  APP_SCREEN_SIZE,
  ONBOARDING_SCREENS,
  onboardingAsset,
  type OnboardingScreen
} from '@/lib/screens'

/** Reveal stagger key, or `undefined` for the first card (no delay). */
type RevealDelay = 'd1' | 'd2' | undefined

/** Translated copy for one privacy card, paired to {@link PRIVACY_CARDS} by index. */
type PrivacyCardCopy = { title: string; body: string }

/** Translated copy for one onboarding step, paired to `ONBOARDING_SCREENS` by index. */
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
 * The caption number of an onboarding step, read off its own file name.
 *
 * The capture script names the files `01-welcome`, `02-language` and so on, so
 * the ordinal is already in the name and a second hand-kept list of numbers
 * would only be a way for the two to disagree.
 *
 * @param screen - One of `ONBOARDING_SCREENS`.
 * @returns The two-digit step number, e.g. `'03'`.
 */
function stepNumber(screen: OnboardingScreen): string {
  return screen.slice(0, 2)
}

/**
 * The onboarding gallery: the seven real app screenshots of the first-run flow,
 * one figure per step with a mono `NN Label` caption. The screenshots are
 * locale-specific — `onboardingAsset` resolves each path against the active
 * locale, so switching language swaps every screen. Four per row
 * on desktop with the incomplete final row centered, two per row below 1024px.
 *
 * @returns the seven-step onboarding screenshot grid.
 */
function OnboardingGallery() {
  const t = useTranslations('privacy')
  const locale = useAppLocale()
  const steps = t.raw('steps') as OnboardingStepCopy[]

  return (
    // flex-wrap instead of grid so the incomplete last row centers itself
    <div className="mt-6 flex flex-wrap justify-center gap-6">
      {ONBOARDING_SCREENS.map((screen, index) => (
        <figure key={screen} className="w-[calc(25%-18px)] max-[1024px]:w-[calc(50%-12px)]">
          <Image
            src={onboardingAsset(locale, screen)}
            alt={
              steps[index]?.alt || steps[index]?.label || `Onboarding screen ${stepNumber(screen)}`
            }
            width={APP_SCREEN_SIZE.width}
            height={APP_SCREEN_SIZE.height}
            loading="lazy"
            sizes="(max-width: 1024px) 45vw, 22vw"
            // Unframed on purpose: the device frame is reserved for the product "in
            // hand" (hero, register, carousel). Seven framed phones in a row would
            // read as a wall of hardware and bury the sequence, which is the point
            // here. The corner radius is the frame's own screen radius, so a bare
            // screen and a framed one still share one vocabulary.
            className="w-full rounded-[11.5%/5.28%] border border-hairline"
          />
          <figcaption className="mt-3 text-center font-mono text-xs tracking-[1px]">
            <span className="text-primary">{stepNumber(screen)}</span>{' '}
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
