# G06 — Atividade estimada: o que o gráfico mostra e o que não mostra

> **Slug**: `estimated-activity-explained` · **Onda**: 2 · **Status**: 📋 Brief pronto · **Títulos**: pt-BR "Atividade estimada: o que o gráfico mostra e o que ele não mostra" / en "Estimated activity: what the chart shows and what it doesn't" / es "Actividad estimada: qué muestra el gráfico y qué no" · **Depende de**: captura pendente nº 5 de `telas.md` (estado "registre pelo menos 3 aplicações") e nº 1 (telas en/es); escolha de um único setid DailyMed para Ozempic e Mounjaro (ver Pendências)

## Intenção

Quem liga o recurso, ou vê o card no Início, quer saber o que significa "Alta" no medidor e se aquilo é o nível do remédio no sangue. A pergunta típica é: "O que significa 'Alta'? Isso é o nível do remédio no meu sangue?". O guia explica como ler a tela, de onde vêm os números, onde a estimativa é frágil e o que ela não diz. Ele também protege o enquadramento regulatório do recurso: o texto do site conta como prova de uso pretendido (MDCG 2019-11; ANVISA Q66). Por isso, nenhuma frase pode sugerir medição, horário de aplicação ou ajuste de dose.

É um guia curto, de 800 a 1.200 palavras por idioma. O Guia 1 (`glp-1-tracking#estimated-activity`) tem uma seção de 2 a 3 parágrafos que aponta para cá. Esta página também atende quem usa medicamento intramuscular do catálogo e não leria um guia de GLP-1.

## Resposta direta

A atividade estimada é uma curva **relativa**. O app a calcula a partir das aplicações que você registrou e de parâmetros médios publicados, e ela mostra em que ponto do seu próprio padrão de aplicações você está. Ela não mede nada no seu sangue nem no seu corpo e não indica quando aplicar nem quanto aplicar. O recurso vem desligado: você o liga em Ajustes › Ferramentas, e só estima depois de três aplicações registradas de um medicamento injetável compatível do catálogo.

## O que o app faz (fatos verificados)

Fonte: fatos de produto confirmados no código mobile (brief da tarefa) e a nota `notas-rodada-2/estimated_activity.md`, Q0 [V-code].

