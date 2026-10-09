# G11 — Bem-estar diário: um toque por dia e o padrão depois de cada aplicação

> **Slug**: `daily-wellbeing-check-in` · **Onda**: 3 · **Status**: 📋 Brief pronto · **Títulos**: pt-BR "Bem-estar diário: um toque por dia e o padrão depois de cada aplicação" / en "Daily wellbeing check-in: one tap a day and the pattern after each application" / es "Bienestar diario: un toque al día y el patrón después de cada aplicación" · **Depende de**: ponto #15 (o app não tem texto de crise; o guia carrega o quadro); capturas #7 (gráfico com dados, cenário `effectsByMedication`) e #1 (en/es) de `telas.md`

## Intenção

Quem já usa um tratamento injetável prescrito e quer responder, com algo melhor do que a memória, à pergunta "como você tem se sentido?". O leitor típico pergunta: "por que me sinto pior nos dias depois da aplicação, e como mostro isso ao médico?". O guia explica o registro de bem-estar do app (uma nota por dia), como ler os dois gráficos e como usar isso numa consulta. Também diz com clareza o que a nota não é: não é teste, não é escala validada, e o app não reage a ela nem avisa ninguém.

Este é um guia **curto** (P, cerca de 800 a 1.200 palavras por idioma), com risco **alto** (saúde mental). Não é artigo sobre humor e GLP-1. O parágrafo regulatório existe só para não repetir uma informação que ficou desatualizada em 2026.

## Resposta direta

No Bymax Bio, o bem-estar é uma nota única por dia, escolhida entre cinco rostos, de "Muito mal" a "Muito bem", na pergunta "Como foi hoje?". Com algumas semanas de registros, o app mostra a média de cada dia depois da aplicação, um padrão que você pode mostrar ao profissional que acompanha seu tratamento. A nota é um registro pessoal guardado no aparelho. Ela não mede depressão, e o app não reage a ela nem avisa ninguém.

## O que o app faz (fatos verificados)

- **Uma nota por dia, de 1 a 5**, com cinco rostos sob a pergunta "Como foi hoje?": Muito mal, Mal, Ok, Bem, Muito bem (en: Very bad, Bad, Ok, Good, Very good; es: Muy mal, Mal, Ok, Bien, Muy bien).
- **Não existem** campos separados de humor, energia, sono ou disposição. Não foi encontrada nota de texto livre ligada ao bem-estar (lacuna da nota de pesquisa; não mencionar).
- Dias sem nota ficam vazios. Eles **não** contam como dia ruim (comentário no código: "an unrated day is not a bad day").
- **Cartão no Início:** mostra os rostos; depois do registro, o rosto e "Alterar", que abre a edição. O cartão **se esconde depois de 7 dias seguidos sem nota**.
- **Gráfico "Bem-estar após aplicação (últimos 90 dias)":** média da nota do dia da aplicação até 6 dias depois. Só aparece com dados suficientes: o app pede pelo menos 3 semanas de registros (tecnicamente, pelo menos 3 dias após a aplicação, cada um com pelo menos 3 ciclos). Antes disso, mostra "Registre bem-estar por pelo menos 3 semanas para ver a correlação." (en "Log wellbeing for at least 3 weeks to see the correlation."; es "Registra bienestar por al menos 3 semanas para ver la correlación."). Entram aplicações de todos os medicamentos, inclusive os orais. Títulos: en "Wellbeing after an application (last 90 days)"; es "Bienestar tras una aplicación (últimos 90 días)".
- Com o ciclo menstrual ligado, aparece também "Bem-estar por fase do ciclo (últimos 90 dias)" (ver G14).
- **Guardado só no aparelho**; a nota não vai para os eventos de uso: salvar gera só o evento `wellbeing_logged`, sem a nota, e os relatórios de erro passam por um filtro de palavras-chave ainda não conferido em produção (comentário no código: "never sent to analytics"; a política de privacidade lista "daily wellbeing" como dado inserido pelo usuário).
- **Exportação do bem-estar:** seção opcional "Bem-estar", **desmarcada por padrão**, que só aparece no modal enquanto o bem-estar está ligado (vem ligado). Marcada, sai a nota de cada dia (data, nota de 1 a 5 e rótulo do rosto), em ordem crescente de data.
- **O app não tem nenhum texto de crise** (CVV, 988, 024). O guia é o lugar desse quadro.
- A escala de 5 rostos **não é** o WHO-5 nem outro instrumento validado.
- Contexto geral do produto: sem conta; registros locais (SQLite + MMKV); **backup desativado**; sem criptografia própria do app (só a do sistema). Telemetria (PostHog + Sentry) ligada por padrão, com dois interruptores e identificador SHA-256; eventos de uso sem valores de saúde (relatórios de erro: ver G04). Ver G04.

