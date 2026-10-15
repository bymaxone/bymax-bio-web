import { locale as rootLocale } from 'next/root-params'

import type { Metadata } from 'next'
import { hasLocale, useLocale, useTranslations } from 'next-intl'
import { getTranslations } from 'next-intl/server'

import { LegalFooter, LegalNav } from '@/components/legal'
import { Button } from '@/components/ui/Button'
import { Pill } from '@/components/ui/Pill'
import { routing } from '@/i18n/routing'

/**
 * The 404's title in the visitor's language, and a robots block that never
 * lets it be indexed. Next.js already injects `noindex` on every not-found
 * render; declaring it here as well replaces the layout's `index, follow`
 * block, so the document carries one robots directive.
 *
 * The title has to be set here: a page that calls `notFound()` (the
 * catch-all, an unknown guide slug) renders this boundary, and that page's own
 * metadata does not reach the document. The locale comes from `next/root-params`
 * because Next does not document params for a not-found file's metadata, and
 * resolving it from request headers turns the statically generated guide route
 * dynamic at runtime, which Next answers with a 500.
 *
 * @returns the not-found metadata.
 */
export async function generateMetadata(): Promise<Metadata> {
  const requested = await rootLocale()
  const locale = hasLocale(routing.locales, requested) ? requested : routing.defaultLocale
  const t = await getTranslations({ locale, namespace: 'notFound' })

  return { title: t('metaTitle'), robots: { index: false, follow: false } }
}

/**
 * Localized 404 page for everything under `[locale]`.
 *
 * Without this file Next.js falls back to its own built-in error page: unstyled,
 * always in English, and with no way back to the site. A wrong address is a page
 * real visitors reach — the mobile app links legal pages by URL and search
 * engines hold on to stale paths — so it gets the site's chrome, the visitor's
 * language, and a way home.
 *
 * It reuses the legal pages' nav and footer rather than the marketing header:
 * that header repeats five in-page anchors pointing at sections this page does
 * not have.
 *
 * @returns the branded not-found page.
 */
export default function NotFound() {
  const t = useTranslations('notFound')
  const locale = useLocale()
  // `localePrefix: 'as-needed'` serves the default locale at `/`; every other
  // locale keeps its segment, so a Spanish visitor goes home to `/es`.
  const homeHref = locale === routing.defaultLocale ? '/' : `/${locale}`

  return (
    <>
      <LegalNav />
      <main id="main" className="mx-auto w-full max-w-200 px-4 pt-32 pb-16">
        <Pill variant="eyebrow" className="mb-6">
          {t('eyebrow')}
        </Pill>
        <h1 className="mb-6 font-display text-[clamp(34px,5vw,56px)] font-normal leading-[1.1] tracking-[-0.02em] text-balance text-ink-strong">
          {t('title')}
        </h1>
        <p className="mb-8 max-w-130 font-body text-[17px] leading-normal text-body">{t('body')}</p>
        <Button href={homeHref} variant="primary" size="lg">
          {t('cta')}
        </Button>
      </main>
      <LegalFooter />
    </>
  )
}
