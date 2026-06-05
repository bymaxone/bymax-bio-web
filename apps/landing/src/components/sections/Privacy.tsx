import { type ComponentType, Fragment } from 'react'

import { Card, CardTitle } from '@/components/ui/Card'
import { Container } from '@/components/ui/Container'
import { DocIcon, type IconProps, ShieldCheckIcon, TrashIcon } from '@/components/ui/icons'
import { Reveal } from '@/components/ui/Reveal'
import { Section } from '@/components/ui/Section'
import { SectionHead } from '@/components/ui/SectionHead'
import { cn } from '@/lib/cn'

/** Reveal stagger key, or `undefined` for the first card (no delay). */
type RevealDelay = 'd1' | 'd2' | undefined

/** The three privacy cards — icon glyph, title, and body (copy verbatim). */
const PRIVACY_CARDS: ReadonlyArray<{
  id: string
  Icon: ComponentType<IconProps>
  title: string
  body: string
  delay: RevealDelay
}> = [
  {
    id: 'no-account',
    Icon: ShieldCheckIcon,
    title: 'Sem cadastro, sem login',
    body: 'Nenhum e-mail, nenhuma senha, nenhum servidor. Você abre o app e começa.',
    delay: undefined
  },
  {
    id: 'local-only',
    Icon: DocIcon,
    title: '100% local',
    body: 'Tudo guardado no aparelho, em banco local. Funciona offline e nada é enviado.',
    delay: 'd1'
  },
  {
    id: 'wipe',
    Icon: TrashIcon,
    title: 'Apague tudo quando quiser',
    body: 'Seus dados são seus. Um toque limpa tudo, sem pedir permissão a ninguém.',
    delay: 'd2'
  }
]

/** The five onboarding steps; the last (`Pronto`) is highlighted. */
const ONBOARDING_STEPS: ReadonlyArray<{ num: string; label: string }> = [
  { num: '01', label: 'Boas-vindas' },
  { num: '02', label: 'Idioma' },
  { num: '03', label: 'Como funciona' },
  { num: '04', label: '1º medicamento' },
  { num: '05', label: 'Pronto' }
]

/**
 * The `.privacy-flow` onboarding strip: five numbered steps separated by arrows,
 * with the final "Pronto" step highlighted (lime-faint border + surface-2 fill).
 * Steps wrap, and the arrows rotate to vertical below 640px so the flow reads
 * top-to-bottom on narrow screens — matching the preview. Arrows are decorative
 * (`aria-hidden`).
 *
 * @returns the five-step onboarding flow strip.
 */
function PrivacyFlow() {
  return (
    <div className="mt-6 flex flex-wrap items-center gap-3">
      {ONBOARDING_STEPS.map((step, index) => {
        const isLast = index === ONBOARDING_STEPS.length - 1
        return (
          <Fragment key={step.num}>
            <div
              className={cn(
                'min-w-[130px] flex-1 rounded-md border p-4',
                isLast ? 'border-primary-faint bg-surface-2' : 'border-hairline bg-surface-1'
              )}
            >
              <span className="font-mono text-[11px] tracking-[1px] text-primary">{step.num}</span>
              <div className="mt-1.5 text-sm font-semibold text-ink">{step.label}</div>
            </div>
            {!isLast && (
              <span aria-hidden="true" className="text-subtle max-[640px]:rotate-90">
                →
              </span>
            )}
          </Fragment>
        )
      })}
    </div>
  )
}

/**
 * "Seus dados nunca saem do seu aparelho." — the privacy section (`#privacidade`,
 * Server Component). A centered head introduces three icon cards (no account /
 * local-only / wipe) and an onboarding panel holding the five-step privacy flow.
 * Fully static; each block fades up on scroll via the shared `Reveal` (no new
 * observer), and is shown statically under reduced motion.
 *
 * @returns the privacy section.
 */
export function Privacy() {
  return (
    <Section id="privacidade">
      <Container>
        <Reveal>
          <SectionHead
            center
            eyebrow="Privacidade por padrão"
            title="Seus dados nunca saem do seu aparelho."
            body="Outros apps falam de privacidade. O Bymax é o mais extremo da categoria: não existe conta pra criar."
          />
        </Reveal>

        <div className="mb-8 grid grid-cols-3 gap-6 max-[1024px]:grid-cols-2 max-[768px]:grid-cols-1">
          {PRIVACY_CARDS.map(({ id, Icon, title, body, delay }) => (
            <Reveal key={id} delay={delay}>
              <Card className="h-full">
                <div className="mb-4 flex size-10 items-center justify-center rounded-md border border-hairline bg-surface-2 text-primary [&_svg]:size-5">
                  <Icon />
                </div>
                <CardTitle>{title}</CardTitle>
                <p className="font-body text-sm leading-normal text-body">{body}</p>
              </Card>
            </Reveal>
          ))}
        </div>

        <Reveal>
          <div className="rounded-lg border border-hairline bg-surface-1 p-6">
            <span className="font-mono text-xs font-medium uppercase leading-[1.4] tracking-[1.5px] text-mute">
              Onboarding · sem tela de “criar conta”
            </span>
            <PrivacyFlow />
          </div>
        </Reveal>
      </Container>
    </Section>
  )
}
