# G08 — Rodízio dos locais de aplicação com o mapa corporal

> **Slug**: `injection-site-rotation` · **Onda**: 2 · **Status**: 📋 Brief pronto · **Títulos**: pt-BR "Rodízio dos locais de aplicação com o mapa corporal" / en "Rotating injection sites with the body map" / es "Rotación de las zonas de inyección con el mapa corporal" · **Depende de**: captura pendente nº 1 (en/es)

## Intenção

A pergunta típica é: "Onde apliquei da última vez, e em que local aplico agora?". O guia mostra como o mapa corporal registra o local, como ler o "Último local" e a sugestão de próximo local, e como ligar ou desligar o rodízio por medicamento (em medicamentos de aplicação subcutânea, inclusive os do catálogo com via SC ou IM; não nos só IM). Ele explica, com a bula, por que trocar de local, e deixa claro o limite: o mapa ajuda a seguir uma instrução que **já está na bula**. Ele não ensina técnica de aplicação, não substitui as instruções de uso do produto e não previne nada por conta própria.

O mapa tem mais zonas do que as bulas de GLP-1 listam. O guia precisa dizer isso com clareza: "use os locais que a bula do seu produto lista; a sugestão é uma conveniência".

## Resposta direta

Ao registrar uma aplicação no Bymax Bio, você marca o local num mapa do corpo com 12 zonas, ou escolhe "Não informar". Nos medicamentos de aplicação subcutânea com rodízio ligado, o app mostra o último local usado e sugere um próximo local, considerando as aplicações de todos os seus medicamentos; nos só intramusculares, você só marca onde aplicou. Escolha sempre entre os locais que a bula do seu produto indica e siga a orientação de quem prescreveu. A sugestão é uma conveniência do app, não uma recomendação clínica.

## O que o app faz (fatos verificados)

Fonte: fatos de produto confirmados no código mobile (brief da tarefa) e `telas.md`.

- **Mapa corporal com 12 zonas e "Não informar".**
  - Frente (`72-application-bodymap-front`): abdome esquerdo, abdome direito, abdome superior, abdome inferior, coxa esquerda e coxa direita.
  - Costas (`73-application-bodymap-back`): braço esquerdo e direito (rotulados "Tríceps"), flanco esquerdo e direito, glúteo esquerdo e direito.
  - Uma aplicação tem um único local.
- **"Último local"** (en "Last site"; es "Último lugar") aparece no mapa ao registrar uma aplicação (só com o rodízio ligado).
- **Sugestão de próximo local**, calculada por um algoritmo de rodízio (só com o rodízio ligado). A sugestão e o "Último local" usam as aplicações de **todos** os medicamentos, não só do atual; aplicações com "Não informar" são ignoradas; o algoritmo dá preferência ao lado oposto (esquerdo/direito) do último local.
- **Rodízio por medicamento**: o interruptor "Habilitar rotação de locais de aplicação" (en "Enable injection site rotation"; es "Habilitar rotación de sitios de inyección") liga e desliga no detalhe do medicamento (`45-medication-detail-2`, recorte). Existe em medicamentos de aplicação subcutânea e nos do catálogo com via SC ou IM; não existe nos só IM.
- **Histórico de locais**: cada aplicação mostra dose e local no detalhe do medicamento (`44-medication-detail-1`).
- **Zonas e via** — regra decidida pelo usuário em 2026-10-07: o mapa **não filtra zonas**. Medicamento SC mantém as 12 zonas, a sugestão de próximo local, o destaque do último local e a opção de rodízio, inclusive para GLP-1 (flanco e glúteo continuam disponíveis); item do catálogo com via SC ou IM (BPC-157, TB-500) também mantém o rodízio; medicamento só IM (testosterona, nandrolona, vitaminas injetáveis) tem o mapa livre para marcar onde a aplicação foi feita, **sem** sugestão de próximo local, **sem** destaque do último local e **sem** a opção de rodízio. O guia **não** pode dizer que o app restringe GLP-1 a abdome/coxa/braço nem IM ao glúteo.
- Registros ficam no aparelho, sem conta e sem backup.

## Estrutura do guia

