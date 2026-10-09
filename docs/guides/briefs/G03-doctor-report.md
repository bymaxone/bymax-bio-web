# G03 — Como preparar seu relatório para a consulta

> **Slug**: `doctor-report` · **Onda**: 1 · **Status**: 📋 Brief pronto · **Títulos**: pt-BR "Como preparar seu relatório para a consulta" / en "How to prepare your report for an appointment" / es "Cómo preparar tu informe para la consulta" · **Depende de**: capturas pendentes #1 (en/es), #2 (folha de compartilhamento e página de exemplo fictício do PDF) e #3 (lista de CSVs do ZIP) de telas.md

## Intenção

**Pergunta do leitor:** "Tenho consulta na semana que vem. Como levo um resumo compreensível do que registrei desde a última vez?"

**Para quem:** quem já registra aplicações, peso, efeitos ou nutrição no app (pilar GLP-1 ou peptídeos) e quer entregar um arquivo ao profissional de saúde.

**O que distingue este guia:** é o único que percorre a exportação de ponta a ponta (formato, período, seções, gerar, compartilhar) e explica o que o arquivo contém e o que fica de fora. Os guias de registro (G01, G02) só apontam para cá. Não promete que o profissional vai usar o relatório nem que ele substitui uma avaliação clínica.

## Resposta direta

O relatório é um arquivo que o próprio app gera a partir do que você registrou: você escolhe o período, as seções e o formato (PDF para ler na consulta, ou um ZIP com um CSV por seção para planilha) e decide se, como e com quem compartilhar. Ele mostra o que foi anotado entre as consultas, organizado por seção, e não é um documento médico. Combine com o seu profissional a melhor forma de receber o arquivo.

## O que o app faz (fatos verificados)

- O botão de exportar fica em Progresso (tela `32-progress-3`); o histórico que alimenta o relatório aparece em Progresso (`30-progress-1`).
- Ordem do modal: Formato (PDF ou ZIP CSV) → Período → Incluir (seções) → "Gerar". "Gerar" abre direto a folha de compartilhamento do sistema; não há etapa para visualizar o arquivo dentro do app.
- Formatos: PDF ou ZIP de CSVs, com um CSV por seção.
- Período: chips de 30, 90 e 180 dias e intervalo personalizado (seletor de datas). Não há chip "tudo" no modal de exportação.
- Seções: aplicações, peso, medidas, efeitos, nutrição e atividade estimada. A seção de atividade estimada só aparece quando o recurso está ligado (vem desligado; Ajustes › Ferramentas).
- Ciclo menstrual e bem-estar: seções opcionais, **desmarcadas por padrão**; cada linha só aparece no modal enquanto o recurso correspondente está ligado. A linha do ciclo traz o aviso "Dado sensível. Sai deste aparelho só no arquivo que você compartilhar." O ciclo exporta só os eventos registrados, nunca as fases estimadas.
- PDF: cada aplicação traz o nome do medicamento, o local (coluna "Local") e o lote (coluna "Lote"). A atividade estimada sai sob o título "Atividade estimada do medicamento", com o aviso "Estimativa baseada em parâmetros médios. Consulte seu médico."
- As análises avançadas de Progresso não entram no PDF nem no CSV; ficam no app.
- Ordem no arquivo: aplicações, peso, nutrição e bem-estar em ordem crescente de data; ciclo ordenado; medidas sem ordem garantida; efeitos agrupados por medicamento e ordenados pela intensidade média (a maior primeiro), com a contagem de cada um e sem data.
- O PDF diz que não é um documento médico.
- Nutrição no PDF: três médias ("Hidratação média: … ml por dia com registro", idem calorias e proteína) calculadas só sobre os dias com registro daquele valor, e linha com a contagem de dias; sem as notas e sem gráfico. No CSV: uma linha por dia com registro (data, hidratação, calorias, proteína, nota).
- CSV: cabeçalhos fixos em inglês (por exemplo `date`, `medication`, `dose`, `site`, `lot`), vírgula como separador, UTF-8 com BOM em todos os arquivos. Dose, peso e medidas saem no formato do idioma e com a unidade; os números de nutrição saem crus, com ponto decimal; as datas misturam o formato do idioma (aplicações, peso, medidas, atividade estimada) e AAAA-MM-DD (nutrição, ciclo, bem-estar). O `medication-level.csv` não traz o aviso do PDF; tem as colunas `estimatedLevel` e `parameterBasis` (frase traduzida sobre a origem dos parâmetros, com aviso de incerteza maior quando não há bula aprovada).
- O arquivo é gerado no aparelho e vai para a folha de compartilhamento do sistema; o app apaga a própria cópia do cache em 1 hora, ou na primeira abertura depois dela. O que acontece depois depende do destino que você escolher.
- O app não tem conta, nuvem, importação ou restauração: o relatório é uma saída, não um backup.
- Hoje o app é gratuito (período de lançamento, situação em outubro de 2026); quando os planos pagos forem ativados, quem já instalou continua com acesso gratuito naquele aparelho (sem conta, reinstalar o app ou trocar de aparelho não preserva esse acesso) e novos usuários pagam (convenção 13 do plano).