- **Desligado por padrão.** Fica em Ajustes › Ferramentas (`53-settings-tools`). Ao ligar, o app mostra um diálogo de aviso: "Esta ferramenta usa um modelo matemático simplificado para estimar a atividade relativa do medicamento a partir dos seus registros. Não é uma medição. É educacional e não substitui orientação médica." A descrição em Ajustes é: "Estimativa visual da atividade relativa do medicamento, a partir dos seus registros. Modelo educacional."
- **Mínimo de 3 aplicações registradas** (`MIN_APPLICATIONS_FOR_ESTIMATE = 3`). O intervalo médio também precisa ser de pelo menos t½/100, porque registros feitos com segundos de diferença não descrevem um padrão. A mesma regra controla o card e a exportação.
- **Só vale para itens do catálogo com via SC ou IM e parâmetros registrados: 18 dos 26 itens.** Ficam de fora os medicamentos personalizados, as vias oral e transdérmica (orforglipron, estradiol oral, progesterona, metformina e adesivo de estradiol) e os itens sem base de parâmetros (hexarelina, epitalon e B12 hidroxocobalamina). O caso degenerado em que a absorção é igual à meia-vida também fica de fora.
- **Modelo.** Um compartimento, com absorção e eliminação de primeira ordem (função de Bateman). O app soma uma curva por aplicação, escalada pela dose registrada, e divide o total pelo pico de um padrão simulado com a dose média e o intervalo médio do próprio usuário. O resultado fica entre 0 e 1, e 100% quer dizer "no pico do seu padrão".
- **Medidor** com faixas Alta, Média e Baixa (en High/Medium/Low; es Alta/Media/Baja). Alta fica acima de 0,7, Média entre 0,4 e 0,7 e Baixa abaixo de 0,4. As chaves internas são peak/active/trough, mas a interface usa faixas "because a trough reads as when the next dose is due" (`gaugeGeometry.ts`).
- **Gráfico de 14 dias**, de 7 dias antes a 7 dias depois de hoje. O trecho futuro supõe que não haverá nova aplicação, ou seja, é só a queda da curva. Há também uma minicurva de ±3 dias no card.
- O **próximo vale nunca aparece**, por desenho: um momento em que o nível chega ao fundo seria lido como hora da próxima dose (`MedicationLevelCard.tsx`).
- **Folha "Como esta estimativa é calculada"** (en "How this estimate is calculated"; es "Cómo se calcula esta estimación"; `30m-activity-methodology-1` e `-2`), com quatro partes: o que o percentual significa, de onde vêm os números, onde a estimativa é frágil e o que a tela não diz. Trecho do app: "Ele não mede nada no seu sangue e não é um resultado de exame… 100% quer dizer 'no pico do seu padrão', não concentração máxima nem efeito máximo. O percentual de dois medicamentos diferentes não é comparável entre si."
- **Aviso fixo:** "Estimativa baseada em parâmetros médios. Consulte seu médico." Dica da metodologia: "Estimativa relativa. Não é uma medição."
- **Compostos sem bula aprovada** (`parameterBasis: 'literature'`) mostram um aviso de incerteza mais forte: "Este composto não tem bula aprovada… A incerteza é bem maior." A marcação `'label'` quer dizer só que existe uma bula para conferir, não que cada número saiu dela. Na metilcobalamina, `'label'` cita a bula do METHYCOBAL injetável (Eisai; aprovação PMDA): meia-vida de 29 h, que o app usa, e pico de 0,9 h, que o modelo não acompanha (o pico modelado fica em 5,0 h, porque a absorção mínima do app é 1 h).
- **O modelo ignora** peso, função renal ou hepática, alimentação, local de aplicação e rodízio. Isso está no próprio texto da metodologia.
- **Exportação.** A mesma regra de exibição controla a seção de atividade estimada no PDF e no CSV, que só sai com o recurso ligado (`SectionToggles.tsx`, `useExport.ts`, `buildReportData.ts`, `csvBuilders.ts`). No PDF, o título é "Atividade estimada do medicamento", com o aviso "Estimativa baseada em parâmetros médios. Consulte seu médico." O `medication-level.csv` não traz o aviso do PDF; tem as colunas `estimatedLevel` e `parameterBasis` (frase traduzida sobre a origem dos parâmetros, com aviso de incerteza maior quando não há bula aprovada).
- Contexto interno, que **não entra no guia**: a recusa da Apple pela diretriz 1.4.2, em 01/10/2026, tratou da calculadora de reconstituição, não deste recurso.

## Estrutura do guia

