import { type ReactNode } from 'react'

import { useTranslations } from 'next-intl'

import { Container } from '@/components/ui/Container'
import { Eyebrow } from '@/components/ui/Eyebrow'
import { GlassHud } from '@/components/ui/GlassHud'
import { CheckIcon } from '@/components/ui/icons'
import { PhoneFrame } from '@/components/ui/PhoneFrame'
import { Reveal } from '@/components/ui/Reveal'
import { Section } from '@/components/ui/Section'
import { useAppLocale } from '@/i18n/useAppLocale'
import { APP_SCREEN_SIZE, screenAsset } from '@/lib/screens'

/**
 * The four-tap dose-logging section — a Server Component reproducing the
 * preview's frictionless-registration block. A two-column grid (copy left,
 * collapsing to one column < 768px) pairs the headline + feature list with a
 * centered `PhoneFrame` (the register screen) flanked by two floating reminder
 * `GlassHud`s. Everything is static; the column reveals fade up on scroll via
 * the shared `Reveal` wrapper (no new observer), instant under reduced motion.
 *
 * @returns the register section.
 */
export function RegisterSection() {
  const t = useTranslations('register')
  const locale = useAppLocale()

  // The three friction-free registration bullets, in order; the first carries
  // inline `<span>` emphasis via `t.rich`. Built in the body (not module scope)
  // because every item's content comes from the request-scoped translator.
  const features: ReadonlyArray<{ id: string; content: ReactNode }> = [
    {
      id: 'shortcuts',
      content: t.rich('featureShortcuts', {
        ink: chunks => <span className="text-ink">{chunks}</span>
      })
    },
    { id: 'reuse-last-dose', content: t('featureReuse') },
    { id: 'site-map', content: t('featureSiteMap') }
  ]

  return (
    <Section>
      <Container className="grid grid-cols-2 items-center gap-24 max-[768px]:grid-cols-1">
        <Reveal>
          <Eyebrow className="mb-4 block">{t('eyebrow')}</Eyebrow>
          <h2 className="mb-4 text-balance font-display text-[clamp(34px,4.6vw,56px)] font-normal leading-[1.12] tracking-tight text-ink">
            {t('headlineLine1')}
            <br />
            {t('headlineLine2')}
          </h2>
          <p className="mb-6 font-body text-[18px] leading-[1.55] text-body">{t('subhead')}</p>
          <ul className="mb-6 mt-2 flex flex-col gap-3">
            {features.map(feature => (
              <li key={feature.id} className="flex items-start gap-2 text-[14px] text-body">
                <CheckIcon strokeWidth={2.4} className="mt-0.5 size-4 shrink-0 text-primary" />
                <span>{feature.content}</span>
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal delay="d1" className="relative flex h-[600px] items-center justify-center">
          <PhoneFrame
            src={screenAsset(locale, 'register')}
            alt={t('phoneAlt')}
            width={APP_SCREEN_SIZE.width}
            height={APP_SCREEN_SIZE.height}
            glow
            sizes="262px"
            className="relative w-[262px]"
          />
          <GlassHud
            label={t('reminderLabel')}
            value={t('reminderDose')}
            valueClassName="text-[17px]"
            className="absolute left-[-4%] top-[8%]"
          />
          <GlassHud
            label={t('reminderLabel')}
            value={t('reminderWeigh')}
            valueClassName="text-[17px]"
            className="absolute bottom-[12%] right-[-4%]"
          />
        </Reveal>
      </Container>
    </Section>
  )
}