## Estrutura do guia

Setas "→ Gxx" para guias ainda não publicados só viram link depois que o guia de destino for publicado (convenção 11 do plano).

| Âncora | H2 (pt-BR) | O que cobre | Fatos/refs | Tela |
|---|---|---|---|---|
| `what-the-report-contains` | O que o relatório contém e quem decide o que vai | PGHD em linguagem simples; seções; você escolhe período, seções, formato e destinatário | [1] [2] | `30-progress-1` |
| `before-you-export` | Antes de exportar: o que vale levar | Lista de tudo o que usa (inclusive vitaminas e suplementos) e perguntas por escrito; escolher só as seções úteis para aquela consulta | [6] [7] [8] [9] | — |
| `export-step-by-step` | Passo a passo da exportação | Progresso › Exportar; formato; período; seções; Gerar; a folha de compartilhamento abre direto (não há etapa de conferência no app); compartilhar | fatos do app | `37-export-1`, folha de compartilhamento (📷 #2) |
| `choose-the-period` | Escolher o período | 30/90/180 dias ou intervalo personalizado; dica: desde a última consulta | fatos do app; [2] | `39-export-custom-period` |
| `pdf-or-csv` | PDF ou CSV: qual levar | PDF resumido por seção para a consulta; ZIP com um CSV por seção para quem quer planilha; cabeçalhos em inglês, vírgula como separador, BOM; nota de abertura no Excel (importação) | [4] [5] [13] [14] | lista do ZIP (📷 #3, pode ser tabela HTML) |
| `fictional-sample` | Um exemplo fictício | Página 1 de um PDF gerado com dados de seed, rotulada "Exemplo fictício" | — | página de exemplo (📷 #2) |
| `what-the-report-does-not-show` | Seções vazias e o que o relatório não mostra | Só aparece o que foi registrado; período sem registro = seção vazia; médias de nutrição por dia com registro; atividade estimada, ciclo e bem-estar só com a seção marcada (aviso de estimativa só no PDF; ciclo sem fases estimadas); análises avançadas ficam fora | fatos do app | — |
| `in-app-analyses` | Análises no app que ajudam a conversa | Análises avançadas (dose × efeitos) para mostrar na tela; não entram no arquivo | — | `34-progress-advanced-1` |
| `sharing` | Compartilhar: você decide, o destino passa a valer | Sai só quando você toca em compartilhar; o app apaga a própria cópia do cache em 1 hora ou na primeira abertura depois dela; uma cópia salva em outro app ou enviada segue as regras de quem recebe; preferir canal combinado com a clínica e apagar cópias desnecessárias | [12] [15] [16] | — |
| `logging-is-not-reporting` | Registrar um efeito não é notificar | O app não notifica ninguém; um registro é suspeita, não causa; canais do cidadão por país → G07 | [10] [11] | — |
| `questions` | Perguntas práticas | FAQ visível | — | — |

## Fatos-chave com fonte

- PGHD: "health-related data created and recorded by or from patients outside of the clinical setting to help address a health concern", com exemplos como "symptoms, medication effects" — [1]
- Clínicos apontaram "insight into a patient's health between clinic visits"; um relato sobre pesagens diárias: "they only see weigh-ins like every three months or so" — [2]
- Integração de PGHD aos prontuários é "extremely limited" (21 estudos) — [3]; "appears to be at an early stage" (19 estudos) — [4]
- Um especialista: "I wouldn't want reams of paper…", preferindo dados "visually displayed, graphically displayed, or numerically displayed"; clínicos reorganizam os dados em "a chronological story" — [5]
- Relatórios resumidos lidos pouco antes da consulta "worked well for existing clinician workflows" — [6]; mas "it remains unclear… if clinicians require certain levels of summarization" — [4]
- AHRQ: "Bring all the medicines you take to your appointment… Vitamins. Dietary or herbal supplements. Write down the questions you have for the visit" — [7]
- Listas de perguntas preparadas aumentaram a participação e a lembrança da informação (oncologia; analogia, não prova para relatórios de app) — [8]
- OMS: reconciliação é um processo "in which health care professionals partner with patients"; manter lista completa "in paper or electronic form" — [9]
- Relatos de pacientes descrevem "the severity and impact of ADRs on daily life, complementing information derived from HCPs" — [10]
- VigiMed (Brasil), MedWatch (EUA; Formulário FDA 3500B, com versão em espanhol) e notificaRAM (Espanha) aceitam notificação direta do cidadão — [11]
- Ferramentas eHealth: "little or no evidence" de melhora na reconciliação feita por clínicos, embora pacientes as achem úteis para a comunicação — [12]
- O RFC 4180 "does not specify an Internet standard of any kind" — [13]; o Excel abre UTF-8 corretamente "if it was saved with BOM" — [14]
- Depois que os dados chegam a um app que não é entidade coberta, "the information is no longer subject to the protections of the HIPAA Rules" (contexto EUA; aplicar a um arquivo exportado é inferência) — [15]
- LGPD: "dado referente à saúde" é dado pessoal sensível (art. 5º II) — [16]

## Terminologia pt-BR / en / es

| Conceito | pt-BR | en | es |
|---|---|---|---|
| Consulta | consulta | appointment / visit | consulta |
| Relatório | relatório | report | informe (evitar "reporte"; "notificación" só para o regulador) |
| Profissional de saúde | profissional de saúde | clinician / health care provider | profesional sanitario (Espanha) / de la salud |
| PGHD | dados de saúde gerados pelo paciente | patient-generated health data | datos de salud generados por el paciente |
| Exportar / período / personalizado | exportar / período / intervalo personalizado | export / period / custom range | exportar / período / intervalo personalizado |
| Notificar | notificar suspeita de evento adverso | report a suspected reaction | notificar sospecha de reacción adversa |
| Reconciliação | reconciliação medicamentosa | medication reconciliation | conciliación de medicamentos |
| Compartilhar | compartilhar (folha de compartilhamento) | share (share sheet) | compartir |
| Circunferência da cintura | circunferência da cintura | waist circumference | circunferencia de la cintura |

## O que não afirmar

| Frase proibida | Por quê | Alternativa segura |
|---|---|---|
| "O relatório melhora o tratamento / acelera o diagnóstico / reduz consultas" | Evidência de viabilidade e pilotos, sem GLP-1 nem peptídeos | "Ajuda a mostrar o que aconteceu entre as consultas" |
| "Seu médico vai analisar" / "vai para o seu prontuário" | Integração "extremely limited"; o ONC cita sobrecarga | "Combine com seu profissional como ele prefere receber" |
| "O formato que os médicos preferem" | O nível ideal de resumo é incerto | "Resumo por seção" |
| "O relatório é a sua reconciliação de medicamentos" | É processo profissional | "Uma lista datada para apoiar a conversa" |
| "Exportar todo o histórico" / chip "Tudo" | O modal não tem esse chip | "30, 90, 180 dias ou intervalo personalizado" |
| "Seu ciclo/bem-estar vão no PDF" (sem condição) | São seções opcionais, desmarcadas por padrão e visíveis só com o recurso ligado | "Marque as seções ao exportar, se quiser incluí-las" |
| "Confira o PDF no app antes de enviar" | "Gerar" abre direto a folha de compartilhamento | "Abra o arquivo no app de destino para conferir" |
| "O CSV avisa que a atividade é estimada" | Só o PDF traz o aviso; o CSV tem `estimatedLevel` e `parameterBasis`, uma frase sobre a origem dos parâmetros | "No PDF, a seção vem com o aviso de estimativa" |
| "Média diária de hidratação" sem ressalva | A média é por dia com registro | "Média dos dias em que você registrou" |
| "O relatório é um documento médico / laudo" | O próprio PDF diz que não é | "Um resumo do que você registrou" |
| "O app notifica a ANVISA/FDA/AEMPS" ou "o sintoma foi causado pelo remédio" | O app não notifica; registro é suspeita | Apontar o canal do país (VigiMed no Brasil, MedWatch nos EUA, notificaRAM na Espanha) ou a autoridade sanitária do país do leitor |
| "Use o relatório como backup" / "importe de volta" | Não há importação nem restauração | "É uma cópia de leitura; o app não importa arquivos" |
| "O arquivo continua protegido aonde for" / "a Bymax pode revogar o envio" | Depois de enviado, segue o destino | "Compartilhe por um canal de confiança" |
| "RFC 4180 é o padrão oficial" | Ele próprio diz que é Informational | "Formato documentado (RFC 4180)" |
| Pontos de corte de cintura ou IMC | Variam por sexo e etnia | "Meça sempre do mesmo jeito" (→ G10) |
| "Atividade estimada mostra seu nível" | É modelo relativo | "Estimativa do modelo, não medição" |

## Perguntas práticas

- **Que período devo escolher?** Em geral, o intervalo desde a última consulta. Use 30, 90 ou 180 dias ou o intervalo personalizado; o app não tem a opção "todo o histórico".
- **PDF ou CSV?** PDF para ler na consulta: é resumido por seção. O ZIP traz um CSV por seção, com cabeçalhos em inglês e vírgula como separador, útil para quem quer abrir em planilha. Se os acentos aparecerem errados ou tudo cair numa coluna no Excel, importe pelo menu de dados escolhendo UTF-8 e vírgula como delimitador.
- **Por que uma seção veio vazia?** O relatório só mostra o que foi registrado no período. Uma seção sem registros fica vazia, e a atividade estimada só aparece se o recurso estiver ligado.
- **O arquivo fica guardado no app?** Não. O app gera o arquivo, abre a folha de compartilhamento e apaga a própria cópia em 1 hora, ou na primeira abertura depois dela. Se você salvar o arquivo em outro lugar, essa cópia fica onde você salvou.
- **Meus registros de ciclo e bem-estar entram?** Só se você marcar as seções, que vêm desmarcadas e só aparecem com o recurso ligado. Do ciclo saem os eventos que você registrou, nunca as fases estimadas.
- **Registrar um efeito colateral já avisa a agência sanitária?** Não. Se quiser notificar uma suspeita, use o canal oficial do seu país (VigiMed no Brasil, MedWatch nos EUA, notificaRAM na Espanha; em outro país, a autoridade sanitária local).

## Links internos

- `glp-1-tracking` (G01) e `peptide-tracking` (G02) — "o que registrar antes"
- `on-device-privacy` (G04) — seção `#sharing`
- `log-and-report-side-effects` (G07), `consistent-weight-and-measurements` (G10), `estimated-activity-explained` (G06) — só quando publicados
- Legais: `/privacidade` (seção de compartilhamento), `/aviso-medico` (perto de "não é documento médico"), `/termos`

## Metadados (rascunho)

| locale | title (≤60) | description (≤160) |
|---|---|---|
| pt-BR | Como preparar seu relatório para a consulta \| Bymax Bio | Escolha período, seções e formato (PDF ou CSV), confira o arquivo e decida com quem compartilhar o histórico que você registrou no Bymax Bio. |
| en | How to prepare your report for an appointment \| Bymax Bio | Pick the period, sections and format (PDF or CSV), check the file and decide who receives the history you logged in Bymax Bio. |
| es | Cómo preparar tu informe para la consulta \| Bymax Bio | Elige el período, las secciones y el formato (PDF o CSV), revisa el archivo y decide con quién compartir el historial que registraste en Bymax Bio. |

## Referências

1. Accenture Federal Services for the Office of the National Coordinator for Health IT. Conceptualizing a Data Infrastructure for the Capture, Use, and Sharing of Patient-Generated Health Data in Care Delivery and Research through 2024 (White Paper). January 2018. https://web.archive.org/web/20231227022146/https://www.healthit.gov/sites/default/files/onc_pghd_final_white_paper.pdf [verificado pela cópia arquivada; a URL original dá 404]
2. Cohen DJ, Keller SR, Hayes GR, Dorr DA, Ash JS, Sittig DF. Integrating Patient-Generated Health Data Into Clinical Care Settings or Clinical Decision-Making: Lessons Learned From Project HealthDesign. JMIR Hum Factors. 2016;3(2):e26. doi:10.2196/humanfactors.5919. PMID 27760726. https://pubmed.ncbi.nlm.nih.gov/27760726/ [verificado: texto completo]
3. Demiris G, Iribarren SJ, Sward K, Lee S, Yang R. Patient generated health data use in clinical practice: a systematic review. Nurs Outlook. 2019;67(4):311-330. doi:10.1016/j.outlook.2019.04.005. PMID 31277895. https://pubmed.ncbi.nlm.nih.gov/31277895/ [verificado: resumo]
4. Tiase VL, Hull W, McFarland MM, et al. Patient-generated health data and electronic health record integration: a scoping review. JAMIA Open. 2020;3(4):619-627. doi:10.1093/jamiaopen/ooaa052. PMID 33758798. https://pubmed.ncbi.nlm.nih.gov/33758798/ [verificado: texto completo]
5. West P, Van Kleek M, Giordano R, Weal M, Shadbolt N. Common Barriers to the Use of Patient-Generated Data Across Clinical Settings. In: Proceedings of the 2018 CHI Conference on Human Factors in Computing Systems (CHI '18). ACM; 2018. Paper 484. doi:10.1145/3173574.3174058 [verificado: texto completo pela cópia arquivada]
6. Lordon RJ, Mikles SP, Kneale L, et al. How patient-generated health data and patient-reported outcomes affect patient-clinician relationships: a systematic review. Health Informatics J. 2020;26(4):2689-2706. doi:10.1177/1460458220928184. PMID 32567460. https://pubmed.ncbi.nlm.nih.gov/32567460/ [verificado: texto completo]
7. Agency for Healthcare Research and Quality. Questions Are the Answer: Be More Engaged in Your Healthcare. https://www.ahrq.gov/questions/be-engaged/index.html [verificado]
8. Brandes K, Linn AJ, Butow PN, van Weert JCM. The characteristics and effectiveness of Question Prompt List interventions in oncology: a systematic review of the literature. Psychooncology. 2015;24(3):245-252. doi:10.1002/pon.3637. PMID 25082386. https://pubmed.ncbi.nlm.nih.gov/25082386/ [verificado: resumo]
9. World Health Organization. Medication safety in transitions of care: technical report. WHO/UHC/SDS/2019.9. Geneva: WHO; 2019. https://www.who.int/publications/i/item/WHO-UHC-SDS-2019.9 [verificado: texto completo]
10. Inácio P, Cavaco A, Airaksinen M. The value of patient reporting to the pharmacovigilance system: a systematic review. Br J Clin Pharmacol. 2017;83(2):227-246. doi:10.1111/bcp.13098. PMID 27558545. https://pubmed.ncbi.nlm.nih.gov/27558545/ [verificado: resumo]
11. Canal de notificação por país (ver substituições; cada versão cita o canal do país principal do seu idioma, com o país nomeado, e acrescenta a saída para quem está em outro país ("notifique à autoridade sanitária do seu país" / "report it to your country's medicines regulator" / "notifícalo a la autoridad sanitaria de tu país"), porque cada página de idioma atende a família toda (convenção 12 do plano)). pt-BR: Agência Nacional de Vigilância Sanitária. Notificar eventos adversos de medicamentos e vacinas no VigiMed. https://www.gov.br/pt-br/servicos/notificar-eventos-adversos-de-medicamentos-e-vacinas-no-vigimed [verificado]
12. Lancaster K, Abuzour A, Khaira M, et al. The Use and Effects of Electronic Health Tools for Patient Self-Monitoring and Reporting of Outcomes Following Medication Use: Systematic Review. J Med Internet Res. 2018;20(12):e294. doi:10.2196/jmir.9284. PMID 30563822. https://pubmed.ncbi.nlm.nih.gov/30563822/ [verificado: resumo]
13. Shafranovich Y. Common Format and MIME Type for Comma-Separated Values (CSV) Files. RFC 4180. IETF; October 2005. https://www.rfc-editor.org/rfc/rfc4180 [verificado]
14. Microsoft Support. Opening CSV UTF-8 files correctly in Excel. https://support.microsoft.com/en-us/office/open-csv-utf-8-files-correctly-in-excel-8a935af5-3416-4edd-ba7e-3dfd2bc4a032 [verificado]
15. U.S. Department of Health and Human Services, Office for Civil Rights. The access right, health apps, & APIs. https://web.archive.org/web/20251122092709/https://www.hhs.gov/hipaa/for-professionals/privacy/guidance/access-right-health-apps-apis/index.html [verificado pela cópia arquivada; o site bloqueou o acesso automático]
16. Brasil. Lei nº 13.709, de 14 de agosto de 2018 (Lei Geral de Proteção de Dados Pessoais), art. 5º II. https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709.htm [verificado]

Opcionais: Microsoft Support, "Import or export text (.txt or .csv) files" (com decimal vírgula, o Excel passa a usar ponto e vírgula como separador de lista). https://support.microsoft.com/en-us/office/import-or-export-text-txt-or-csv-files-5250ac4c-663c-47ce-937b-339e391393ba [verificado] — o CSV usa vírgula como separador, então serve para explicar por que o Excel em pt-BR/es pode abrir tudo numa coluna. WHO, Waist Circumference and Waist–Hip Ratio: Report of a WHO Expert Consultation, 2011, ISBN 9789241501491 [verificado], se o guia falar de medidas. Não usar as meta-análises de listas de perguntas de 2024–2025 (Wang 2024; Han 2025; Ting 2022), que estão **[só metadados]**, nem Shafei 2023.

### Substituições por locale

- **en**: [11] → U.S. Food and Drug Administration. Reporting Serious Problems to FDA (MedWatch, Form FDA 3500B). https://www.fda.gov/safety/medwatch-fda-safety-information-and-adverse-event-reporting-program/reporting-serious-problems-fda [verificado]. [16] (LGPD) sai da versão en; [15] (HHS) basta como contexto sobre o destino do arquivo.
- **es**: [11] → AEMPS. Notificación de sospechas de reacciones adversas a medicamentos (RAM) de uso humano. https://www.aemps.gob.es/medicamentos-de-uso-humano/farmacovigilancia-de-medicamentos-de-uso-humano/notificacion-de-sospechas-de-reacciones-adversas-a-medicamentos-ram-de-uso-humano/ ; notificaRAM https://www.notificaram.es/ [verificado]. [16] → RGPD, Regulation (EU) 2016/679, art. 9. https://eur-lex.europa.eu/legal-content/ES/TXT/HTML/?uri=CELEX:32016R0679 [verificado no relatório 1, Guia 4; as notas do G03 não o abriram].
- **pt-BR**: [11] e [16] como estão.

## Pendências antes de escrever

- **Fluxo real** — verificado (`src/features/export/components/ExportModal.tsx`, `shareExportedFile.ts`): Formato → Período → Incluir → "Gerar", que abre direto a folha de compartilhamento, sem etapa de conferência no app.
- **Capturas**: folha de compartilhamento e página 1 do PDF fictício (#2), lista de arquivos do ZIP (#3), todas em en/es (#1). A amostra pública precisa do selo "Exemplo fictício" e de dados de seed.
- **CSV** — verificado (`csvBuilders.ts`, `toCsv.ts`): cabeçalhos fixos em inglês em todos os idiomas, vírgula como separador, BOM em todos os arquivos, dose/peso/medidas localizados e com a unidade, nutrição com decimal cru, datas em formato misto. Falta só a lista de nomes de arquivo do ZIP na captura #3.
- **Ciclo e bem-estar** — verificado (`SectionToggles.tsx`, `cycleAndWellbeingRows.ts`): seções opcionais, desmarcadas por padrão, visíveis só com o recurso ligado. Recapturar `37`/`38` com as duas linhas.
- **Análises avançadas** — verificado: nenhuma entra no PDF (os espaços de gráfico do relatório ficam nulos); a seção diz que elas ficam no app.
- **Atividade estimada no arquivo** — verificado: só sai com o recurso ligado; o PDF usa o título "Atividade estimada do medicamento" e o aviso "Estimativa baseada em parâmetros médios. Consulte seu médico."; o `medication-level.csv` não traz o aviso do PDF; tem as colunas `estimatedLevel` e `parameterBasis` (frase traduzida sobre a origem dos parâmetros, com aviso de incerteza maior quando não há bula aprovada). O guia não promete rótulo de estimativa no CSV.
- **Ordem cronológica** — verificado: aplicações, peso, nutrição e bem-estar em ordem crescente de data; ciclo ordenado; medidas sem ordem garantida; efeitos agrupados por medicamento, sem data. O guia não usa "em ordem de data" como argumento.
- **Keeling et al. 2025** (doi:10.2196/77359) aparece no texto do relatório 1, mas não na lista de referências e sem marca de verificação: não citar até verificar.