| Âncora | H2 (pt-BR) | O que cobre | Fatos/refs | Tela |
|---|---|---|---|---|
| `what-it-is` | Um desenho, não um exame | Definição em uma frase. O que "atividade" quer dizer no app. A frase "Estimativa relativa. Não é uma medição." | código; [4] [6] | `11-home-2` (recorte do card) |
| `turn-it-on` | Onde ligar e quando aparece | Vem desligada. Ajustes › Ferramentas e o diálogo de aviso. Mínimo de 3 aplicações. Quais medicamentos entram (catálogo SC/IM com parâmetros, 18 de 26) e quais não entram | código | `53-settings-tools`; estado "registre pelo menos 3 aplicações" (📷 pendente nº 5) |
| `reading-the-gauge` | Como ler Alta, Média e Baixa | Faixas e limites. 100% é o pico do **seu** padrão. Percentuais de medicamentos diferentes não se comparam | código | `31-progress-2` |
| `the-14-day-chart` | A curva de 14 dias e o "próximo pico" | Sete dias para trás e sete para a frente. O trecho futuro supõe que não haverá nova aplicação. "Pico" = concentração máxima do modelo. Por que não há "próximo vale" | código; [1] [2] [3] | `31-progress-2` |
| `how-it-is-calculated` | De onde vêm os números | Função de Bateman com parâmetros médios. Mesma estrutura do modelo populacional da semaglutida e simplificação para a tirzepatida. Pico do modelo conferido com a bula quando ela existe | [1] [2] [3] [4] [5] [6] | `30m-activity-methodology-1` |
| `where-it-is-fragile` | Onde a estimativa é frágil | Variação entre pessoas (peso). O que o modelo ignora. Um erro de registro muda a curva e a referência. Aviso mais forte para compostos sem bula | [4] [9] [14] | `30m-activity-methodology-2` |
| `what-it-does-not-say` | O que a curva não diz | Ponto mais alto não quer dizer mais efeito naquele dia (tolerância, saturação). Não indica horário nem dose. Por que o app não faz isso | [7] [8] [13] [10] [11] [12] | `30m-activity-methodology-2` |
| `in-your-report` | Na exportação | A seção só sai com o recurso ligado. No PDF vem com título e aviso de estimativa; no CSV, as colunas `estimatedLevel` e `parameterBasis`, sem o aviso do PDF. Link para o G03 | código | — |
| `questions` | Perguntas práticas | Ver abaixo | — | — |

## Fatos-chave com fonte

- **Mesma estrutura, outros números.** O modelo populacional da semaglutida subcutânea do fabricante é "a one-compartment model with first-order absorption and elimination", a mesma estrutura do app [4]. Para a tirzepatida, o modelo publicado tem dois compartimentos, então no app o formato é uma simplificação [5]. A função de Bateman descreve o modelo de um compartimento e "fail[s] when the rate constants are equal". O app suspende a estimativa justamente nesse caso [6].
- **Os picos do modelo caem dentro das faixas das bulas, quando existe bula.** Semaglutida: máximo "1 to 3 days post dose" e meia-vida de cerca de 1 semana; o modelo dá 49,2 h [1]. Tirzepatida: de 8 a 72 h e meia-vida de cerca de 5 dias; o modelo dá 39,1 h [2]. Liraglutida: de 8 a 12 h; o modelo dá 9,8 h [3]. Retatrutida, peptídeos sem registro, B12 cianocobalamina, MIC e enantato IM **não têm Tmax publicado** para conferir (lista `NO_PUBLISHED_TMAX` nos testes do app). A metilcobalamina tem pico publicado (0,9 h, bula do METHYCOBAL), mas o modelo o põe em 5,0 h, um desvio aceito no código.
- **Equilíbrio.** Com aplicação semanal, a exposição chega ao estado de equilíbrio em 4 a 5 semanas na semaglutida [1] e em 4 semanas na tirzepatida [2]. Explica por que a curva sobe nas primeiras semanas.
- **A exposição real varia entre pessoas.** Comparado a uma pessoa de referência de 85 kg, quem pesa 55 kg teve, em média, 40% mais exposição à semaglutida, e quem pesa 127 kg teve 27% menos [4]. Os fabricantes concluíram que a dose não precisa de ajuste por peso, então o guia **não** transforma esse dado em conselho.
- **Individualizar exige medir.** Ferramentas de dose individualizada usam "measured drug concentrations from individual patients" [9]. Até a bula do Xyosted ajusta a dose por um vale **medido** no sangue [14]. O app não mede nada.
- **Um ponto mais alto não quer dizer mais efeito naquele dia.** O retardo do esvaziamento gástrico sofre "rapid tachyphylaxis" [7]. Com semaglutida 2,4 mg, a ficha europeia não viu efeito relevante no esvaziamento gástrico na semana 20, "probably due to a tolerance effect" [13]. A resposta da HbA1c satura (modelo Emax), e os efeitos gastrointestinais "increased with increasing exposure, but was counteracted by tolerance development" [8]. A frase do guia é "não é uma relação de um para um", **não** "não tem relação".
- **Fronteira regulatória.** A ANVISA trata software de cálculo de dose como SaMD (Q66). Registro para avaliação futura por um profissional não é SaMD (Q11), e lembretes com agenda e histórico ficam fora da regulação (Q16) [10]. A FDA regula funções que "calculate dosage or create a dosage plan" [11]. O MDCG define finalidade pretendida também a partir de "promotional or sales materials or statements" [12]. A conclusão de que uma frase como "saiba quando reaplicar" poderia mudar o enquadramento é **inferência do relatório, não parecer jurídico**. O guia não diz que o recurso é "isento" nem "aprovado".

