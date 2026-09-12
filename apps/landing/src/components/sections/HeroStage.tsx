import { useTranslations } from 'next-intl'

import { GlassHud } from '@/components/ui/GlassHud'
import { HomePhoneFrame } from '@/components/ui/HomePhoneFrame'
import { PhoneFrame } from '@/components/ui/PhoneFrame'
import { Reveal } from '@/components/ui/Reveal'
import { useAppLocale } from '@/i18n/useAppLocale'
import { screenAsset } from '@/lib/screens'

/**
 * A 1x1 transparent GIF, inline.
 *
 * The `<img>` inside a `<picture>` is the source of last resort, and every
 * `<source>` on the helix backdrop is gated to widths where the backdrop is
 * actually drawn. Below that gate the `<img>` is what the browser uses, so it
 * has to name something — and this names 43 bytes that are already in the
 * document rather than a file the visitor would download and never see.
 */
const BLANK_PIXEL = 'data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7'

/**
 * Hero stage — the right side of the hero grid, a Server Component reproducing
 * the preview's `.hero-stage`. It layers, back to front: the floating DNA-helix
 * logo backdrop (`gentle-float`, lime drop-shadow, decorative, and drawn only
 * above 640px — a width its `<source>` elements carry too, so a phone never
 * requests what its own breakpoint hides), a fan of three `PhoneFrame`s
 * (left −9° behind, right +9°, centre front with the lime glow), and three
 * frosted `GlassHud` cards each wrapped in `Reveal` with a staggered delay so
 * they fade up into place on scroll.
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
        {/* A `<picture>` rather than `next/image`, for two reasons that both
            come from this being a decorative backdrop the phone screens sit in
            front of.

            One: it is served from the static-asset store. On Workers,
            `/_next/image` is a Worker invocation plus a Cloudflare Images
            transformation whose response carries no `Cache-Control`, so it is
            re-fetched on every visit — measured against production at 371ms of
            TTFB on a desktop and 856ms on a phone, for 78 KB whose download
            takes ~6 ms. The wait is the transform, not the bytes.

            Two: the `media` on both sources is what keeps a phone from paying
            for it. The wrapper is `display:none` under 640px, and neither
            `loading="lazy"` nor the hidden box stops the fetch — measured:
            Chrome loads a lazy image whose ancestor is `display:none`, because
            a box that cannot scroll into view is treated as eager rather than
            as deferred forever. A `<source>` that does not match, on the other
            hand, is never requested, which is the whole point of the element.
            Below 640px no source matches and the `<img>` falls back to
            {@link BLANK_PIXEL}, which costs no request at all.

            The 640 in the query is the wrapper's own boundary, not a number
            beside it: Tailwind compiles `max-[640px]:hidden` to
            `@media not all and (min-width: 640px)`, so the wrapper is *shown*
            from 640 up. A source gated at 641 would leave 640 itself — and
            every fractional width under it — visible with nothing to show.

            The AVIF is Cloudflare Images' own encode of the source PNG, so the
            bytes are the ones production already serves. The WebP behind it is
            for Safari before 16.4 — larger, and only ever fetched by a browser
            that cannot read the AVIF. */}
        <picture>
          <source
            media="(min-width: 640px)"
            srcSet="/assets/logo-helix-crop.avif"
            type="image/avif"
          />
          <source
            media="(min-width: 640px)"
            srcSet="/assets/logo-helix-crop.webp"
            type="image/webp"
          />
          <img
            src={BLANK_PIXEL}
            alt=""
            width={680}
            height={1079}
            decoding="async"
            className="h-auto w-full object-contain filter-[drop-shadow(0_0_34px_var(--color-lime-a42))] motion-safe:animate-[gentle-float_9s_ease-in-out_infinite]"
          />
        </picture>
      </div>

      {/* `priority` on both: these are the first thing the page is about, and
          without it `next/image` marks them `loading="lazy"`, which keeps them
          out of the preload scanner entirely. Measured on this page, lazy: the
          two frames start fetching only at 1478ms — after the load event — and
          finish past 2.2s, leaving the chrome on screen with nothing behind
          the glass for two seconds. */}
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
          before the swap. It is fast regardless, because the screenshots are
          served from the static-asset store — see `AppScreenshot`. */}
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
