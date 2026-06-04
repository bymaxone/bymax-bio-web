'use client'

import { type ReactNode, useRef } from 'react'

import { Eyebrow } from '@/components/ui/Eyebrow'
import { useStickyPinProgress } from '@/hooks/useStickyPinProgress'

type PharmacokineticPinProps = {
  /** The left-column visual (the server-rendered `PkChart`), kept off the client bundle. */
  visual: ReactNode
}

/** The three scroll-switched narration frames (copy verbatim from the preview). */
const PIN_FRAMES = [
  {
    num: '01 / 03',
    title: 'Sobe, atinge o pico, decai.',
    body: 'O Bymax estima a concentração do medicamento na sua corrente a partir das suas aplicações — e desenha a curva inteira, dose após dose.'
  },
  {
    num: '02 / 03',
    title: 'Saiba quando o efeito cai.',
    body: 'A projeção tracejada mostra o decaimento até a próxima dose. Sem adivinhação — você vê exatamente onde está na curva.'
  },
  {
    num: '03 / 03',
    title: 'Antecipe o melhor momento.',
    body: 'Entenda por que a fome volta antes da próxima aplicação — e converse com seu médico sobre timing com dados, não palpites.'
  }
] as const

/**
 * Pharmacokinetic sticky-pin section (`#nivel`). A 300vh scroll stage whose
 * inner frame pins below the nav (`top: --nav-offset`, the same offset the nav
 * uses) while three narration frames cross-fade and a three-dot progress
 * indicator advances in lockstep with scroll. The active frame comes from
 * {@link useStickyPinProgress} — a passive, rAF-throttled scroll reader. Below
 * 1024px it collapses to a static vertical stack: every frame visible, dots
 * hidden, no scroll math relevant (the hook's `total <= 0` guard returns 0).
 *
 * This is the interactive shell. The left-column chart is passed in as `visual`
 * (rendered on the server as `PkChart`) so its static SVG stays off the client
 * bundle. The cross-fade is a pure CSS transition driven by a `data-active`
 * attribute; under reduced motion the global rules drop the transition, so the
 * active frame still switches but without easing.
 *
 * Accessibility: all three narration frames stay in the accessibility tree (only
 * their opacity/transform change), so a screen reader gets the full 01→03
 * narration in order. The cross-fade is a purely visual scroll affordance — we
 * deliberately do not `aria-hidden` the inactive frames, since on the mobile
 * static stack every frame is visible and hiding them would drop real content.
 *
 * @param props.visual - the server-rendered chart for the `.pin-visual` slot.
 * @returns the sticky-pin section.
 */
export function PharmacokineticPin({ visual }: PharmacokineticPinProps) {
  const sectionRef = useRef<HTMLElement>(null)
  const active = useStickyPinProgress(sectionRef, PIN_FRAMES.length)

  return (
    <section ref={sectionRef} id="nivel" className="relative h-[300vh] max-[1024px]:h-auto">
      <div className="sticky top-(--nav-offset) mx-auto grid h-[calc(100vh-var(--nav-offset))] max-w-(--container) grid-cols-2 items-center gap-16 px-12 max-[1024px]:static max-[1024px]:top-0 max-[1024px]:h-auto max-[1024px]:max-w-none max-[1024px]:grid-cols-1 max-[1024px]:gap-8 max-[1024px]:px-4">
        <div className="relative">{visual}</div>

        <div className="relative">
          <Eyebrow className="block">Inteligência farmacocinética</Eyebrow>

          <div className="relative h-[300px] max-[1024px]:h-auto">
            {PIN_FRAMES.map((frame, i) => (
              <div
                key={frame.num}
                data-active={i === active}
                className="absolute inset-0 flex translate-y-[18px] flex-col justify-center opacity-0 transition-[opacity,transform] duration-500 data-[active=true]:translate-y-0 data-[active=true]:opacity-100 max-[1024px]:relative max-[1024px]:mb-6 max-[1024px]:translate-y-0 max-[1024px]:opacity-100"
              >
                <span className="mb-3 block font-mono text-[13px] tracking-[2px] text-primary">
                  {frame.num}
                </span>
                <h2 className="mb-4 text-balance font-display text-[clamp(26px,3vw,34px)] font-normal leading-[1.18] tracking-[-0.5px] text-ink">
                  {frame.title}
                </h2>
                <p className="font-body text-[18px] leading-[1.55] text-body">{frame.body}</p>
              </div>
            ))}
          </div>

          <div className="mt-6 flex gap-1 max-[1024px]:hidden">
            {PIN_FRAMES.map((frame, i) => (
              <span
                key={frame.num}
                data-active={i === active}
                className="h-[2px] w-[34px] bg-hairline transition-[background] duration-300 data-[active=true]:bg-primary"
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
