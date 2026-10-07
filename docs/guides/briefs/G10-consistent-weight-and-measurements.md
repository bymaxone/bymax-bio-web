# G10 — Peso e medidas: como medir sempre do mesmo jeito

> **Slug**: `consistent-weight-and-measurements` · **Onda**: 2 · **Status**: 📋 Brief pronto · **Títulos**: pt-BR "Peso e medidas: como medir sempre do mesmo jeito" / en "Weight and body measurements: measuring the same way every time" / es "Peso y medidas: cómo medir siempre de la misma forma" · **Depende de**: captura pendente nº 6 de `telas.md` (folha de nova medida com as instruções `measures.protocol.*`) e nº 1 (en/es); ponto nº 7 do relatório da rodada 2 (comentário "1–2 kg" na fase lútea em `classifyWeightByPhase.ts`)

## Intenção

A pergunta típica é: "Meu peso subiu esta semana. É real?". O guia ensina a registrar peso e quatro medidas (cintura, quadril, peito e braço) e a ler o gráfico, o histórico e a variação no período. A mensagem central é que comparar só faz sentido com o mesmo método: mesma hora, mesma balança, mesma fita e mesmo ponto do corpo. Pequenas oscilações de curto prazo são esperadas, e a tendência de semanas diz mais que um dia.

O tom segue o consenso contra o estigma do peso. A pessoa vem primeiro, e não há leitura moral do número. O guia não dá pontos de corte de cintura nem de IMC, não diz com que frequência pesar e não diz que registrar faz emagrecer.

## Resposta direta

No Bymax Bio, você registra o peso em kg ou lb e quatro medidas (cintura, quadril, peito e braço) em cm ou polegadas. Pode acompanhar a evolução no gráfico, no histórico e na variação do período em Progresso. Para que os números sejam comparáveis, meça sempre do mesmo jeito: mesma hora, mesma balança, mesma fita e o mesmo ponto do corpo que o app descreve em cada medida. Olhe a tendência de semanas, não o dia isolado. A interpretação dos números é do seu profissional de saúde.

## O que o app faz (fatos verificados)

Fonte: fatos de produto confirmados no código mobile (brief da tarefa) e `telas.md`.

- **Registrar peso** pelo botão + › Peso (`70-fab-menu`, `77-weight-log`):
  - unidade kg ou lb;
  - faixa aceita de 10 a 600 kg, com aviso fora de 20 a 500 kg;
  - nota opcional.
- **Gráfico de peso** com períodos 30d, 90d, 180d e Tudo, e histórico (`20-metrics-weight`).
- **Medidas**: cintura, quadril, peito e braço, em cm ou polegadas (`21-metrics-measures`):
  - faixa de 10 a 250 cm;
  - nota de até 280 caracteres;
  - histórico por medida (`79-measure-waist-log`).
- **Instruções de medição por tipo de medida** (`measures.protocol.*`) na folha de novo registro. A captura ainda falta (pendente nº 6).
- **Progresso**: grade 2×2 das medidas com a variação no período (`32-progress-3`, recorte).
- **Lembrete semanal** de peso e medidas, com segunda-feira como padrão (`52-settings-notifications`).
- **Exportação**: as seções "peso" e "medidas" entram no PDF e no ZIP de CSVs, com período de 30, 90 ou 180 dias ou personalizado (`37-export-1`).
- Não está nos fatos verificados, mas o relatório da rodada 2 descreve: uma linha de bem-estar sobreposta ao gráfico de peso e, com o ciclo ligado, o cartão "peso por fase do ciclo (últimos 90 dias)". Ver Pendências.
- Registros ficam no aparelho, sem conta e sem backup.

## Estrutura do guia

| Âncora | H2 (pt-BR) | O que cobre | Fatos/refs | Tela |
|---|---|---|---|---|
| `why-the-same-way` | Por que medir sempre do mesmo jeito | Oscilações curtas são esperadas. Protocolos diferentes usam marcos diferentes, então o que importa é escolher um e mantê-lo | [1] [2] [6] [7] | — |
| `log-weight` | Registrar o peso | Botão + › Peso. kg ou lb. Faixa aceita e aviso. Nota (por exemplo, "depois do café", "balança nova") | app | `70-fab-menu`, `77-weight-log` |
| `weight-chart` | Gráfico e histórico do peso | 30d, 90d, 180d e Tudo. Ler a tendência, não o ponto | app | `20-metrics-weight` |
| `four-measurements` | As quatro medidas | Cintura, quadril, peito e braço. cm ou polegadas. Nota de até 280 caracteres | app | `21-metrics-measures` |
| `measuring-instructions` | As instruções de medição no app | O texto de cada medida (`measures.protocol.*`). Na cintura, OMS e NHLBI usam marcos diferentes, e por isso vale seguir sempre o mesmo | app; [1] [2] | 📷 folha de nova medida (pendente nº 6) |
| `measurement-history` | Histórico de cada medida | Lista com datas e "Novo registro" | app | `79-measure-waist-log` |
| `change-over-time` | A variação no período, em Progresso | Grade 2×2. O que a variação mostra e o que não mostra | app | `32-progress-3` (recorte) |
| `reading-the-trend` | Como ler a tendência sem julgar o número | Oscilação em torno da menstruação. A balança não separa gordura de massa magra. Tom sem estigma | [6] [7] [8] [9] [10] | — |
| `weekly-check-in` | O lembrete semanal | Segunda-feira por padrão, e editável. Não é uma frequência recomendada. Link para o G09 | app | `52-settings-notifications` |
| `take-it-to-your-appointment` | Levar à consulta | Seções "peso" e "medidas" na exportação. Por que o intervalo entre consultas interessa ao profissional. Link para o G03 | [11] | `37-export-1` |
| `questions` | Perguntas práticas | Ver abaixo | — | — |

