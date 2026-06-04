// INTERNAL — dev-only design-system primitive showcase and visual proof, not
// for production. Dev-gated (404s outside `next dev`) and noindexed.
import { notFound } from 'next/navigation'

import type { Metadata } from 'next'

import { Button } from '@/components/ui/Button'
import { Card, CardNum, CardTitle } from '@/components/ui/Card'
import { Container } from '@/components/ui/Container'
import { Eyebrow } from '@/components/ui/Eyebrow'
import { GlassHud } from '@/components/ui/GlassHud'
import { DownArrowIcon } from '@/components/ui/icons'
import { LimeDivider } from '@/components/ui/LimeDivider'
import { LiveCard } from '@/components/ui/LiveCard'
import { MetricCounter } from '@/components/ui/MetricCounter'
import { PhoneFrame } from '@/components/ui/PhoneFrame'
import { Pill } from '@/components/ui/Pill'
import { Reveal } from '@/components/ui/Reveal'
import { Section } from '@/components/ui/Section'
import { SectionHead } from '@/components/ui/SectionHead'
import { cn } from '@/lib/cn'

import { Block } from './Block'
import {
  BUTTON_MATRIX,
  HUD_DATA,
  KITCHEN_SINK_ICONS,
  PHONE_FAN,
  PHONE_PLACEHOLDER
} from './kitchen-sink.data'

export const metadata: Metadata = {
  title: 'Kitchen sink — dev',
  robots: { index: false, follow: false }
}

/**
 * Internal `/dev/kitchen-sink` page rendering every design-system primitive in
 * its variants — the visual + reduced-motion proof. Dev-only: it 404s outside
 * `next dev` and is never indexed, so it must be deleted before launch.
 *
 * @returns the primitive showcase tree (or triggers `notFound` in non-dev builds).
 */
export default function KitchenSinkPage() {
  // Dev-only route: 404 in any non-development build so it never ships.
  if (process.env.NODE_ENV !== 'development') notFound()

  return (
    <main
      className={cn('bg-canvas text-ink min-h-screen px-12 py-12 font-body', 'max-[768px]:px-4')}
    >
      <header>
        <Eyebrow>Internal · design-system primitives</Eyebrow>
        <h1 className="text-ink-strong mt-2 font-display text-5xl">Kitchen sink</h1>
      </header>

      <Block title="Buttons">
        <div className="flex flex-wrap items-center gap-4">
          {BUTTON_MATRIX.map(b => (
            <Button key={b.label} variant={b.variant} size={b.size}>
              {b.label}
            </Button>
          ))}
          <Button variant="primary" href="#ks-icons">
            Ver o app <DownArrowIcon />
          </Button>
          <Button disabled>Disabled</Button>
        </div>
      </Block>
      <Block title="Pills · Eyebrow · LimeDivider">
        <div className="flex flex-wrap items-center gap-4">
          <Pill variant="eyebrow">GLP-1 · Peptídeos · TRT · Vitaminas</Pill>
          <Pill variant="success">No pico</Pill>
          <Pill variant="tag">Bymax Bio registra, não prescreve.</Pill>
          <Eyebrow>Inteligência farmacocinética</Eyebrow>
        </div>
        <Container className="mt-8 px-0">
          <Reveal>
            <LimeDivider />
          </Reveal>
        </Container>
      </Block>
      <Block title="Layout — Section · Container · SectionHead">
        <Section className="py-0">
          <Container className="px-0">
            <SectionHead
              eyebrow="Por que um tracker de verdade"
              title="Gerenciar um protocolo é mais difícil do que parece."
              body="Caneta, peptídeo, hormônio ou vitamina — a parte difícil nunca é a aplicação. É tudo o que acontece em volta dela."
            />
            <SectionHead
              center
              eyebrow="Privacidade"
              title="Seus dados, só seus."
              body="Tudo local, nada na nuvem."
            />
          </Container>
        </Section>
      </Block>
      <Block title="Cards — feature · emphasized (staggered Reveal)">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <Reveal delay="d1" className="h-full">
            <Card className="h-full">
              <CardNum>01</CardNum>
              <CardTitle>Registro em 4 toques</CardTitle>
              <p className="text-body text-sm">Escolha a região, confirme a dose, pronto.</p>
            </Card>
          </Reveal>
          <Reveal delay="d2" className="h-full">
            <Card className="h-full">
              <CardNum>02</CardNum>
              <CardTitle>Lembretes que entendem o ciclo</CardTitle>
              <p className="text-body text-sm">Semanal, diário ou a cada X dias.</p>
            </Card>
          </Reveal>
          <Reveal delay="d3" className="h-full">
            <Card
              variant="emphasized"
              className="flex h-full items-center justify-center text-center"
            >
              <p className="text-ink font-display text-[22px] italic">
                Um lugar para o protocolo inteiro.
              </p>
            </Card>
          </Reveal>
        </div>
      </Block>
      <Block title="Reveal — d1/d2/d3 stagger">
        <div className="grid gap-3 sm:grid-cols-3">
          {(['d1', 'd2', 'd3'] as const).map(d => (
            <Reveal
              key={d}
              delay={d}
              className="border-hairline bg-surface-1 rounded-lg border p-6 text-center"
            >
              Bloco {d}
            </Reveal>
          ))}
        </div>
      </Block>
      <Block title="Data — MetricCounter · LiveCard">
        <div className="flex flex-wrap items-end gap-12">
          <div>
            <MetricCounter value={86} suffix="%" />
            <p className="text-mute mt-1 font-mono text-xs">aderência média</p>
          </div>
          <div>
            <MetricCounter value={78} suffix=" dias" />
            <p className="text-mute mt-1 font-mono text-xs">de histórico</p>
          </div>
          <LiveCard>Em pré-lançamento</LiveCard>
        </div>
      </Block>
      <Block title="Compositing — PhoneFrame fan · GlassHud">
        <div className="relative flex h-[600px] items-center justify-center">
          {PHONE_FAN.map(p => (
            <PhoneFrame
              key={p.key}
              src={PHONE_PLACEHOLDER}
              alt=""
              width={460}
              height={940}
              glow={p.glow}
              className={p.className}
            />
          ))}
          {HUD_DATA.map(h => (
            <GlassHud
              key={h.label}
              label={h.label}
              value={
                <>
                  {h.main} <small>{h.unit}</small>
                </>
              }
              className={h.className}
            />
          ))}
        </div>
      </Block>
      <Block id="ks-icons" title="Icons — 16px (lime) · 20px (subtle)">
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-4 lg:grid-cols-6">
          {KITCHEN_SINK_ICONS.map(({ name, Icon }) => (
            <div
              key={name}
              className="border-hairline flex flex-col items-center gap-2 rounded-lg border p-4"
            >
              <div className="flex items-center gap-3">
                <Icon className="text-primary size-4" />
                <Icon className="text-subtle size-5" />
              </div>
              <code className="text-body text-xs">{name}</code>
            </div>
          ))}
        </div>
      </Block>
    </main>
  )
}