## Estrutura do guia

| Âncora | H2 (pt-BR) | O que cobre | Fatos/refs | Tela |
| --- | --- | --- | --- | --- |
| `if-you-need-help-now` | (quadro, sem H2) Se você não estiver bem agora | Quadro visível logo depois da resposta direta: linhas de apoio por locale e a frase "o app não reage ao que você registra nem avisa ninguém" | [12] | — |
| `what-the-check-in-records` | O que o registro de bem-estar guarda | Uma nota por dia, cinco rostos, nada de subcampos; dia sem nota fica vazio | Fatos do app | `80-wellbeing-log` |
| `log-your-day` | Como registrar o seu dia | Pelo cartão do Início ou pelo botão +; o cartão some depois de 7 dias sem nota, e tudo bem parar | [8] | `11-home-2` (recorte do card), `70-fab-menu` (recorte: bem-estar) |
| `read-the-pattern` | Como ler o padrão depois de cada aplicação | Gráfico do dia 0 ao dia 6; por que espera 3 semanas; padrão descritivo, não causa | [10] | Captura #7 (📷 🔧); `35-progress-advanced-2` só como estado vazio, se útil |
| `what-it-is-not` | O que esta nota não é | Não é teste nem escala validada (não é o WHO-5); registrar não trata nem piora em média; se pesar, pare | [7] [8] [9] [13] | — |
| `bring-it-to-your-appointment` | Como levar o padrão para a consulta | Mostrar a tela, ou marcar a seção Bem-estar (desmarcada por padrão) ao exportar; cansaço nas bulas e o elo com o guia de efeitos colaterais | [6] [14] [9] | `11-home-2` ou captura #7 |
| `what-regulators-say` | Humor e medicamentos GLP-1: o que os reguladores concluíram (em outubro de 2026) | Parágrafo curto e datado: PRAC 2024, FDA 2026, resultados dos ensaios e um sinal contrário | [1] [2] [3] [4] [5] [15] | — |
| `where-it-is-stored` | Onde fica o registro | No aparelho; a nota fica fora dos eventos de uso (só o evento `wellbeing_logged`, sem a nota); a ressalva dos relatórios de erro (filtro não conferido em produção); sem backup; link para G04 | Fatos do app | — |
| `practical-questions` | Perguntas práticas | 4–6 perguntas abaixo | — | — |

O quadro de apoio deve aparecer **no topo**, não no fim. Repetir uma versão curta dele em qualquer outro guia que fale de humor.

## Fatos-chave com fonte