## Fatos-chave com fonte

- **Os protocolos de cintura diferem, então o método precisa ser o mesmo.** O protocolo STEPS da OMS mede a cintura "at the approximate midpoint between the lower margin of the last palpable rib and the top of the iliac crest… at the end of a normal expiration". A própria OMS nota que NIH e NHANES usam outro marco [1]. O NHLBI manda medir "just above your hipbones… just after you breathe out" [2]. Para o guia, a conclusão é escolher um marco e mantê-lo, com a mesma hora, a mesma balança e a mesma fita. As instruções do app devem ser conferidas contra essas duas fontes antes da redação.
- **Oscilações curtas e pequenas são esperadas, inclusive no ciclo.** Num estudo, o peso ficou **0,45 kg** mais alto na menstruação do que na primeira semana do ciclo, quase tudo água extracelular [6]. Outro estudo, com ou sem contraceptivo hormonal, achou só "small intraindividual" variações [7]. O guia pode sugerir olhar a tendência de semanas e comparar dias parecidos do ciclo.
- **A balança não separa gordura de massa magra.** Nos estudos com DXA, quem usou tirzepatida perdeu 21,3% do peso, com **33,9% de queda na massa gorda e 10,9% na massa magra** [8]. A massa magra "may not always reflect changes in muscle mass", porque inclui órgãos e água [9]. O guia diz que o profissional pode avaliar a composição corporal. Não diz que o paciente "perde músculo".
- **Registrar o peso tem associação com perda de peso, mas a evidência é observacional e não vem de GLP-1.**
  - A revisão de Burke chama essa evidência de "weak" [4].
  - A pesagem regular não se associou a depressão ou ansiedade em 17 estudos [3].
  - O automonitoramento digital mais frequente se associou a perda de peso em 74% das ocorrências [5].
  - Isso entra só como contexto, nunca como promessa do app.
- **Tom.** O estigma do peso "can cause physical and psychological harm" [10]. O guia usa linguagem que põe a pessoa primeiro e não faz leitura moral do número.
- **Por que levar à consulta.** No Project HealthDesign, os profissionais se interessaram por pesagens frequentes "because they only see weigh-ins like every three months or so" [11].
- **Frequência de pesagem.** Nenhuma fonte encontrada define com que frequência pesar durante o tratamento. O check-in de segunda-feira é só um ajuste do app.

## Terminologia pt-BR / en / es

| Conceito | pt-BR | en | es |
|---|---|---|---|
| Peso corporal | peso corporal | body weight | peso corporal |
| Circunferência da cintura | circunferência da cintura (na interface: "Cintura") | waist circumference (UI: conferir) | circunferencia de la cintura (UI: conferir) |
| Quadril / peito / braço | quadril / peito / braço (strings em `21`) | hip / chest / arm (conferir) | cadera / pecho / brazo (conferir) |
| Fita métrica | fita métrica | tape measure | cinta métrica (conferir uso regional) |
| Tendência | tendência | trend | tendencia |
| Massa magra / massa gorda | massa magra / massa gorda | lean mass / fat mass | masa magra / masa grasa |
| Pessoas com obesidade | pessoas com obesidade (não "obesos") | people living with obesity | personas con obesidad |
| Períodos do gráfico | 30d / 90d / 180d / Tudo | conferir strings | conferir strings |
| Registro novo | "Novo registro" (string em `79`) | conferir | conferir |

## O que não afirmar