| Âncora | H2 (pt-BR) | O que cobre | Fatos/refs | Tela |
|---|---|---|---|---|
| `why-rotate` | Por que trocar o local a cada aplicação | É instrução de bula. A ligação com lipodistrofia e amiloidose cutânea. A evidência forte vem da insulina, com essa ressalva | [1] [2] [3] [4] [5] [6] [7] [8] [9] | — |
| `labelled-sites` | Os locais que as bulas listam | Abdome, coxa e parte superior do braço. A parte de trás do braço, na tirzepatida, por outra pessoa. A exposição é semelhante entre os locais rotulados | [1] [2] [3] [11] [12] | — |
| `body-map` | O mapa corporal do app | 12 zonas e "Não informar". O mapa tem zonas a mais (flanco, glúteo) que as bulas de GLP-1 não citam | app | `72-application-bodymap-front`, `73-application-bodymap-back` |
| `log-the-site` | Registrar o local numa aplicação | Do formulário ao mapa; um local por aplicação. "Último local". "Não informar" quando não quiser registrar | app | `71-application-form-1`, `72-application-bodymap-front` |
| `suggested-next-site` | A sugestão de próximo local | O que é e o que não é. Usa as aplicações de todos os medicamentos, ignora "Não informar" e prefere o lado oposto. Escolha entre os locais da sua bula | app; [1] | `72-application-bodymap-front` (🔧 se a sugestão mudar) |
| `rotation-setting` | Ligar ou desligar o rodízio por medicamento | Interruptor no detalhe do medicamento | app | `45-medication-detail-2` (recorte) |
| `site-history` | Ver onde você aplicou | Histórico por aplicação, com dose e local | app; [10] | `44-medication-detail-1` |
| `intramuscular` | Medicamentos intramusculares | Para medicamentos só IM, o mapa só registra o local: sem sugestão, sem "Último local" e sem interruptor de rodízio. Registre o local onde a aplicação foi feita, conforme o prescritor. Sem técnica IM | app | — (texto, regra 7) |
| `site-reactions` | Reação no local da aplicação | Anotar como efeito personalizado, com o local. Link para o G07 | — | — |
| `disposal` | Descarte de agulhas e canetas | Só um ponteiro para as regras locais | [13] [14] | — |
| `questions` | Perguntas práticas | Ver abaixo | — | — |

## Fatos-chave com fonte

- **Trocar o local é instrução de bula.**
  - O Guia de Medicação do Ozempic, do Wegovy e do Saxenda diz "Change (rotate) your injection site with each injection".
  - O Mounjaro e o Zepbound dizem "Rotate injection sites with each dose", e as instruções de uso ligam o rodízio à redução de "lipodystrophy… and localized cutaneous amyloidosis" [1].
  - O Saxenda pede rodízio "within the same region" [3].
  - A ficha europeia em espanhol diz "Las zonas de inyección se deben rotar con cada dosis" [11].
- **Locais rotulados.** As bulas de GLP-1 listam abdome, coxa e parte superior do braço [1] [2] [12]. Na tirzepatida, a parte de trás do braço deve ser aplicada por outra pessoa ("another person should inject") [1] [11].
- **Entre os locais rotulados, o efeito não muda.** A bula do Ozempic diz "Similar exposure is achieved with subcutaneous administration… in the abdomen, thigh, or upper arm", e a do Mounjaro diz o mesmo [2]. Na liraglutida, a AUC na coxa foi 22% menor, e mesmo assim as exposições foram "considered comparable" [15]. O mapa serve para cuidar da pele, não para "escolher o local que funciona melhor".
- **A evidência de lipo-hipertrofia é forte, mas vem da insulina.**
  - O consenso FITTER (183 especialistas, 54 países) diz que ela "distorts insulin absorption" e que "correct site rotation will help prevent them" [4]. A atualização FITTER Forward é de 2025 [5].
  - Em 430 usuários de insulina, 64,4% tinham lipo-hipertrofia, contra 5% entre os que faziam o rodízio corretamente [6]. O desenho é transversal, então não prova causa.
  - Uma meta-análise de 2026 aponta o rodízio incorreto como o fator modificável mais forte (pOR 8,85) [7].
  - A evidência de que **intervenções educativas** melhoram desfechos se resume a 3 ECRs de certeza baixa [8].
  - Nenhum estudo mediu lipo-hipertrofia em usuários de GLP-1.
- **Anotar o local é pedido de fabricante.** As instruções de uso do Xyosted trazem a figura "Record the abdomen injection site" [10]. É a melhor justificativa citável para o recurso. O guia usa a frase só como exemplo de que um fabricante pede o registro, sem falar de testosterona.
- **Flanco e glúteo não aparecem nas bulas de GLP-1 consultadas.** O glúteo aparece em material de insulina e nas bulas de testosterona intramuscular. Daí a instrução: "escolha entre os locais que a bula do seu produto lista".
- **Descarte é regra local.** Use coletor de perfurocortantes [13] ou "recipiente rígido à prova de perfuração" [9]. Na Espanha, nada de agulhas no ponto SIGRE [14].

