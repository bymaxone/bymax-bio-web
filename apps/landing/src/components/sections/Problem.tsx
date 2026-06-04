import { Card, CardNum, CardTitle } from '@/components/ui/Card'
import { Container } from '@/components/ui/Container'
import { Eyebrow } from '@/components/ui/Eyebrow'
import { Reveal } from '@/components/ui/Reveal'
import { Section } from '@/components/ui/Section'

/** Reveal stagger key, or `undefined` for the first card of a row (no delay). */
type RevealDelay = 'd1' | 'd2' | undefined

/** The five numbered problem cards, with their per-card reveal stagger. */
const PROBLEM_CARDS: ReadonlyArray<{
  num: string
  title: string
  body: string
  delay: RevealDelay
}> = [
  {
    num: '01',
    title: 'O timing da dose',
    body: 'Quando aplicar, o que muda se atrasar um dia, e quando o efeito começa a enfraquecer. Difícil de sentir, fácil de medir.',
    delay: undefined
  },
  {
    num: '02',
    title: 'Efeitos que ninguém avisou',
    body: 'Náusea, fadiga, constipação. Registrar a severidade ao longo das semanas mostra o padrão antes de virar problema.',
    delay: 'd1'
  },
  {
    num: '03',
    title: 'Perder músculo junto com o peso',
    body: 'A balança cai, mas nem todo quilo é gordura. Acompanhar medidas e bem-estar dá o quadro completo.',
    delay: 'd2'
  },
  {
    num: '04',
    title: 'A rotação de sítio',
    body: 'Aplicar sempre no mesmo lugar machuca. Um mapa 2D do corpo lembra onde foi a última — e sugere a próxima.',
    delay: undefined
  },
  {
    num: '05',
    title: 'Dados espalhados',
    body: 'Planilhas, prints, apps que vendem sua informação de saúde. Seu protocolo merece um lugar só — e privado.',
    delay: 'd1'
  }
]

/**
 * Problem / agitation section — a Server Component reproducing the preview's
 * `<section id="recursos">`. A revealed section head (mono eyebrow + display
 * headline + lead) introduces a responsive grid (3 → 2 → 1 columns) of six
 * cards: the five numbered problem cards plus an emphasized bridge card holding
 * the italic pay-off line. The `recursos` id is the nav "Recursos" anchor and
 * the secondary hero CTA target.
 *
 * The section head is composed inline (rather than via `SectionHead`) so the
 * whole block is itself the `Reveal` host — the preview merges `.section-head`
 * and `.reveal` onto one element. Cards fade up with the preview's repeating
 * `—/d1/d2` stagger; the reveal is instant under reduced motion.
 *
 * @returns the problem section.
 */
export function Problem() {
  return (
    <Section id="recursos">
      <Container>
        <Reveal className="mb-12 max-w-[720px]">
          <Eyebrow className="mb-4 block">Por que um tracker de verdade</Eyebrow>
          <h2 className="mb-4 text-balance font-display text-[clamp(34px,4.6vw,56px)] font-normal leading-[1.12] tracking-[-0.025em] text-ink">
            Gerenciar um protocolo é mais difícil do que parece.
          </h2>
          <p className="font-body text-[18px] leading-[1.55] text-body">
            Caneta, peptídeo, hormônio ou vitamina — a parte difícil nunca é a aplicação. É tudo o
            que acontece em volta dela.
          </p>
        </Reveal>

        <div className="grid grid-cols-3 gap-4 max-[1024px]:grid-cols-2 max-[640px]:grid-cols-1">
          {PROBLEM_CARDS.map(card => (
            <Reveal key={card.num} delay={card.delay}>
              <Card className="h-full">
                <CardNum>{card.num}</CardNum>
                <CardTitle>{card.title}</CardTitle>
                <p className="font-body text-sm leading-normal text-body">{card.body}</p>
              </Card>
            </Reveal>
          ))}
          <Reveal delay="d2">
            <Card variant="emphasized" className="flex h-full items-center">
              <p className="m-0 font-display text-[clamp(20px,2.4vw,26px)] italic text-ink">
                O Bymax resolve cada um — no seu aparelho.
              </p>
            </Card>
          </Reveal>
        </div>
      </Container>
    </Section>
  )
}
