# G01 — Diário de GLP-1: aplicações, peso e sintomas

> **Slug**: `glp-1-tracking` · **Onda**: 1 · **Status**: 📋 Brief pronto · **Títulos**: pt-BR "Diário de GLP-1: aplicações, peso e sintomas" / en "GLP-1 diary: injections, weight and symptoms" / es "Diario de GLP-1: aplicaciones, peso y síntomas" · **Depende de**: capturas en/es (telas.md, pendente #1); a seção `#estimated-activity` vai ao ar na onda 1, e o link para G06 `estimated-activity-explained` só entra depois que ele for publicado (convenção 11)

## Intenção

**Pergunta do leitor:** "Estou num tratamento com GLP-1 que meu médico prescreveu. Como mantenho um histórico organizado de aplicações, peso e sintomas para levar ao acompanhamento?"

**Para quem:** quem já usa um GLP-1 (injetável semanal, injetável diário ou comprimido) sob orientação profissional e quer um registro datado. Não é para quem está decidindo se começa um tratamento.

**O que distingue este guia:** é o guia-âncora do pilar GLP-1. Cobre o fluxo completo do diário (aplicação, local, histórico, lembretes, peso, sintomas, nutrição) e entrega o leitor aos guias específicos: relatório (G03), privacidade (G04), unidades (G05), atividade estimada (G06). Não repete o passo a passo da exportação (G03) nem o explicador do modelo (G06). Não é página por marca: os nomes comerciais aparecem só para explicar o que o catálogo reconhece.

## Resposta direta

Um diário de GLP-1 é um histórico datado do que você aplicou, onde aplicou, quanto pesou e como se sentiu. No Bymax Bio você registra cada aplicação com a dose que o seu médico prescreveu (o app nunca preenche a dose), marca o local no mapa do corpo e acompanha peso, medidas, sintomas e o registro diário de líquidos, calorias e proteína, tudo guardado no próprio aparelho. O app organiza o que você informa; decisões sobre dose, horário e continuidade do tratamento continuam sendo suas e do seu profissional de saúde.

## O que o app faz (fatos verificados)

- Não tem conta nem login. Os registros ficam no aparelho (SQLite + MMKV), sem sincronização em nuvem e sem importação ou restauração.
- Catálogo com 26 entradas em 6 classes. GLP-1 no catálogo: semaglutida (Ozempic®, Wegovy®, Rybelsus®), tirzepatida (Mounjaro®, Zepbound®), retatrutida, liraglutida (Saxenda®, Victoza®) e orforglipron; retatrutida e orforglipron não mostram marca. A dulaglutida **não** está no catálogo; quem a usa cria um medicamento personalizado.
- Medicamento personalizado: nome, classe (inclui "outro"), via (sc/im/oral/transdérmica/outra), unidade (mg/mcg/UI/mL), frequência (diária, duas vezes por semana, semanal, quinzenal, mensal, personalizada), interruptor de rodízio (só em medicamentos de aplicação subcutânea) e notas.
- O medicamento não guarda dose. No registro da aplicação a dose nunca vem preenchida (campo "Dose prescrita pelo seu médico"); "Usar última dose" copia valor e unidade da aplicação anterior. Num item do catálogo, classe, via e unidade vêm do catálogo e ficam bloqueadas; a frequência é editável.
- Registro da aplicação: medicamento; data (Hoje / Ontem / Outro; até 365 dias para trás e 7 dias para frente; pede confirmação acima de 30 dias para trás ou mais de 1 dia para frente); dose (maior que 0, até 10.000); local no mapa do corpo (12 zonas, com "Não informar"; um local por aplicação); "Lote (opcional)", até 40 caracteres; nota de até 500 caracteres. Dá para editar e excluir depois.
- Efeitos colaterais: 15 do catálogo mais personalizados, intensidade de 1 a 5, vínculo opcional com um medicamento e com a aplicação mais recente registrada — de qualquer medicamento, não necessariamente o escolhido.
- Peso em kg ou lb; medidas de cintura, quadril, peito e braço em cm ou in.
- Nutrição: uma linha por dia com hidratação (ml), calorias (kcal), proteína (g) e nota. Botões +250/+500/+1000 ml somam ao total do dia (são incrementos, não meta). Gráfico de 7 dias. Não há refeições, fibras, metas nem lembrete para beber água.
- Lembretes: por medicamento (liga/desliga e horário, padrão 08:00), interruptor geral e check-in semanal de peso e medidas (segunda-feira). Só notificações locais; não há opção de adiar.
- Exportação em PDF ou ZIP de CSVs, com as seções aplicações, peso, medidas, efeitos e nutrição; atividade estimada, ciclo e bem-estar são seções opcionais, desmarcadas por padrão e visíveis só com o recurso correspondente ligado. Detalhes no G03.
- Atividade estimada: desligada por padrão (Ajustes › Ferramentas, com aviso), exige pelo menos 3 aplicações, vale só para entradas do catálogo SC/IM; medidor Alta/Média/Baixa; nunca mostra o próximo vale.
- Telemetria (PostHog para uso, Sentry para falhas) vem ligada, com interruptores para desligar; identificador pseudônimo (hash SHA-256); os eventos de uso não levam nomes de medicamentos nem valores de saúde, e os relatórios de erro passam por um filtro de palavras-chave, ainda não conferido no tráfego de produção. Hoje o app é gratuito (período de lançamento, situação em outubro de 2026); quando os planos pagos forem ativados, quem já instalou continua com acesso gratuito naquele aparelho (sem conta, reinstalar o app ou trocar de aparelho não preserva esse acesso) e novos usuários pagam (convenção 13 do plano).

## Estrutura do guia

Setas "→ Gxx" para guias ainda não publicados só viram link depois que o guia de destino for publicado (convenção 11 do plano).

| Âncora | H2 (pt-BR) | O que cobre | Fatos/refs | Tela |
|---|---|---|---|---|
| `what-the-diary-records` | O que o diário de GLP-1 registra | Resposta curta: aplicação, local, peso, sintomas, nutrição; o app registra, não prescreve | fatos do app | `10-home-1` (recorte: próxima aplicação + resumo) |
| `catalog-or-custom` | Seu medicamento no catálogo ou como personalizado | Princípios ativos do catálogo; marcas só como contexto, com rodapé; dulaglutida e outros via personalizado | [3] [4] [22] (marcas) | — (texto) |
| `log-an-application` | Como registrar uma aplicação | Passo a passo: botão +, medicamento, data, dose da receita, "Usar última dose", nota, lote (opcional), Registrar; limites de data; o lote ajuda a cruzar com alertas oficiais, mas não autentica a caneta | fatos do app; [5] (lote) | `71-application-form-1`, `74-application-form-end` |
| `injection-site` | O local de aplicação no mapa do corpo | Marcar o local, "Não informar"; as bulas listam abdome, coxa e parte superior do braço e pedem troca de local; siga a bula do seu produto → G08 | [1] [2] [6] [9] | `72-application-bodymap-front` |
| `history` | Seu histórico de aplicações | Detalhe do medicamento com dose e local por aplicação; editar e excluir; pausas e retomadas aparecem no histórico | [10] | `44-medication-detail-1` |
| `reminders` | Lembretes para o esquema que você já tem | Lembrete por medicamento, horário padrão editável, interruptor geral, check-in de segunda; dependem de permissão e ajustes do aparelho → G09 | [15] [16] [17] [18] | — (ver G09) |
| `weight-and-measurements` | Peso e medidas | Registrar peso e medidas; gráfico 30d/90d/180d/Tudo; tom neutro, sem leitura moral do número → G10 | [11] [12] | `20-metrics-weight` |
| `side-effects` | Sintomas e efeitos colaterais | Registrar com data e intensidade 1–5, vincular à aplicação mais recente (de qualquer medicamento); efeitos GI predominam e se concentram no escalonamento; a escala é pessoal; registrar não é notificar → G07 | [1] [7] [8] [13] | `76-effect-log` |
| `nutrition-and-hydration` | Hidratação, calorias e proteína: o registro diário | O que os quatro campos registram; o app não dá metas; as bulas pedem evitar perda de líquidos e relatar náusea, vômito ou diarreia persistentes; sociedades recomendam nutricionista e citam o registro como apoio | [1] [19] [20] [11]; substituição por locale | `23-metrics-nutrition` |
| `estimated-activity` | Atividade estimada: um desenho, não uma medição | 2–3 parágrafos (ver abaixo) → link G06 | [3] [21] | `31-progress-2` (recorte do medidor) |
| `take-it-to-your-appointment` | Levar o histórico à consulta | Exportar PDF ou CSV, escolher período e seções; a decisão de compartilhar é sua → G03 | [13] | `37-export-1` |
| `privacy` | Onde ficam os seus registros | Sem conta, no aparelho, sem backup; telemetria pseudônima desligável → G04 | fatos do app | — |
| `questions` | Perguntas práticas | FAQ visível (abaixo) | — | — |

**Seção `#nutrition-and-hydration` (rascunho de conteúdo).** Abrir com a resposta à pergunta típica: o app não diz quanto beber nem quanta proteína comer. Explicar os quatro campos com os rótulos da interface (Hidratação / Calorias / Proteína / Observação) e, na prosa, chamar o valor de "ingestão de líquidos registrada", porque "Hidratação" no app é o volume que você anotou, não o seu estado de hidratação. Citar a frase das bulas ("It is important for you to drink fluids to help reduce your chance of dehydration") e a orientação de relatar náusea, vômito ou diarreia persistentes ao profissional [1]. Dizer que sociedades profissionais tratam nutrição, líquidos e preservação muscular como parte do cuidado e recomendam acompanhamento com nutricionista, citando o registro alimentar como apoio [19] [20] (pt-BR: Valerio 2025; es: GIRO 2.0). Fechar com o que o export faz: CSV com uma linha por dia; PDF com três médias calculadas só sobre os dias com registro, sem as notas. Linkar G03 e G07.

**Seção `#estimated-activity` (2–3 parágrafos).** (1) O que é: um recurso opcional, desligado por padrão em Ajustes › Ferramentas, que desenha uma curva relativa a partir das aplicações que você registrou e de médias publicadas; só aparece com pelo menos 3 aplicações e só para itens do catálogo aplicados por via subcutânea ou intramuscular (não vale para personalizados nem para o orforglipron, que é oral). (2) O que o medidor Alta/Média/Baixa significa: posição em relação ao pico do seu próprio padrão registrado; não mede nada no sangue, não é comparável entre medicamentos e não considera peso, rim ou local [3]. (3) O que ele não faz: não indica horário nem dose (o app, por desenho, nunca mostra o próximo vale); decisões sobre dose e horário são do seu médico. Link: "Entenda o recurso em detalhe" → `estimated-activity-explained`. Não usar "nível", "concentração" nem "vale".

## Fatos-chave com fonte

- As bulas de semaglutida e tirzepatida indicam aplicação uma vez por semana; a liraglutida é uma vez ao dia — [1] [2] [22]
- As bulas listam abdome, coxa e parte superior do braço como locais subcutâneos; a do Wegovy diz "Rotate injection sites with each dose" — [1]; bula brasileira do Ozempic: "deve ser injetado por via subcutânea no abdome, na coxa ou na parte superior do braço" — [6]
- Nas bulas da tirzepatida, a parte de trás do braço deve ser aplicada por outra pessoa ("another person should inject in the back of the upper arm") — [2]
- O consenso FITTER liga a lipo-hipertrofia à falta de rodízio, mas a evidência é de insulina; nenhum estudo mediu isso em usuários de GLP-1 — [9]
- STEP 1: náusea e diarreia foram os eventos adversos mais comuns, "typically transient and mild-to-moderate" — [7]; SURMOUNT-1: eventos GI "primarily during dose escalation" — [8]
- Tabela da bula americana do Wegovy: náusea 44% vs 16% no placebo, diarreia 30% vs 16%, vômito 24% vs 6%, constipação 24% vs 11%, dor abdominal 20% vs 10% — [1]
- Reações no local da injeção: 6–8% com Zepbound vs 2% no placebo — [2]
- As fichas técnicas europeias pedem que "the name and the batch number of the administered product should be clearly recorded" — [5]
- Coorte americana (125.474 adultos): descontinuação em um ano de 64,8% sem diabetes tipo 2 e 46,5% com; reinício em um ano de 36,3% e 47,3% (dados dos EUA; usar só para dizer que o histórico pode ter pausas e retomadas) — [10]
- Automonitoramento digital mais frequente se associou a perda de peso em 74% das ocorrências (programas comportamentais, não GLP-1; associação, não causa) — [11]
- Pesagem regular não se associou a depressão ou ansiedade em 17 estudos — [12]
- Devolver medidas relatadas pelo paciente "probably produces moderate improvements in communication" (Cochrane, 116 ECRs; não específico de GLP-1) — [13]
- A OMS recomenda condicionalmente os GLP-1 "for the long-term treatment of obesity" — [14] (usar só para enquadrar o tratamento como cuidado supervisionado)
- Lembretes por SMS: OR 2,11 sobre adesão, 1,68 após ajuste por viés de publicação, medidas autorrelatadas — [15]
- Android 13+: notificações desligadas até o usuário conceder a permissão — [16]; o app não pede permissão de alarme exato, então a regra do Android 14 sobre alarmes exatos [17] não se aplica (não citar no guia); iOS: o usuário pode mudar a autorização a qualquer momento — [18]
- Bulas: "Advise patients to take precautions to avoid fluid depletion" e "promptly report… persistent (or extended) nausea, vomiting, and diarrhea"; nenhuma dá meta em ml — [1]
- O Advisory conjunto de 2025 cita "dietary tracking" e plataformas digitais como apoio e recomenda nutricionista — [19]; o consenso Delphi de 2026 pede monitorar "adequate hydration… during the dose titration phase" — [20]
- Semaglutida: concentração máxima "1 to 3 days post dose" (para dizer que o modelo de atividade estimada é coerente com a bula, sem transformar isso em horário) — [3]
- Software com indicação de cálculo de dose é dispositivo médico (ANVISA, Q66) — [21] (contexto do porquê o recurso não indica dose)

## Terminologia pt-BR / en / es

| Conceito | pt-BR | en | es |
|---|---|---|---|
| Evento de aplicação | aplicação ("dose" = quantidade) | injection / dose taken | aplicación |
| Local | local de aplicação | injection site | zona / lugar de inyección |
| Rodízio | rodízio dos locais de aplicação (evitar "rode", pt-PT) | rotate injection sites | rotar las zonas de inyección |
| Abdome / coxa / braço | abdome / coxa / parte superior do braço | abdomen / thigh / upper arm | abdomen / muslo / parte superior del brazo |
| Caneta | caneta | pen / prefilled pen | pluma (pluma precargada) |
| Efeitos colaterais | efeitos colaterais (regulatório: reações adversas) | side effects | efectos adversos (escolher um e manter) |
| Escalonamento | escalonamento de dose | dose escalation | aumento progresivo de la dosis |
| Número do lote | número do lote | lot / batch number | número de lote |
| Bula | bula | label / patient leaflet | prospecto |
| Hidratação (interface) / prosa | Hidratação / ingestão de líquidos registrada | Hydration / fluid intake you logged | Hidratación / ingesta de líquidos registrada |
| Nutricionista | nutricionista (não "nutrólogo") | registered dietitian | dietista-nutricionista |
| Atividade estimada | Atividade estimada; Alta / Média / Baixa; próximo pico | Estimated activity; High / Medium / Low; next peak | Actividad estimada; Alta / Media / Baja; próximo pico |

Evitar "canetas emagrecedoras" (gíria de imprensa que embute promessa de eficácia).

## O que não afirmar

| Frase proibida | Por quê | Alternativa segura |
|---|---|---|
| Qualquer dose, escalonamento, dose esquecida ou troca de dia ("se esquecer, aplique em até…") | Regras divergem por região (EUA ≥48 h vs BR ≥72 h na bula do Ozempic) e são prescrição | "Siga a bula do seu produto e o seu profissional de saúde" |
| "O app ajuda você a emagrecer / melhora a adesão / torna o tratamento mais seguro" | Só há associação em programas comportamentais; nenhum estudo de app de diário GLP-1 | "Um histórico datado facilita a conversa com o profissional" |
| "Veja seu nível de remédio no sangue", "saiba quando o efeito cai", "próximo vale" | A atividade estimada é modelo relativo, desligado por padrão; o app não mostra vale por desenho | "Estimativa relativa a partir do seu registro; não é medição" |
| "É normal", "passa em X dias", remédios para náusea | Triagem; as bulas trazem advertências que não cabem em paráfrase | "Leia a bula; em sintomas graves, procure atendimento" |
| "Registrar o lote confirma que a caneta é original" | Falsificações já usaram lotes autênticos | "O lote ajuda a comparar com alertas oficiais e a falar com o farmacêutico" |
| Esquema de rodízio (quadrantes, distâncias); "o app previne lipo-hipertrofia" | FITTER completo não lido; evidência de insulina | "As bulas pedem trocar o local; o histórico ajuda a seguir isso" |
| "Rastreador de Ozempic", "parceiro da Novo Nordisk/Lilly" | Marca de terceiros; sem vínculo | Princípio ativo primeiro, marca com ® e rodapé de marcas |
| Metas de água, proteína, calorias ou fibra; "2 L por dia"; "1,2–1,6 g/kg" | Orientação clínica com exceções (insuficiência cardíaca, doença renal) | "Metas são definidas com seu médico ou nutricionista" |
| "O app evita desidratação / perda muscular / cálculo biliar" | Sem evidência; o app só registra | "O registro ajuda a descrever o que aconteceu" |
| "Registre suas refeições / fibras", "lembrete para beber água" | Recursos inexistentes | Descrever só os quatro campos |
| "Faça backup", "recupere seus dados ao trocar de celular" | Backup desativado; sem restauração | "Os registros ficam guardados neste aparelho, sem backup nem nuvem" (→ G04) |
| "Lembretes garantidos", "adiar lembrete" | Dependem do sistema; o app não tem opção de adiar | "Dependem das permissões e ajustes do aparelho" |
| Semaglutida ou tirzepatida manipuladas como alternativa | A FDA diz que não são revisadas | Não mencionar |
| Status regulatório da retatrutida ou do orforglipron | Os relatórios não trazem fonte sobre eles | Citar só como entradas do catálogo |

## Perguntas práticas

- **O app me diz qual dose aplicar ou o que fazer se eu esquecer uma aplicação?** Não. A dose é sempre digitada por você a partir da receita, e o app não dá orientação sobre esquecimento, atraso ou troca de dia. Isso está na bula do seu produto e com o seu profissional.
- **Meu medicamento não aparece no catálogo. Consigo registrar?** Sim, como medicamento personalizado (nome, classe, via, unidade, frequência). A atividade estimada não se aplica a itens personalizados.
- **Esqueci de registrar a aplicação de ontem. Posso lançar depois?** Sim: escolha "Ontem" ou "Outro" (até 365 dias para trás). Datas com mais de 30 dias pedem confirmação. Também dá para editar ou excluir um registro.
- **O app avisa se eu estiver bebendo pouca água ou comendo pouca proteína?** Não. Ele soma o que você anota e mostra a semana; metas e interpretação ficam com o seu médico ou nutricionista.
- **Preciso de conta ou internet para usar o diário?** Não há conta, e os registros ficam no aparelho. Veja o que isso implica (inclusive a ausência de backup) no guia de privacidade.
- **Uso dois medicamentos. Os registros se misturam?** Cada aplicação é ligada a um medicamento, e cada medicamento tem histórico e lembrete próprios. Para vários produtos, veja o guia de peptídeos.

## Links internos

- `doctor-report` (G03) — seção `#take-it-to-your-appointment`
- `on-device-privacy` (G04) — seção `#privacy`
- `peptide-tracking` (G02) — pilar irmão; vários medicamentos
- `dose-units-as-prescribed` (G05) — no passo da dose (só depois de publicado; até lá, sem link)
- `estimated-activity-explained` (G06) — seção `#estimated-activity` (só depois de publicado)
- `log-and-report-side-effects` (G07), `injection-site-rotation` (G08), `medication-reminders` (G09), `consistent-weight-and-measurements` (G10) — só quando publicados; até lá, sem link
- Legais: `/aviso-medico` (perto da resposta direta e do FAQ de dose), `/privacidade` (seção de privacidade), `/termos`

## Metadados (rascunho)

| locale | title (≤60) | description (≤160) |
|---|---|---|
| pt-BR | Diário de GLP-1: aplicações, peso e sintomas \| Bymax Bio | Registre aplicações com a dose da sua receita, o local no mapa do corpo, peso, sintomas e hidratação, tudo no aparelho, e leve o histórico à consulta. |
| en | GLP-1 diary: injections, weight and symptoms \| Bymax Bio | Log each injection with your prescribed dose, the site on a body map, weight, symptoms and fluids, all on your device, and take the history to your visit. |
| es | Diario de GLP-1: aplicaciones, peso y síntomas \| Bymax Bio | Registra cada aplicación con la dosis de tu receta, la zona en el mapa corporal, peso, síntomas e hidratación en tu dispositivo y llévalo a la consulta. |

## Referências

1. U.S. Food and Drug Administration. WEGOVY (semaglutide) prescribing information and Medication Guide. DailyMed, setid ee06186f-2aa3-4990-a760-757579d8f77b. https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=ee06186f-2aa3-4990-a760-757579d8f77b [verificado: bula; confirmar setid]
2. U.S. Food and Drug Administration. ZEPBOUND (tirzepatide) prescribing information. DailyMed, setid 487cd7e7-434c-4925-99fa-aa80b1cc776b. https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=487cd7e7-434c-4925-99fa-aa80b1cc776b [verificado: bula]
3. U.S. Food and Drug Administration. OZEMPIC (semaglutide) prescribing information, section 12.3. DailyMed, setid adec4fd2-6858-4c99-91d4-531f5f2a2d79. https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=adec4fd2-6858-4c99-91d4-531f5f2a2d79 [verificado; conflito de setid com 42bdd912…]
4. U.S. Food and Drug Administration. MOUNJARO (tirzepatide) prescribing information. DailyMed, setid d2d7da5d-ad07-4228-955f-cf7e355c8cc0. https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=d2d7da5d-ad07-4228-955f-cf7e355c8cc0 [verificado; conflito de setid com 0818426a…]
5. European Medicines Agency. Ozempic: EPAR – Product Information (SmPC 4.2 and 4.4). https://www.ema.europa.eu/en/documents/product-information/ozempic-epar-product-information_en.pdf (es: https://www.ema.europa.eu/es/documents/product-information/ozempic-epar-product-information_es.pdf) [verificado: bula]
6. Novo Nordisk Brasil. Ozempic® – Bula Profissional de Saúde (aprovada pela Anvisa em 17/04/2026). https://www.novonordisk.com.br/content/dam/nncorp/br/pt/pdfs/bulas/hcp/Ozempic_3mL_1mg_Bula_Profissional.pdf [verificado]
7. Wilding JPH, Batterham RL, Calanna S, et al. Once-Weekly Semaglutide in Adults with Overweight or Obesity. N Engl J Med. 2021;384(11):989-1002. doi:10.1056/NEJMoa2032183. PMID 33567185. https://pubmed.ncbi.nlm.nih.gov/33567185/ [verificado: resumo]
8. Jastreboff AM, Aronne LJ, Ahmad NN, et al. Tirzepatide Once Weekly for the Treatment of Obesity. N Engl J Med. 2022;387(3):205-216. doi:10.1056/NEJMoa2206038. PMID 35658024. https://pubmed.ncbi.nlm.nih.gov/35658024/ [verificado: resumo]
9. Frid AH, Kreugel G, Grassi G, et al. New Insulin Delivery Recommendations. Mayo Clin Proc. 2016;91(9):1231-1255. doi:10.1016/j.mayocp.2016.06.010. PMID 27594187. https://pubmed.ncbi.nlm.nih.gov/27594187/ [verificado: resumo; trata de insulina]
10. Rodriguez PJ, Zhang V, Gratzl S, et al. Discontinuation and Reinitiation of Dual-Labeled GLP-1 Receptor Agonists Among US Adults With Overweight or Obesity. JAMA Netw Open. 2025;8(1):e2457349. doi:10.1001/jamanetworkopen.2024.57349. PMID 39888616. https://pubmed.ncbi.nlm.nih.gov/39888616/ [verificado: resumo]
11. Patel ML, Wakayama LN, Bennett GG. Self-Monitoring via Digital Health in Weight Loss Interventions: A Systematic Review Among Adults with Overweight or Obesity. Obesity (Silver Spring). 2021;29(3):478-499. doi:10.1002/oby.23088. PMID 33624440. https://pubmed.ncbi.nlm.nih.gov/33624440/ [verificado: resumo]
12. Zheng Y, Klem ML, Sereika SM, Danford CA, Ewing LJ, Burke LE. Self-weighing in weight management: a systematic literature review. Obesity (Silver Spring). 2015;23(2):256-265. doi:10.1002/oby.20946. PMID 25521523. https://pubmed.ncbi.nlm.nih.gov/25521523/ [verificado: resumo]
13. Gibbons C, Porter I, Gonçalves-Bradley DC, et al. Routine provision of feedback from patient-reported outcome measurements to healthcare providers and patients in clinical practice. Cochrane Database Syst Rev. 2021;10(10):CD011589. doi:10.1002/14651858.CD011589.pub2. PMID 34637526. https://pubmed.ncbi.nlm.nih.gov/34637526/ [verificado: resumo]
14. World Health Organization. WHO issues global guideline on the use of GLP-1 medicines in treating obesity. 1 Dec 2025. https://www.who.int/news/item/01-12-2025-who-issues-global-guideline-on-the-use-of-glp-1-medicines-in-treating-obesity [verificado: página]; publicação: Celletti F, et al. JAMA. 2026;335(5):434-438. doi:10.1001/jama.2025.24288. PMID 41324410 [só metadados]
15. Thakkar J, Kurup R, Laba TL, et al. Mobile Telephone Text Messaging for Medication Adherence in Chronic Disease: A Meta-analysis. JAMA Intern Med. 2016;176(3):340-349. doi:10.1001/jamainternmed.2015.7667. PMID 26831740. https://pubmed.ncbi.nlm.nih.gov/26831740/ [verificado: resumo]
16. Android Developers. Notification runtime permission. https://developer.android.com/develop/ui/views/notifications/notification-permission [verificado]
17. Android Developers. Schedule exact alarms are denied by default (Android 14). https://developer.android.com/about/versions/14/changes/schedule-exact-alarms [verificado]
18. Apple Developer. Asking permission to use notifications. https://developer.apple.com/documentation/usernotifications/asking-permission-to-use-notifications [verificado]
19. Mozaffarian D, Agarwal M, Aggarwal M, et al. Nutritional priorities to support GLP-1 therapy for obesity: a joint Advisory from the American College of Lifestyle Medicine, the American Society for Nutrition, the Obesity Medicine Association, and The Obesity Society. Obesity (Silver Spring). 2025;33(8):1475-1503. doi:10.1002/oby.24336. PMID 40445127. https://europepmc.org/article/PMC/PMC12304835 [verificado: texto completo; corrigenda 2026 não lidas]
20. Sievenpiper JL, Ard J, Blüher M, et al. Nutritional and lifestyle supportive care recommendations for management of obesity with GLP-1-based therapies: an expert consensus statement using a modified Delphi approach. Obes Pillars. 2026;17:100228. doi:10.1016/j.obpill.2025.100228. PMID 41502845. https://europepmc.org/article/MED/41502845 [verificado]
21. Agência Nacional de Vigilância Sanitária. Perguntas & Respostas – RDC nº 657/2022 (v1, 01/09/2022), perguntas 11, 16 e 66. https://www.gov.br/anvisa/pt-br/assuntos/noticias-anvisa/2022/software-como-dispositivo-medico-perguntas-e-respostas/perguntas-respostas-rdc-657-de-2022-v1-01-09-2022.pdf/@@download/file [verificado]
22. U.S. Food and Drug Administration. SAXENDA (liraglutide) prescribing information. DailyMed, setid 3946d389-0926-4f77-a708-0acb8153b143. https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=3946d389-0926-4f77-a708-0acb8153b143 [verificado]

**Rodapé de marcas (texto, não referência).** Ozempic®, Wegovy®, Rybelsus®, Victoza® e Saxenda® são marcas registradas da Novo Nordisk A/S; Mounjaro® e Zepbound® são marcas registradas da Eli Lilly and Company (declarações nas bulas [1] [3] [4] [22] e nas bulas brasileiras [6]; a do Rybelsus® ainda sem bula lida, ver pendências). "A Bymax Bio não tem vínculo com essas empresas nem é endossada por elas." Zepbound é marca só dos EUA.

### Substituições por locale

- **pt-BR**: enquadramento do tratamento — Moreira RO, et al. (ABESO/SBEM) Arch Endocrinol Metab. 2024;68:e240422. doi:10.20945/2359-4292-2024-0422. PMID 39664998 [verificado: resumo]. Nutrição — Valerio CM, et al. 2025 Brazilian evidence-based guideline on the management of obesity… (ABESO, SBD, SBEM, SBC, ABS). Diabetol Metab Syndr. 2025;17:432. doi:10.1186/s13098-025-01954-8. https://abeso.org.br/wp-content/uploads/2025/12/13098_2025_Article_1954-1.pdf [verificado]; contexto geral — Ministério da Saúde. Guia alimentar para a população brasileira. 2ª ed. 2014. https://bvsms.saude.gov.br/bvs/publicacoes/guia_alimentar_populacao_brasileira_2ed.pdf [verificado]. Lote — ANVISA, "Anvisa determina apreensão de lotes falsificados de Mounjaro", 10/07/2026. https://www.gov.br/anvisa/pt-br/assuntos/noticias-anvisa/2026/anvisa-determina-apreensao-de-lotes-falsificados-de-mounjaro-1 [verificado].
- **es**: enquadramento — Lecube A, et al. The Spanish GIRO Guideline. Obes Facts. 2025;18(4):375-387. doi:10.1159/000544880. PMID 40159422 [só metadados]. Nutrição — Lecube A, et al. Guía Española GIRO, versión 2.0 (nov 2024). https://www.fesemi.org/sites/default/files/documentos/publicaciones/guia_giro_2a_edicion_26nov2024.pdf [verificado]. Bula — AEMPS CIMA, Ficha técnica Mounjaro 10 mg. https://cima.aemps.es/cima/dochtml/ft/1221685011/FT_1221685011.html [verificado]; convenção de frequência ("Muy frecuentes…") — CIMA prospecto Ozempic. https://cima.aemps.es/cima/dochtml/p/1171251003/P_1171251003.html [verificado]. Atividade estimada — MDCG 2019-11 rev.1. https://health.ec.europa.eu/document/download/b45335c5-1679-4c71-a91c-fc7a4d37f12b_en?filename=mdcg_2019_11_en.pdf [verificado] no lugar de [21].
- **en**: atividade estimada — U.S. FDA. Policy for Device Software Functions and Mobile Medical Applications. 2022. https://www.fda.gov/media/80958/download [verificado] no lugar de [21]. Lote — FDA, "FDA warns consumers not to use counterfeit Ozempic (semaglutide) found in U.S. drug supply chain". https://www.fda.gov/drugs/drug-alerts-and-statements/fda-warns-consumers-not-use-counterfeit-ozempic-semaglutide-found-us-drug-supply-chain [verificado].

## Pendências antes de escrever

- **Setids da DailyMed**: escolher um único link por produto (Ozempic `adec4fd2…` × `42bdd912…`; Mounjaro `d2d7da5d…` × `0818426a…`; Wegovy `ee06186f…` confirmar). Uma delas pode ser de reembalador.
- **Marcas no catálogo** — verificado (`src/shared/db/seeds/medications.ts`): semaglutida Ozempic®, Wegovy®, Rybelsus®; tirzepatida Mounjaro®, Zepbound®; liraglutida Saxenda®, Victoza®; retatrutida e orforglipron sem marca. Falta só ler a declaração de marca na bula do Rybelsus® para citá-la no rodapé. Trulicity® fica fora: a dulaglutida não está no catálogo.
- **Lote** — verificado: o formulário tem "Lote (opcional)", até 40 caracteres, exportado como coluna "Lote" no PDF e `lot` no CSV (`ApplicationForm.tsx`, `csvBuilders.ts`). O guia cita o campo com a ressalva de que o lote não autentica a caneta.
- **Vários locais por aplicação** — verificado: o registro tem um local. A bula brasileira do Wegovy 7,2 mg pede três aplicações de 2,4 mg a pelo menos 5 cm uma da outra; pela decisão de 2026-10-07 (plano, "Decisões"), o guia orienta marcar um local e anotar os outros na nota. Falta decidir se o guia comenta o efeito disso na atividade estimada.
- **Frequência de itens do catálogo** — verificado: editável (`MedicationSheet.tsx`, `MedicationScheduleCard.tsx`, `editMedication.ts`); classe, via e unidade ficam bloqueadas.
- **Sugestão de próximo local**: o mapa não filtra zonas (decisão de 2026-10-07), então a sugestão pode apontar flanco ou glúteo, que as bulas de GLP-1 não listam. A sugestão e o "Último local" consideram as aplicações de todos os medicamentos. O texto descreve a sugestão como conveniência e diz "escolha entre os locais da bula do seu produto".
- **Permissões de notificação** — verificado no código: o app pede a permissão só ao salvar um medicamento do catálogo com lembrete ligado ou ao ligar "Lembretes ativos"; não pede permissão de alarme exato. Falta conferir no aparelho os nomes de menu do sistema em pt-BR/es (pendência #9 do relatório 1).
- **Nutrição no PDF** — verificado: o PDF diz "Hidratação média: … ml por dia com registro" (idem calorias e proteína) e o placeholder da nota é "Observação do dia"; recapturar `23b` se a captura atual mostrar outro placeholder.
- **Atividade estimada**: a seção vai ao ar com G01 na onda 1, sem o link para G06 até ele ser publicado (convenção 11); as capturas o mostram ligado (telas.md, regra 8), então a legenda precisa dizer que vem desligado.
- **Dados americanos** (Rodriguez 2025) sinalizados como dos EUA nas versões pt-BR e es.
- **Corrigenda 2026 do Advisory** [19] não lidas: não citar números dele.
