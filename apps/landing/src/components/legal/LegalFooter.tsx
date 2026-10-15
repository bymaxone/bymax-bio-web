import { useTranslations } from 'next-intl'

import { Link } from '@/components/ui/AppLink'
import { CopyrightLine } from '@/components/ui/CopyrightLine'
import { cn } from '@/lib/cn'

/** Identifies which page of the legal group is active, so its footer link is highlighted. */
type LegalPage = 'privacy' | 'terms' | 'disclaimer' | 'support'

type LegalFooterProps = {
  /**
   * The current legal page — its link gets the active style + `aria-current`.
   * Omitted by the 404 page, which reuses this footer while being none of them;
   * with no match, every link simply renders in its resting state.
   */
  current?: LegalPage
}

/** One legal-footer link: its page key, `legal.footer.links` key, and route.
 *  Kept in a single typed array so the link set never drifts between pages. */
const LEGAL_LINKS: ReadonlyArray<{ page: LegalPage; labelKey: LegalPage; href: string }> = [
  { page: 'privacy', labelKey: 'privacy', href: '/privacidade' },
  { page: 'terms', labelKey: 'terms', href: '/termos' },
  { page: 'disclaimer', labelKey: 'disclaimer', href: '/aviso-medico' },
  { page: 'support', labelKey: 'support', href: '/suporte' }
]

/**
 * Shared footer for the legal pages — a Server Component reproducing the
 * preview's `.legal-footer`: a top-hairline band (760px inner) with the four
 * cross-links on the left and the mono copyright on the right. The link matching
 * `current` is soft-lime and carries `aria-current="page"`. Labels and the
 * copyright are read from the `legal.footer` catalog. The year in the
 * copyright comes from the visitor's clock (see `CopyrightLine`).
 *
 * @param props.current - the active page (`privacy` · `terms` · `disclaimer` · `support`),
 *   or omitted when the host page is not one of them.
 * @returns the legal-page footer.
 */
export function LegalFooter({ current }: LegalFooterProps) {
  const t = useTranslations('legal.footer')

  return (
    <footer className="mt-16 border-t border-hairline px-4 py-12">
      <div className="mx-auto flex max-w-190 flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap gap-4">
          {LEGAL_LINKS.map(link => {
            const isCurrent = link.page === current
            return (
              <Link
                key={link.page}
                href={link.href}
                aria-current={isCurrent ? 'page' : undefined}
                className={cn(
                  'text-sm transition-colors duration-150',
                  isCurrent ? 'text-primary-soft' : 'text-body hover:text-ink'
                )}
              >
                {t(`links.${link.labelKey}`)}
              </Link>
            )
          })}
        </div>
        <CopyrightLine
          namespace="legal.footer"
          serverYear={new Date().getFullYear()}
          className="font-mono text-xs text-subtle"
        />
      </div>
    </footer>
  )
}