## Terminologia pt-BR / en / es

| Conceito | pt-BR | en | es |
|---|---|---|---|
| Rodízio (prosa) | rodízio dos locais de aplicação (evitar "rode", que é pt-PT) | rotate injection sites | rotar las zonas de inyección / rotación |
| Rodízio (string do app) | "Habilitar rotação de locais de aplicação" (citar como está na tela) | "Enable injection site rotation" | "Habilitar rotación de sitios de inyección" |
| Local | local de aplicação | injection site | zona / lugar de inyección |
| Abdome / coxa / braço | abdome / coxa / parte superior do braço | abdomen / thigh / upper arm | abdomen / muslo / parte superior del brazo |
| Parte de trás do braço | parte de trás do braço (tríceps, no mapa) | back of the upper arm | parte posterior de la parte superior del brazo |
| Flanco / glúteo | Flanco / Glúteo (strings do app) | Flank / Glute | Flanco / Glúteo |
| Braço (string do mapa) | Tríceps | Triceps | Tríceps |
| Último local (string do app) | Último local | Last site | Último lugar |
| Lipo-hipertrofia | lipo-hipertrofia (a SBD escreve "lipohipertrofia"; escolher uma grafia) | lipohypertrophy | lipohipertrofia |
| Lipodistrofia (termo amplo) | lipodistrofia | lipodystrophy | lipodistrofia |
| Coletor | coletor de perfurocortantes / recipiente rígido | sharps disposal container | contenedor de objetos punzantes |
| "Não informar" | Não informar | Skip site | No informar |

## O que não afirmar

| Frase proibida | Por quê | Alternativa segura |
|---|---|---|
| "O app previne lipo-hipertrofia" | A evidência é de insulina e de associação; nenhum estudo com o app | "As bulas pedem troca de local; o histórico ajuda a seguir isso" |
| Esquemas de quadrantes, distâncias em cm, "a 1 cm do último ponto" | O texto completo do FITTER não foi lido | Remeter à bula e ao profissional |
| "Flanco e glúteo são opções para GLP-1" | Não estão nas bulas de GLP-1 consultadas | "Use os locais que a bula do seu produto lista" |
| Técnica intramuscular (marcos anatômicos, agulha, volume) | Fora do escopo da issue #77 | Não incluir |
| "Aplicar na coxa ou no braço muda o efeito" | As bulas falam em exposição semelhante entre os locais rotulados | "As bulas descrevem exposição semelhante entre abdome, coxa e braço" |
| "A sugestão do app é a recomendação para você" | É um algoritmo de conveniência | "Uma conveniência do app; siga a bula e o prescritor" |
| "Você pode aplicar sozinho na parte de trás do braço" | A bula da tirzepatida pede outra pessoa | "Siga as instruções de uso do seu produto" |
| "O app só deixa marcar os locais da bula" / "o app restringe IM ao glúteo" | O mapa não filtra zonas (decisão de produto) | "O mapa mostra todas as regiões; escolha o local que a bula do seu produto ou o prescritor indicar" |
| "Registre os três locais da dose de 7,2 mg" | Cada aplicação tem um único local | "Marque um local e anote os outros na nota" (decisão de 2026-10-07) |
| "Descarte na farmácia" (Espanha) | O ponto SIGRE não aceita agulhas | "Siga as regras locais de descarte" |

## Perguntas práticas

1. **O app sugeriu o glúteo (ou o flanco), mas a bula do meu medicamento não fala nisso. O que faço?** Escolha um local que a bula lista, por exemplo abdome, coxa ou braço nos GLP-1 injetáveis. A sugestão é só uma conveniência. O mapa não filtra zonas por produto: quem escolhe o local é você, seguindo a bula e o prescritor.
2. **Não quero registrar onde apliquei. Tem problema?** Não. Use "Não informar". O histórico fica sem local nessa aplicação, e a sugestão do app ignora essa aplicação e se baseia nas anteriores que têm local.
3. **Uso dois medicamentos injetáveis. O rodízio é separado?** Só o interruptor: o rodízio liga e desliga por medicamento. O "Último local" e a sugestão consideram as aplicações de todos os seus medicamentos, então a pele que você acabou de usar com um produto conta para o outro.
4. **Apareceu vermelhidão no local. Onde anoto?** Registre como efeito personalizado e anote o local na nota. Ver o guia de efeitos colaterais. Em reação grave, procure atendimento.
5. **Trocar de local muda a ação do remédio?** Entre os locais que a bula lista, as bulas descrevem exposição semelhante. O rodízio é sobre a pele.
6. **Meu medicamento é intramuscular. O mapa serve?** Sim, para marcar onde a aplicação foi feita, conforme orientação do prescritor. Para medicamentos só IM o app não sugere o próximo local, não destaca o último e não oferece rodízio (o rodízio por lipo-hipertrofia é conceito de aplicação subcutânea).

