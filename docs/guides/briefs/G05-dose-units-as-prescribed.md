# G05 — mg, mcg, UI ou mL: registre a dose exatamente como prescrita

> **Slug**: `dose-units-as-prescribed` · **Onda**: 2 · **Status**: 📋 Brief pronto · **Títulos**: pt-BR "mg, mcg, UI ou mL: registre a dose exatamente como prescrita" / en "mg, mcg, IU or mL: log your dose exactly as prescribed" / es "mg, mcg, UI o mL: registra la dosis tal como está prescrita" · **Depende de**: capturas en/es (telas.md, pendente #1); decisão sobre o caso das "unidades de seringa" (sem ela, a orientação para esse caso fica fora do texto publicado; ver Pendências)

## Intenção

**Pergunta do leitor:** "Em que unidade eu registro a minha dose, e por que o app não preenche nem converte nada?"

**Para quem:** quem registra qualquer medicamento no app (GLP-1, peptídeos, hormônios, vitaminas) e encontra uma receita ou rótulo em mg, mcg, UI, mL ou "unidades" de seringa.

**O que distingue este guia:** é transversal aos dois pilares e trata só de **registrar** dose e unidade como prescritas. Explica por que o campo de dose vem vazio, de onde vem a unidade (catálogo × personalizado) e, depois da decisão pendente sobre as "unidades" de seringa, o que fazer quando a receita usa uma unidade que o app não oferece. Não converte, não ensina medir, não explica marcas de seringa e não fala de preparo.

## Resposta direta

Registre a dose e a unidade exatamente como estão na sua receita ou no rótulo: mg, mcg, UI (unidades internacionais) ou mL. O Bymax Bio nunca preenche a dose e não converte unidades no registro, porque confundir unidades é um dos erros de medicação mais documentados. Se a receita usa uma unidade que o app não oferece (por exemplo, "unidades" de seringa), a orientação para esse caso depende de uma decisão de produto ainda pendente (ver Pendências), e o guia só a publica depois dela.

## O que o app faz (fatos verificados)

- Quatro unidades: mg, mcg, UI (internamente `iu`; a tela mostra "UI" em pt-BR e es e "IU" em en) e mL.
- O medicamento não guarda dose. No registro da aplicação, o campo de dose vem vazio, com a indicação "Dose prescrita pelo seu médico".
- A dose é obrigatória, maior que 0 e no máximo 10.000.
- "Usar última dose" copia o valor e a unidade da aplicação anterior daquele medicamento.
- Item do catálogo: a unidade (como a classe e a via) vem do catálogo e fica fixa no cadastro do medicamento; a frequência é editável (a tela de detalhe mostra "Unidade de dose" e que os dados "vêm do catálogo"); no registro de cada aplicação a unidade pode ser escolhida.
- Medicamento personalizado: você escolhe a unidade (mg/mcg/UI/mL), além de nome, classe, via, frequência (diária, duas vezes por semana, semanal, quinzenal, mensal, personalizada), rodízio (só em medicamentos de aplicação subcutânea) e notas.
- Nota da aplicação de até 500 caracteres; registros podem ser editados e excluídos depois.
- O registro de aplicação não faz conversão entre unidades. Os termos de uso dizem, em pt-BR: "O Bymax Bio não autopreenche valores de dose e não confere segurança a registros incorretos: a precisão das informações depende exclusivamente de você."; em en: "does not auto-fill dose values and does not validate incorrect entries"; em es: "no autocompleta valores de dosis y no valida registros incorrectos".
- Registros no aparelho, sem conta. Hoje o app é gratuito (período de lançamento, situação em outubro de 2026); quando os planos pagos forem ativados, quem já instalou continua com acesso gratuito naquele aparelho (sem conta, reinstalar o app ou trocar de aparelho não preserva esse acesso) e novos usuários pagam (convenção 13 do plano).

## Estrutura do guia

| Âncora | H2 (pt-BR) | O que cobre | Fatos/refs | Tela |
|---|---|---|---|---|
| `why-units-matter` | Por que a unidade importa | Erros documentados de 5 a 20 vezes a dose; "0.25 mg (5 units)" virou "25 units"; doses em mL e "unidades" em vez de mg; abreviações perigosas | [1] [2] [3] | — |
| `the-four-units` | As quatro unidades do app | mg, mcg, UI e mL por extenso na primeira menção; zero à esquerda (0,25 mg); "mcg", nunca "µg" | [3] | `47-medication-custom-1` (recorte: seletor de unidade) |
| `log-as-prescribed` | Registrar como está na receita | Campo vazio por desenho; digitar valor da receita; "Usar última dose" só quando a receita não mudou; corrigir depois se errar | [6] [7] | `71-application-form-1` (recorte: dose + unidade + "Usar última dose") |
| `where-the-unit-comes-from` | De onde vem a unidade | Catálogo: unidade fixa no cadastro (escolhível em cada aplicação); personalizado: você escolhe a da receita; se a unidade do catálogo não bate com a sua receita, fale com o prescritor ou farmacêutico antes de registrar | fatos do app | `45-medication-detail-2` (recorte: "Unidade de dose", "vêm do catálogo") |
| `syringe-units-are-not-iu` | "Unidades" da seringa não são UI | Marcas de seringa medem volume; UI é outra grandeza; não use UI como substituta; a orientação (por exemplo, pedir a dose em mg, mcg, UI ou mL e anotar a redação original na nota) depende da decisão pendente, e a seção só é publicada depois dela | [1] (inferência a partir do alerta, não frase citável) | — |
| `frequency-is-part-of-it` | A frequência também faz parte da prescrição | Caso documentado de dose mensal tomada todo dia; registre a frequência da receita; a do catálogo não é recomendação | [5] | — |
| `why-no-autofill` | Por que o registro não preenche nem converte | Software que calcula dose é tratado como dispositivo médico; um registro com histórico fica fora; o app guarda o que a receita diz | [8] (pt-BR) / substituições | — |
| `questions` | Perguntas práticas | FAQ visível | — | — |

## Fatos-chave com fonte

- A FDA registrou pacientes que receberam "five to 20 times more than the intended dose" de semaglutida manipulada; num caso, o profissional "intended to dose 0.25 milligrams (5 units), but prescribed 25 units instead" — [1]
- Um centro de toxicologia descreveu erros de dez vezes; um paciente "reported dosing in milliliters and units rather than in milligrams" — [2]
- O ISMP lista "U", "IU" e "µg" como abreviações perigosas ("U" pode ser lido como zero ou 4; ".5 mg" pode virar 5 mg) e recomenda escrever "unit(s)", usar "mcg" e manter o zero à esquerda — [3]
- A FDA alerta para GLP-1 sem aprovação usados para perda de peso (contexto dos produtos manipulados) — [4]
- AEMPS: casos graves de hipercalcemia por vitamina D tomada todo dia quando a apresentação era mensal — [5]
- A OMS recomenda ao paciente manter uma lista completa e atualizada "in paper or electronic form" — [6]; o desafio "Medication Without Harm" trata erros de medicação como causa evitável de dano — [7]
- A ANVISA classifica "softwares com indicação de uso para cálculos de dose" como dispositivo médico (Q66); um app de lembretes e histórico fica fora dessa regulação (Q16) — [8]
- Nenhum estudo mostra que um app de registro reduza esses erros (limite explícito do relatório; não há fonte a citar, só a ausência)

## Terminologia pt-BR / en / es

| Conceito | pt-BR | en | es |
|---|---|---|---|
| Miligrama | miligrama (mg) | milligram (mg) | miligramo (mg) |
| Micrograma | micrograma (mcg; nunca "µg") | microgram (mcg) | microgramo (mcg) |
| Unidade internacional | unidade internacional (UI), por extenso na primeira menção | international unit (escrever "units" por extenso; evitar "IU" solto) | unidad internacional (UI) |
| Mililitro | mililitro (mL) | milliliter (mL) | mililitro (mL) |
| Unidade de seringa | "unidades" da seringa (marcação de volume) | syringe "units" | "unidades" de la jeringa |
| Aplicação (evento) × dose (quantidade) | aplicação / dose | dose taken / dose | aplicación / dosis |
| Receita / rótulo | receita / rótulo (bula) | prescription / label | receta / etiqueta (prospecto) |
| Prescritor / farmacêutico | prescritor / farmacêutico | prescriber / pharmacist | prescriptor / farmacéutico |

Usar vírgula decimal e zero à esquerda em pt-BR e es (0,25 mg) e ponto em en (0.25 mg).

## O que não afirmar

| Frase proibida | Por quê | Alternativa segura |
|---|---|---|
| Qualquer conversão (UI→mg, unidades→mg, mL→mg) ou tabela de equivalência | É cálculo de dose; a FDA manda a dúvida ao prescritor ou farmacêutico | "Use a unidade da receita; dúvidas de medida, com o prescritor ou farmacêutico" |
| Qualquer menção ou link à calculadora de reconstituição | Existe só no Android, recusada pela Apple (1.4.2); issue #77 veta | Não mencionar |
| "O app não calcula nada" (de forma absoluta) | No Android existe uma calculadora fora do registro | "O registro de aplicação não preenche nem converte a dose" |
| "O app evita erros de dose" | Sem evidência | "Registrar dose e unidade como prescritas ajuda você e o profissional a notar discrepâncias" |
| "Registre unidades de seringa como UI" | São grandezas diferentes | Instrução de `#syringe-units-are-not-iu`, depois da decisão pendente |
| Doses típicas, faixas de bula, frequência do catálogo como recomendação | É prescrição | "A frequência e a dose vêm da sua prescrição" |
| Como ler marcas de seringa, como medir, como preparar | Técnica e preparo ficam com o profissional | Não incluir |
| "O app valida se a dose está certa" | Os termos dizem que a precisão depende de você (en/es: que não valida) | "O app aceita o que você digitar entre 0 e 10.000" |
| "Use 'Usar última dose' sempre" | A prescrição pode mudar | "Confira com a receita antes de registrar" |
| "IU" solto no texto em inglês | ISMP desaconselha | "international units" por extenso |

## Perguntas práticas

- **Por que o campo de dose vem vazio?** Porque a dose é da sua receita, não do app. Preencher automaticamente poderia repetir um valor errado ou desatualizado.
- **Minha receita diz "unidades" (de seringa). Escolho UI?** Não. "Unidades" de seringa medem volume; UI é unidade internacional, outra grandeza. O que fazer em vez disso depende da decisão pendente (ver Pendências); até ela, a resposta publicada para aqui.
- **O medicamento do catálogo está em mg, mas minha receita está em outra unidade. O que faço?** Antes de registrar, confirme com o prescritor ou farmacêutico como a dose deve ser escrita.
- **Errei a unidade ou o valor num registro antigo. Dá para corrigir?** Sim: abra o registro no histórico do medicamento e edite ou exclua.
- **"Usar última dose" é seguro?** É um atalho que copia o valor e a unidade da aplicação anterior. Use só quando a sua receita não mudou desde então.
- **O app me diz se a dose está alta ou baixa?** Não. Ele registra o que você digita e não avalia a dose.

## Links internos

- `glp-1-tracking` (G01) — seção `#log-an-application`
- `peptide-tracking` (G02) — seções `#add-a-custom-medication` e `#log-an-application`
- `doctor-report` (G03) — a lista de doses vai para o relatório
- `injectable-vitamins-log` (G13), `testosterone-trt-log` (G12) — só quando publicados
- Legais: `/aviso-medico` (perto da resposta direta), `/termos` (cláusula da dose, citada no idioma de cada versão: pt-BR "não autopreenche valores de dose", en "does not auto-fill dose values", es "no autocompleta valores de dosis")

## Metadados (rascunho)

| locale | title (≤60) | description (≤160) |
|---|---|---|
| pt-BR | mg, mcg, UI ou mL: registre a dose como prescrita | Por que o Bymax Bio não preenche nem converte a dose, de onde vem a unidade e o que fazer quando a receita usa uma unidade que o app não oferece. |
| en | mg, mcg, units or mL: log your dose as prescribed | Why Bymax Bio never pre-fills or converts your dose, where the unit comes from, and what to do when your prescription uses a unit the app does not offer. |
| es | mg, mcg, UI o mL: registra la dosis como está prescrita | Por qué Bymax Bio no rellena ni convierte la dosis, de dónde sale la unidad y qué hacer si tu receta usa una unidad que la app no ofrece. |

Se a decisão sobre as "unidades" de seringa não sair antes da publicação, as três descrições perdem a parte final ("o que fazer quando…").

## Referências

1. U.S. Food and Drug Administration. FDA alerts health care providers, compounders and patients of dosing errors associated with compounded injectable semaglutide products. 26 Jul 2024. https://www.fda.gov/drugs/human-drug-compounding/fda-alerts-health-care-providers-compounders-and-patients-dosing-errors-associated-compounded [verificado]
2. Lambson JE, Flegal SC, Johnson AR. Administration errors of compounded semaglutide reported to a poison control center—Case series. J Am Pharm Assoc (2003). 2023;63(5):1643-1645. doi:10.1016/j.japh.2023.06.017. PMID 37392810. https://pubmed.ncbi.nlm.nih.gov/37392810/ [verificado: resumo]
3. Institute for Safe Medication Practices. ISMP List of Error-Prone Abbreviations, Symbols, and Dose Designations. 2024. https://online.ecri.org/hubfs/ISMP/Resources/ISMP_ErrorProneAbbreviation_List.pdf [verificado]
4. U.S. Food and Drug Administration. FDA's Concerns with Unapproved GLP-1 Drugs Used for Weight Loss (content current as of 01/10/2026). https://www.fda.gov/drugs/postmarket-drug-safety-information-patients-and-providers/fdas-concerns-unapproved-glp-1-drugs-used-weight-loss [verificado]
5. Agencia Española de Medicamentos y Productos Sanitarios. Vitamina D: casos graves de hipercalcemia por sobredosificación en pacientes adultos y en pediatría. Nota MUH (FV) 2/2019, 19/03/2019. https://www.aemps.gob.es/informa/notasinformativas/medicamentosusohumano-3/seguridad-1/vitamina-d-casos-graves-de-hipercalcemia-por-sobredosificacion-en-pacientes-adultos-y-en-pediatria/ [verificado]
6. World Health Organization. Medication safety in transitions of care: technical report. WHO/UHC/SDS/2019.9. Geneva: WHO; 2019. https://www.who.int/publications/i/item/WHO-UHC-SDS-2019.9 [verificado]
7. World Health Organization. Medication Without Harm: WHO Global Patient Safety Challenge. https://www.who.int/initiatives/medication-without-harm [verificado]
8. Agência Nacional de Vigilância Sanitária. Perguntas & Respostas – RDC nº 657, de 24 de março de 2022 (v1, 01/09/2022), perguntas 16 e 66. https://www.gov.br/anvisa/pt-br/assuntos/noticias-anvisa/2022/software-como-dispositivo-medico-perguntas-e-respostas/perguntas-respostas-rdc-657-de-2022-v1-01-09-2022.pdf/@@download/file [verificado]

### Substituições por locale

- **en**: no lugar de [8], U.S. FDA. Policy for Device Software Functions and Mobile Medical Applications (2022). https://www.fda.gov/media/80958/download [verificado].
- **es**: no lugar de [8], MDCG 2019-11 rev.1: Qualification and classification of software. https://health.ec.europa.eu/document/download/b45335c5-1679-4c71-a91c-fc7a4d37f12b_en?filename=mdcg_2019_11_en.pdf [verificado]. [5] (AEMPS) é especialmente adequada à versão es.
- **pt-BR**: [8] como está.

## Pendências antes de escrever

- **Grafia de `iu` na tela** — verificado (`src/shared/utils/format.ts`): "UI" em pt-BR e es, "IU" em en. Como a versão en mostra "IU", decidir se o título de trabalho en (que usa "IU") fica igual à tela ou segue o ISMP; o título de metadados en já usa "units".
- **Decisão sobre "unidades de seringa"**: confirmar com produto que a orientação do guia é "peça a dose em mg/mcg/UI/mL e anote a redação original na nota", sem ajuda contextual no app ou com ela (a correção #12 sugere ajuda contextual). Até a decisão, a orientação para esse caso fica fora do texto publicado: na resposta direta, na seção `#syringe-units-are-not-iu`, no FAQ sobre "unidades" de seringa e no fim das descrições de metadados.
- **Calculadora Android**: revisar o texto final para que nenhuma frase diga que "o app não calcula nada"; o escopo é o registro de aplicação.
- **Termos de uso** — verificado (`settings.privacy.terms.body` nos três bundles): citar em cada versão a frase do próprio idioma, nunca a en traduzida.
- **URL de [4]**: o relatório 2 usa `/drugs/postmarket-drug-safety-information-patients-and-providers/…` e as notas da rodada 1 usam `/drugs/drug-alerts-and-statements/…` para a mesma página da FDA. Abrir as duas e manter uma.
- **Exemplo de vitamina** — verificado: a metilcobalamina aparece como intramuscular na descrição e no seed; o MIC é descrito como "Combinação de metionina, inositol e colina." Pode servir de exemplo.
- **Escopo do site**: a issue #77 prevê 4 guias e 27 URLs no sitemap; G05 amplia o escopo e precisa de entrada no registro de guias, no hub e no sitemap quando for publicado.
- **Onda**: classificada como 2 por ser o primeiro da ordem de publicação dos guias novos no relatório da rodada 2; confirmar no plano.
