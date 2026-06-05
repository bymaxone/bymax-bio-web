import Link from 'next/link'

import type { Metadata } from 'next'

import { LegalCard, LegalFooter } from '@/components/legal'
import { Eyebrow } from '@/components/ui/Eyebrow'

export const metadata: Metadata = {
  title: 'Termos de Uso — Bymax Bio',
  description:
    'Termos de uso do Bymax Bio — ferramenta informativa de autorregistro de protocolos. Não constitui orientação médica.'
}

/**
 * `/termos` — the Termos de Uso page. A static Server Component composing the
 * `(legal)` chrome: the legal head (eyebrow + serif title + last-updated meta,
 * no pill), the intro (with the inline link to `/privacidade`), the 16 verbatim
 * terms cards (ported 1:1 from the preview, in order, with the document glyph),
 * and the legal footer with the Termos de Uso link active. Authoritative pt-BR.
 *
 * @returns the terms-of-use page.
 */
export default function TermosPage() {
  return (
    <>
      <main className="mx-auto w-full max-w-[800px] px-4 pt-24 pb-16">
        <header className="mb-8 text-center">
          <Eyebrow className="mb-4 block">Legal · Termos</Eyebrow>
          <h1 className="mb-3 text-balance font-display text-[clamp(40px,7vw,64px)] font-normal leading-[1.05] tracking-[-0.03em] text-ink-strong">
            Termos de Uso
          </h1>
          <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1 font-mono text-[12.5px] text-mute">
            <span>Última atualização: 29 de abril de 2026</span>
          </div>
        </header>

        <p className="mx-auto mb-8 max-w-[720px] text-[17px] leading-[1.65] text-body [&_a]:text-primary-soft [&_strong]:text-ink">
          Estes Termos descrevem as regras de uso do aplicativo Bymax Bio. Ao instalar, acessar ou
          usar o aplicativo, você declara ter lido, entendido e aceito integralmente estes Termos e
          a <Link href="/privacidade">Política de Privacidade</Link>. Se não concordar com qualquer
          cláusula, não utilize o aplicativo.
        </p>

        <div className="flex flex-col gap-4">
          <LegalCard title="Natureza do serviço" variant="document">
            <p>
              A Bymax Bio é uma ferramenta informativa de autorregistro voltada ao acompanhamento de
              protocolos de saúde, incluindo agonistas GLP-1, peptídeos de recuperação e
              secretagogos de GH, hormônios, vitaminas injetáveis e outros medicamentos ou
              suplementos prescritos, bem como peso, medidas, efeitos colaterais, nutrição e ciclo
              menstrual.
            </p>
            <p>
              O aplicativo não constitui orientação médica, diagnóstico, prescrição, tratamento ou
              substituição de profissional de saúde.
            </p>
            <p>
              Toda decisão clínica deve ser tomada exclusivamente em conjunto com um médico ou
              profissional habilitado.
            </p>
          </LegalCard>

          <LegalCard title="Elegibilidade" variant="document">
            <p>O aplicativo é destinado a pessoas com idade igual ou superior a 17 anos.</p>
            <p>Ao usá-lo, você confirma ter a idade mínima exigida e plena capacidade civil.</p>
            <p>
              O uso por menores só é permitido sob supervisão e responsabilidade dos pais ou
              responsáveis legais.
            </p>
          </LegalCard>

          <LegalCard title="Conta e acesso" variant="document">
            <p>
              Você é responsável pelo uso do aplicativo a partir do seu dispositivo e, quando
              aplicável, pelas credenciais da sua conta.
            </p>
            <p>
              Mantenha o sistema operacional e o aplicativo atualizados; a Bymax não responde por
              dados acessados em dispositivos comprometidos por root, jailbreak ou malware.
            </p>
            <p>
              Você se compromete a não compartilhar acesso de forma que viole leis ou estes Termos.
            </p>
          </LegalCard>

          <LegalCard title="Responsabilidade do usuário" variant="document">
            <p>
              Você é o único responsável pelos dados que registra, pelas decisões que toma com base
              no aplicativo e pelo uso correto de medicamentos prescritos.
            </p>
            <p>
              O Bymax Bio não autopreenche valores de dose e não confere segurança a registros
              incorretos: a precisão das informações depende exclusivamente de você.
            </p>
            <p>
              Em caso de dúvida ou efeito adverso, procure imediatamente um profissional de saúde.
            </p>
          </LegalCard>

          <LegalCard title="Conduta proibida" variant="document">
            <p>
              É vedado usar o aplicativo para fins ilícitos ou que violem direitos de terceiros.
            </p>
            <p>
              Não é permitido realizar engenharia reversa, descompilação, raspagem ou criação de
              obras derivadas não autorizadas.
            </p>
            <p>Não revenda, sublicencie ou explore comercialmente o aplicativo.</p>
            <p>Não use dados do aplicativo para treinar modelos de inteligência artificial.</p>
            <p>Não tente burlar mecanismos de segurança, autenticação ou cobrança.</p>
          </LegalCard>

          <LegalCard title="Propriedade intelectual" variant="document">
            <p>
              O aplicativo, incluindo código, design, conteúdo, identidade visual e a marca "Bymax",
              pertence à Bymax e a seus licenciadores e é protegido pelas leis de propriedade
              intelectual aplicáveis.
            </p>
            <p>
              Marcas como Ozempic®, Wegovy®, Rybelsus®, Mounjaro®, Zepbound®, Saxenda®, Victoza®,
              Depo-Testosterona®, Durateston®, Deca-Durabolin®, Saizen®, Genotropin® e Humatrope®
              são marcas registradas de seus respectivos titulares e são citadas apenas para fins
              informativos, sem qualquer afiliação, endosso ou patrocínio. Nomes genéricos de
              peptídeos e suplementos (BPC-157, TB-500, CJC-1295, Ipamorelin, Hexarelin, GHK-Cu,
              Epithalon) são designações científicas de domínio público.
            </p>
          </LegalCard>

          <LegalCard title="Conteúdo de terceiros" variant="document">
            <p>O aplicativo pode exibir links, referências ou informações de terceiros.</p>
            <p>
              A Bymax não controla nem se responsabiliza pela exatidão, disponibilidade ou conteúdo
              desses materiais; o uso ocorre por conta e risco do usuário.
            </p>
          </LegalCard>

          <LegalCard title="Assinaturas" variant="document">
            <p>
              Eventuais funcionalidades premium são oferecidas como assinaturas processadas e
              cobradas pela Apple App Store ou Google Play.
            </p>
            <p>
              As assinaturas renovam automaticamente ao final de cada ciclo, salvo cancelamento
              prévio realizado diretamente na conta da loja correspondente.
            </p>
            <p>
              Reembolso, alteração de plano e tributação seguem as políticas da Apple e do Google.
            </p>
            <p>
              Conforme o art. 49 do Código de Defesa do Consumidor, consumidores no Brasil podem
              exercer o direito de arrependimento em até 7 dias da compra inicial.
            </p>
          </LegalCard>

          <LegalCard title="Modificações" variant="document">
            <p>
              A Bymax pode atualizar o aplicativo, incluir, modificar ou remover funcionalidades, e
              revisar estes Termos a qualquer momento.
            </p>
            <p>
              Mudanças relevantes serão comunicadas dentro do aplicativo ou pela App Store / Google
              Play.
            </p>
            <p>
              O uso continuado após a vigência da nova versão significa aceitação das alterações.
            </p>
          </LegalCard>

          <LegalCard title="Isenções de garantia" variant="document">
            <p>
              O aplicativo é fornecido "no estado em que se encontra" e "conforme disponível", sem
              garantias expressas ou implícitas de adequação a um propósito específico,
              ininterruptibilidade ou ausência de erros.
            </p>
            <p>
              Nada nestes Termos restringe direitos legais inafastáveis previstos no Código de
              Defesa do Consumidor.
            </p>
          </LegalCard>

          <LegalCard title="Limitação de responsabilidade" variant="document">
            <p>
              Na máxima extensão permitida por lei, a Bymax não responde por danos indiretos, lucros
              cessantes, perda de dados ou consequências decorrentes de decisões clínicas tomadas
              com base no aplicativo.
            </p>
            <p>
              A responsabilidade total da Bymax fica limitada ao valor pago por você nos 12 meses
              anteriores ao evento, ressalvadas as hipóteses em que a lei brasileira não admita tal
              limitação.
            </p>
          </LegalCard>

          <LegalCard title="Indenização" variant="document">
            <p>
              Você concorda em isentar e indenizar a Bymax, suas afiliadas e colaboradores de
              quaisquer reclamações, perdas ou despesas decorrentes do uso do aplicativo em
              desacordo com estes Termos, da violação de leis ou direitos de terceiros, ou do
              conteúdo que você inserir.
            </p>
          </LegalCard>

          <LegalCard title="Rescisão" variant="document">
            <p>
              Você pode encerrar o uso a qualquer momento desinstalando o aplicativo e, quando
              aplicável, encerrando sua conta.
            </p>
            <p>
              A Bymax pode suspender ou descontinuar o aplicativo, no todo ou em parte, mediante
              aviso razoável, ressalvada a continuidade de obrigações já vencidas.
            </p>
          </LegalCard>

          <LegalCard title="Lei aplicável e foro" variant="document">
            <p>
              Estes Termos são regidos pelas leis da República Federativa do Brasil, em especial
              pelo Código de Defesa do Consumidor (Lei 8.078/1990), pelo Marco Civil da Internet
              (Lei 12.965/2014) e pela LGPD (Lei 13.709/2018).
            </p>
            <p>
              Fica eleito o foro da Comarca de São Paulo para dirimir controvérsias, sem prejuízo da
              prerrogativa do consumidor de ajuizar ação no foro de seu domicílio.
            </p>
          </LegalCard>

          <LegalCard title="Disposições gerais" variant="document">
            <p>A invalidade de qualquer cláusula não afetará as demais.</p>
            <p>A tolerância em relação a descumprimentos não constitui renúncia de direitos.</p>
            <p>
              Estes Termos representam o acordo integral entre você e a Bymax sobre o objeto aqui
              tratado.
            </p>
          </LegalCard>

          <LegalCard title="Contato" variant="document">
            <p>
              Dúvidas, solicitações ou notificações relacionadas a estes Termos:{' '}
              <a href="mailto:support@bymax.one">support@bymax.one</a>.
            </p>
          </LegalCard>
        </div>
      </main>

      <LegalFooter current="terms" />
    </>
  )
}
