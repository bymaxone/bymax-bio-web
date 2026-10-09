# G07 — Como registrar efeitos colaterais e notificar uma suspeita

> **Slug**: `log-and-report-side-effects` · **Onda**: 2 · **Status**: 📋 Brief pronto · **Títulos**: pt-BR "Como registrar efeitos colaterais e notificar uma suspeita" / en "How to log side effects and report a suspected reaction" / es "Cómo registrar efectos adversos y notificar una sospecha" (sem nome de canal no título: cada página de idioma atende vários países, convenção 12) · **Depende de**: captura pendente nº 1 de `telas.md` (telas en/es)

## Intenção

A pergunta típica é: "Tive náusea dois dias depois da aplicação. Como registro isso, e devo contar a alguém além do médico?". O guia ensina a registrar um efeito com data, intensidade e vínculo com a aplicação. Mostra onde ver o histórico e as análises, e como levar isso à consulta. Também separa duas coisas que o leitor costuma confundir: **registrar no app** é uma anotação pessoal, e **notificar uma suspeita** à autoridade sanitária é um passo do cidadão, por um canal oficial. O app não faz essa notificação por você.

Este guia não faz triagem de sintomas ("é normal", "passa em X dias"), não recomenda remédios para náusea e não diz que um sintoma foi causado pelo medicamento.

## Resposta direta

No Bymax Bio, você registra um efeito pelo botão + › Efeito. Escolhe um dos 15 efeitos do catálogo ou cria um personalizado, marca a intensidade de 1 a 5 e, se quiser, vincula o registro a um medicamento e à aplicação mais recente que você registrou. O histórico e as análises em Progresso ajudam a descrever ao seu profissional o que aconteceu e quando. Se você suspeitar de uma reação a um medicamento, pode também notificá-la você mesmo à autoridade sanitária (VigiMed no Brasil). O app guarda o registro, mas não notifica nenhuma autoridade sanitária nem o fabricante por você.

## O que o app faz (fatos verificados)

Fonte: fatos de produto confirmados no código mobile (brief da tarefa) e `telas.md`.

- **Catálogo de 15 efeitos em grupos** (`75-effect-catalog`):
  - Gastrointestinal: Náusea, Vômito, Constipação, Diarreia, Refluxo e Inchaço (en: Nausea, Vomiting, Constipation, Diarrhea, Reflux, Bloating; es: Náusea, Vómito, Estreñimiento, Diarrea, Reflujo, Hinchazón);
  - Apetite: Ruído alimentar e Perda de apetite (en: Food noise, Appetite loss; es: Ruido alimentario, Pérdida de apetito);
  - Neurológico: Dor de cabeça (en: Headache; es: Dolor de cabeza);
  - Energia: Cansaço e Mais energia (en: Tiredness, Higher energy; es: Cansancio, Más energía);
  - Psicológico (en: Psychological; es: Psicológico): Humor baixo e Humor bom (en: Low mood, Good mood; es: Ánimo bajo, Buen ánimo);
  - Sono: Insônia e Sono melhor (en: Insomnia, Better sleep; es: Insomnio, Mejor sueño).

  Nomes copiados de `src/shared/i18n/bundles/*.json`.
- **Efeito personalizado** com nome de 2 a 60 caracteres.
- **Intensidade de 1 a 5, sem valor padrão.** Rótulos: pt-BR Leve, Suave, Moderado, Forte, Severo; en Mild, Light, Moderate, Strong, Severe; es Leve, Suave, Moderado, Fuerte, Severo.
- **Vínculos opcionais**: com um medicamento e, pelo botão "Vincular à última aplicação", com a aplicação mais recente registrada — de qualquer medicamento, não necessariamente o escolhido; não dá para escolher outra aplicação (`76-effect-log`, `SideEffectLogModal.tsx`).
- **Nota** de até 500 caracteres.
- **Histórico** em Métricas › Efeitos, com contagem por efeito e intensidade por registro (`22-metrics-effects`, `22b-metrics-effects-2`).
- **Progresso › Análises avançadas**: "Dose × efeitos" (en "Dose × effects"; es "Dosis × efectos"; `34-progress-advanced-1`) e "Efeitos" (en "Side effects"; es "Efectos"), agrupado por medicamento (`35-progress-advanced-2`).
- **Exportação**: a seção "efeitos" entra no PDF e no ZIP de CSVs, com período de 30, 90 ou 180 dias ou personalizado (`37-export-1`). No arquivo, os efeitos saem agrupados por medicamento, com a contagem e a intensidade média de cada um, sem a data de cada registro.
- **O app não notifica nenhuma autoridade** (ANVISA, FDA ou AEMPS).
- Registros ficam no aparelho, sem conta e sem backup. Não prometer recuperação.

