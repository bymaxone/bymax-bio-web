# G12 — Diário de TRT: como registrar a reposição de testosterona prescrita

> **Slug**: `testosterone-trt-log` · **Onda**: 3 · **Status**: 📋 Brief pronto · **Títulos**: pt-BR "Como registrar a reposição de testosterona prescrita (TRT)" / en "How to log prescribed testosterone replacement therapy (TRT)" / es "Cómo registrar la terapia de sustitución de testosterona prescrita" · **Depende de**: sem capturas de testosterona (regra 7 de `telas.md`: só Tirzepatida) e captura #1 (en/es); revisão regulatória brasileira (CFM/ANVISA, publicidade de medicamentos)

## Intenção

Quem **já** faz reposição de testosterona prescrita e quer registrar as aplicações para mostrar ao endocrinologista ou ao urologista. A pergunta típica é: "como registro minhas aplicações de testosterona para levar à consulta?". O guia ensina a usar o app: escolher o éster no catálogo ou criar uma entrada personalizada, registrar dose, data, local e nota, configurar o lembrete conforme a receita e exportar o histórico.

Não é guia de tratamento. Não traz dose, intervalo, ciclo, combinação, técnica de aplicação nem benefício. Público, bulas e regime legal são distintos dos do GLP-1, por isso o guia é próprio. É o guia de maior risco da onda (G; YMYL, CFM, substância controlada).

## Resposta direta

No Bymax Bio, você registra cada aplicação de testosterona com o produto, a dose em mg como está na receita, a data, a hora, o local, o lote (opcional) e uma nota. O app traz cipionato, enantato e propionato de testosterona no catálogo, e outros produtos entram como medicamento personalizado. O app não sugere dose; nos produtos do catálogo, preenche uma frequência inicial editável, que não é recomendação e deve ser ajustada à sua receita. Ele guarda o histórico que você leva às consultas de acompanhamento.

## O que o app faz (fatos verificados)

- **Catálogo de hormônios:** cipionato, enantato e propionato de testosterona (os três **intramusculares**, unidade mg), decanoato de nandrolona, somatropina, estradiol oral, progesterona micronizada e estradiol transdérmico. **Este guia trata só da testosterona.**
- **Não estão no catálogo:** undecilato/undecanoato de testosterona e testosterona **subcutânea**. Esses produtos entram como **medicamento personalizado**. O mesmo vale para a combinação de quatro ésteres (o Durateston® foi retirado do catálogo justamente por não ser "enantato").
- Rótulos da interface: "Testosterona Cipionato / Enantato / Propionato" (pt-BR, es) e "Testosterone Cypionate / Enanthate / Propionate" (en). A forma regulatória em pt-BR e es é "cipionato de testosterona". Na prosa, preferir a forma regulatória.
- **Medicamento personalizado:** nome, classe, via (subcutânea, intramuscular, oral, transdérmica, outra), unidade (mg, mcg, UI, mL), primeira aplicação, frequência e rodízio (só em medicamentos de aplicação subcutânea; não aparece para via intramuscular).
- **Dose:** valor obrigatório e positivo, **nunca preenchido** pelo app. Há "Usar última dose". O app não converte unidades. Campo "Lote (opcional)", até 40 caracteres, que sai no PDF (coluna "Lote") e no CSV (`lot`). Nota de até 500 caracteres.
- **Frequência:** o catálogo traz uma frequência sugerida como ponto de partida editável. O usuário define a frequência da receita. **Não citar os valores do catálogo no guia.**
- **Mapa corporal:** o mapa tem 12 zonas (abdome esquerdo, direito, superior e inferior; coxa esquerda e direita; braço, flanco e glúteo, cada um com lado esquerdo e direito) e **não filtra zonas** por via (decisão de 2026-10-07). Medicamento SC mantém a sugestão de próximo local, o destaque do último local e a opção de rodízio; medicamento só IM (testosterona, nandrolona) tem o mapa livre para marcar onde a aplicação foi feita, **sem** sugestão de próximo local, **sem** destaque do último local e **sem** a opção de rodízio. Uma aplicação tem um único local. O guia **não** pode dizer que o app restringe IM ao glúteo; orienta marcar o local onde a aplicação foi feita, conforme o prescritor.
- **Lembrete por medicamento**, com liga/desliga e horário (padrão 08:00). Notificações apenas locais. Ver G09.
- **Exportação** iniciada pelo usuário pela folha de compartilhar do sistema: PDF ou ZIP de CSV, períodos 30/90/180 dias ou personalizado. Ver G03.
- **Atividade estimada** (desligada por padrão): vale para cipionato, enantato e propionato de testosterona (e para o decanoato de nandrolona). É um desenho a partir do registro, não o nível de testosterona. Ver G06.
- Os termos de uso do app dizem, em pt-BR, que o Bymax Bio "não autopreenche valores de dose" e que "não constitui orientação médica, diagnóstico, prescrição, tratamento ou substituição de profissional de saúde" (en: "does not auto-fill dose values and does not validate incorrect entries", "does not constitute medical advice, diagnosis, prescription, treatment"; es: "no autocompleta valores de dosis y no valida registros incorrectos", "no constituye asesoramiento médico, diagnóstico, prescripción, tratamiento"). A lista de marcas dos termos cita Deposteron® e Depo-Testosterone®, sem Durateston® e sem atribuir fabricante.
- Contexto geral: sem conta; registros locais; **backup desativado**; telemetria ligada por padrão, com dois interruptores; eventos de uso sem valores de saúde (relatórios de erro: ver G04). Ver G04.

