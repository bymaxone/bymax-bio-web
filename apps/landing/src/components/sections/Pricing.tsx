import { Button } from '@/components/ui/Button'
import { Container } from '@/components/ui/Container'
import { CheckIcon } from '@/components/ui/icons'
import { Reveal } from '@/components/ui/Reveal'
import { Section } from '@/components/ui/Section'
import { SectionHead } from '@/components/ui/SectionHead'

/** The free tier's five included features (verbatim). */
const FREE_FEATURES: readonly string[] = [
  'Registro de aplicações e lembretes',
  'Nível do medicamento na corrente',
  'Heatmap de adesão e peso',
  'Multi-protocolo ilimitado',
  'PDF/CSV completo + temas'
]

/** The premium (coming-soon) tier's three additional features (verbatim). */
const PREMIUM_FEATURES: readonly string[] = [
  'Tudo do Gratuito',
  'Correlações dose × efeito × bem-estar',
  'Temas e personalização'
]

/**
 * The plan feature list (`.price-features`): a lime check + label per line, copy
 * verbatim from the preview. Checks are decorative (`aria-hidden`) — the label
 * carries the meaning.
 *
 * @param props.features - the verbatim feature labels for this tier.
 * @returns the feature `<ul>`.
 */
function PriceFeatures({ features }: { features: readonly string[] }) {
  return (
    <ul className="mt-2 flex flex-col gap-3">
      {features.map(feature => (
        <li key={feature} className="flex items-start gap-2 text-sm text-body">
          <CheckIcon strokeWidth={2.4} className="mt-0.5 size-4 shrink-0 text-primary" />
          <span>{feature}</span>
        </li>
      ))}
    </ul>
  )
}

/**
 * "Quem chega antes, não paga depois." — the pricing section (`#precos`, Server
 * Component). Two cards: a featured "Gratuito" plan (2px lime border, surface-2
 * fill, a CSS `::before` "GRATUITO AGORA" ribbon, R$ 0 with the struck R$ 14,90,
 * five features, primary CTA) and a dimmed "coming soon" Premium plan (opacity
 * 0.55, R$ 14,90/mês, three features, an inert "Em breve" affordance). Fully
 * static; both cards fade up on scroll via `Reveal`.
 *
 * The ribbon is a pure CSS pseudo-element (no DOM node). The "Em breve"
 * affordance is a non-interactive `<span>` styled as a secondary button
 * (`pointer-events-none`) and `aria-hidden` so assistive tech skips the disabled
 * CTA — the price note conveys that Premium is not yet available.
 *
 * @returns the pricing section.
 */
export function Pricing() {
  return (
    <Section id="precos">
      <Container>
        <Reveal>
          <SectionHead
            center
            eyebrow="Preço transparente"
            title="Quem chega antes, não paga depois."
            body="A maioria esconde o preço — a gente mostra. Bymax Bio é gratuito agora. Novos usuários pagarão R$ 14,90/mês quando ativarmos os planos."
          />
        </Reveal>

        <div className="mx-auto grid max-w-[780px] grid-cols-2 items-stretch gap-4 max-[700px]:max-w-[440px] max-[700px]:grid-cols-1">
          <Reveal>
            <div className="relative flex h-full flex-col gap-4 rounded-lg border-2 border-primary bg-surface-2 p-8 before:absolute before:top-[-11px] before:left-1/2 before:-translate-x-1/2 before:rounded-pill before:bg-primary before:px-3 before:py-1 before:font-mono before:text-[10px] before:font-semibold before:tracking-[1.5px] before:text-on-primary before:content-['GRATUITO_AGORA']">
              <span className="text-xl font-semibold text-ink">Gratuito</span>
              <div className="font-display text-[52px] leading-none text-ink-strong">
                R$ 0
                <small className="font-body text-[15px] font-normal text-mute">
                  {' '}
                  <s className="text-subtle">R$ 14,90</s>/mês
                </small>
              </div>
              <p className="text-[13px] text-mute">Gratuito enquanto você usar o Bymax Bio.</p>
              <PriceFeatures features={FREE_FEATURES} />
              <Button href="#" variant="primary" className="mt-auto w-full justify-center">
                Baixar grátis
              </Button>
            </div>
          </Reveal>

          <Reveal delay="d1">
            <div className="flex h-full flex-col gap-4 rounded-lg border border-hairline bg-surface-1 p-8 opacity-55">
              <span className="text-xl font-semibold text-ink">Premium</span>
              <div className="font-display text-[52px] leading-none text-ink-strong">
                R$ 14,90
                <small className="font-body text-[15px] font-normal text-mute"> /mês</small>
              </div>
              <p className="text-[13px] text-mute">Para novos usuários após o lançamento.</p>
              <PriceFeatures features={PREMIUM_FEATURES} />
              <span
                aria-hidden="true"
                className="mt-auto inline-flex w-full cursor-default items-center justify-center gap-2 rounded-sm border border-hairline bg-canvas px-[18px] py-[11px] font-body text-sm font-semibold leading-[1.2] text-ink pointer-events-none"
              >
                Em breve
              </span>
            </div>
          </Reveal>
        </div>
      </Container>
    </Section>
  )
}
