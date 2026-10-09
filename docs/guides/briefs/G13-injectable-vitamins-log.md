# G13 — Vitaminas injetáveis: como registrar aplicações de B12 e outras

> **Slug**: `injectable-vitamins-log` · **Onda**: 3 · **Status**: 📋 Brief pronto · **Títulos**: pt-BR "Como registrar aplicações de vitaminas injetáveis (B12 e outras)" / en "How to log injectable vitamin applications" / es "Cómo registrar aplicaciones de vitaminas inyectables" · **Depende de**: sem capturas de vitaminas (regra 7 de `telas.md`: só Tirzepatida)

## Intenção

Quem tem uma vitamina injetável **prescrita**, quase sempre B12, e quer registrá-la no mesmo histórico do GLP-1, da metformina ou do acompanhamento pós-bariátrica. A pergunta típica é: "faço B12 injetável prescrita junto com o GLP-1. Como registro, e com que frequência?". O guia responde à primeira parte com o passo a passo e devolve a segunda à receita.

É um guia moderado (M), centrado na B12, com uma seção curta sobre D3, MIC e entradas personalizadas, e um quadro "o app não registra soroterapia". Risco **alto**: a busca por "B12 para energia" e "soro de vitaminas" pede benefícios que o guia não pode prometer.

## Resposta direta

No Bymax Bio, você registra cada aplicação de vitamina injetável como qualquer outro medicamento: produto, dose e unidade da receita, data, hora, local, lote (opcional) e uma nota. O catálogo traz B12 (metilcobalamina, cianocobalamina e hidroxocobalamina), vitamina D3 injetável e MIC, e outros produtos entram como medicamento personalizado. A frequência é a da sua prescrição: nos produtos do catálogo, o app preenche uma frequência inicial editável, que não é recomendação e deve ser ajustada à receita; ele lembra e guarda o histórico, sem sugerir vitamina nem dose.

## O que o app faz (fatos verificados)

- **Cinco entradas no catálogo**, na classe de vitaminas injetáveis, todas intramusculares:
  - B12 metilcobalamina: IM, mcg. Descrição: "Vitamina B12 em forma de metilcobalamina, via intramuscular."
  - B12 cianocobalamina: IM, mcg.
  - B12 hidroxocobalamina: IM, mcg, marca Rubranova® no catálogo; sem atividade estimada (sem parâmetros lidos de fonte).
  - Vitamina D3 injetável (colecalciferol): IM, UI.
  - MIC lipotrópico: IM, mL. Descrição: "Combinação de metionina, inositol e colina." (en "Blend of methionine, inositol and choline."; es "Mezcla de metionina, inositol y colina."), sem alegação de benefício.
- Como são só IM, o mapa corporal dessas entradas registra o local sem sugestão, sem "Último local" e sem rodízio.
- O catálogo guarda uma frequência sugerida por entrada (ponto de partida editável). **Não citar os valores no guia**, nem como exemplo.
- **Medicamento personalizado:** nome, classe, via, unidade (mg, mcg, UI, mL), primeira aplicação, frequência e rodízio (só em medicamentos de aplicação subcutânea; não aparece para via intramuscular). Serve para produtos manipulados, para outras vitaminas e para um GLP-1 manipulado com B12, registrado como um único item.
- **Dose:** obrigatória e positiva, nunca preenchida pelo app. Sem conversão de unidades. Campo "Lote (opcional)", até 40 caracteres. Nota de até 500 caracteres, útil para produto, concentração e farmácia.
- **Lembrete por medicamento** (local, horário padrão 08:00), **histórico por medicamento** e **exportação** iniciada pelo usuário (PDF ou ZIP de CSV; 30/90/180 dias ou personalizado).
- O app **não tem** registro de soro intravenoso nem de "soroterapia".
- Contexto geral: sem conta; registros locais; **backup desativado**; telemetria ligada por padrão, com dois interruptores; eventos de uso sem valores de saúde (relatórios de erro: ver G04). Ver G04.

## Estrutura do guia