## Estrutura do guia

| Âncora | H2 (pt-BR) | O que cobre | Fatos/refs | Tela |
| --- | --- | --- | --- | --- |
| `what-the-log-records` | O que o diário de TRT registra | Produto, dose em mg como prescrita, data, hora, local, nota; o app registra e não prescreve | Fatos do app | — (texto, regra 7) |
| `prescription-only` | Para quem o app foi feito | Testosterona é medicamento controlado nos três mercados; o app é para tratamento já prescrito; uso estético ou de desempenho fica fora | [8] [9] [12] [13] [14] | — |
| `choose-from-catalog` | Escolher o éster no catálogo | Cipionato, enantato e propionato, todos IM; a combinação de quatro ésteres não é "enantato" | [1] [10] | — (texto, regra 7) |
| `products-not-in-catalog` | Se o seu produto não está no catálogo | Undecilato, combinação de quatro ésteres e autoinjetor subcutâneo entram como personalizados; produto de aplicação só em serviço de saúde: registre a data depois da consulta | [2] [11] [10] | `47-medication-custom-1` (recorte: via e unidade) |
| `log-an-application` | Registrar uma aplicação | Dose da receita, sem preenchimento automático; o local onde a aplicação foi feita, conforme o prescritor (o app não sugere local para IM); as bulas IM citam o glúteo; lote no campo "Lote (opcional)" (não autentica o produto); nota com observações | [1] [2] [10] | — (texto, regra 7) |
| `schedule-and-reminders` | A frequência da sua receita e os lembretes | Ajustar a frequência à receita; lembrete local; link G09 | Fatos do app | — (texto, regra 7) |
| `appointments-and-monitoring` | Levar o histórico às consultas de acompanhamento | Diretrizes preveem um plano de acompanhamento que inclui adesão; bulas pedem checagens periódicas; o histórico datado ajuda a responder | [4] [5] [6] [7] [3] | `37-export-1` |
| `what-the-app-does-not-show` | O que o app não mostra | Atividade estimada não é o nível de testosterona; nenhum número do app serve para mudar dose | Fatos do app | — |
| `practical-questions` | Perguntas práticas | 4–6 perguntas abaixo | — | — |

Ordem sugerida: `prescription-only` logo depois da resposta direta, curto, para enquadrar o guia antes do passo a passo.

## Fatos-chave com fonte