## Estrutura do guia

| Âncora | H2 (pt-BR) | O que cobre | Fatos/refs | Tela |
|---|---|---|---|---|
| `why-date-and-intensity` | Por que anotar a data e a intensidade | Bulas e ensaios: efeitos gastrointestinais predominam e se concentram no aumento de dose. Cansaço no início. Reações no local da aplicação | [1] [2] [3] [4] [5] | — |
| `effect-catalog` | Os efeitos do catálogo e os personalizados | Os 6 grupos e os 15 efeitos, inclusive os "positivos" (mais energia, humor bom, sono melhor). Quando criar um efeito personalizado | app | `75-effect-catalog` |
| `log-an-effect` | Como registrar um efeito | Botão + › Efeito, escolha, intensidade, medicamento, "Vincular à última aplicação" (a mais recente de qualquer medicamento), nota | app | `70-fab-menu`, `76-effect-log` |
| `intensity-scale` | O que a intensidade de 1 a 5 quer dizer | Uma nota pessoal para comparar dias, não uma graduação clínica | inferência do relatório | `76-effect-log` (recorte) |
| `history-and-patterns` | Histórico e análises | Histórico por efeito. "Dose × efeitos" e "Efeitos" (agrupado por medicamento) mostram coincidências no tempo, não causa | app | `22b-metrics-effects-2`, `34-progress-advanced-1`, `35-progress-advanced-2` |
| `when-to-tell-your-clinician` | O que as bulas pedem para comunicar | Náusea, vômito e diarreia persistentes, pelo risco de desidratação. Em sintomas graves, atendimento urgente. Sem triagem | [1] [7] [8] | — |
| `report-a-suspected-reaction` | Notificar uma suspeita à autoridade sanitária | Registrar não é notificar. Canal do cidadão do país, nomeado, com a saída para quem está em outro país (convenção 12). "Suspeita", não causa. Sem canal para peptídeo sem registro | [6] [9] | — |
| `take-it-to-your-appointment` | Levar o histórico à consulta | Seção "efeitos" no PDF e no CSV. Link para o G03 | [7] | `37-export-1` |
| `questions` | Perguntas práticas | Ver abaixo | — | — |

## Fatos-chave com fonte

- **Efeitos gastrointestinais predominam.** Na tabela agregada da bula americana do Wegovy, náusea aparece em **44% contra 16%** no placebo, diarreia em 30% contra 16% e vômito em 24% contra 6% [1]. No STEP 1, náusea e diarreia foram os eventos mais comuns, "typically transient and mild-to-moderate in severity" [5].
- **Eles se concentram no aumento de dose.** No SURMOUNT-1, os eventos gastrointestinais ocorreram "primarily during dose escalation" [4]. Por isso faz sentido anotar a data e vincular o efeito à aplicação: o padrão no tempo é a informação útil.
- **Cansaço no início.** A bula do Saxenda diz que astenia, fadiga e tontura foram relatadas "mainly… within the first 12 weeks" e "often co-reported with gastrointestinal events" [3].
- **Reação no local da aplicação** aparece em 6–8% com Zepbound, contra 2% no placebo [2]. O catálogo não tem esse item: registre como efeito personalizado e anote o local. Faz a ligação com o G08.
- **O que as bulas pedem para comunicar.** As bulas de Wegovy, Zepbound e Ozempic orientam a "promptly report… persistent (or extended) nausea, vomiting, and diarrhea to their healthcare provider", por risco de lesão renal aguda por desidratação [1]. O guia cita a orientação e remete à bula. Não parafraseia outras advertências (pancreatite, vesícula etc.).
- **Registrar ajuda a conversa, com evidência moderada e não específica de GLP-1.** Uma revisão Cochrane de 116 ECRs concluiu que devolver medidas relatadas pelo paciente "probably produces moderate improvements in communication" (SMD 0,36) [7]. Preencher esses relatos "gives them permission to raise issues with clinicians" [8].
- **Relatos de pacientes acrescentam informação.** Eles descrevem "the severity and impact of ADRs on daily life" [6].
- **Notificar é direito do cidadão nos três mercados** [9]:
  - Brasil: o VigiMed recebe notificações de "cidadãos, profissionais de saúde…";
  - EUA: o consumidor usa o Formulário FDA 3500B, que tem versão em espanhol, e "Your health care provider is NOT required to report";
  - Espanha: o canal é o notificaRAM.