## Terminologia pt-BR / en / es

| Conceito | pt-BR | en | es | Origem |
|---|---|---|---|---|
| Nome do recurso | Atividade estimada | Estimated activity | Actividad estimada | i18n `medicationLevel.card.title` |
| Faixas do medidor | Alta / Média / Baixa | High / Medium / Low | Alta / Media / Baja | i18n `medicationLevel.gauge.*` |
| Próximo pico | Próximo pico (na primeira menção: "pico, ou concentração máxima do modelo") | Next peak (maximum concentration) | Próximo pico (concentración máxima) | i18n; bulas |
| Aviso | "Estimativa relativa. Não é uma medição." | "A relative estimate. Not a measurement." | "Estimación relativa. No es una medición." | i18n `medicationLevel.methodology.hint` |
| Meia-vida | meia-vida (de eliminação) | (elimination) half-life | semivida (de eliminación) | bula BR Ozempic; DailyMed; CIMA |
| Estado de equilíbrio | estado de equilíbrio | steady state | estado estacionario | bulas |
| Farmacocinética | farmacocinética | pharmacokinetics | farmacocinética | bulas |
| Esvaziamento gástrico / tolerância | esvaziamento gástrico / tolerância | gastric emptying / tolerance | vaciamiento gástrico / tolerancia | bula BR; EMA; CIMA |
| Folha de metodologia | "Como esta estimativa é calculada" | conferir string en | conferir string es | telas `30m-*` (pt-BR) |

Evite "vale/trough/valle" como termo da interface: o app não o mostra. "Vale" como termo de bula não foi encontrado nas bulas abertas [não verificado].

## O que não afirmar

| Frase proibida | Por quê | Alternativa segura |
|---|---|---|
| "Seu nível no sangue", "concentração", "quanto remédio tem no corpo" | Nada é medido; o próprio app diz "não mede nada no seu sangue" | "Uma curva relativa, feita a partir do seu registro e de médias publicadas" |
| "Monitore/meça seus níveis" | Sugere medição | "Estimativa relativa, não medição" |
| "Saiba quando reaplicar", "aplique quando estiver Baixa", "otimize o horário", "evite o vale" | Seria orientação de horário e dose, o que pode mudar o enquadramento regulatório [10] [11] [12] | "A curva não indica horário nem dose; essas decisões são suas com o seu médico" |
| "Próximo vale" ou "medidor de pico e vale" | Não existe na interface, por desenho | "O app não mostra vale" |
| "% mais alto = mais efeito, mais saciedade, mais náusea" | Tolerância e saturação [7] [8] [13] | "Não é uma relação de um para um; alguns efeitos diminuem com o tempo" |
| "A curva não tem nada a ver com o efeito" | Exagero na outra direção: existe relação exposição-resposta ao longo de semanas [8] | "Não é uma relação de um para um" |
| "Personalizado", "preciso para você", "validado", "considera seu peso ou rim" | Usa médias populacionais e ignora covariáveis individuais | "Usa médias publicadas; não considera peso, rim, fígado nem local" |
| "Compare o % da semaglutida com o da testosterona" | A normalização é feita por medicamento e por padrão | "Os percentuais de medicamentos diferentes não se comparam" |
| "Todos os parâmetros vêm da bula" | `'label'` quer dizer só que há uma bula para conferir; vários itens não têm Tmax publicado | "Conferidos com a bula quando ela existe" |
| "Aprovado pela ANVISA/FDA", "isento", "não é dispositivo médico" | Nenhum regulador avaliou o recurso | Não fazer afirmação regulatória sobre o app |
| "A Apple recusou a atividade estimada" | A recusa tratou da calculadora de reconstituição | Não mencionar a revisão da loja |
| "A semaglutida fica 5 semanas no corpo, então tudo bem pular" | Conselho de dose esquecida | "Dose esquecida: siga a bula e o seu profissional" |