1. **Registrar o humor não é tratamento.** Numa revisão de 8 ECRs (n = 1.230), as intervenções de monitoramento de humor "do not increase or decrease mood symptoms" no transtorno bipolar, e não há evidência robusta desse efeito na depressão unipolar [7].
2. **Para uma minoria, registrar pesa.** Na revisão de eventos adversos, a prevalência combinada foi de 4% para sobrecarga ou estresse e de 2% para piora do humor, com forte subnotificação [8]. Isso sustenta "se registrar começar a pesar, tudo bem parar", e combina com o cartão que se esconde sozinho.
3. **O registro acrescenta contexto, não substitui avaliação.** Essas medidas "can add granularity and confirmation", mas nenhuma é "robust enough yet to replace current outcomes" [9]. O registro diário captura "variability over time" [10].
4. **A escala de rostos não é validada.** O WHO-5 é um questionário de cinco itens, sobre as últimas duas semanas, com escala de 6 pontos [13]. O Bymax Bio usa um item diário, que não passou por validação. O guia **não** oferece pontuação nem ponto de corte do WHO-5.
5. **Cansaço é efeito comum e se concentra no início.** No Wegovy, fadiga (incluindo astenia) aparece em 11% contra 5% no placebo [14]. No Saxenda, astenia, fadiga e tontura foram relatadas "mainly… within the first 12 weeks" e "often co-reported with gastrointestinal events" [6]. Dias baixos agrupados depois das aplicações ou em aumentos de dose são o tipo de padrão que vale mostrar ao prescritor (ponte para G07).
6. **O quadro regulatório mudou em 2026** (em 07/10/2026; revisar a cada 6 meses). Em abril de 2024, o PRAC da EMA concluiu que "the available evidence does not support a causal association" entre os agonistas de GLP-1 e pensamentos ou atos suicidas [2]. Em 13/01/2026, a FDA pediu a remoção da advertência de comportamento e ideação suicida do Saxenda, do Wegovy e do Zepbound. A base foi uma meta-análise de 91 ensaios com 107.910 pacientes, que "did not show an increased risk", e a FDA orienta "continue taking their medication as prescribed" [1]. As bulas americanas atuais mostram a advertência como "(Removed) 02/2026" [14].
7. **Os ensaios são majoritariamente tranquilizadores, mas com limites.** Na análise post hoc dos ensaios STEP, a semaglutida "did not increase the risk of developing symptoms of depression". Os autores acrescentam que pessoas com obesidade "should be monitored for mental health concerns" [3]. Resultado semelhante para a tirzepatida no SURMOUNT [4]. Numa meta-análise de 86 ECRs, o RR foi de 0,88 para depressão e de 0,98 para distúrbios do sono [5]. Esses ensaios excluíram pessoas com psicopatologia maior.
8. **Há um sinal contrário.** Uma meta-análise de 2026 que mistura ECRs e estudos observacionais achou OR de 1,49, com I² de 99,21%, e os autores falam em "possible association" [15]. Moldura certa: "a maioria das análises grandes não encontrou aumento de risco; a pesquisa continua".
9. **Tom sem estigma.** O estigma do peso "can cause physical and psychological harm" [11]. Nada de ligar a nota do dia ao número da balança.

## Terminologia pt-BR / en / es

| Conceito | pt-BR | en | es |
| --- | --- | --- | --- |
| Recurso | Bem-estar | Wellbeing | Bienestar |
| Pergunta da tela | Como foi hoje? | How was your day? | ¿Cómo fue tu día? |
| Escala | Muito mal / Mal / Ok / Bem / Muito bem | Very bad / Bad / Ok / Good / Very good | Muy mal / Mal / Ok / Bien / Muy bien |
| Gráfico | Bem-estar após aplicação (últimos 90 dias) | Wellbeing after an application (last 90 days) | Bienestar tras una aplicación (últimos 90 días) |
| Dia da aplicação / N dias depois | Dia da aplicação / N dias depois | Application day / N days after | Día de la aplicación / N días después |
| Padrão | padrão (não "correlação") | pattern | patrón |
| Humor / disposição | humor, disposição (só como exemplos do que pesa no dia) | mood, energy | estado de ánimo (evitar "humor"), ánimo |
| Cansaço | cansaço (leigo); fadiga (bula) | tiredness; fatigue | cansancio; fatiga |
| Profissional | profissional de saúde; médico(a) | clinician; health care professional | profesional sanitario (ES); profesional de salud (LatAm) |
| Linha de apoio | linha de apoio emocional | crisis line | línea de atención |

## O que não afirmar

