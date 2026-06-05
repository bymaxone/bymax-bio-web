/**
 * The seven FAQ entries, verbatim pt-BR from the preview
 * (`docs/landing/preview/Bymax Bio Landing.html`). This array is the single
 * source of truth for the FAQ section AND the `FAQPage` JSON-LD structured data
 * — keep it in sync with the rendered copy, word-for-word, or the structured
 * data will drift from what users see. Order is authoritative; the copy is
 * extracted into the i18n message catalogs when localisation is wired.
 */

/** One frequently-asked question and its answer. */
export type FaqItem = {
  /** The question (rendered in the `<summary>`). */
  readonly q: string
  /** The answer (rendered in the `.faq-body`). */
  readonly a: string
}

/** The seven Q/A pairs, in document order. */
export const FAQ_ITEMS: readonly FaqItem[] = [
  {
    q: 'O Bymax Bio é grátis mesmo?',
    a: 'Sim. O app é gratuito agora — registro de aplicações, lembretes, nível na corrente, heatmap de adesão, multi-protocolo e exportação completa. Quando ativarmos planos pagos, quem já instalou continua com acesso gratuito enquanto usar o app. Novos usuários pagarão R$ 14,90/mês.'
  },
  {
    q: 'Quais medicamentos ele acompanha?',
    a: 'GLP-1 (Ozempic®, Wegovy®, Mounjaro®, Zepbound®, Rybelsus®, Saxenda® e compostos), peptídeos (BPC-157, TB-500, CJC-1295, Ipamorelin), hormônios (testosterona/TRT, HGH) e vitaminas injetáveis (B12, D3). São 21 medicamentos curados, e você pode adicionar os seus.'
  },
  {
    q: 'Meus dados ficam em segurança?',
    a: 'Seus dados nunca saem do aparelho. Não há cadastro, login nem servidor — tudo é guardado localmente. O app funciona offline e você pode apagar tudo a qualquer momento.'
  },
  {
    q: 'O Bymax dá conselho médico?',
    a: 'Não. Bymax Bio registra, não prescreve. Ele organiza seus dados e os apresenta de forma clara — inclusive em PDF pro seu médico — mas qualquer decisão sobre dose ou tratamento é entre você e um profissional de saúde.'
  },
  {
    q: 'Como funciona o nível do medicamento na corrente?',
    a: 'A partir das suas aplicações e da meia-vida estimada de cada medicamento, o app desenha a curva de concentração: a linha sólida é o que foi medido, a faixa é a margem de estimativa e a projeção tracejada mostra o decaimento até a próxima dose. É uma estimativa para entender seu padrão — não um exame de sangue.'
  },
  {
    q: 'Funciona em iPhone e Android?',
    a: 'Sim, em ambos. E a interface é nativa em português, inglês e espanhol — com copy curada por idioma, não tradução automática.'
  },
  {
    q: 'Posso exportar para levar ao consultório?',
    a: 'Sim. Exporte um relatório PDF formatado e arquivos CSV, filtrados por 30, 90 ou 180 dias, e compartilhe por WhatsApp, e-mail ou AirDrop em segundos.'
  }
] as const