1. **As bulas definem via e local, e o padrão é intramuscular glúteo.** A bula do Depo-Testosterone diz "for intramuscular use only… deep in the gluteal muscle", com intervalos ajustados pelo médico [1]. Na Espanha, a ficha do Testex diz "en el glúteo vía intramuscular profunda" [10]. No Brasil, o relatório da Conitec descreve cipionato, undecilato e a combinação de quatro ésteres como "via intramuscular" [10]. O guia diz "registre o local onde a aplicação foi feita, conforme orientação do prescritor". Não ensina escolha de local.
2. **Um fabricante pede que o paciente anote o local.** O único produto subcutâneo, o Xyosted (EUA), é "for subcutaneous injection in the abdominal region only", e as instruções trazem a figura "Record the abdomen injection site" [2]. É a justificativa citável para registrar o local.
3. **Alguns produtos só são aplicados em serviço de saúde.** O Aveed (undecanoato) exige observação de 30 minutos após a aplicação, por risco de microembolia pulmonar oleosa e de anafilaxia, e só é dispensado por um programa REMS [11]. O guia diz apenas "registre a data depois da consulta".
4. **O acompanhamento inclui adesão.** A diretriz da Endocrine Society recomenda um plano padronizado que avalia "symptoms, adverse effects, and compliance", além de testosterona e hematócrito [4]. A diretriz da AUA (2018, "Reviewed and Validity Confirmed 2024") mede a testosterona "every 6-12 months while on testosterone therapy" [5]. Um histórico datado ajuda a responder às perguntas dessas consultas. O guia não transforma isso em calendário de exames.
5. **Diretrizes recentes restringem a indicação** (em 07/10/2026; revisar anualmente). A EAU 2026 diz "Do not use testosterone therapy (TTh) in eugonadal men" [6]. No Brasil, SBEM, SBU e ABEMSS publicaram em 2026 o primeiro posicionamento conjunto sobre hipogonadismo masculino [7].
6. **As bulas americanas mudaram em 2025** (em 07/10/2026; revisar anualmente). Em 28/02/2025, a FDA mandou acrescentar uma advertência de **aumento da pressão arterial** e retirar da tarja a linguagem sobre risco cardiovascular [3]. O guia não usa essa mudança como prova de segurança: a advertência de pressão foi **acrescentada**.
7. **Medicamento controlado nos três mercados** (em 07/10/2026; revisar anualmente).
   - Brasil: a dispensação exige retenção de receita (Lei 9.965/2000) [9], e a testosterona está na Lista C5 (RDC 970/2025, vista só em host secundário) [13]. O CFM veda prescrevê-la "com a finalidade estética" ou para "melhora do desempenho esportivo" [8].
   - EUA: Schedule III, conforme as próprias bulas [1] [2].
   - Espanha: fornecê-la a esportistas "sin justificación terapéutica" é crime (Código Penal, art. 362 quinquies) [14].
8. **Esporte com controle antidoping** (em 07/10/2026; revisar a cada edição anual da lista). A WADA proíbe a testosterona em qualquer momento e, em 2026, explicitou que os ésteres também são proibidos [12]. O guia sugere conversar com a federação sobre autorização de uso terapêutico.

## Terminologia pt-BR / en / es

| Conceito | pt-BR | en | es |
| --- | --- | --- | --- |
| Terapia | reposição de testosterona; terapia de reposição de testosterona (TRT). Evitar "TRH", ambíguo com a terapia da menopausa (inferência) | testosterone replacement therapy (TRT) | terapia de sustitución de testosterona |
| Ésteres | cipionato / enantato / propionato / **undecilato** de testosterona | cypionate / enanthate / propionate / undecanoate | cipionato / enantato / propionato / **undecanoato** |
| Combinação de quatro ésteres | combinação de quatro ésteres (não é "enantato") | four-ester blend | combinación de cuatro ésteres |
| Via | via intramuscular (profunda, glútea) | intramuscular (deep gluteal) | vía intramuscular profunda en el glúteo |
| Apresentação | ampola | vial / auto-injector | ampolla / vial |
| Exames citados | hematócrito, PSA, pressão arterial | hematocrit, PSA, blood pressure | hematocrito, PSA, presión arterial |
| Autorização de uso terapêutico | autorização de uso terapêutico | Therapeutic Use Exemption (TUE) | autorización de uso terapéutico (conferir o termo oficial na Espanha antes de publicar) |
| Aplicação (evento) | aplicação | application / injection | aplicación |