## Perguntas práticas

1. **"Alta" quer dizer que o remédio está fazendo mais efeito agora?** Não. "Alta" quer dizer que a curva está acima de 70% do pico do seu próprio padrão de registros. Efeito e curva não andam juntos dia a dia [7] [8].
2. **Por que a estimativa não aparece para o meu medicamento?** Faltam três aplicações registradas, o medicamento é personalizado ou tem via oral ou transdérmica, ou o item do catálogo não tem parâmetros. O guia lista os casos, sem nomear produto como "não suportado" de forma depreciativa.
3. **Posso usar o gráfico para decidir quando aplicar?** Não. O trecho futuro supõe que você não fará nova aplicação, e o app não mostra o "vale" justamente para não sugerir horário. Horário e dose vêm da sua prescrição.
4. **Registrei uma dose errada. A curva muda?** Muda, e muda duas vezes: na aplicação e na referência de 100%, que usa a sua dose média. Corrigir o registro corrige a curva.
5. **Por que o meu medicamento mostra um aviso de incerteza maior?** Porque não existe bula aprovada para conferir os parâmetros. Explique sem nomear compostos sem registro como destaque.
6. **Posso desligar depois?** Sim, no mesmo lugar em Ajustes › Ferramentas. Com o recurso desligado, a seção de atividade estimada também sai da exportação.

## Links internos

- `/guides/glp-1-tracking#estimated-activity`: a seção resumida do Guia 1 aponta para cá, e este guia aponta de volta.
- `/guides/doctor-report`: como a seção aparece no PDF e no CSV.
- `/guides/dose-units-as-prescribed`: a curva usa a dose registrada, então registrar a unidade certa importa.
- `/guides/testosterone-trt-log`: leitores com medicamento IM. Linkar só quando o G12 estiver publicado.
- `/guides/on-device-privacy`: a estimativa é calculada no aparelho, a partir dos registros locais.

## Metadados (rascunho)

| Locale | Title (≤60) | Description (≤160) |
|---|---|---|
| pt-BR | Atividade estimada: o que o gráfico mostra e o que não | Como ler Alta, Média e Baixa, de onde vêm os números e por que a curva não é uma medição nem indica quando aplicar. |
| en | Estimated activity: what the chart shows and doesn't | How to read High, Medium and Low, where the numbers come from, and why the curve is not a measurement or a dosing guide. |
| es | Actividad estimada: qué muestra el gráfico y qué no | Cómo leer Alta, Media y Baja, de dónde salen los números y por qué la curva no es una medición ni indica cuándo aplicar. |

## Referências

