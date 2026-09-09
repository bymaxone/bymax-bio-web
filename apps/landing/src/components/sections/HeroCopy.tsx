import { useTranslations } from 'next-intl'

import { Button } from '@/components/ui/Button'
import { CheckIcon, DownArrowIcon, LockIcon } from '@/components/ui/icons'
import { Pill } from '@/components/ui/Pill'

/**
 * Hero copy column — the left side of the hero grid, a Server Component
 * reproducing the preview's `.hero-copy`. Top to bottom: a mono eyebrow pill,
 * the Instrument-Serif headline whose closing line is the lime italic
 * `serif-em`, the subhead, a primary/secondary CTA pair, and the trust strip.
 * The phone stage and the spotlight island are composed separately by `Hero`.
 *
 * The headline keeps `hero-headline`'s own scale (`clamp(44px,6vw,78px)`, the
 * tighter 1.04 line-height) rather than the broader `display-xxl` scale, exactly
 * as the preview's later `.hero-headline` rule overrides `.display-xxl`. Copy is
 * verbatim pt-BR from the preview; the trust icons are decorative.
 *
 * @returns the hero copy column.
 */
export function HeroCopy() {
  const t = useTranslations('hero')

  return (
    <div className="relative z-2 max-w-[600px]">
      <Pill variant="eyebrow" className="mb-6">
        {t('eyebrow')}
      </Pill>

      <h1 className="mb-8 text-balance font-display text-[clamp(44px,6vw,78px)] font-normal leading-[1.04] tracking-[-0.03em] text-ink-strong">
        {t('headlineLine1')}
        <br />
        <span className="font-display italic leading-[1.04] text-primary">
          {t('headlineLine2')}
        </span>
      </h1>

      <p className="mb-8 max-w-[520px] font-body text-[clamp(18px,2.1vw,20px)] font-normal leading-[1.45] tracking-[-0.1px] text-body">
        {t('subhead')}
      </p>

      <div className="flex flex-wrap items-center gap-3">
        <Button variant="primary" size="lg" href="#download">
          {t('ctaPrimary')}
        </Button>
        <Button variant="secondary" size="lg" href="#recursos">
          {t('ctaSecondary')}
          <DownArrowIcon />
        </Button>
      </div>

      <div className="mt-8 flex flex-wrap items-center gap-x-4 gap-y-3 font-mono text-[12.5px] text-mute">
        <span className="inline-flex items-center gap-[7px]">
          <CheckIcon className="size-[14px] text-primary" />
          {t('trustFree')}
        </span>
        <span aria-hidden="true" className="size-[3px] rounded-full bg-subtle" />
        <span className="inline-flex items-center gap-[7px]">{t('trustPlatforms')}</span>
        <span aria-hidden="true" className="size-[3px] rounded-full bg-subtle" />
        <span className="inline-flex items-center gap-[7px]">
          <LockIcon className="size-[14px] text-primary" />
          {t('trustNoLogin')}
        </span>
        <span aria-hidden="true" className="size-[3px] rounded-full bg-subtle" />
        <span className="inline-flex items-center gap-[7px]">{t('trustLanguages')}</span>
      </div>
    </div>
  )
}
