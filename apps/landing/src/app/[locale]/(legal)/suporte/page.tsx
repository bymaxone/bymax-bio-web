/**
 * @file `/suporte`, the support page: metadata, the question index, the
 * answers, the contact panel and the closing links, in the `(legal)` chrome.
 * Layer: route (Server Component).
 */

import type { Metadata } from 'next'
import { useTranslations } from 'next-intl'
import { getTranslations, setRequestLocale } from 'next-intl/server'

import { LegalFooter } from '@/components/legal'
import { SupportContact } from '@/components/support/SupportContact'
import { SupportIndex } from '@/components/support/SupportIndex'
import { SUPPORT_TOPICS } from '@/components/support/supportTopics'
import { SUPPORT_RICH_TAGS, SupportTopicSection } from '@/components/support/SupportTopicSection'
import { Link } from '@/components/ui/AppLink'
import { Eyebrow } from '@/components/ui/Eyebrow'
import type { Locale } from '@/lib/seo'
import { buildLegalMetadata } from '@/lib/seo'

/**
 * Per-locale page metadata (title, description, canonical, hreflang, social
 * cards) read from the `legal.support` catalog.
 *
 * @param props.params - resolved route params carrying the `[locale]` segment.
 * @returns the localized metadata for the support page.
 */
export async function generateMetadata({
  params
}: {
  params: Promise<{ locale: string }>
}): Promise<Metadata> {
  const { locale } = await params
  const t = await getTranslations({ locale, namespace: 'legal.support' })
  return buildLegalMetadata(locale as Locale, 'suporte', t('metaTitle'), t('metaDescription'))
}

/** The closing link list, in the order a visitor is likeliest to need them. */
const MORE_LINKS = [
  { key: 'faq', href: '/#faq' },
  { key: 'guides', href: '/guides' },
  { key: 'privacy', href: '/privacidade' },
  { key: 'terms', href: '/termos' },
  { key: 'disclaimer', href: '/aviso-medico' }
] as const

/**
 * Where else answers live: the home FAQ, the guides and the legal pages.
 *
 * @returns the closing link list.
 */
function MoreAnswers() {
  const t = useTranslations('legal.support.more')

  return (
    <nav aria-labelledby="more-title" className="mt-14">
      <h2
        id="more-title"
        className="mb-3 font-mono text-[11px] font-medium uppercase tracking-[2px] text-mute"
      >
        {t('title')}
      </h2>
      <ul className="flex flex-wrap gap-x-6 gap-y-2">
        {MORE_LINKS.map(link => (
          <li key={link.key}>
            <Link
              href={link.href}
              className="text-[15px] text-body underline decoration-hairline-strong underline-offset-4 transition-colors duration-150 hover:text-ink hover:decoration-primary"
            >
              {t(link.key)}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  )
}

/**
 * `/suporte` — the support page, the address the stores list as the app's
 * support URL. Self-service first: a question index, the answers (each with the
 * path to it inside the app), then the contact panel as the close. The site
 * sends no email, so there is no form; contact is the address itself.
 *
 * `setRequestLocale` runs before any locale-aware `<Link>` so the page stays
 * statically rendered (SSG).
 *
 * @param props.params - resolved route params carrying the `[locale]` segment.
 * @returns the support page.
 */
export default async function SuportePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params
  setRequestLocale(locale)

  return <SuporteContent />
}

/**
 * Renders the translated body of the support page, split from the async shell
 * so the synchronous `useTranslations` reads stay out of it.
 *
 * @returns the support page's `<main>` and footer.
 */
function SuporteContent() {
  const t = useTranslations('legal.support')

  return (
    <>
      <main id="main" className="mx-auto w-full max-w-200 px-4 pt-24 pb-16">
        <header className="mb-14 text-center">
          <Eyebrow className="mb-4 block">{t('eyebrow')}</Eyebrow>
          <h1 className="mb-5 text-balance font-display text-[clamp(40px,7vw,64px)] font-normal leading-[1.05] tracking-[-0.03em] text-ink-strong">
            {t('title')}
          </h1>
          <p className="mx-auto mb-4 max-w-150 text-[17px] leading-[1.65] text-body">
            {t('intro')}
          </p>
          <p className="text-[15px] text-mute [&_a]:text-primary-soft [&_a:hover]:text-primary">
            {t.rich('direct', SUPPORT_RICH_TAGS)}
          </p>
        </header>

        <SupportIndex />

        <div className="border-b border-hairline">
          {SUPPORT_TOPICS.map(topic => (
            <SupportTopicSection key={topic} topic={topic} />
          ))}
        </div>

        <SupportContact />
        <MoreAnswers />
      </main>

      <LegalFooter current="support" />
    </>
  )
}
