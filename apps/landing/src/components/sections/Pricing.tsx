import { useTranslations } from 'next-intl'

import { Button } from '@/components/ui/Button'
import { Container } from '@/components/ui/Container'
import { CheckIcon } from '@/components/ui/icons'
import { Reveal } from '@/components/ui/Reveal'
import { Section } from '@/components/ui/Section'
import { SectionHead } from '@/components/ui/SectionHead'

/**
 * The plan feature list (`.price-features`): a lime check + label per line.
 * Checks are decorative (`aria-hidden`) — the label carries the meaning.
 *
 * @param props.features - the feature labels for this tier (from the catalog).
 * @returns the feature `<ul>`.
 */
function PriceFeatures({ features }: { features: readonly string[] }) {
  return (
    <ul className="mt-2 flex flex-col gap-3">
      {features.map(feature => (
        <li key={feature} className="flex items-start gap-2 text-sm text-body">
          <CheckIcon strokeWidth={2.4} className="mt-0.5 size-4 shrink-0 text-primary" />
          <span>{feature}</span>
        </li>
      ))}
    </ul>
  )
}

/**
 * The featured free plan: lime-bordered card, early-access ribbon, a zero price
 * over the struck monthly one, the feature list, and a download CTA.
 *
 * The CTA is a text button rather than a pair of store badges: badges repeated
 * here made the card read as a download prompt rather than as a price, and the
 * two of them doubled the card's height. It points at the footer block that
 * holds the real badges, which is where every download link on the page goes.
 *
 * What it must never be is a button pointing at `#`: an earlier version ended
 * in one, which scrolled the visitor back to the top and taught them the
 * download does not work. The CTA goes where the badges actually are.
 *
 * @returns the free plan card.
 */
function FreePlanCard() {
  const t = useTranslations('pricing')

  return (
    <div className="relative flex h-full flex-col gap-4 rounded-lg border-2 border-primary bg-surface-2 p-8">
      <span className="absolute left-1/2 top-[-11px] -translate-x-1/2 rounded-pill bg-primary px-3 py-1 font-mono text-[10px] font-semibold tracking-[1.5px] text-on-primary">
        {t('ribbon')}
      </span>
      <span className="text-xl font-semibold text-ink">{t('freeName')}</span>
      <div className="font-display text-[52px] leading-none text-ink-strong">
        {t('freePrice')}
        <small className="font-body text-[15px] font-normal text-mute">
          {' '}
          <s className="text-subtle">{t('freePriceStruck')}</s>
          {t('pricePeriod')}
        </small>
      </div>
      <p className="text-[13px] text-mute">{t('freeNote')}</p>
      <PriceFeatures features={t.raw('freeFeatures') as string[]} />

      {/* `mt-auto` pins the CTA to the bottom edge so the two plan cards line
          their buttons up regardless of how many features each lists. The href
          is the footer's store-badge block — every download call to action on
          the page lands in the same place. */}
      <Button href="#download" variant="primary" className="mt-auto w-full justify-center">
        {t('freeCta')}
      </Button>
    </div>
  )
}

/**
 * The dimmed Premium plan: the monthly price, the note naming the annual one,
 * the feature list, and an inert coming-soon affordance.
 *
 * The affordance is a non-interactive `<span>` styled as a secondary button and
 * `aria-hidden`, so assistive tech skips a control that does nothing — the price
 * note already says Premium is not yet available.
 *
 * @returns the Premium plan card.
 */
function PremiumPlanCard() {
  const t = useTranslations('pricing')

  return (
    <div className="flex h-full flex-col gap-4 rounded-lg border border-hairline bg-surface-1 p-8 opacity-55">
      <span className="text-xl font-semibold text-ink">{t('premiumName')}</span>
      <div className="font-display text-[52px] leading-none text-ink-strong">
        {t('premiumPrice')}
        <small className="font-body text-[15px] font-normal text-mute"> {t('premiumPeriod')}</small>
      </div>
      <p className="text-[13px] text-mute">{t('premiumNote')}</p>
      <PriceFeatures features={t.raw('premiumFeatures') as string[]} />
      <span
        aria-hidden="true"
        className="mt-auto inline-flex w-full cursor-default items-center justify-center gap-2 rounded-sm border border-hairline bg-canvas px-[18px] py-[11px] font-body text-sm font-semibold leading-[1.2] text-ink pointer-events-none"
      >
        {t('premiumCta')}
      </span>
    </div>
  )
}

/**
 * The pricing section (`#precos`, Server Component): the section head over the
 * two plan cards, each fading up on scroll via `Reveal`. The cards themselves
 * are {@link FreePlanCard} and {@link PremiumPlanCard}. Fully static.
 *
 * Every price is read from the catalog rather than written here, because the
 * currency differs per locale — reais in pt-BR, dollars in en and es — matching
 * what the app actually charges through the stores.
 *
 * @returns the pricing section.
 */
export function Pricing() {
  const t = useTranslations('pricing')

  return (
    <Section id="precos">
      <Container>
        <Reveal>
          <SectionHead center eyebrow={t('eyebrow')} title={t('title')} body={t('body')} />
        </Reveal>

        <div className="mx-auto grid max-w-[780px] grid-cols-2 items-stretch gap-4 max-[700px]:max-w-[440px] max-[700px]:grid-cols-1">
          <Reveal>
            <FreePlanCard />
          </Reveal>

          <Reveal delay="d1">
            <PremiumPlanCard />
          </Reveal>
        </div>
      </Container>
    </Section>
  )
}