| Âncora | H2 (pt-BR) | O que cobre | Fatos/refs | Tela |
| --- | --- | --- | --- | --- |
| `what-you-can-log` | O que dá para registrar | Entradas do catálogo e o medicamento personalizado; o app registra, não prescreve | Fatos do app | — (texto, regra 7) |
| `b12-as-prescribed` | B12 injetável: registre como foi prescrita | Medicamento de prescrição para deficiência diagnosticada; a bula define a via; as três cobalaminas do catálogo (metil, ciano e hidroxo) vêm como IM; se a sua receita indicar outra via, crie um personalizado | [1] [2] [3] | — (texto, regra 7) |
| `frequency-and-reminders` | A frequência da receita e os lembretes | Algumas causas pedem aplicação por toda a vida; troca de frequência já causou dano; registrar a frequência exatamente como prescrita | [4] [9] | — (texto, regra 7) |
| `note-product-and-source` | Anote produto, concentração e farmácia | Campo "Lote (opcional)" e nota; produtos manipulados já tiveram recall por potência incorreta; o lote ajuda a cruzar com alertas, mas não autentica o produto | [10] [13] | `74-application-form-end` (recorte: nota), opcional |
| `alongside-other-treatments` | Junto com o GLP-1, a metformina ou depois da bariátrica | Um único histórico para o profissional; contexto da metformina e da bariátrica; causalidade com GLP-1 não estabelecida; oral e IM com efeito semelhante | [4] [6] [7] [8] [13] | — |
| `d3-mic-and-custom` | D3, MIC e outras entradas | Seção curta: nenhuma bula aprovada encontrada para D3 injetável nem para MIC; sem benefício; unidades em G05 | Fatos do app | — |
| `not-iv-therapy` | (quadro) O app não registra soroterapia | Quadro: a ANVISA diz que não há evidência de benefício em pessoas saudáveis; as bulas de B12 dizem para evitar a via intravenosa | [11] [12] [1] [2] | — |
| `bring-it-to-follow-up` | Levar o histórico ao profissional | Exportar o período; link G03 | [4] | `37-export-1` |
| `practical-questions` | Perguntas práticas | 4–6 perguntas abaixo | — | — |

## Fatos-chave com fonte

1. **B12 injetável é medicamento de prescrição para deficiência diagnosticada, e a bula define a via.**
   - A cianocobalamina é indicada para deficiência "due to malabsorption" e aplicada "by intramuscular or deep subcutaneous injection". A bula manda "Avoid using the intravenous route" [1].
   - A hidroxocobalamina "should be given only intramuscularly" [2] [3].
   - As bulas alertam para anafilaxia e dizem que "Indiscriminate administration may mask the true diagnosis" [1]. Isso explica por que o app registra e não aconselha.
2. **Nenhuma metilcobalamina injetável aprovada foi encontrada** nos EUA nem na Espanha. O Brasil não pôde ser checado, porque o Bulário bloqueou o acesso. O seed do app cita a bula japonesa do METHYCOBAL injetável (Eisai; PMDA) como base dos parâmetros da estimativa. O guia não diz que a metilcobalamina é "aprovada" nem "a forma ativa".
3. **Algumas causas exigem aplicação para a vida toda, o que justifica histórico longo e lembrete.** O NICE NG239 recomenda "lifelong intramuscular vitamin B12 replacement" na gastrite autoimune, na gastrectomia total e na ressecção ileal completa, "even if their symptoms have improved" [4]. A lista de risco do NICE inclui a metformina e "many bariatric operations" [4].
4. **Metformina** (em 07/10/2026; revisar a cada edição anual). A ADA 2026 recomenda considerar dosagem periódica de B12 em quem usa metformina por muito tempo (rec. 3.10) [7]. É contexto, não conselho para dosar nem para aplicar.
5. **GLP-1 e deficiência: causalidade não estabelecida.** A revisão de 2026 diz que a "causality… cannot be definitively established" [8]. O guia não diz que GLP-1 causa deficiência de B12.
6. **A injeção não é superior por princípio.** A Cochrane achou efeito semelhante entre B12 oral e intramuscular, com evidência de baixa qualidade [6]. O NICE também prevê a via oral em vários casos [4].
7. **Frequência e procedência entram no registro porque já causaram dano.**
   - A AEMPS documentou hipercalcemia grave por vitamina D tomada todo dia quando a apresentação era mensal [9].
   - A FDA registrou o recall de uma hidroxocobalamina manipulada fora de especificação: a potência incorreta "may result in either insufficient or excessive medication dosing" [10].
   - O guia sugere anotar produto, concentração e farmácia, e diz que isso ajuda a conversa. Não diz que o app previne sobredose.
