import { useTranslations } from 'next-intl'

import { Container } from '@/components/ui/Container'
import { Reveal } from '@/components/ui/Reveal'
import { Section } from '@/components/ui/Section'
import { SectionHead } from '@/components/ui/SectionHead'

/** One frequently-asked question and its answer, read from the `faq` catalog. */
type FaqItem = { q: string; a: string }

/**
 * The FAQ section (`#faq`, Server Component).
 * Seven native `<details>` disclosures driven by the `faq` catalog's `items`
 * array; the first ships `open`. There is **no JavaScript and no `'use client'`**
 * here: the `+`→`×` toggle is pure CSS — a decorative, `aria-hidden` `+` glyph
 * inside each `<summary>` rotates 45° when the parent `<details>` is `[open]` (the
 * `group-open` variant), so the marker never leaks into the question's
 * accessible name. The native disclosure widget is keyboard- and
 * screen-reader-accessible for free. Each item fades up on scroll through the
 * shared {@link Reveal} (instant under reduced motion).
 *
 * @returns the FAQ section.
 */
export function Faq() {
  const t = useTranslations('faq')
  const items = t.raw('items') as FaqItem[]

  return (
    <Section id="faq">
      <Container>
        <Reveal>
          <SectionHead eyebrow={t('eyebrow')} title={t('title')} />
        </Reveal>

        <div className="flex max-w-[820px] flex-col gap-3">
          {items.map((item, index) => (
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