## Links internos

- `/guides/glp-1-tracking`: o registro da aplicação, do qual o local faz parte.
- `/guides/peptide-tracking`: peptídeos sem bula, onde não há local rotulado. Ver a ressalva da insulina.
- `/guides/log-and-report-side-effects`: reação no local da aplicação.
- `/guides/doctor-report`: o histórico de locais na exportação (coluna "Local" no PDF e `site` no CSV).
- `/guides/testosterone-trt-log`: medicamentos intramusculares. Linkar só depois da publicação do G12.

## Metadados (rascunho)

| Locale | Title (≤60) | Description (≤160) |
|---|---|---|
| pt-BR | Rodízio dos locais de aplicação com o mapa corporal | Nas aplicações subcutâneas, registre o local, veja o último e use a sugestão do mapa, sempre entre os locais que a bula do seu produto lista. |
| en | Rotating injection sites with the body map | For subcutaneous injections, log the site, see your last one and use the body map's suggestion, always within the sites your label lists. |
| es | Rotación de las zonas de inyección con el mapa corporal | En inyecciones subcutáneas, registra la zona, consulta la última y usa la sugerencia del mapa, siempre entre las zonas de tu prospecto. |

## Referências

1. U.S. Food and Drug Administration. MOUNJARO (tirzepatide) prescribing information and Instructions for Use. DailyMed, setid 0818426a-53eb-4db7-9609-bbae1e7a3964. https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=0818426a-53eb-4db7-9609-bbae1e7a3964 [verificado via openFDA; ver conflito de setid em Pendências]
2. U.S. Food and Drug Administration. OZEMPIC (semaglutide) prescribing information. DailyMed, setid adec4fd2-6858-4c99-91d4-531f5f2a2d79. https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=adec4fd2-6858-4c99-91d4-531f5f2a2d79 [verificado]
3. U.S. Food and Drug Administration. SAXENDA (liraglutide) prescribing information. DailyMed, setid 3946d389-0926-4f77-a708-0acb8153b143. https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=3946d389-0926-4f77-a708-0acb8153b143 [verificado]
4. Frid AH, Kreugel G, Grassi G, et al. New Insulin Delivery Recommendations. Mayo Clin Proc. 2016;91(9):1231-1255. doi:10.1016/j.mayocp.2016.06.010. PMID 27594187. https://pubmed.ncbi.nlm.nih.gov/27594187/ [verificado: resumo; trata de insulina]
5. Klonoff DC, Berard L, Franco DR, Gentile S, et al. Advance Insulin Injection Technique and Education With FITTER Forward Expert Recommendations. Mayo Clin Proc. 2025;100(4):682-699. doi:10.1016/j.mayocp.2025.01.004. PMID 40180487. https://pubmed.ncbi.nlm.nih.gov/40180487/ [verificado: resumo]
6. Blanco M, Hernández MT, Strauss KW, Amaya M. Prevalence and risk factors of lipohypertrophy in insulin-injecting patients with diabetes. Diabetes Metab. 2013;39(5):445-453. doi:10.1016/j.diabet.2013.05.006. PMID 23886784. https://pubmed.ncbi.nlm.nih.gov/23886784/ [verificado: resumo]
7. Mader JK, Fornengo R, Hassoun A, et al. Risk factors for Lipohypertrophy in People With Insulin-Treated Diabetes: A Systematic Meta-Analysis. J Diabetes Sci Technol. 2026;20(4):1342-1352. doi:10.1177/19322968251325569. PMID 40109173. https://pubmed.ncbi.nlm.nih.gov/40109173/ [verificado: resumo]
8. Ichikawa M, et al. Efficacy of education on injection technique for patients diagnosed with diabetes with lipohypertrophy: systematic review and meta-analysis. BMJ Open. 2022;12(3):e055529. doi:10.1136/bmjopen-2021-055529. PMID 35256444. https://pubmed.ncbi.nlm.nih.gov/35256444/ [verificado: resumo]
9. Sociedade Brasileira de Diabetes. Técnicas de aplicação de insulina (Diretriz SBD). doi:10.29327/557753.2022-4. https://diretriz.diabetes.org.br/tecnicas-de-aplicacao-de-insulina/ [verificado]
10. U.S. Food and Drug Administration. XYOSTED (testosterone enanthate) prescribing information and Instructions for Use. DailyMed, setid 8a3d204c-be26-49e0-8599-0ac12a272e81. https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=8a3d204c-be26-49e0-8599-0ac12a272e81 [verificado]
11. European Medicines Agency. Mounjaro: EPAR – información del producto. https://www.ema.europa.eu/es/documents/product-information/mounjaro-epar-product-information_es.pdf [verificado]
12. Novo Nordisk Brasil. Ozempic® – Bula Profissional de Saúde (aprovada pela Anvisa em 17/04/2026). https://www.novonordisk.com.br/content/dam/nncorp/br/pt/pdfs/bulas/hcp/Ozempic_3mL_1mg_Bula_Profissional.pdf [verificado]
13. U.S. Food and Drug Administration. Best Way to Get Rid of Used Needles and Other Sharps. https://www.fda.gov/medical-devices/safely-using-sharps-needles-and-syringes-home-work-and-travel/best-way-get-rid-used-needles-and-other-sharps [verificado]
14. SIGRE. Preguntas frecuentes. http://sigre.es/preguntas-frecuentes/ [verificado]
15. U.S. Food and Drug Administration. VICTOZA (liraglutide) prescribing information. DailyMed, setid 5a9ef4ea-c76a-4d34-a604-27c5b505f5a4. https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=5a9ef4ea-c76a-4d34-a604-27c5b505f5a4 [verificado]

