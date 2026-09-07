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
import { faqPageLd, organizationLd, softwareApplicationLd, parseFaqItems } from '@/lib/jsonLd'
import { LOCALE_META } from '@/lib/seo'
import type { Locale } from '@/lib/seo'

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
 * Three JSON-LD structured-data blocks are injected into the page body as
 * `<script type="application/ld+json">` tags — rendered before `<Nav />` so
 * they appear near the top of the HTML stream — for Google Rich Results and AI crawlers:
 * `SoftwareApplication`, `Organization`, and `FAQPage` (built from the locale's
 * `faq` catalog so each locale's structured data is in the correct language).
 * This is the only sanctioned use of `dangerouslySetInnerHTML` in the codebase —
 * the content is our own server-built JSON, never user input.
 *
 * `setRequestLocale` keeps the route statically rendered (SSG) once the section
 * components read their copy through next-intl in the active locale.
 *
 * @param props.params - resolved route params carrying the `[locale]` segment.
 * @returns the composed landing page.
 */
export default async function HomePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params
  setRequestLocale(locale)

  // Read the FAQ items in the current locale for the FAQPage JSON-LD block.
  const t = await getTranslations({ locale, namespace: 'faq' })
  const faqItems = parseFaqItems(t.raw('items'))
  // layout.tsx's notFound() guard runs before this page — locale is always valid here.
  const { description } = LOCALE_META[locale as Locale]

  return (
    <>
      {/* SoftwareApplication structured data — describes Bymax Bio for Google Rich Results. */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(softwareApplicationLd(description)) }}
      />
      {/* Organization structured data — describes the Bymax publisher. */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationLd()) }}
      />
      {/* FAQPage structured data — built from the locale catalog so the language matches the page. */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqPageLd(faqItems)) }}
      />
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