- **A escala de 1 a 5 é pessoal.** Ela não é uma graduação clínica validada. Isso é inferência do relatório, mas é segura de dizer.

## Terminologia pt-BR / en / es

| Conceito | pt-BR | en | es |
|---|---|---|---|
| Efeitos colaterais (consumidor) | efeitos colaterais | side effects | efectos adversos (escolher um termo e mantê-lo; notificaRAM usa "efecto adverso") |
| Termo regulatório | suspeita de evento adverso | suspected adverse reaction | sospecha de reacción adversa (RAM) |
| Notificar ao regulador | notificar (VigiMed, no Brasil) | report (MedWatch, Form FDA 3500B, in the US) | notificar (notificaRAM, en España) |
| Registrar no app | registrar / anotar | log | registrar |
| Intensidade | intensidade (de 1 a 5) | intensity (Mild · Light · Moderate · Strong · Severe) | intensidad (de 1 a 5) |
| Aumento de dose | aumento de dose (escalonamento) | dose escalation | aumento progresivo de la dosis |
| Profissional de saúde | profissional de saúde | clinician / health care provider | profesional sanitario (es-ES) / profesional de la salud |
| Relatório (app) × notificação (regulador) | relatório × notificação | report (app) × report (FDA): explicar no texto | informe × notificación |

Em es, reservar "notificar/notificación" para o regulador e usar "informe" para o arquivo exportado. Em en, "report" tem os dois sentidos, então o texto deve desambiguar ("export a report" × "report to the FDA").

## O que não afirmar

| Frase proibida | Por quê | Alternativa segura |
|---|---|---|
| "O app notifica a ANVISA/FDA/AEMPS" ou "registrar já conta como notificação" | O app não envia notificação a nenhuma autoridade | "O app guarda o seu registro; notificar é um passo seu, pelo canal oficial" |
| "Este sintoma foi causado pelo medicamento" | VigiMed e AEMPS falam em "suspeita" | "Uma suspeita, que o profissional ou a autoridade avaliam" |
| "É normal", "passa em X dias", "tome X para a náusea" | Triagem e conselho clínico; as bulas têm advertências que não cabem em paráfrase | "Leia a bula; em sintomas graves, procure atendimento urgente" |
| "A intensidade 1–5 é uma escala clínica" | Não é validada | "Uma nota pessoal para comparar dias" |
| "Registrar melhora a segurança ou reduz efeitos" | Não há evidência | "Ajuda a descrever o que aconteceu e quando" |
| "Dose × efeitos mostra o que causa seus sintomas" | A análise mostra coincidência no tempo | "Mostra quando os efeitos coincidiram com cada dose registrada" |
| "Mais energia/bom humor/sono melhor são benefícios do tratamento" | São só opções de registro | "O catálogo também permite anotar dias bons" |
| Canal de notificação para peptídeo sem registro | Rota incerta; o relatório veta | Não indicar canal |
| "Pule ou adie o aumento de dose se tiver náusea" | Conselho de tratamento | "Converse com o profissional que prescreveu" |
| "Seus dados vão para o médico automaticamente" | O compartilhamento é sempre iniciado pelo usuário | "Você exporta e escolhe com quem compartilhar" |

## Perguntas práticas

