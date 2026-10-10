/**
 * @file The guides' compact sticky nav. Layer: component (Server Component).
 */

import { useTranslations } from 'next-intl'

import { LanguageSwitcher } from '@/components/LanguageSwitcher'
import { Link } from '@/components/ui/AppLink'
import { BrandLockup } from '@/components/ui/BrandLockup'
import { ArrowLeftIcon } from '@/components/ui/icons'

/**
 * Compact sticky nav for the guides — the same frosted bar as the legal pages'
 * nav, with the brand, a link to the guides hub, the language switcher and a
 * way back to the site. Server Component; the switcher is the only client
 * island, so a visitor can change language on any guide.
 *
 * @returns the sticky guides navigation bar.
 */
export function GuidesNav() {
  const t = useTranslations('nav')
  const g = useTranslations('guides.ui')
  return (
    <nav
      aria-label={t('ariaLabel')}
      className="sticky top-0 z-100 border-b border-hairline bg-canvas/78 backdrop-blur-[14px] [-webkit-backdrop-filter:blur(14px)]"
    >
      <div className="mx-auto flex h-16.5 max-w-225 items-center justify-between px-4">
        <Link href="/" className="inline-flex">
          <BrandLockup name={t('brand')} className="whitespace-nowrap" />
        </Link>
        <div className="flex items-center gap-4">
          <Link
            href="/guides"
            className="text-sm text-body transition-colors duration-150 hover:text-ink"
          >
            {g('breadcrumbGuides')}
          </Link>
          <LanguageSwitcher />
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm text-body transition-colors duration-150 hover:text-ink max-[768px]:hidden"
          >
            <ArrowLeftIcon className="size-4" />
            {g('breadcrumbHome')}
          </Link>
        </div>
      </div>
    </nav>
  )
}
