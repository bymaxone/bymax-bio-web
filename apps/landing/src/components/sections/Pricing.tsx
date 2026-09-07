import { useTranslations } from 'next-intl'

import { Container } from '@/components/ui/Container'
import { CheckIcon } from '@/components/ui/icons'
import { Reveal } from '@/components/ui/Reveal'
import { Section } from '@/components/ui/Section'
import { SectionHead } from '@/components/ui/SectionHead'
import { StoreBadge } from '@/components/ui/StoreBadge'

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
 * The pricing section (`#precos`, Server Component). Two cards: a featured free
 * plan (2px lime border, surface-2 fill, an early-access ribbon, a zero price
 * over the struck monthly one, five features, and the two store badges) and a
 * dimmed coming-soon Premium plan (opacity 0.55, the monthly price, three
 * features, an inert coming-soon affordance). Fully static; both cards fade up
 * on scroll via `Reveal`.
 *
 * Every price is read from the catalog rather than written here, because the
 * currency differs per locale — reais in pt-BR, dollars in en and es — matching
 * what the app actually charges through the stores.
 *
 * The ribbon is a real absolutely-positioned `<span>` (so its text is
 * translatable) pinned to the card's top edge. The Premium coming-soon
 * affordance is a non-interactive `<span>` styled as a secondary button
 * (`pointer-events-none`) and `aria-hidden` so assistive tech skips the
 * disabled CTA — the price note conveys that Premium is not yet available.
 *
 * @returns the pricing section.
 */
export function Pricing() {
  const t = useTranslations('pricing')
  const freeFeatures = t.raw('freeFeatures') as string[]
  const premiumFeatures = t.raw('premiumFeatures') as string[]

  return (
    <Section id="precos">
      <Container>
        <Reveal>
          <SectionHead center eyebrow={t('eyebrow')} title={t('title')} body={t('body')} />
        </Reveal>

        <div className="mx-auto grid max-w-[780px] grid-cols-2 items-stretch gap-4 max-[700px]:max-w-[440px] max-[700px]:grid-cols-1">
          <Reveal>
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
              <PriceFeatures features={freeFeatures} />
              {/*
                Every CTA on the page funnels here, so this is where the journey
                has to end honestly: two "coming soon" store badges rather than a
                primary button pointing at `#`, which scrolled the visitor back to
                the top and taught them the download does not work. Passing a real
                `href` to each badge is all that is needed at launch.
              */}
              <div className="mt-auto flex flex-col gap-2 pt-2">
                <StoreBadge store="apple" className="w-full" />
                <StoreBadge store="google" className="w-full" />
              </div>
            </div>
          </Reveal>

          <Reveal delay="d1">
            <div className="flex h-full flex-col gap-4 rounded-lg border border-hairline bg-surface-1 p-8 opacity-55">
              <span className="text-xl font-semibold text-ink">{t('premiumName')}</span>
              <div className="font-display text-[52px] leading-none text-ink-strong">
                {t('premiumPrice')}
                <small className="font-body text-[15px] font-normal text-mute">
                  {' '}
                  {t('premiumPeriod')}
                </small>
              </div>
              <p className="text-[13px] text-mute">{t('premiumNote')}</p>
              <PriceFeatures features={premiumFeatures} />
              <span
                aria-hidden="true"
                className="mt-auto inline-flex w-full cursor-default items-center justify-center gap-2 rounded-sm border border-hairline bg-canvas px-[18px] py-[11px] font-body text-sm font-semibold leading-[1.2] text-ink pointer-events-none"
              >
                {t('premiumCta')}
              </span>
            </div>
          </Reveal>
        </div>
      </Container>
    </Section>
  )
}