1. **O efeito que eu sinto não está no catálogo (por exemplo, dor abdominal ou vermelhidão no local). E agora?** Crie um efeito personalizado, com nome de 2 a 60 caracteres, e use a nota para o detalhe. No caso do local, anote onde aplicou e veja o guia de rodízio.
2. **Preciso marcar a intensidade?** Sim, de 1 a 5, e não há valor pré-selecionado. Escolha o número que você usaria para comparar com outro dia. Não existe resposta "certa".
3. **Vale a pena vincular o efeito à última aplicação?** O vínculo é opcional e liga o efeito à aplicação mais recente que você registrou, de qualquer medicamento. Se você usa mais de um, confira qual foi a última antes de vincular. Ele ajuda a ver, no histórico e em "Dose × efeitos", quanto tempo depois da aplicação o efeito apareceu. É essa a informação que o profissional costuma perguntar.
4. **Notificar à autoridade sanitária do seu país (VigiMed no Brasil, MedWatch nos EUA, notificaRAM na Espanha) substitui falar com o médico?** Não. São caminhos diferentes. Em sintomas graves, procure atendimento urgente.
5. **Posso registrar um dia bom?** Sim. O catálogo inclui "mais energia", "humor bom" e "sono melhor". Para uma nota do dia como um todo, veja o guia de bem-estar.
6. **Os efeitos entram no relatório?** Sim. A seção "efeitos" sai no PDF e no ZIP de CSVs, para o período escolhido, agrupada por medicamento, com a contagem e a intensidade média de cada efeito. As datas de cada registro ficam no histórico do app.

## Links internos

- `/guides/glp-1-tracking`: contexto do diário. A seção `#nutrition-and-hydration` é relevante em náusea, vômito e diarreia (o app registra a ingestão de líquidos, sem meta).
- `/guides/doctor-report`: como exportar a seção "efeitos".
- `/guides/injection-site-rotation`: reações no local da aplicação (só depois de publicado; até lá, sem link).
- `/guides/daily-wellbeing-check-in`: nota do dia que complementa este guia. Linkar nos dois sentidos quando o G11 for publicado.
- `/guides/peptide-tracking`: lembrar que não há canal indicado para peptídeo sem registro.
- `/guides/on-device-privacy`: os registros ficam no aparelho.

## Metadados (rascunho)

| Locale | Title (≤60) | Description (≤160) |
|---|---|---|
| pt-BR | Efeitos colaterais: como registrar e notificar | Registre efeitos com data, intensidade de 1 a 5 e vínculo com a aplicação, e saiba notificar uma suspeita à autoridade do seu país (VigiMed no Brasil). |
| en | Side effects: how to log them and report a reaction | Log side effects with date, 1–5 intensity and a link to the application, and learn to report a suspected reaction to your regulator (FDA in the US). |
| es | Efectos adversos: cómo registrarlos y notificarlos | Registra efectos con fecha, intensidad de 1 a 5 y vínculo con la aplicación, y aprende a notificar una sospecha a tu autoridad (notificaRAM en España). |

## Referências

