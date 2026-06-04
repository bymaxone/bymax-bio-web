import { type ReactNode } from 'react'

import { Container } from '@/components/ui/Container'
import { Eyebrow } from '@/components/ui/Eyebrow'
import { GlassHud } from '@/components/ui/GlassHud'
import { CheckIcon } from '@/components/ui/icons'
import { PhoneFrame } from '@/components/ui/PhoneFrame'
import { Reveal } from '@/components/ui/Reveal'
import { Section } from '@/components/ui/Section'

/** The three friction-free registration bullets (copy verbatim from the preview). */
const REGISTER_FEATURES: ReadonlyArray<{ id: string; content: ReactNode }> = [
  {
    id: 'shortcuts',
    content: (
      <>
        Atalhos: <span className="text-ink">Agora · 3h atrás · Ontem</span>
      </>
    )
  },
  { id: 'reuse-last-dose', content: 'Reuse a última dose com um toque' },
  { id: 'site-map', content: 'Mapa 2D de sítio com rotação sugerida' }
]

/**
 * "Registre uma aplicação em 4 toques" section — a Server Component reproducing
 * the preview's frictionless-registration block. A two-column grid (copy left,
 * collapsing to one column < 768px) pairs the headline + feature list with a
 * centered `PhoneFrame` (the register screen) flanked by two floating reminder
 * `GlassHud`s. Everything is static; the column reveals fade up on scroll via
 * the shared `Reveal` wrapper (no new observer), instant under reduced motion.
 *
 * @returns the register section.
 */
export function RegisterSection() {
  return (
    <Section>
      <Container className="grid grid-cols-2 items-center gap-24 max-[768px]:grid-cols-1">
        <Reveal>
          <Eyebrow className="mb-4 block">Registro sem fricção</Eyebrow>
          <h2 className="mb-4 text-balance font-display text-[clamp(34px,4.6vw,56px)] font-normal leading-[1.12] tracking-[-0.025em] text-ink">
            Registre uma aplicação
            <br />
            em 4 toques.
          </h2>
          <p className="mb-6 font-body text-[18px] leading-[1.55] text-body">
            Medicamento, dose, data e hora, e o sítio no corpo. Um boneco 2D mostra onde você
            aplicou da última vez e sugere a rotação inteligente — frente ou costas, braço ou coxa.
          </p>
          <ul className="mb-6 mt-2 flex flex-col gap-3">
            {REGISTER_FEATURES.map(feature => (
              <li key={feature.id} className="flex items-start gap-2 text-[14px] text-body">
                <CheckIcon strokeWidth={2.4} className="mt-0.5 size-4 shrink-0 text-primary" />
                <span>{feature.content}</span>
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal delay="d1" className="relative flex h-[600px] items-center justify-center">
          <PhoneFrame
            src="/assets/screen-register.png"
            alt="Tela de registro de aplicação com o boneco 2D de sítio de injeção"
            width={460}
            height={940}
            glow
            sizes="262px"
            className="relative w-[262px]"
          />
          <GlassHud
            label="Lembrete"
            value="Hora da aplicação"
            valueClassName="text-[17px]"
            className="absolute left-[-4%] top-[8%]"
          />
          <GlassHud
            label="Lembrete"
            value="Pese-se hoje"
            valueClassName="text-[17px]"
            className="absolute bottom-[12%] right-[-4%]"
          />
        </Reveal>
      </Container>
    </Section>
  )
}