1. U.S. Food and Drug Administration. OZEMPIC (semaglutide) prescribing information, section 12.3. DailyMed, setid adec4fd2-6858-4c99-91d4-531f5f2a2d79 (efetiva 01/06/2026). https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=adec4fd2-6858-4c99-91d4-531f5f2a2d79 [verificado]
2. U.S. Food and Drug Administration. MOUNJARO (tirzepatide) prescribing information, section 12.3. DailyMed, setid d2d7da5d-ad07-4228-955f-cf7e355c8cc0 (efetiva 27/08/2026). https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=d2d7da5d-ad07-4228-955f-cf7e355c8cc0 [verificado]
3. U.S. Food and Drug Administration. VICTOZA (liraglutide) prescribing information. DailyMed, setid 5a9ef4ea-c76a-4d34-a604-27c5b505f5a4. https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=5a9ef4ea-c76a-4d34-a604-27c5b505f5a4 [verificado]
4. Carlsson Petri KC, Ingwersen SH, Flint A, Zacho J, Overgaard RV. Semaglutide s.c. once-weekly in type 2 diabetes: a population pharmacokinetic analysis. Diabetes Ther. 2018;9(4):1533-1547. doi:10.1007/s13300-018-0458-5. PMID 29907893. https://pubmed.ncbi.nlm.nih.gov/29907893/ [verificado: texto completo]
5. Schneck K, Urva S. Population pharmacokinetics of the GIP/GLP receptor agonist tirzepatide. CPT Pharmacometrics Syst Pharmacol. 2024;13(3):494-503. doi:10.1002/psp4.13099. PMID 38356317. https://pubmed.ncbi.nlm.nih.gov/38356317/ [verificado: texto completo]
6. Garrett ER. The Bateman function revisited: a critical reevaluation of the quantitative expressions to characterize concentrations in the one compartment body model as a function of time with first-order invasion and first-order elimination. J Pharmacokinet Biopharm. 1994;22(2):103-128. doi:10.1007/BF02353538. PMID 7815308. https://pubmed.ncbi.nlm.nih.gov/7815308/ [verificado: resumo; clássico]
7. Nauck MA, Kemmeries G, Holst JJ, Meier JJ. Rapid tachyphylaxis of the glucagon-like peptide 1-induced deceleration of gastric emptying in humans. Diabetes. 2011;60(5):1561-1565. doi:10.2337/db10-0474. PMID 21430088. https://europepmc.org/article/PMC/PMC3292331 [verificado: texto completo]
8. Petri KCC, Ingwersen SH, Flint A, Zacho J, Overgaard RV. Exposure-response analysis for evaluation of semaglutide dose levels in type 2 diabetes. Diabetes Obes Metab. 2018;20(9):2238-2245. doi:10.1111/dom.13358. PMID 29748996. https://europepmc.org/article/PMC/PMC6099226 [verificado: texto completo]
9. Taylor ZL, Poweleit EA, Paice K, et al. Tutorial on model selection and validation of model input into precision dosing software for model-informed precision dosing. CPT Pharmacometrics Syst Pharmacol. 2023;12(12):1827-1845. doi:10.1002/psp4.13056. PMID 37771190. https://pubmed.ncbi.nlm.nih.gov/37771190/ [verificado: resumo]
10. Agência Nacional de Vigilância Sanitária. Perguntas & Respostas – RDC nº 657/2022 (v1, 01/09/2022), perguntas 11, 16 e 66. https://www.gov.br/anvisa/pt-br/assuntos/noticias-anvisa/2022/software-como-dispositivo-medico-perguntas-e-respostas/perguntas-respostas-rdc-657-de-2022-v1-01-09-2022.pdf/@@download/file [verificado; o documento cita a RDC 185/2001, revogada pela RDC 751/2022 segundo fonte **secundária**]
11. U.S. Food and Drug Administration. Policy for Device Software Functions and Mobile Medical Applications. 2022. https://www.fda.gov/media/80958/download [verificado]
12. Medical Device Coordination Group. MDCG 2019-11 rev.1: Qualification and classification of software (rev. June 2025). https://health.ec.europa.eu/document/download/b45335c5-1679-4c71-a91c-fc7a4d37f12b_en?filename=mdcg_2019_11_en.pdf [verificado]
13. European Medicines Agency. Ozempic: EPAR – Product Information (section 5.1, gastric emptying). https://www.ema.europa.eu/en/documents/product-information/ozempic-epar-product-information_en.pdf [verificado; nota `estimated_activity.md` Q4]
14. U.S. Food and Drug Administration. XYOSTED (testosterone enanthate) prescribing information. DailyMed, setid 8a3d204c-be26-49e0-8599-0ac12a272e81. https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=8a3d204c-be26-49e0-8599-0ac12a272e81 [verificado]