8. **GLP-1 manipulado com B12** (em 07/10/2026). A ADA 2026 aponta como preocupação os produtos de incretina manipulados que acrescentam ingredientes "not clinically tested when mixed with incretin products (e.g., vitamin B12 and vitamin B6)" [13]. O guia explica como registrá-lo como um item personalizado, sem endossá-lo.
9. **Soroterapia fica fora do app** (em 07/10/2026; revisar a cada 6 meses).
   - A ANVISA afirmou em 14/07/2026 que, para pessoas saudáveis, "nenhuma evidência científica comprova esses benefícios", e citou risco de infecção, alergia e hipervitaminose [11].
   - Um parecer regional do CRM-MS reproduz a vedação do CFM a "megadoses" de vitaminas para prevenção (Res. CFM 2.004/2012, art. 6º) [12]. Só na versão pt-BR, identificado como parecer regional.
10. **D3 injetável e MIC sem bula aprovada encontrada.** Nos EUA e na Espanha, o colecalciferol injetável só apareceu em multivitamínicos parenterais e em produtos veterinários, e nenhum rótulo aprovado de MIC foi encontrado (busca não exaustiva). A seção fica curta, sem benefício, e devolve a frequência à receita.

## Terminologia pt-BR / en / es

| Conceito | pt-BR | en | es |
| --- | --- | --- | --- |
| Cobalaminas | cianocobalamina / hidroxocobalamina / metilcobalamina | cyanocobalamin / hydroxocobalamin / methylcobalamin | cianocobalamina / hidroxocobalamina / metilcobalamina |
| D3 | colecalciferol (vitamina D3) | cholecalciferol (vitamin D3) | colecalciferol (vitamina D3) |
| Reposição | reposição (preferir a "suplementação") | replacement | reposición / tratamiento sustitutivo |
| Deficiência | deficiência de vitamina B12 | B12 deficiency | déficit (ES) / deficiencia (LatAm) de vitamina B12 |
| Via profunda | subcutânea profunda | deep subcutaneous | subcutánea profunda |
| Ampola | ampola | ampoule / ampule (US) | ampolla |
| Soroterapia | soroterapia | IV vitamin therapy / "IV drips" | sueroterapia |
| Manipulado | manipulado (farmácia de manipulação) | compounded | fórmula magistral |
| Aplicação (evento) | aplicação | application | aplicación |

## O que não afirmar

| Frase proibida | Por quê | Alternativa segura |
| --- | --- | --- |
| "B12 dá energia, acelera o metabolismo, ajuda a emagrecer, melhora pele e imunidade"; MIC "para metabolismo lipídico" | Sem evidência em pessoas saudáveis [11]; o app descreve o MIC só pela composição | Nenhum benefício. "O app registra o que foi prescrito" |
| "GLP-1 causa deficiência de B12 ou D; quem usa GLP-1 deve tomar" | Causalidade não estabelecida [8] | "Seu profissional pode acompanhar; registre o que foi prescrito" |
| "Injeção funciona melhor que comprimido" | Cochrane e NICE [6] [4] | Não comparar |
| Dose, intervalo ou "protocolo" (ex.: mcg por semana, UI por mês); a frequência do catálogo como referência | Conselho de tratamento | "A frequência é a da sua prescrição; ajuste a que o app preenche" |
| Indicações antigas de bula (neuralgia, urticária) como benefício | Indicações legadas em bulas antigas | Não citar |
| "Metilcobalamina ou D3 injetáveis são aprovadas"; "a forma ativa" | Nenhuma bula aprovada encontrada nos EUA nem na Espanha; a única bula lida da metilcobalamina é japonesa | Não incluir |
| "O app previne sobredose" ou "monitora seus níveis" | O app registra | "Registrar a frequência como prescrita ajuda a conversa" |
| Soroterapia, "soro da imunidade", detox, modulação hormonal como algo que o app apoia | Fora do produto; alerta da ANVISA [11] | Quadro `not-iv-therapy` |
| Técnica de autoaplicação (local, profundidade, agulha) | O NICE só tem recomendação de pesquisa sobre autoaplicação | Não incluir |
| "A via da metilcobalamina é subcutânea" | O app a descreve como intramuscular | "Registre a via que a sua receita indica" |
| Nomes de clínicas ou marcas em contexto negativo; detalhes de recall além do que a FDA publicou | Risco jurídico; fonte limitada | Citar só o que a página da FDA diz |

## Perguntas práticas

