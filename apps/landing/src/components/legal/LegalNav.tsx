import Image from 'next/image'

import { useTranslations } from 'next-intl'

import { ArrowLeftIcon } from '@/components/ui/icons'
import { Link } from '@/i18n/routing'

/**
 * Minimal sticky nav for the legal pages — a Server Component reproducing the
 * preview's `.legal-nav`. A translucent-canvas, 14px-blurred bar (66px tall,
 * 900px inner) with a 1px bottom hairline: the brand lockup (helix logo + serif
 * wordmark) on the left and a ghost "back to site" link on the right, both
 * pointing home. The `bg-canvas/78` frosted tint (canvas at 78% alpha — the
 * preview's `rgba(8,7,13,0.78)`) and the `-webkit-` blur prefix mirror the main
 * site nav. Copy is read from the `legal.nav` catalog. Static, zero JS.
 *
 * @returns the sticky legal-page navigation bar.
 */
export function LegalNav() {
  const t = useTranslations('legal.nav')

  return (
    <nav
      aria-label={t('ariaLabel')}
      className="sticky top-0 z-100 border-b border-hairline bg-canvas/78 backdrop-blur-[14px] [-webkit-backdrop-filter:blur(14px)]"
    >
      <div className="mx-auto flex h-[66px] max-w-[900px] items-center justify-between px-4">
        <Link
          href="/"
          className="flex items-center gap-2 whitespace-nowrap font-display text-[22px] tracking-[-0.5px] text-ink-strong"
        >
          <Image
            src="/assets/logo-helix-cut.png"
            alt={t('logoAlt')}
            width={30}
            height={30}
            className="rounded-[7px] object-cover"
          />
          <span>{t('brand')}</span>
        </Link>

        <Link
          href="/"
          className="inline-flex items-center gap-2 text-sm text-body transition-colors duration-150 hover:text-ink"
        >
          <ArrowLeftIcon className="size-4" />
          {t('backToSite')}
        </Link>
      </div>
    </nav>
  )
}