| Frase proibida | Por quê | Alternativa segura |
| --- | --- | --- |
| "Registre humor, energia e sono" | O app tem um único item | "Uma nota para o dia como um todo" |
| "Escore de humor", "escala validada", "baseada no WHO-5" | Não há validação [13] | "Um registro pessoal, não um teste" |
| "A bula manda monitorar depressão" | Desatualizado nos EUA desde 02/2026 [1] [14] | Parágrafo datado da seção `what-regulators-say` |
| "GLP-1 causa depressão" ou "é comprovadamente seguro para a saúde mental" | Nenhuma das duas frases se sustenta [1] [15] | "A maioria das análises grandes não encontrou aumento de risco; a pesquisa continua" |
| "Semaglutida melhora o humor" | RR abaixo de 1 não prova benefício [5] | Não incluir |
| "Pare o remédio se se sentir mal" | A FDA orienta não parar sem falar com o profissional [1] | "Conte ao profissional que acompanha seu tratamento" |
| "O app detecta, prevê ou alerta" | O app não reage ao registro nem avisa ninguém | "O app não reage a um dia 'Muito mal' nem avisa ninguém" |
| "O gráfico mostra que o remédio faz você se sentir pior" | Média descritiva, não causa | "Um padrão que vale mencionar" |
| "Registrar o bem-estar melhora o humor" | Efeito nulo em ECRs [7] | "Ajuda a lembrar e a descrever" |
| "Você vai se sentir melhor quando emagrecer" | Estigma [11] | Não incluir |
| "O bem-estar vai no PDF" (sem condição) | É seção opcional, desmarcada por padrão | "Marque a seção Bem-estar ao exportar, se quiser incluí-la" ou "mostre a tela" |
| Falar de TRT, peptídeos ou vitaminas e humor a partir de dados de GLP-1 | Os dados são de GLP-1 | Não incluir |

## Perguntas práticas

- **"Esqueci de registrar alguns dias. Isso estraga o gráfico?"** Não. Dias sem nota ficam vazios e não contam como dia ruim. O gráfico só aparece com dados suficientes.
- **"Por que o gráfico depois da aplicação ainda não aparece?"** O app espera cerca de três semanas de notas para que poucos dias não criem um padrão por acaso.
- **"Alguém vê quando eu marco 'Muito mal'?"** O app não reage à nota nem avisa ninguém. Ela fica no aparelho e não vai para os eventos de uso; o app só registra, sem a nota, que houve um registro, e os relatórios de erro passam por um filtro de palavras-chave ainda não conferido em produção. Se você precisar de ajuda agora, use o quadro do topo.
- **"Dá para registrar humor, sono e energia separadamente?"** Não. É uma nota para o dia inteiro. Use o que pesou no dia (sono, disposição, sintomas) para escolher o rosto.
- **"Como mostro isso ao médico?"** Abra o gráfico na consulta, ou marque a seção Bem-estar ao exportar (ela vem desmarcada; o gráfico em si fica no app). Se houver sintomas, registre-os como efeitos (G07), que também entram na exportação.
- **"Parei de registrar e o cartão sumiu. E agora?"** O cartão se esconde depois de 7 dias sem nota. Você pode voltar pelo botão + quando quiser, ou simplesmente parar.

## Links internos

- `/guides/log-and-report-side-effects` (G07): link forte, a partir de cansaço e de dias baixos depois da aplicação.
- `/guides/menstrual-cycle-alongside-treatment` (G14): "Bem-estar por fase do ciclo" (só depois de publicado; até lá, sem link).
- `/guides/doctor-report` (G03): o que entra no relatório e o que é melhor mostrar na tela.
- `/guides/on-device-privacy` (G04): onde o registro fica.
- `/guides/glp-1-tracking` (G01).
- Páginas legais: `/privacidade`, `/aviso-medico`.

## Metadados (rascunho)

| locale | title | description |
| --- | --- | --- |
| pt-BR | Bem-estar diário: uma nota por dia no Bymax Bio | Como registrar o seu dia com cinco rostos, ler o padrão depois de cada aplicação e levá-lo à consulta. Não é teste nem escala validada. |
| en | Daily wellbeing check-in in Bymax Bio | How to rate your day with five faces, read the pattern after each application and bring it to your appointment. Not a test or a validated scale. |
| es | Bienestar diario: una nota al día en Bymax Bio | Cómo registrar tu día con cinco caras, leer el patrón después de cada aplicación y llevarlo a la consulta. No es un test ni una escala validada. |

## Referências

