import { notFound } from 'next/navigation'

import { hasLocale } from 'next-intl'
import { getTranslations, setRequestLocale } from 'next-intl/server'

import { AdherenceHeatmap } from '@/components/sections/AdherenceHeatmap'
import { Carousel } from '@/components/sections/Carousel'
import { Comparison } from '@/components/sections/Comparison'
import { CtaBanner } from '@/components/sections/CtaBanner'
import { Faq } from '@/components/sections/Faq'
import { Footer } from '@/components/sections/Footer'
import { Hero } from '@/components/sections/Hero'
import { Marquee } from '@/components/sections/Marquee'
import { Nav } from '@/components/sections/Nav'
import { PdfForDoctor } from '@/components/sections/PdfForDoctor'
import { PharmacokineticPin } from '@/components/sections/PharmacokineticPin'
import { Pricing } from '@/components/sections/Pricing'
import { Privacy } from '@/components/sections/Privacy'
import { Problem } from '@/components/sections/Problem'
import { RegisterSection } from '@/components/sections/RegisterSection'
import { StickyCta } from '@/components/sections/StickyCta'
import { Container } from '@/components/ui/Container'
import { LimeDivider } from '@/components/ui/LimeDivider'
import { Reveal } from '@/components/ui/Reveal'
import { routing } from '@/i18n/routing'
import {
  faqPageLd,
  jsonLdGraph,
  organizationLd,
  parseFaqItems,
  parseStringList,
  serializeJsonLd,
  softwareApplicationLd
} from '@/lib/jsonLd'
import { LOCALE_META } from '@/lib/seo'
import type { Locale } from '@/lib/seo'

/**
 * Builds the page's structured data in the active locale: the publisher
 * (`Organization`), the app (`SoftwareApplication`, described by the canonical
 * one-sentence definition and the pricing card's feature list) and the FAQ,
 * linked in one `@graph`. Every string is read from the locale's catalogs so
 * the structured data is in the same language as the rendered page.
 *
 * @param locale - the page's locale.
 * @returns the serialized JSON-LD document.
 */
async function buildStructuredData(locale: Locale): Promise<string> {
  const [faq, pricing] = await Promise.all([
    getTranslations({ locale, namespace: 'faq' }),
    getTranslations({ locale, namespace: 'pricing' })
  ])

  return serializeJsonLd(
    jsonLdGraph([
      organizationLd(),
      softwareApplicationLd(
        locale,
        LOCALE_META[locale].definition,
        parseStringList(pricing.raw('freeFeatures'), 'pricing.freeFeatures')
      ),
      faqPageLd(parseFaqItems(faq.raw('items')))
    ])
  )
}

/**
 * Landing home route. Composes the page in scroll order: the shell (sticky nav,
 * hero, brand marquee, problem grid, footer, mobile sticky CTA) plus the four
 * signature data sections — the pharmacokinetic sticky-pin (`#nivel`), the
 * register section, the adherence heatmap, and the PDF-for-doctor mock — fenced
 * by the lime dividers that border them in the preview.
 *
 * Every section here is a Server Component; only the small scroll/IO islands
 * inside them (`PinScrollSync`, the heatmap fill, the count-up metrics, the
 * carousel tablist) are `'use client'`. The conversion half follows the PDF
 * mock in preview order — the app-tour carousel, the privacy section
 * (`#privacidade`) and its trailing lime divider, the comparison table, the
 * pricing cards (`#precos`), the FAQ (`#faq`), and the closing CTA banner — so
 * every nav link and CTA hash resolves to a real section; the 66px scroll offset
 * comes from the global `scroll-padding-top`.
 *
 * One JSON-LD `<script>` is rendered before `<Nav />` so it appears near the top
 * of the HTML stream (see {@link buildStructuredData}). This is the only
 * sanctioned use of `dangerouslySetInnerHTML` in the codebase — the content is
 * our own server-built JSON with `<` escaped, never user input.
 *
 * `setRequestLocale` keeps the route statically rendered (SSG) once the section
 * components read their copy through next-intl in the active locale.
 *
 * @param props.params - resolved route params carrying the `[locale]` segment.
 * @returns the composed landing page.
 */
export default async function HomePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params

  // The locale middleware skips dotted paths, so `/anything.txt` reaches this
  // route with the file name as the locale. The layout's own guard does not
  // stop this page from rendering in parallel, so it must refuse too — a 404,
  // not a crash on `LOCALE_META[locale]`.
  if (!hasLocale(routing.locales, locale)) notFound()

  setRequestLocale(locale)
  const structuredData = await buildStructuredData(locale)

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: structuredData }} />
      <Nav />
      <main id="main">
        <Hero />
        <Marquee />
        <Problem />

        <Container>
          <Reveal>
            <LimeDivider />
          </Reveal>
        </Container>

        <PharmacokineticPin />
        <RegisterSection />
        <AdherenceHeatmap />

        <Container>
          <Reveal>
            <LimeDivider />
          </Reveal>
        </Container>

        <PdfForDoctor />

        <Carousel />
        <Privacy />

        <Container>
          <Reveal>
            <LimeDivider />
          </Reveal>
        </Container>

        <Comparison />
        <Pricing />
        <Faq />
        <CtaBanner />
      </main>
      <Footer />
      <StickyCta />
    </>
  )
}