- **"Uso hidroxocobalamina. Ela está no catálogo?"** Sim, como "B12 Hidroxocobalamina", intramuscular, em mcg. Ajuste a frequência à sua receita. Se o seu produto tiver outra via ou unidade, crie um medicamento personalizado com o que a receita diz.
- **"Com que frequência devo aplicar a B12?"** A que estiver na sua prescrição. Ajuste a frequência e o lembrete do medicamento para ela.
- **"Minha receita é manipulada. O que anoto?"** Use o campo "Lote (opcional)" para o lote e a nota para o nome do produto, a concentração e a farmácia. Isso ajuda a conversa se algo mudar.
- **"Uso um GLP-1 manipulado que já vem com B12. Registro duas vezes?"** Registre como um único medicamento personalizado, com o nome que está no rótulo.
- **"Posso registrar soro de vitaminas na veia?"** Não. O app não tem esse registro. A ANVISA diz que não há evidência de benefício da soroterapia em pessoas saudáveis.
- **"Como mostro o histórico ao médico?"** Exporte o período em PDF ou CSV e compartilhe pelo seu telefone (G03).

## Links internos

- `/guides/dose-units-as-prescribed` (G05): mcg, UI e mL como prescritos; erros de frequência.
- `/guides/medication-reminders` (G09).
- `/guides/doctor-report` (G03).
- `/guides/glp-1-tracking` (G01): o histórico conjunto com o GLP-1.
- `/guides/log-and-report-side-effects` (G07): registrar uma reação e notificar uma suspeita.
- `/guides/on-device-privacy` (G04).
- Páginas legais: `/aviso-medico`, `/termos`.

## Metadados (rascunho)

| locale | title | description |
| --- | --- | --- |
| pt-BR | Vitaminas injetáveis: registre a B12 prescrita | Como registrar no Bymax Bio aplicações de B12 e outras vitaminas injetáveis com a dose, a via e a frequência da receita, e levar o histórico à consulta. |
| en | Injectable vitamins: log your prescribed B12 | How to log B12 and other injectable vitamin applications in Bymax Bio with the dose, route and frequency on your prescription, and share the history. |
| es | Vitaminas inyectables: registra tu B12 prescrita | Cómo registrar en Bymax Bio aplicaciones de B12 y otras vitaminas inyectables con la dosis, la vía y la frecuencia de tu receta, y compartir el historial. |

## Referências

1. U.S. Food and Drug Administration. Cyanocobalamin injection (Hikma) prescribing information. DailyMed, setid a66eb3c4-3e1d-4d49-b963-4fa2334cc9b6 (publicada 11/05/2026). https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=a66eb3c4-3e1d-4d49-b963-4fa2334cc9b6 [verificado]
2. U.S. Food and Drug Administration. Hydroxocobalamin injection (Actavis) prescribing information. DailyMed, setid a3087a39-f218-4f16-a1e7-17c39bb2eb69. https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=a3087a39-f218-4f16-a1e7-17c39bb2eb69 [verificado]
3. AEMPS CIMA. Ficha técnica Hidroxocobalamina Basi 1 mg/mL solución inyectable (nº reg. 88743). https://cima.aemps.es/cima/dochtml/ft/88743/FT_88743.html [verificado]
4. National Institute for Health and Care Excellence. Vitamin B12 deficiency in over 16s: diagnosis and management (NG239). 6 Mar 2024. https://www.nice.org.uk/guidance/ng239/chapter/Recommendations [verificado]
5. Devalia V, Hamilton MS, Molloy AM; British Committee for Standards in Haematology. Guidelines for the diagnosis and treatment of cobalamin and folate disorders. Br J Haematol. 2014;166(4):496-513. doi:10.1111/bjh.12959. PMID 24942828. https://europepmc.org/article/MED/24942828 [verificado: resumo]
6. Wang H, Li L, Qin LL, Song Y, Vidal-Alaball J, Liu TH. Oral vitamin B12 versus intramuscular vitamin B12 for vitamin B12 deficiency. Cochrane Database Syst Rev. 2018;3:CD004655. doi:10.1002/14651858.CD004655.pub3. PMID 29543316. https://europepmc.org/article/MED/29543316 [verificado: resumo]
7. American Diabetes Association Professional Practice Committee. 3. Prevention or Delay of Diabetes and Associated Comorbidities: Standards of Care in Diabetes—2026. Diabetes Care. 2026;49(Suppl 1):S50-S60. doi:10.2337/dc26-S003. PMID 41358891. https://pmc.ncbi.nlm.nih.gov/articles/PMC12690170/ [verificado]
8. Urbina J, Salinas-Ruiz LE, Valenciano C, Clapp B. Micronutrient and Nutritional Deficiencies Associated With GLP-1 Receptor Agonist Therapy: A Narrative Review. Clin Obes. 2026;16(1):e70070. doi:10.1111/cob.70070. PMID 41549912. https://europepmc.org/article/MED/41549912 [verificado: resumo]
9. Agencia Española de Medicamentos y Productos Sanitarios. Vitamina D: casos graves de hipercalcemia por sobredosificación en pacientes adultos y en pediatría. MUH (FV) 2/2019. https://www.aemps.gob.es/informa/notasinformativas/medicamentosusohumano-3/seguridad-1/vitamina-d-casos-graves-de-hipercalcemia-por-sobredosificacion-en-pacientes-adultos-y-en-pediatria/ [verificado]
10. U.S. Food and Drug Administration. Olympia Pharmacy Issues Voluntary Nationwide Recall of Seven Compounded Products Due to Being Out-of-Specification. 10 Mar 2022. https://www.fda.gov/safety/recalls-market-withdrawals-safety-alerts/olympia-pharmacy-issues-voluntary-nationwide-recall-seven-compounded-products-due-being-out [verificado]
11. Agência Nacional de Vigilância Sanitária. Soroterapia: promessas na internet não substituem evidências científicas. 14/07/2026. https://www.gov.br/anvisa/pt-br/assuntos/noticias-anvisa/2026/soroterapia-promessas-na-internet-nao-substituem-evidencias-cientificas [verificado]
12. Conselho Regional de Medicina de Mato Grosso do Sul. Parecer CRM/MS nº 24/2024 (cita a Res. CFM nº 2.004/2012, art. 6º). https://sistemas.cfm.org.br/normas/arquivos/pareceres/MS/2024/24_2024.pdf [verificado; parecer regional, não resolução federal]
13. American Diabetes Association Professional Practice Committee. Standards of Care in Diabetes—2026, Section 9. Diabetes Care. 2026;49(Suppl 1):S183-S215. doi:10.2337/dc26-S009. PMID 41358900. https://pmc.ncbi.nlm.nih.gov/articles/PMC12690185/ [verificado]