1. U.S. Food and Drug Administration. FDA requests removal of suicidal behavior and ideation warning from glucagon-like peptide-1 receptor agonist (GLP-1 RA) medications. Drug Safety Communication, 13 Jan 2026. https://www.fda.gov/drugs/drug-safety-communications/fda-requests-removal-suicidal-behavior-and-ideation-warning-glucagon-peptide-1-receptor-agonist-glp [verificado]
2. European Medicines Agency. Meeting highlights from the Pharmacovigilance Risk Assessment Committee (PRAC) 8-11 April 2024. https://www.ema.europa.eu/en/news/meeting-highlights-pharmacovigilance-risk-assessment-committee-prac-8-11-april-2024 [verificado]
3. Wadden TA, Brown GK, Egebjerg C, et al. Psychiatric Safety of Semaglutide for Weight Management in People Without Known Major Psychopathology: Post Hoc Analysis of the STEP 1, 2, 3, and 5 Trials. JAMA Intern Med. 2024;184(11):1290-1300. doi:10.1001/jamainternmed.2024.4346. PMID 39226070. https://europepmc.org/article/MED/39226070 [verificado: resumo]
4. Wadden TA, Oquendo MA, Kushner RF, et al. Psychiatric Safety of Tirzepatide in People With Obesity and No Known Major Psychopathology: A Post Hoc Analysis of SURMOUNT. Obesity (Silver Spring). 2026;34(3):565-578. doi:10.1002/oby.70122. PMID 41537305. https://europepmc.org/article/MED/41537305 [verificado: resumo]
5. Han S, Yang Y, Liu Z, et al. Association of GLP-1 Receptor Agonist Use With Risk of Psychiatric Disorders: A Systematic Review and Meta-Analysis of Randomised Controlled Trials. Diabetes Obes Metab. 2026;28(6):5011-5019. doi:10.1111/dom.70692. PMID 41852258. https://europepmc.org/article/MED/41852258 [verificado: resumo]
6. U.S. Food and Drug Administration. SAXENDA (liraglutide) prescribing information. DailyMed, setid 3946d389-0926-4f77-a708-0acb8153b143. https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=3946d389-0926-4f77-a708-0acb8153b143 [verificado]
7. Astill Wright L, Shajan G, Purewal D, et al. Mood Monitoring, Mood Tracking, and Ambulatory Assessment Interventions in Depression and Bipolar Disorder: Systematic Review and Meta-Analysis of RCTs. JMIR Ment Health. 2026. doi:10.2196/84020. PMID 41499681. https://europepmc.org/article/MED/41499681 [verificado: resumo]
8. Astill Wright L, Monk-Cunliffe J, Guo B, Morriss R. Adverse Events of Mood Monitoring and Ambulatory Assessment in Depression and Bipolar Disorder: Systematic Review and Meta-Analysis. JMIR Ment Health. 2025. doi:10.2196/79500. PMID 41129719. https://europepmc.org/article/MED/41129719 [verificado: resumo]
9. Astill Wright L, Rawsthorne M, Nixon N, Guo B, Morriss R. Recommendations for Research and Clinical Implementation of Ambulatory Assessment, Mood Monitoring, Digital Phenotyping, and Remote Measurement Technology in Mood Disorders. JMIR Ment Health. 2026. doi:10.2196/79501. PMID 42228842. https://europepmc.org/article/MED/42228842 [verificado: resumo]
10. Myin-Germeys I, Kasanova Z, Vaessen T, et al. Experience sampling methodology in mental health research: new insights and technical developments. World Psychiatry. 2018;17(2):123-132. doi:10.1002/wps.20513. PMID 29856567. https://europepmc.org/article/MED/29856567 [verificado: resumo]
11. Rubino F, Puhl RM, Cummings DE, et al. Joint international consensus statement for ending stigma of obesity. Nat Med. 2020;26(4):485-497. doi:10.1038/s41591-020-0803-x. PMID 32127716. https://europepmc.org/article/MED/32127716 [verificado: resumo]
12. Linha de apoio por locale (ver substituições abaixo).
13. World Health Organization. The World Health Organization-Five Well-Being Index (WHO-5). Geneva: WHO; 2 October 2024. WHO/UCN/MSD/MHE/2024.01. https://www.who.int/publications/m/item/WHO-UCN-MSD-MHE-2024.01 [verificado; a frase sobre a cessão de direitos à OMS só foi vista em trecho de busca]
14. U.S. Food and Drug Administration. WEGOVY (semaglutide) prescribing information and Medication Guide. DailyMed, setid ee06186f-2aa3-4990-a760-757579d8f77b (efetiva 18/06/2026). https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=ee06186f-2aa3-4990-a760-757579d8f77b [verificado]
15. Bi Z, Jiao Z, Li J, Fang Z. Glucagon-like peptide-1 receptor agonists and risk of depression: a systematic review and meta-analysis. BMC Psychiatry. 2026;26(1):379. doi:10.1186/s12888-026-08016-x. PMID 41904417. https://europepmc.org/article/MED/41904417 [verificado: resumo]

