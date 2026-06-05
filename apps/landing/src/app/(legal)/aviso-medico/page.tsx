import type { Metadata } from 'next'

import { LegalCard, LegalFooter } from '@/components/legal'
import { Eyebrow } from '@/components/ui/Eyebrow'

export const metadata: Metadata = {
  title: 'Aviso Médico — Bymax Bio',
  description:
    'Bymax Bio é um diário pessoal de saúde com finalidade informativa e organizacional. Não constitui aconselhamento médico, diagnóstico ou tratamento.'
}

/**
 * `/aviso-medico` — the Aviso Médico (medical disclaimer) page. A static Server
 * Component composing the `(legal)` chrome: the legal head (eyebrow + serif
 * title + last-updated meta), the intro, the 13 verbatim disclaimer cards
 * (ported 1:1 from the preview's `disclaimer.html`, in order, with the `alert`
 * info-circle glyph), and the legal footer with the Aviso Médico link active.
 * Safety-critical pt-BR copy (e.g. the SAMU 192 line) is reproduced verbatim.
 *
 * @returns the medical-disclaimer page.
 */
export default function AvisoMedicoPage() {
  return (
    <>
      <main className="mx-auto w-full max-w-[800px] px-4 pt-24 pb-16">
        <header className="mb-8 text-center">
          <Eyebrow className="mb-4 block">Legal · Aviso Médico</Eyebrow>
          <h1 className="mb-3 text-balance font-display text-[clamp(40px,7vw,64px)] font-normal leading-[1.05] tracking-[-0.03em] text-ink-strong">
            Aviso médico
          </h1>
          <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1 font-mono text-[12.5px] text-mute">
            <span>Última atualização: 29 de abril de 2026</span>
          </div>
        </header>

        <p className="mx-auto mb-8 max-w-[720px] text-[17px] leading-[1.65] text-body [&_a]:text-primary-soft [&_strong]:text-ink">
          O Bymax Bio é um diário pessoal de saúde, criado para ajudar você a registrar e visualizar
          informações sobre o seu próprio tratamento. As informações exibidas no aplicativo têm
          finalidade exclusivamente informativa e organizacional, e não constituem aconselhamento
          médico, diagnóstico ou tratamento.
        </p>

        <div className="flex flex-col gap-4">
          <LegalCard title="Função do aplicativo" variant="alert">
            <p>
              O Bymax Bio registra aplicações, doses, peso, medidas, efeitos colaterais,
              alimentação, ciclo menstrual e outros dados que você optar por inserir, e organiza
              esses registros em gráficos e relatórios.
            </p>
            <p>
              O aplicativo não prescreve medicamentos, não conecta você a profissionais de saúde,
              não recomenda doses, não interpreta exames e não substitui qualquer avaliação clínica.
            </p>
          </LegalCard>

          <LegalCard title="Sempre consulte seu médico" variant="alert">
            <p>
              Antes de iniciar, alterar ou interromper qualquer medicamento, dieta ou plano de
              tratamento, converse com um profissional de saúde habilitado.
            </p>
            <p>
              Nenhuma decisão clínica deve ser tomada apenas com base nas informações registradas ou
              exibidas pelo Bymax Bio.
            </p>
          </LegalCard>

          <LegalCard title="Em caso de emergência" variant="alert">
            <p>
              O Bymax Bio não foi feito para situações de urgência e suas notificações e lembretes
              não são garantidos.
            </p>
            <p>
              Diante de sintomas graves — dor abdominal intensa, falta de ar, hipoglicemia severa,
              sinais de reação alérgica ou pensamentos de autoagressão — ligue imediatamente para o
              SAMU 192 no Brasil ou para o serviço de emergência local do seu país.
            </p>
          </LegalCard>

          <LegalCard title="Decisões clínicas" variant="alert">
            <p>
              A escolha do medicamento, a forma de aplicação, a titulação da dose, a interrupção do
              tratamento e a interpretação de resultados são responsabilidade exclusiva do
              profissional que acompanha você.
            </p>
            <p>
              Use os relatórios em PDF e CSV gerados pelo aplicativo apenas como apoio para
              conversar com seu médico, nunca como diagnóstico ou prescrição.
            </p>
          </LegalCard>

          <LegalCard title="Dose e prescrição" variant="alert">
            <p>
              O Bymax Bio nunca preenche valores de dose automaticamente e não sugere ajustes de
              dosagem em nenhuma circunstância.
            </p>
            <p>
              A definição da dose, a frequência das aplicações e a forma de administração devem
              seguir exclusivamente a orientação do seu médico e a bula do medicamento.
            </p>
          </LegalCard>

          <LegalCard title="Calculadoras educacionais" variant="alert">
            <p>
              A Calculadora de Reconstituição e a Estimativa de Atividade do medicamento são
              ferramentas matemáticas e educacionais.
            </p>
            <p>
              A Calculadora de Reconstituição apenas aplica fórmulas (concentração e volume) com
              base na dose que você informa — ela não sugere qual dose tomar; essa decisão é
              exclusivamente do seu médico.
            </p>
            <p>
              A Estimativa de Atividade utiliza parâmetros farmacocinéticos médios extraídos da
              literatura e não considera variações individuais, função renal, alimentação ou
              interações medicamentosas.
            </p>
            <p>
              Nenhuma dessas ferramentas substitui a validação por farmacêutico ou médico antes da
              administração do medicamento.
            </p>
          </LegalCard>

          <LegalCard title="Riscos dos medicamentos rastreados" variant="alert">
            <p>
              O Bymax Bio acompanha medicamentos de classes diversas — agonistas GLP-1, hormônios,
              peptídeos de pesquisa, secretagogos de GH, vitaminas injetáveis e outros — e cada
              classe tem riscos, contraindicações e exigências regulatórias próprias. Sempre leia a
              bula, consulte um profissional de saúde habilitado antes de iniciar, alterar ou
              interromper qualquer protocolo, e nunca utilize medicamentos sem prescrição ou de
              origem desconhecida.
            </p>
            <p>
              Peptídeos como BPC-157, TB-500, CJC-1295, Ipamorelin, Hexarelin, GHK-Cu e Epithalon
              não possuem aprovação regulatória para uso humano em ANVISA, FDA ou EMA — seu uso é
              experimental e ocorre por sua conta e risco.
            </p>
            <p>
              Versões manipuladas, importadas sem registro ou de origem desconhecida podem oferecer
              riscos adicionais à saúde, incluindo contaminação, dosagem incorreta e ausência de
              controle de qualidade.
            </p>
          </LegalCard>

          <LegalCard title="Saúde feminina e ciclo menstrual" variant="alert">
            <p>
              O rastreio de ciclo menstrual no Bymax Bio é uma ferramenta de autoconhecimento e
              correlação com o seu protocolo.
            </p>
            <p>
              Não é um aplicativo de fertilidade, não detecta ovulação como meta de concepção e não
              deve ser usado como método de planejamento ou prevenção de gravidez.
            </p>
            <p>
              Para contracepção, planejamento familiar, investigação de infertilidade ou
              acompanhamento gestacional, consulte sempre um ginecologista ou serviço de saúde
              reprodutiva.
            </p>
          </LegalCard>

          <LegalCard title="Gestação e amamentação" variant="alert">
            <p>
              Diversos medicamentos rastreados pelo aplicativo têm restrições de uso durante a
              gravidez, no período de amamentação e em pessoas que planejam engravidar.
            </p>
            <p>
              Se você está grávida, amamentando ou pretende engravidar, fale com seu médico antes de
              continuar o tratamento e antes de confiar em qualquer informação exibida no
              aplicativo.
            </p>
          </LegalCard>

          <LegalCard title="Limitações dos registros" variant="alert">
            <p>
              As informações exibidas pelo Bymax Bio dependem do que você insere e podem conter
              erros de digitação, esquecimentos ou desatualizações; o aplicativo não verifica nem
              valida esses dados clinicamente.
            </p>
            <p>
              Previsões e correlações geradas pelo app — como a fase prevista do ciclo ou a curva de
              peso — são estimativas, não diagnósticos.
            </p>
          </LegalCard>

          <LegalCard title="Notificações e lembretes" variant="alert">
            <p>
              Os lembretes do Bymax Bio podem falhar por motivos fora do nosso controle, como
              bateria, permissões do sistema operacional, modo de economia ou ausência de conexão.
            </p>
            <p>
              Não trate as notificações do aplicativo como alertas críticos de saúde nem como
              substituto de despertador para medicamentos de uso obrigatório.
            </p>
          </LegalCard>

          <LegalCard title="Sua responsabilidade" variant="alert">
            <p>O uso do aplicativo é uma decisão pessoal e voluntária.</p>
            <p>
              Ao utilizá-lo, você concorda que qualquer ação baseada nas informações exibidas é de
              sua inteira responsabilidade.
            </p>
          </LegalCard>

          <LegalCard title="Dúvidas" variant="alert">
            <p>
              Se você tiver dúvidas sobre este aviso, escreva para{' '}
              <a href="mailto:support@bymax.one">support@bymax.one</a>.
            </p>
            <p>
              Para qualquer dúvida sobre o seu tratamento, fale com o profissional de saúde que
              acompanha você.
            </p>
          </LegalCard>
        </div>
      </main>

      <LegalFooter current="disclaimer" />
    </>
  )
}