Evitar gíria de academia nos três idiomas: ciclo, blast/cruise, TPC/PCT, stack, "bomba", "protocolo de hipertrofia".

## O que não afirmar

| Frase proibida | Por quê | Alternativa segura |
| --- | --- | --- |
| Doses, mg por semana, faixas de bula como referência, intervalos | Conselho de tratamento (issue #77) | "O intervalo e a dose são os da sua prescrição" |
| A frequência sugerida do catálogo como recomendação | É só um ponto de partida editável | "Ajuste a frequência à sua receita" |
| Ciclos, TPC, combinações, inibidor de aromatase, hCG, SERMs | Uso não médico; território clínico | Não incluir |
| "Mais energia, libido, músculo, antienvelhecimento" | Alegação de benefício; vedada pelo CFM em contexto estético [8] | Não incluir |
| "TRAVERSE provou que é seguro para o coração" / "a FDA tirou a advertência" | TRAVERSE usou gel; a bula ganhou advertência de pressão [3] | Não incluir |
| Abdome ou flanco para produto intramuscular; técnica de aplicação; autoaplicação de produto de clínica | As bulas IM citam glúteo [1] [10]; o Aveed só é aplicado em serviço de saúde [11] | "Registre o local usado, conforme o prescritor" |
| "Siga a sugestão de próximo local do app" | Para medicamento só IM o app não sugere local | "Escolha o local onde a aplicação foi feita" |
| Atividade estimada como "seu nível de testosterona" | É desenho do registro, não exame | "Um desenho do seu registro; não serve para mudar dose" (G06) |
| Nandrolona ou outros anabolizantes | Fora do guia | Não incluir |
| Durateston® como "enantato"; nomear o fabricante do Deposteron® | Combinação de quatro ésteres; atribuição não verificada | "Combinação de quatro ésteres"; não nomear |
| Fontes de compra, farmácias, preços, receita "online" | Facilitaria aquisição | Não incluir |
| Uso em mulheres ou adolescentes | Fora do escopo; CFM restringe | Não incluir |

## Perguntas práticas

- **"Meu produto não aparece no catálogo. E agora?"** Crie um medicamento personalizado com o nome, a via e a unidade da sua receita.
- **"Uso a combinação de quatro ésteres. Escolho 'enantato'?"** Não. Ela não é enantato. Registre-a como medicamento personalizado.
- **"A aplicação é feita na clínica, a cada poucos meses. Faz sentido registrar?"** Sim. Registre a data depois da consulta para ter o histórico completo, e anote o que quiser lembrar.
- **"O app não sugere um local para a minha injeção intramuscular. Está certo?"** Sim. Para medicamentos só intramusculares, o mapa só registra o local: sem sugestão, sem destaque do último local e sem rodízio. Marque o local onde a aplicação foi feita, conforme orientação do prescritor.
- **"O gráfico de atividade estimada mostra meu nível de testosterona?"** Não. É um desenho feito a partir do seu registro e de médias publicadas. Exames de sangue são pedidos pelo seu médico.
- **"Compito em esporte com controle antidoping. A receita basta?"** A WADA proíbe a testosterona e seus ésteres. Converse com a sua federação sobre autorização de uso terapêutico.

## Links internos

- `/guides/doctor-report` (G03): exportar o histórico para a consulta.
- `/guides/injection-site-rotation` (G08): mapa corporal; para IM o mapa só registra o local.
- `/guides/medication-reminders` (G09).
- `/guides/dose-units-as-prescribed` (G05): registrar a dose em mg como prescrita.
- `/guides/estimated-activity-explained` (G06): o que o gráfico mostra e o que não mostra.
- `/guides/log-and-report-side-effects` (G07): registrar efeitos e notificar uma suspeita.
- `/guides/on-device-privacy` (G04).
- Páginas legais: `/termos`, `/aviso-medico`.

## Metadados (rascunho)

| locale | title | description |
| --- | --- | --- |
| pt-BR | Diário de TRT: registre a testosterona prescrita | Como registrar no Bymax Bio cada aplicação de testosterona prescrita (produto, dose, data e local) e levar o histórico às consultas de acompanhamento. |
| en | TRT log: record your prescribed testosterone | How to log each prescribed testosterone application in Bymax Bio (product, dose, date and site) and bring the history to your follow-up visits. |
| es | Diario de TRT: registra la testosterona prescrita | Cómo registrar en Bymax Bio cada aplicación de testosterona prescrita (producto, dosis, fecha y zona) y llevar el historial a tus consultas. |

## Referências

1. U.S. Food and Drug Administration. DEPO-TESTOSTERONE (testosterone cypionate) prescribing information (revised September 2025). DailyMed, setid cfbb53d4-b868-4a28-8436-f9112eb01c39. https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=cfbb53d4-b868-4a28-8436-f9112eb01c39 [verificado]
2. U.S. Food and Drug Administration. XYOSTED (testosterone enanthate) prescribing information and Instructions for Use. DailyMed, setid 8a3d204c-be26-49e0-8599-0ac12a272e81. https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=8a3d204c-be26-49e0-8599-0ac12a272e81 [verificado]
3. U.S. Food and Drug Administration. FDA issues class-wide labeling changes for testosterone products. 28 Feb 2025. https://www.fda.gov/drugs/drug-alerts-and-statements/fda-issues-class-wide-labeling-changes-testosterone-products [verificado]
4. Bhasin S, Brito JP, Cunningham GR, et al. Testosterone Therapy in Men With Hypogonadism: An Endocrine Society Clinical Practice Guideline. J Clin Endocrinol Metab. 2018;103(5):1715-1744. doi:10.1210/jc.2018-00229. PMID 29562364. https://europepmc.org/article/MED/29562364 [verificado: resumo]
5. Mulhall JP, Trost LW, Brannigan RE, et al. Evaluation and Management of Testosterone Deficiency: AUA Guideline. J Urol. 2018;200(2):423-432. doi:10.1016/j.juro.2018.03.115. PMID 29601923. https://www.auanet.org/guidelines-and-quality/guidelines/testosterone-deficiency-guideline [verificado; "Reviewed and Validity Confirmed 2024"]
6. European Association of Urology. EAU Guidelines on Sexual and Reproductive Health, 2026 edition – Male hypogonadism. https://uroweb.org/guidelines/sexual-and-reproductive-health/chapter/male-hypogonadism [verificado]
7. Hohl A, Lopes L, Ronsoni MF, et al. Care of Patients with Male Hypogonadism: A Joint Position Statement from the Brazilian Society of Endocrinology and Metabolism (SBEM), the Brazilian Society of Urology (SBU), and the Brazilian Association for Sexual Medicine and Health (ABEMSS). Int Braz J Urol. 2026;52(3):e20250610. doi:10.1590/s1677-5538.ibju.2025.0610. PMID 41678706. https://europepmc.org/article/MED/41678706 [verificado: resumo]
8. Conselho Federal de Medicina. Resolução CFM nº 2.333/2023 (DOU 11/04/2023). https://sistemas.cfm.org.br/normas/arquivos/resolucoes/BR/2023/2333_2023.pdf [verificado]
9. Brasil. Lei nº 9.965, de 27 de abril de 2000. https://www.planalto.gov.br/ccivil_03/leis/l9965.htm [verificado]
10. Bula de referência por locale (ver substituições abaixo).
11. U.S. Food and Drug Administration. AVEED (testosterone undecanoate) prescribing information (boxed warning; REMS). DailyMed, setid f80f025b-17d8-40af-8739-20ce07902045. https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=f80f025b-17d8-40af-8739-20ce07902045 [verificado pelo resumidor; tarja citada literalmente]
12. U.S. Anti-Doping Agency. What's new on the 2026 WADA Prohibited List. https://www.usada.org/spirit-of-sport/2026-wada-prohibited-list/ [verificado; o PDF da WADA foi bloqueado, e a data de vigência no site da WADA é **[não verificado]**]
13. Agência Nacional de Vigilância Sanitária. Resolução RDC nº 970, de 19/03/2025 (atualização do Anexo I da Portaria SVS/MS nº 344/1998, Lista C5). Reprodução em Normas Brasil: https://www.normasbrasil.com.br/norma/resolucao-970-2025_475506.html **[secundário]**; conferir o texto no DOU e a RDC mais recente antes de publicar
14. España. Código Penal (texto consolidado, BOE-A-1995-25444), art. 362 quinquies. https://www.boe.es/buscar/act.php?id=BOE-A-1995-25444 [verificado; usar só na versão es]

**Substituições por locale.**

- pt-BR (ref. 10): Conitec. Relatório de Recomendação Nº 1.101 – Uso da testosterona injetável em homens e em adolescentes do sexo masculino com hipogonadismo hipogonadotrófico orgânico (maio de 2026). https://www.gov.br/conitec/pt-br/midias/relatorios/2026/relatorio-de-recomendacao-no-2-001-uso-da-testosterona-injetavel-homens-e-adolescentes/@@display-file/file [verificado; o slug diz "2-001", a capa diz "1.101"]. Refs. 8, 9 e 13 só em pt-BR.
- es (ref. 10): AEMPS CIMA. Ficha técnica Testex Prolongatum (FT 61865). https://cima.aemps.es/cima/dochtml/ft/61865/FT_61865.html [verificado pelo resumidor]. No lugar da ref. 11: CIMA Reandron (FT 66470), https://cima.aemps.es/cima/dochtml/ft/66470/FT_66470.html [verificado]. A versão es se apoia na CIMA e na EAU 2026 (nenhum documento da SEEN ou da ASESA foi encontrado).
- en (ref. 10): a ref. 1 já cobre.

Não usar: a bula do Deposteron® ("profundamente no músculo glúteo"), **[secundário]**, vista só em trecho de busca. O pico do modelo do cipionato comparado ao AZMIRO: a bula do AZMIRO não foi aberta pela nota de pesquisa. Os dados de uso não médico (Pope 2014; Sagoe 2014) servem só de justificativa interna da moldura "sob prescrição"; os números não entram no texto. A Ley 3/2013 foi em grande parte revogada; se for preciso citar lei antidoping espanhola, é a LO 11/2021, que a nota não abriu.

## Pendências antes de escrever

- **Regra IM** — verificado: mapa livre, sem sugestão de próximo local, sem destaque do último local, sem rodízio (sem filtro de zonas). `log-an-application` fica em texto, sem captura.
- **Termos de uso e seed** — verificado: a lista de marcas dos termos não cita Durateston® e não atribui fabricante; o seed não nomeia fabricante do Deposteron®. O guia não nomeia fabricantes.
- **Atividade estimada** — verificado: cipionato, enantato, propionato e nandrolona têm estimativa (`src/shared/db/seeds/medications.ts`).
- Revisão regulatória brasileira do texto final (CFM 2.333/2023; RDC 96/2008 sobre publicidade de medicamentos, não pesquisada). Conferir a RDC mais recente da Lista C5 no DOU.
- Revisar anualmente as frases datadas: classe de bulas da FDA (2025), EAU (edição anual), Lista Proibida da WADA (anual), posicionamento SBEM/SBU/ABEMSS e incorporação ao SUS (2026).
- Revisão de es por pessoa nativa (Espanha vs América Latina: "ampolla" vs "ampolleta").