1. U.S. Food and Drug Administration. WEGOVY (semaglutide) prescribing information and Medication Guide. DailyMed, setid ee06186f-2aa3-4990-a760-757579d8f77b (efetiva 18/06/2026). https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=ee06186f-2aa3-4990-a760-757579d8f77b [verificado]
2. U.S. Food and Drug Administration. ZEPBOUND (tirzepatide) prescribing information. DailyMed, setid 487cd7e7-434c-4925-99fa-aa80b1cc776b (efetiva 28/08/2026). https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=487cd7e7-434c-4925-99fa-aa80b1cc776b [verificado]
3. U.S. Food and Drug Administration. SAXENDA (liraglutide) prescribing information. DailyMed, setid 3946d389-0926-4f77-a708-0acb8153b143 (efetiva 25/02/2026). https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=3946d389-0926-4f77-a708-0acb8153b143 [verificado]
4. Jastreboff AM, Aronne LJ, Ahmad NN, et al. Tirzepatide Once Weekly for the Treatment of Obesity. N Engl J Med. 2022;387(3):205-216. doi:10.1056/NEJMoa2206038. PMID 35658024. https://pubmed.ncbi.nlm.nih.gov/35658024/ [verificado: resumo]
5. Wilding JPH, Batterham RL, Calanna S, et al. Once-Weekly Semaglutide in Adults with Overweight or Obesity. N Engl J Med. 2021;384(11):989-1002. doi:10.1056/NEJMoa2032183. PMID 33567185. https://pubmed.ncbi.nlm.nih.gov/33567185/ [verificado: resumo]
6. Inácio P, Cavaco A, Airaksinen M. The value of patient reporting to the pharmacovigilance system: a systematic review. Br J Clin Pharmacol. 2017;83(2):227-246. doi:10.1111/bcp.13098. PMID 27558545. https://pubmed.ncbi.nlm.nih.gov/27558545/ [verificado: resumo]
7. Gibbons C, Porter I, Gonçalves-Bradley DC, et al. Routine provision of feedback from patient-reported outcome measurements to healthcare providers and patients in clinical practice. Cochrane Database Syst Rev. 2021;10(10):CD011589. doi:10.1002/14651858.CD011589.pub2. PMID 34637526. https://pubmed.ncbi.nlm.nih.gov/34637526/ [verificado: resumo]
8. Greenhalgh J, Gooding K, Gibbons E, et al. How do patient reported outcome measures (PROMs) support clinician-patient communication and patient care? A realist synthesis. J Patient Rep Outcomes. 2018;2:42. doi:10.1186/s41687-018-0061-6. PMID 30294712. https://pubmed.ncbi.nlm.nih.gov/30294712/ [verificado: resumo]
9. Canal de notificação por país (cada versão cita o canal do país principal do seu idioma, com o país nomeado, e acrescenta a saída para quem está em outro país ("notifique à autoridade sanitária do seu país" / "report it to your country's medicines regulator" / "notifícalo a la autoridad sanitaria de tu país"), porque cada página de idioma atende a família toda (convenção 12 do plano)):
   - pt-BR: Agência Nacional de Vigilância Sanitária. Notificar eventos adversos de medicamentos e vacinas no VigiMed. https://www.gov.br/pt-br/servicos/notificar-eventos-adversos-de-medicamentos-e-vacinas-no-vigimed [verificado]
   - en: U.S. Food and Drug Administration. Reporting Serious Problems to FDA (MedWatch, Form FDA 3500B). https://www.fda.gov/safety/medwatch-fda-safety-information-and-adverse-event-reporting-program/reporting-serious-problems-fda [verificado]
   - es: AEMPS. Notificación de sospechas de reacciones adversas a medicamentos (RAM) de uso humano. https://www.aemps.gob.es/medicamentos-de-uso-humano/farmacovigilancia-de-medicamentos-de-uso-humano/notificacion-de-sospechas-de-reacciones-adversas-a-medicamentos-ram-de-uso-humano/ [verificado]; notificaRAM, https://www.notificaram.es/ [verificado]

**Substituições por locale.**
- es (opcional): para a convenção europeia de frequência ("Muy frecuentes (pueden afectar a más de 1 de cada 10 personas)"), o prospecto do Ozempic na CIMA: https://cima.aemps.es/cima/dochtml/p/1171251003/P_1171251003.html [verificado]
- es para leitores nos EUA: a página da FDA (ref. 9, en) traz o "Formulario FDA 3500B" em espanhol. Decidir se a versão es cita os dois canais, com a ressalva de país.

**Não usar:** Shafei et al. 2023 (fatores de notificação por pacientes), cujo resumo não foi lido [não verificado]. Também não usar a afirmação de que o VigiMed é o único canal para manipulados, que veio só de fonte secundária.

## Pendências antes de escrever

1. **Strings pt-BR e es** — verificado: 15 efeitos, 6 grupos e 5 níveis copiados do bundle `src/shared/i18n/bundles/*.json` (ver fatos acima).
2. **Captura pendente nº 1** (`telas.md`): todas as telas em en e es.
3. **Rótulos das análises** — verificado: "Dose × efeitos" / "Dose × effects" / "Dosis × efectos" e "Efeitos" / "Side effects" / "Efectos" (agrupado por medicamento; não existe título "efeitos por medicamento"). O título en do gráfico de bem-estar já diz "Wellbeing after an application"; se `35-progress-advanced-2` mostrar o título antigo ("injection"), recapturar.
4. **Vínculo com a aplicação** — verificado (`SideEffectLogModal.tsx`): o vínculo é sempre com a aplicação mais recente registrada, de qualquer medicamento, não com a do medicamento escolhido, e não dá para escolher outra.
5. **Setid único do Ozempic** (citado na frase sobre desidratação): alinhar com G06 e G08.
6. **Revisão por locale** dos nomes de menu dos canais (Formulário 3500B, notificaRAM por comunidade autônoma) na data da publicação.