**Substituições por locale.**
- pt-BR: a bula profissional brasileira do Ozempic pode substituir a ref. 1. Ela diz: "uma diferença de 20% no peso corporal… resulta em… 16% de diferença na exposição". https://www.novonordisk.com.br/content/dam/nncorp/br/pt/pdfs/bulas/hcp/Ozempic_3mL_1mg_Bula_Profissional.pdf [verificado]
- es: a ficha técnica do Mounjaro na CIMA pode substituir a ref. 2: https://cima.aemps.es/cima/dochtml/ft/1221685011/FT_1221685011.html [verificado]. Para a frase de tolerância (ref. 13), a ficha técnica do Ozempic 1 mg na CIMA traz "probablemente debido a un efecto de tolerancia": https://cima.aemps.es/cima/dochtml/ft/1171251005/FT_1171251005.html [verificado]
- en e es: as refs. 11 e 12 cobrem a fronteira regulatória no lugar da ref. 10.

**Não usar:** a frase da StatPearls "estado de equilíbrio após 4–5 meias-vidas" [não verificado]. Também não usar "Overgaard 2019 Clin Pharmacokinet" para a semaglutida subcutânea: esse artigo não foi encontrado, e o artigo de Overgaard de 2021 trata da semaglutida oral.

## Pendências antes de escrever

1. **Captura pendente nº 5** (`telas.md`): estado "registre pelo menos 3 aplicações", com o cenário `twoApplications`. A seção `turn-it-on` precisa dela, ou de um texto sem tela.
2. **Estado padrão das capturas.** `featureRichUser` deixa o recurso ligado (regra 8 de `telas.md`). O texto e as legendas devem dizer que ele vem desligado.
3. **Diálogo de aviso ao ligar** — texto verificado nos três idiomas (`settings.tools.medicationLevel.disclaimerDialog`). Falta só decidir se ele entra como recorte de tela.
4. **Seção da exportação** — verificado: desligar o recurso tira a seção do PDF e do CSV (`SectionToggles.tsx`, `useExport.ts`, `buildReportData.ts`, `csvBuilders.ts`). O PDF usa "Atividade estimada do medicamento" e o aviso "Estimativa baseada em parâmetros médios. Consulte seu médico."; o CSV não traz o aviso do PDF; tem as colunas `estimatedLevel` e `parameterBasis` (frase traduzida sobre a origem dos parâmetros, com aviso de incerteza maior quando não há bula aprovada). O guia não promete "relativa" nem "não é medição" no arquivo.
5. **Metilcobalamina** — verificado: `parameterBasis: 'label'` cita a bula do METHYCOBAL injetável (Eisai/PMDA) no seed. Se usar B12 como exemplo de item "com bula", dizer que o pico do modelo não segue o da bula.
6. **String de Ajustes** — verificado: agora é "Estimativa visual da atividade relativa do medicamento, a partir dos seus registros. Modelo educacional." O site continua sem a palavra "nível".
7. **Setid único por produto.** As notas trazem Ozempic `adec4fd2…` e `42bdd912…`, e Mounjaro `d2d7da5d…` e `0818426a…`. Escolher a bula atual do fabricante e usar o mesmo link em G06, G07 e G08.
8. **Strings en/es** — verificado: título da folha "How this estimate is calculated" / "Cómo se calcula esta estimación"; "Next peak"/"Próximo pico" no card. Falta a captura pendente nº 1 (telas en/es).
9. **Marcas.** O guia usa princípio ativo. Se citar Ozempic®, Mounjaro® ou Victoza®, usar ® na primeira menção e o rodapé "A Bymax Bio não tem vínculo com essas empresas nem é endossada por elas".
