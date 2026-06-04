import { AdherenceHeatmap } from '@/components/sections/AdherenceHeatmap'
import { Footer } from '@/components/sections/Footer'
import { Hero } from '@/components/sections/Hero'
import { Marquee } from '@/components/sections/Marquee'
import { Nav } from '@/components/sections/Nav'
import { PdfForDoctor } from '@/components/sections/PdfForDoctor'
import { PharmacokineticPin } from '@/components/sections/PharmacokineticPin'
import { PkChart } from '@/components/sections/PkChart'
import { Problem } from '@/components/sections/Problem'
import { RegisterSection } from '@/components/sections/RegisterSection'
import { StickyCta } from '@/components/sections/StickyCta'
import { Container } from '@/components/ui/Container'
import { LimeDivider } from '@/components/ui/LimeDivider'
import { Reveal } from '@/components/ui/Reveal'

/**
 * Landing home route. Composes the page in scroll order: the shell (sticky nav,
 * hero, brand marquee, problem grid, footer, mobile sticky CTA) plus the four
 * signature data sections — the pharmacokinetic sticky-pin (`#nivel`), the
 * register section, the adherence heatmap, and the PDF-for-doctor mock — fenced
 * by the lime dividers that border them in the preview.
 *
 * The PK chart is rendered here as a Server Component and passed into the
 * (client) sticky-pin as its `visual`, so the static SVG stays off the client
 * bundle. The conversion sections (privacy, pricing, FAQ) are not built yet, so
 * empty anchor sections stand in for `#privacidade`, `#precos`, and `#faq` to
 * keep every nav link and CTA hash resolvable; the 66px scroll offset comes from
 * the global `scroll-padding-top`.
 *
 * @returns the composed landing page.
 */
export default function HomePage() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Marquee />
        <Problem />

        <Container>
          <Reveal>
            <LimeDivider />
          </Reveal>
        </Container>

        <PharmacokineticPin visual={<PkChart />} />
        <RegisterSection />
        <AdherenceHeatmap />

        <Container>
          <Reveal>
            <LimeDivider />
          </Reveal>
        </Container>

        <PdfForDoctor />

        {/* Placeholder anchors for sections not built yet — they keep the nav
            links and the hero/sticky CTAs resolvable while the real privacy,
            pricing, and FAQ sections are pending. */}
        <section id="privacidade" aria-hidden="true" />
        <section id="precos" aria-hidden="true" />
        <section id="faq" aria-hidden="true" />
      </main>
      <Footer />
      <StickyCta />
    </>
  )
}