A ref. 5 fica como apoio interno (diagnóstico clínico e via oral). Não é preciso citá-la no texto.

**Substituições por locale.**

- pt-BR: refs. 11 e 12 só em pt-BR. Para en e es, o quadro `not-iv-therapy` se apoia nas bulas [1] [2] [3] ("avoid the intravenous route") sem citar a ANVISA como autoridade local. A ANVISA ainda pode aparecer como exemplo, se o redator quiser.
- es: a ref. 3 (CIMA) é a bula principal. A ref. 9 (AEMPS) já é espanhola.
- en: refs. 1, 2 e 10.

Não usar: a bula do Rubranova (só transcrição secundária, **[não verificado]** na ANVISA; a marca aparece no catálogo, e se o guia a nomear, usar ® e o rodapé de marcas sem atribuir fabricante); os recalls de produtos IV "wellness" de 2026 (**[não verificado]**); Butsch 2025, sem antes checar financiamento e afiliações dos autores; a nota do CFM de 2023 sobre biomédicos e soroterapia (**[não verificado]**); os relatos de caso de toxicidade por vitamina D (Marins 2014, Khan 2022 e outros), que são de nível de relato de caso e não acrescentam nada a um guia de uso do app.

## Pendências antes de escrever

- **Pontos #1 e #2** — verificado: a metilcobalamina é IM no seed e na descrição; o MIC é "Combinação de metionina, inositol e colina." O guia descreve o fluxo em texto, sem captura.
- **Ponto #3** — verificado: a metilcobalamina fica com `parameterBasis: 'label'`, citando o METHYCOBAL (Eisai/PMDA); registrado no G06.
- **Hidroxocobalamina** — verificado: está no catálogo (IM, mensal, mcg, Rubranova®, sem estimativa); `b12-as-prescribed` e a primeira pergunta prática já a tratam como entrada do catálogo.
- Confirmar no Bulário Eletrônico, manualmente, se há metilcobalamina ou colecalciferol injetáveis registrados no Brasil antes de qualquer frase pt-BR sobre registro.
- Revisar a cada 6 meses o quadro de soroterapia (ANVISA, CFM) e, a cada edição anual, a ADA.
- Confirmar o termo preferido da ANVISA em bula de B12 ("ampola", "intramuscular").
