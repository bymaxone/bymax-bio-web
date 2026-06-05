import { Container } from '@/components/ui/Container'
import { Reveal } from '@/components/ui/Reveal'
import { Section } from '@/components/ui/Section'
import { SectionHead } from '@/components/ui/SectionHead'

import { FAQ_ITEMS } from './faqItems'

/**
 * "Tudo o que você precisa saber." — the FAQ section (`#faq`, Server Component).
 * Seven native `<details>` disclosures driven by {@link FAQ_ITEMS}; the first
 * ships `open`. There is **no JavaScript and no `'use client'`** here: the
 * `+`→`×` toggle is pure CSS — a decorative, `aria-hidden` `+` glyph inside each
 * `<summary>` rotates 45° when the parent `<details>` is `[open]` (the
 * `group-open` variant), so the marker never leaks into the question's
 * accessible name. The native disclosure widget is keyboard- and
 * screen-reader-accessible for free. Each item fades up on scroll through the
 * shared {@link Reveal} (instant under reduced motion).
 *
 * @returns the FAQ section.
 */
export function Faq() {
  return (
    <Section id="faq">
      <Container>
        <Reveal>
          <SectionHead eyebrow="Perguntas frequentes" title="Tudo o que você precisa saber." />
        </Reveal>

        <div className="flex max-w-[820px] flex-col gap-3">
          {FAQ_ITEMS.map((item, index) => (
            <Reveal key={item.q}>
              <details
                open={index === 0}
                className="group overflow-hidden rounded-md border border-hairline bg-surface-1 transition-[border-color] duration-180 ease-[ease] open:border-hairline-strong"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-3 px-6 py-4 text-[17px] font-semibold text-ink [&::-webkit-details-marker]:hidden">
                  {item.q}
                  <span
                    aria-hidden="true"
                    className="font-mono text-2xl leading-none text-primary-soft transition-transform duration-200 ease-[ease] group-open:rotate-45"
                  >
                    +
                  </span>
                </summary>
                <div className="px-6 pb-4 pt-0 text-[15px] leading-[1.6] text-body">{item.a}</div>
              </details>
            </Reveal>
          ))}
        </div>
      </Container>
    </Section>
  )
}