| Frase proibida | Por quê | Alternativa segura |
|---|---|---|
| Pontos de corte (80/94 cm, 35/40 in) como diagnóstico ou "faixa saudável" | Variam por sexo e etnia; seria autodiagnóstico [1] | "Meça sempre do mesmo jeito; a interpretação é do profissional" |
| "Pese-se toda semana", "o ideal é pesar X vezes" | Nenhuma fonte define a frequência | "O check-in semanal é um ajuste do app; mude se quiser" |
| "A fase lútea causa 1–2 kg de retenção" | Sem respaldo; a média medida é de cerca de 0,45 kg, em torno da menstruação [6] | "Em estudos, a variação média em torno da menstruação foi de cerca de meio quilo" |
| "GLP-1 faz perder músculo", "40–60% do peso perdido é músculo" | Massa magra não é só músculo [9] | "Estudos mostram perda de gordura e de parte da massa magra; o significado ainda é debatido" |
| "Registrar o peso faz emagrecer" | Associação em programas comportamentais, não causa [4] [5] | "Ajuda a ver a tendência e a mostrá-la ao profissional" |
| "O app avisa quando seu peso está fora do normal" | O aviso é só de faixa de digitação (fora de 20–500 kg) | "O app avisa valores fora de uma faixa de digitação plausível" |
| "Ganhou peso? Algo está errado com o tratamento" | Leitura moral e clínica | "Uma oscilação de dias pode ser água; converse com o profissional sobre a tendência" |
| "Obesos", "excesso", "lute contra a balança" | Estigma [10] | Linguagem que põe a pessoa primeiro |
| "Leve o ciclo/bem-estar no PDF" | Não entram na exportação (ponto nº 11 da rodada 2) | Não mencionar aqui |

## Perguntas práticas

1. **Meu peso subiu 1 kg de um dia para o outro. É gordura?** Dificilmente se sabe por um dia. Água, horário e refeição mudam a balança. Compare dias parecidos, no mesmo horário, e olhe a tendência de semanas no gráfico de 90 ou 180 dias.
2. **Troquei de balança. E agora?** Anote na nota do registro ("balança nova") para explicar um degrau no gráfico. Se puder, pese-se nas duas no mesmo dia uma vez.
3. **Onde exatamente meço a cintura?** Siga a instrução que o app mostra ao registrar e mantenha sempre o mesmo ponto. Protocolos oficiais usam marcos diferentes, e misturá-los produz uma variação que não existe.
4. **O app aceita libras e polegadas?** Sim, peso em kg ou lb e medidas em cm ou polegadas. Confirmar onde se troca a unidade (Ajustes › Conta & perfil, tela `58-settings-account`).
5. **Posso mudar o dia do lembrete semanal?** Sim. Segunda-feira é o padrão, não uma recomendação. Ver o guia de lembretes.
6. **As medidas entram no relatório?** Sim, as seções "peso" e "medidas" saem no PDF e no ZIP de CSVs, para o período escolhido.

## Links internos

- `/guides/glp-1-tracking`: o peso como parte do diário.
- `/guides/medication-reminders`: o check-in semanal.
- `/guides/doctor-report`: exportar peso e medidas.
- `/guides/menstrual-cycle-alongside-treatment`: peso por fase. Linkar só quando o G14 estiver publicado e se o cartão "peso por fase" for confirmado.
- `/guides/daily-wellbeing-check-in`: se a linha de bem-estar no gráfico de peso for confirmada.
- `/guides/on-device-privacy`: os registros ficam no aparelho.

## Metadados (rascunho)

| Locale | Title (≤60) | Description (≤160) |
|---|---|---|
| pt-BR | Peso e medidas: como medir sempre do mesmo jeito | Registre peso, cintura, quadril, peito e braço no Bymax Bio e compare com o mesmo método, olhando a tendência de semanas. |
| en | Weight and measurements: measure the same way every time | Log weight, waist, hip, chest and arm in Bymax Bio and compare like with like, watching the trend over weeks rather than one day. |
| es | Peso y medidas: cómo medir siempre de la misma forma | Registra peso, cintura, cadera, pecho y brazo en Bymax Bio y compara con el mismo método, mirando la tendencia de semanas. |

## Referências