**Substituições por locale.**
- pt-BR: a ref. 12 (bula BR do Ozempic: "deve ser injetado por via subcutânea no abdome, na coxa ou na parte superior do braço") vem primeiro. Descarte: a ref. 9 (SBD). Não citar o Caderno de Atenção Básica nº 36 para técnica, porque ele aceita reutilizar agulha "por até oito aplicações".
- en: refs. 1 a 3 e 13.
- es: a ref. 11 substitui a ref. 1 na frase de rodízio. Descarte: a ref. 14. O artigo da Revista "Diabetes" nº 93 pode ser citado por autores e título, nunca como "diretriz da SED" (a atribuição à SED não foi verificada).

**Não usar:** a recomendação de agulha 4 mm/32G do FITTER Forward, que veio só de press release do fabricante e trata de escolha clínica. Também não usar a afirmação de que o SIGRE aceita canetas tampadas [não verificado; contradiz a página oficial], nem esquemas de quadrantes ou distâncias [não verificado].

## Pendências antes de escrever

1. **Regra IM** — verificado: medicamentos só IM ficam com o mapa livre, sem sugestão, sem "Último local" e sem interruptor de rodízio; itens do catálogo com via SC ou IM mantêm o rodízio; sem filtro de zonas. A regra fica em texto, sem captura (regra 7 de `telas.md`: só Tirzepatida). `72` e `73` (SC) não mudam.
2. **Algoritmo de sugestão** — verificado: usa as aplicações de todos os medicamentos; ignora "Não informar"; dá bônus ao lado oposto (esquerdo/direito) do último local.
3. **Vários locais por aplicação** — verificado: um local por aplicação. Pela decisão de 2026-10-07 (plano, "Decisões"), o guia orienta marcar um local e anotar os outros na nota, citando a bula BR do Wegovy ("três doses de 2,4 mg… pelo menos a 5 cm de distância uma da outra").
4. **Local na exportação** — verificado: coluna "Local" no PDF e `site` no CSV.
5. **Setid do Mounjaro.** A ref. 1 usa `0818426a…` (IFU, via openFDA), e o G06 usa `d2d7da5d…`. Escolher a bula atual do fabricante e alinhar os três briefs.
6. **Bulas brasileiras** de Mounjaro, Victoza e Saxenda não foram abertas, porque o Bulário bloqueou o acesso automático. Não usar "rodízio" como redação de bula em pt-BR sem conferir.
7. **Strings en/es** — verificado (ver terminologia): "Last site"/"Último lugar", "Skip site"/"No informar", "Enable injection site rotation"/"Habilitar rotación de sitios de inyección"; zonas Abdomen/Thigh/Triceps/Flank/Glute e Abdomen/Muslo/Tríceps/Flanco/Glúteo. Falta a captura pendente nº 1.
8. **Marcas.** Princípio ativo primeiro. Ozempic®, Wegovy®, Saxenda® e Victoza® são marcas da Novo Nordisk A/S; Mounjaro® e Zepbound® são da Eli Lilly and Company; Xyosted® é de terceiro. Incluir o rodapé "A Bymax Bio não tem vínculo com essas empresas nem é endossada por elas".
