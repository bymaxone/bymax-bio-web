import { Footer } from '@/components/sections/Footer'
import { Hero } from '@/components/sections/Hero'
import { Marquee } from '@/components/sections/Marquee'
import { Nav } from '@/components/sections/Nav'
import { Problem } from '@/components/sections/Problem'
import { StickyCta } from '@/components/sections/StickyCta'

/**
 * Landing home route. Composes the page shell — sticky nav, hero, brand
 * marquee, problem grid, footer, and the mobile sticky CTA — in scroll order.
 *
 * The signature data sections (drug-level, privacy, pricing, FAQ) are not built
 * yet, so empty anchor sections stand in for `#nivel`, `#privacidade`, `#precos`
 * and `#faq`: this keeps every nav link and CTA hash resolvable today. The
 * 66px nav offset on those jumps comes from the global `scroll-padding-top`, so
 * no client scroll helper is needed.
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
        {/* Placeholder anchors for sections not built yet — they keep the nav
            links and the hero/sticky CTAs resolvable while the real drug-level,
            privacy, pricing, and FAQ sections are pending. */}
        <section id="nivel" aria-hidden="true" />
        <section id="privacidade" aria-hidden="true" />
        <section id="precos" aria-hidden="true" />
        <section id="faq" aria-hidden="true" />
      </main>
      <Footer />
      <StickyCta />
    </>
  )
}