1. World Health Organization. Waist Circumference and Waist–Hip Ratio: Report of a WHO Expert Consultation, Geneva, 8–11 December 2008. Geneva: WHO; 2011. ISBN 9789241501491. https://www.who.int/publications/i/item/9789241501491 [verificado: texto completo]
2. National Heart, Lung, and Blood Institute. Healthy Weight (how to measure waist circumference). https://www.nhlbi.nih.gov/health/heart-healthy-living/healthy-weight [verificado; citar só o método, não os pontos de corte]
3. Zheng Y, Klem ML, Sereika SM, Danford CA, Ewing LJ, Burke LE. Self-weighing in weight management: a systematic literature review. Obesity (Silver Spring). 2015;23(2):256-265. doi:10.1002/oby.20946. PMID 25521523. https://pubmed.ncbi.nlm.nih.gov/25521523/ [verificado: resumo]
4. Burke LE, Wang J, Sevick MA. Self-monitoring in weight loss: a systematic review of the literature. J Am Diet Assoc. 2011;111(1):92-102. doi:10.1016/j.jada.2010.10.008. PMID 21185970. https://pubmed.ncbi.nlm.nih.gov/21185970/ [verificado: resumo]
5. Patel ML, Wakayama LN, Bennett GG. Self-Monitoring via Digital Health in Weight Loss Interventions: A Systematic Review Among Adults with Overweight or Obesity. Obesity (Silver Spring). 2021;29(3):478-499. doi:10.1002/oby.23088. PMID 33624440. https://pubmed.ncbi.nlm.nih.gov/33624440/ [verificado: resumo]
6. Kanellakis S, et al. Changes in body weight and body composition during the menstrual cycle. Am J Hum Biol. 2023;35:e23951. doi:10.1002/ajhb.23951. PMID 37395124. https://europepmc.org/article/MED/37395124 [verificado: resumo]
7. Stein-Brüggemann D, et al. Are Body Composition Estimates Affected by the Menstrual Cycle in Females With or Without Hormonal Contraception? Eur J Sport Sci. 2025;25:e12283. doi:10.1002/ejsc.12283. PMID 40254779. https://europepmc.org/article/MED/40254779 [verificado: resumo]
8. Look M, Dunn JP, Kushner RF, et al. Body composition changes during weight reduction with tirzepatide in the SURMOUNT-1 study of adults with obesity or overweight. Diabetes Obes Metab. 2025;27(5):2720-2729. doi:10.1111/dom.16275. PMID 39996356. https://europepmc.org/article/MED/39996356 [verificado: resumo]
9. Neeland IJ, Linge J, Birkenfeld AL. Changes in lean body mass with glucagon-like peptide-1-based therapies and mitigation strategies. Diabetes Obes Metab. 2024;26(Suppl 4):16-27. doi:10.1111/dom.15728. PMID 38937282. https://europepmc.org/article/MED/38937282 [verificado: resumo]
10. Rubino F, Puhl RM, Cummings DE, et al. Joint international consensus statement for ending stigma of obesity. Nat Med. 2020;26(4):485-497. doi:10.1038/s41591-020-0803-x. PMID 32127716. https://europepmc.org/article/MED/32127716 [verificado: resumo]
11. Cohen DJ, Keller SR, Hayes GR, Dorr DA, Ash JS, Sittig DF. Integrating Patient-Generated Health Data Into Clinical Care Settings or Clinical Decision-Making: Lessons Learned From Project HealthDesign. JMIR Hum Factors. 2016;3(2):e26. doi:10.2196/humanfactors.5919. PMID 27760726. https://pubmed.ncbi.nlm.nih.gov/27760726/ [verificado: texto completo]

**Substituições por locale.** Os relatórios não trazem fonte pt-BR ou es específica sobre o método de medição. Todas as versões usam as refs. 1 e 2. A ref. 2 é americana e tem pontos de corte em polegadas: na versão es, citar só o método. Os termos DeCS para "circunferência da cintura" e "peso corporal" estão confirmados nos três idiomas.

**Não usar:** a página de peso saudável do CDC, que deu 403 e não foi verificada. Também não usar nenhuma frase sobre "1–2 kg de retenção na fase lútea" [sem fonte].

## Pendências antes de escrever

1. **Captura pendente nº 6** (`telas.md`): folha de nova medida com as instruções. Caminho: Métricas › Medidas › card › "Novo registro".
2. **Ler o texto de `measures.protocol.*`** nos três idiomas e conferir se a instrução da cintura segue um marco (OMS ou NHLBI) e se as instruções de quadril, peito e braço são coerentes. Se alguma instrução contradisser as fontes, abrir um item para o time mobile antes de publicar.
3. **Ponto nº 7 da rodada 2.** Confirmar que o comentário "luteal phase causes 1-2kg fluid retention" em `classifyWeightByPhase.ts` não vaza para nenhuma string visível. Ele não pode aparecer em captura.
4. **Linha de bem-estar e cartão "peso por fase".** O relatório da rodada 2 descreve os dois no contexto do peso, mas eles não constam nos fatos verificados. Confirmar no código e nas capturas antes de mencioná-los. Se não forem confirmados, os links para G11 e G14 saem.
5. **Unidades.** Confirmar onde se troca kg/lb e cm/in (provavelmente `58-settings-account`) e se o histórico converte os registros antigos ou guarda a unidade de cada um. A faixa aceita só foi verificada em kg e cm; não citar o equivalente em lb ou polegadas.
6. **Aviso fora de 20–500 kg.** Capturar ou transcrever o texto exato do aviso, para descrevê-lo como checagem de digitação.
7. **Captura pendente nº 1** (en/es) e strings en/es de "Tudo", "Novo registro" e dos nomes das quatro medidas.
