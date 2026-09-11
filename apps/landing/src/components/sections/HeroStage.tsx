import Image from 'next/image'

import { useTranslations } from 'next-intl'

import { GlassHud } from '@/components/ui/GlassHud'
import { HomePhoneFrame } from '@/components/ui/HomePhoneFrame'
import { PhoneFrame } from '@/components/ui/PhoneFrame'
import { Reveal } from '@/components/ui/Reveal'
import { useAppLocale } from '@/i18n/useAppLocale'
import { screenAsset } from '@/lib/screens'

/**
 * Hero stage — the right side of the hero grid, a Server Component reproducing
 * the preview's `.hero-stage`. It layers, back to front: the floating DNA-helix
 * logo backdrop (`gentle-float`, lime drop-shadow, decorative, hidden ≤640px,
 * and `priority`-loaded since it is the largest above-the-fold image / LCP),
 * a fan of three `PhoneFrame`s (left −9° behind, right +9°, centre front with
 * the lime glow), and three frosted `GlassHud` cards each wrapped in `Reveal`
 * with a staggered delay so they fade up into place on scroll.
 *
 * Positions, rotations, and widths are supplied per element via Tailwind
 * utilities (the UI primitives are deliberately position-agnostic). The helix
 * float and HUD reveals are pure CSS / IntersectionObserver and are neutralised
 * under reduced motion by the global rules.
 *
 * @returns the hero phone-and-HUD stage.
 */
export function HeroStage() {
  const t = useTranslations('hero')
  const locale = useAppLocale()

  return (
    <div className="relative z-1 flex h-150 items-center justify-center max-[1024px]:h-140 max-[560px]:h-117.5">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 z-0 flex w-135 -translate-x-1/2 -translate-y-1/2 items-center justify-center max-[1024px]:w-110 max-[1024px]:opacity-80 max-[640px]:hidden"
      >
        <Image
          src="/assets/logo-helix-crop.png"
          alt=""
          width={680}
          height={1079}
          priority
          sizes="540px"
          className="h-auto w-full object-contain filter-[drop-shadow(0_0_34px_var(--color-lime-a42))] motion-safe:animate-[gentle-float_9s_ease-in-out_infinite]"
        />
      </div>

      {/* `priority` on both: these are the first thing the page is about, and
          without it `next/image` marks them `loading="lazy"`, which keeps them
          out of the preload scanner entirely. Measured against production
          before this: the two frames only began fetching at 1478ms, after the
          load event, and finished past 2.2s — the page and the empty chrome
          were on screen for two seconds before the screens arrived. */}
      <PhoneFrame
        src={screenAsset(locale, 'progress')}
        alt={t('phoneProgressAlt')}
        priority
        className="absolute left-[8%] z-1 w-52.5 translate-x-[-14%] rotate-[-9deg] opacity-[0.92] max-[560px]:left-[2%] max-[560px]:w-40"
      />
      <PhoneFrame
        src={screenAsset(locale, 'register')}
        alt={t('phoneRegisterAlt')}
        priority
        className="absolute right-[8%] z-2 w-52.5 translate-x-[14%] rotate-[9deg] opacity-[0.96] max-[560px]:right-[2%] max-[560px]:w-40"
      />
      {/* The centre phone is the exception: its source is only settled after
          hydration (`useDaypart`), so a preload here would name the morning
          variant and every visitor after noon would discard it and fetch a
          second image. Staying lazy also means the morning fetch never starts
          before the swap. It is fast anyway now that the screenshots are served
          from the static-asset store — see `AppScreenshot`. */}
      <HomePhoneFrame
        locale={locale}
        alt={t('phoneHomeAlt')}
        glow
        className="absolute z-3 w-63 max-[560px]:w-50"
      />

      <Reveal delay="d1" className="absolute left-[-2%] top-[6%] z-5 max-[560px]:left-[-4%]">
        <GlassHud
          label={t('hudDoseLabel')}
          value={t.rich('hudDoseValue', { small: chunks => <small>{chunks}</small> })}
        />
      </Reveal>
      <Reveal delay="d2" className="absolute right-[-5%] top-[40%] z-5 max-[560px]:right-[-2%]">
        <GlassHud
          label={t('hudLevelLabel')}
          value={t.rich('hudLevelValue', { small: chunks => <small>{chunks}</small> })}
        />
      </Reveal>
      <Reveal delay="d3" className="absolute bottom-[9%] left-[1%] z-5">
        <GlassHud
          label={t('hudAdherenceLabel')}
          value={t.rich('hudAdherenceValue', { small: chunks => <small>{chunks}</small> })}
        />
      </Reveal>
    </div>
  )
}
