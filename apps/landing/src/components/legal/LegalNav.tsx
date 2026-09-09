import Image from 'next/image'

import { useTranslations } from 'next-intl'

import { LanguageSwitcher } from '@/components/LanguageSwitcher'
import { Link } from '@/components/ui/AppLink'
import { ArrowLeftIcon } from '@/components/ui/icons'

/**
 * Minimal sticky nav for the legal pages — a Server Component reproducing the
 * preview's `.legal-nav`. A translucent-canvas, 14px-blurred bar (66px tall,
 * 900px inner) with a 1px bottom hairline: the brand lockup (helix logo + serif
 * wordmark) on the left, the language switcher and a ghost "back to site"
 * link on the right. The logo is decorative: the wordmark beside it is the name. The `bg-canvas/78` frosted tint (canvas at 78% alpha — the
 * preview's `rgba(8,7,13,0.78)`) and the `-webkit-` blur prefix mirror the main
 * site nav. Copy is read from the `legal.nav` catalog; the switcher is the one
 * client island, so a visitor who arrived from the app's unprefixed legal links
 * can change language here.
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
      <div className="mx-auto flex h-16.5 max-w-225 items-center justify-between px-4">
        <Link
          href="/"
          className="flex items-center gap-2 whitespace-nowrap font-display text-[22px] tracking-[-0.5px] text-ink-strong"
        >
          <Image
            src="/assets/logo-helix-cut.png"
            alt=""
            aria-hidden="true"
            width={30}
            height={30}
            className="rounded-[7px] object-cover"
          />
          <span>{t('brand')}</span>
        </Link>

        <div className="flex items-center gap-4">
          <LanguageSwitcher />
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm text-body transition-colors duration-150 hover:text-ink"
          >
            <ArrowLeftIcon className="size-4" />
            {t('backToSite')}
          </Link>
        </div>
      </div>
    </nav>
  )
}