**Substituições por locale (ref. 12).**

- pt-BR: no Brasil, Centro de Valorização da Vida (CVV), telefone 188, gratuito, 24 h; chat no site. https://www.cvv.org.br/ [verificado]. SAMU 192, https://www.gov.br/saude/pt-br/composicao/saes/samu-192 [verificado]. Não citar horário do chat (não extraído). A página pt-BR também atende leitores de Portugal e de outros países lusófonos (o site serve uma página por família de idioma), então o quadro diz que esses números valem no Brasil e acrescenta a linha genérica: "fora do Brasil, ligue para o número de emergência ou a linha de apoio do seu país".
- en: nos Estados Unidos, 988 Suicide & Crisis Lifeline, ligação ou mensagem para 988; chat em chat.988lifeline.org; texto e chat também em espanhol. https://988lifeline.org/ [verificado]. A página en atende toda a família do inglês (en-US, en-GB e outras), então o quadro diz que o 988 vale nos EUA e acrescenta a linha genérica: "outside the United States, contact your local emergency number or crisis line".
- es: Ministerio de Sanidad, Línea 024 (gratuita, confidencial, 24 h); 112 em emergência vital iminente. https://www.sanidad.gob.es/linea024/home.htm [verificado]. Para leitores fora da Espanha, linha genérica: "contacta con el número de emergencias o la línea de ayuda de tu país". Para leitores nos EUA, o 988 tem texto e chat em espanhol.

Não usar: os estudos de farmacovigilância (Tobaiqy 2024; Wang 2025), cujos resumos não foram lidos e que não estimam risco. Não usar Wang 2024 (Nat Med) nem Ueda 2024 no texto de consumo: são observacionais e só serviriam para uma moldura que o guia já cobre com [1] e [5].

## Pendências antes de escrever

- **Ponto #6** — verificado: os títulos são "Wellbeing after an application" / "Bienestar tras una aplicación" e o gráfico inclui medicamentos orais (`correlateWellbeingWithApplications.ts`). A captura #7 pode ser feita.
- **Exportação** — verificado (`SectionToggles.tsx`): bem-estar e ciclo são seções opcionais, desmarcadas por padrão, visíveis só com o recurso ligado; `bring-it-to-your-appointment` já descreve isso.
- **Ponto #14** — verificado: o placeholder da nota de nutrição agora é "Observação do dia". Recapturar `23b` se a captura atual mostrar o texto antigo.
- **Ponto #15** — decidido em 2026-10-07 (plano, "Decisões"): sem link de apoio na tela de bem-estar por enquanto; o quadro do guia é a única fonte.
- **Estado vazio do gráfico** — verificado nos três idiomas (ver fatos).
- Revisar a seção `what-regulators-say` **a cada 6 meses**: o quadro mudou duas vezes desde 2024. As bulas da ANVISA e da AEMPS não foram checadas quanto à redação psiquiátrica. A ausência de advertência na UE é inferida da decisão do PRAC ("no update… is warranted").
- Linhas de apoio de outros países hispanofalantes, anglófonos e lusófonos não foram pesquisadas; até lá, o quadro de cada idioma usa a linha genérica de fora do país principal. Revalidar CVV, 988 e 024 na data de publicação.
- Revisão por pessoa nativa do quadro de crise em es (Espanha e América Latina).
