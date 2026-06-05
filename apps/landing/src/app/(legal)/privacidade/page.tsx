import type { Metadata } from 'next'

import { LegalCard, LegalFooter } from '@/components/legal'
import { Eyebrow } from '@/components/ui/Eyebrow'
import { Pill } from '@/components/ui/Pill'

export const metadata: Metadata = {
  title: 'Política de Privacidade — Bymax Bio',
  description:
    'Bymax Bio é privacy-first: seus dados de saúde ficam no seu aparelho. Sem cadastro. Política alinhada à LGPD e ao GDPR.'
}

/**
 * `/privacidade` — the Política de Privacidade page. A static Server Component
 * composing the `(legal)` chrome: the legal head (eyebrow + serif title + the
 * `Privacy-first` success pill and last-updated meta), the intro, the 14
 * verbatim privacy cards (ported 1:1 from the preview, in order), and the legal
 * footer with the Privacidade link active. Copy is authoritative pt-BR content.
 *
 * @returns the privacy-policy page.
 */
export default function PrivacidadePage() {
  return (
    <>
      <main className="mx-auto w-full max-w-[800px] px-4 pt-24 pb-16">
        <header className="mb-8 text-center">
          <Eyebrow className="mb-4 block">Legal · Privacidade</Eyebrow>
          <h1 className="mb-3 text-balance font-display text-[clamp(40px,7vw,64px)] font-normal leading-[1.05] tracking-[-0.03em] text-ink-strong">
            Política de Privacidade
          </h1>
          <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1 font-mono text-[12.5px] text-mute">
            <Pill variant="success">Privacy-first</Pill>
            <span>Última atualização: 29 de abril de 2026</span>
          </div>
        </header>

        <p className="mx-auto mb-8 max-w-[720px] text-[17px] leading-[1.65] text-body [&_a]:text-primary-soft [&_strong]:text-ink">
          A Bymax Bio é um aplicativo de acompanhamento de saúde pessoal mantido pelo time Bymax.
          Esta política descreve como tratamos seus dados pessoais e está alinhada à Lei Geral de
          Proteção de Dados (LGPD, Lei 13.709/2018) do Brasil e ao Regulamento Geral de Proteção de
          Dados (GDPR) da União Europeia.
        </p>

        <div className="flex flex-col gap-4">
          <LegalCard title="Quem somos">
            <p>
              A Bymax Bio é mantida pelo time Bymax. Atuamos como controlador dos dados pessoais
              tratados pelo aplicativo.
            </p>
            <p>
              Para falar com nosso time de privacidade, escreva para{' '}
              <a href="mailto:support@bymax.one">support@bymax.one</a>.
            </p>
          </LegalCard>

          <LegalCard title="Dados que coletamos">
            <p>
              <strong>Dados que você insere diretamente:</strong> peso, medidas corporais,
              medicamentos, doses, sintomas, registros de nutrição (hidratação, calorias, proteína),
              bem-estar diário, lembretes configurados, anotações e preferências do aplicativo.
            </p>
            <p>
              <strong>Dados técnicos coletados automaticamente:</strong> um identificador local
              pseudonimizado, modelo do dispositivo, sistema operacional, idioma e diagnósticos de
              erro. O identificador é gerado no seu próprio dispositivo e nunca está vinculado a
              nome ou e-mail. Para a telemetria e os relatórios de erro, enviamos apenas um hash
              unidirecional desse identificador. Para o gerenciamento de assinaturas, o
              identificador é compartilhado em sua forma original com o provedor (RevenueCat) apenas
              para vincular suas compras.
            </p>
            <p>
              Não exigimos cadastro de nome, e-mail, telefone, CPF ou endereço para usar o
              aplicativo.
            </p>
          </LegalCard>

          <LegalCard title="Como usamos seus dados">
            <p>
              Fornecer e operar o aplicativo, personalizar a experiência, calcular gráficos e
              indicadores e cumprir obrigações legais.
            </p>
            <p>
              Quando a telemetria está ativa, processamos eventos agregados e anônimos para entender
              o uso de recursos e melhorar o produto.
            </p>
            <p>Não usamos seus dados de saúde para publicidade nem os vendemos a terceiros.</p>
          </LegalCard>

          <LegalCard title="Base legal">
            <p>
              Tratamos seus dados pessoais com base no legítimo interesse na operação e melhoria do
              produto (Art. 7º, IX da LGPD), no cumprimento de obrigações legais e, quando
              aplicável, no seu consentimento.
            </p>
            <p>
              A telemetria de uso e os relatórios de erro são tratados com base em legítimo
              interesse, ficam ativos por padrão e podem ser desativados por você a qualquer momento
              em Ajustes › Privacidade.
            </p>
            <p>
              Os dados de saúde sensíveis (incluindo registros de ciclo menstrual) ficam armazenados
              exclusivamente no seu dispositivo, não são enviados à telemetria nem a quaisquer
              terceiros, e podem ser apagados por você a qualquer momento.
            </p>
          </LegalCard>

          <LegalCard title="Compartilhamento com terceiros">
            <p>Provedores que atuam por nossa conta sob acordos contratuais:</p>
            <ul>
              <li>
                <strong>Telemetria anônima (PostHog)</strong> — eventos de uso agregados, sem
                informações de saúde sensíveis;
              </li>
              <li>
                <strong>Relatórios de erro (Sentry)</strong> — diagnósticos técnicos sanitizados,
                sem dados pessoais ou de saúde;
              </li>
              <li>
                <strong>Gerenciamento de assinaturas (RevenueCat)</strong> — recebe apenas o
                identificador local do aplicativo para associar suas compras feitas via Apple App
                Store ou Google Play.
              </li>
            </ul>
            <p>
              Os pagamentos das assinaturas, quando aplicáveis, são processados diretamente pela
              Apple App Store ou Google Play; não coletamos nem armazenamos dados de cartão.
            </p>
            <p>Não vendemos seus dados pessoais.</p>
            {/* Analytics-scope note added beyond the preview's verbatim copy:
                PostHog/Sentry/RevenueCat are mobile-app integrations only; this
                marketing site ships no product analytics, so the disclosure must
                scope them to the app to stay accurate. */}
            <p>
              <strong>Escopo:</strong> estas integrações (PostHog, Sentry e RevenueCat) aplicam-se
              exclusivamente ao aplicativo Bymax Bio para dispositivos móveis. Este site de
              divulgação não realiza analytics de produto — no máximo, métricas de tráfego agregadas
              do provedor de hospedagem (Vercel Analytics).
            </p>
          </LegalCard>

          <LegalCard title="Telemetria e relatórios de erro">
            <p>
              Por padrão, a telemetria de uso e os relatórios de falha estão ativos para nos ajudar
              a entender problemas e melhorar o produto. Você pode desativá-los a qualquer momento
              em Ajustes › Privacidade — a partir desse momento, nenhum novo evento ou relatório
              será enviado.
            </p>
            <p>
              Os eventos enviados são limitados a uma lista pré-definida e nunca incluem dose, nome
              de medicamento, anotações pessoais, dados de ciclo menstrual ou outras informações
              sensíveis de saúde.
            </p>
          </LegalCard>

          <LegalCard title="Dados de saúde reprodutiva">
            <p>
              Os registros do rastreio de ciclo menstrual (datas de período, sintomas, fase
              prevista) são dados pessoais sensíveis pelo Art. 11 da LGPD.
            </p>
            <p>
              Esses dados ficam armazenados exclusivamente no seu dispositivo e não são enviados
              para nossos servidores, telemetria ou qualquer terceiro.
            </p>
            <p>
              O recurso é opt-in, exige aceite explícito do disclaimer e pode ser apagado em Ajustes
              › Saúde feminina › Limpar dados de ciclo.
            </p>
          </LegalCard>

          <LegalCard title="Transferências internacionais">
            <p>Nossos prestadores podem processar dados em países fora do Brasil.</p>
            <p>
              Adotamos salvaguardas apropriadas, como cláusulas contratuais padrão, para garantir
              nível de proteção compatível com a LGPD e o GDPR.
            </p>
          </LegalCard>

          <LegalCard title="Seus direitos">
            <p>
              Acesso, correção, exclusão, anonimização, portabilidade e revogação de consentimento
              sobre seus dados pessoais.
            </p>
            <p>
              Para exercer esses direitos, escreva para{' '}
              <a href="mailto:support@bymax.one">support@bymax.one</a>.
            </p>
            <p>
              Você também pode apagar todos os dados do aplicativo em Ajustes › Apagar todos os
              dados.
            </p>
          </LegalCard>

          <LegalCard title="Retenção de dados">
            <p>
              Mantemos seus dados pelo tempo necessário para fornecer o serviço e cumprir obrigações
              legais.
            </p>
            <p>
              Quando você solicita exclusão ou desinstala o aplicativo, os dados associados são
              removidos respeitando os prazos legais aplicáveis.
            </p>
          </LegalCard>

          <LegalCard title="Segurança">
            <p>
              Adotamos medidas técnicas e organizacionais razoáveis: criptografia em trânsito,
              controles de acesso e revisão periódica.
            </p>
            <p>
              Nenhum sistema é absolutamente seguro; em caso de incidente relevante, comunicaremos
              você e a ANPD conforme exigido por lei.
            </p>
          </LegalCard>

          <LegalCard title="Crianças">
            <p>
              O aplicativo é destinado a maiores de 17 anos. Não coletamos intencionalmente dados de
              menores de 17 anos.
            </p>
            <p>
              Se você for responsável legal e identificar coleta indevida, entre em contato para que
              possamos remover.
            </p>
          </LegalCard>

          <LegalCard title="Alterações nesta política">
            <p>
              Podemos atualizar esta política para refletir mudanças no produto, na legislação ou em
              práticas de segurança.
            </p>
            <p>
              Mudanças relevantes serão comunicadas dentro do aplicativo antes de entrarem em vigor.
            </p>
          </LegalCard>

          <LegalCard title="Contato">
            <p>
              Dúvidas, solicitações de direitos ou qualquer questão sobre privacidade:{' '}
              <a href="mailto:support@bymax.one">support@bymax.one</a>.
            </p>
          </LegalCard>
        </div>
      </main>

      <LegalFooter current="privacy" />
    </>
  )
}
