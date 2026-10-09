# G02 — Tracker de peptídeos: registros e lembretes

> **Slug**: `peptide-tracking` · **Onda**: 1 · **Status**: 📋 Brief pronto · **Títulos**: pt-BR "Tracker de peptídeos: registros e lembretes" / en "Peptide tracker: records and reminders" / es "Tracker de péptidos: registros y recordatorios" · **Depende de**: capturas en/es (telas.md, pendente #1); sem captura do catálogo (regra 7 de telas.md: só Tirzepatida)

## Intenção

**Pergunta do leitor:** "Uso mais de um produto injetável. Como mantenho registros separados, com datas, unidades e locais, sem confundir um com o outro?"

**Para quem:** quem registra um ou mais peptídeos (incluindo GLP-1, que também são peptídeos) e precisa de uma lista organizada para mostrar ao profissional. Inclui quem usa produtos fora do catálogo.

**O que distingue este guia:** o G01 é o diário de um tratamento GLP-1 (peso, sintomas, nutrição). Este guia é sobre **organizar vários medicamentos**: catálogo × personalizado, unidade e frequência por medicamento, lembrete por medicamento, rodízio (só em medicamentos de aplicação subcutânea), e uma lista atualizada para a consulta. Mantém GLP-1 e peptídeos como pilares do produto sem igualá-los: "peptídeo" é uma classe química, não um status regulatório. Não é guia de tratamento, protocolo, preparo ou compra.

## Resposta direta

Um tracker de peptídeos é uma lista datada de tudo o que você aplica: qual produto, quanto (na unidade da receita), quando e onde. No Bymax Bio cada medicamento, do catálogo ou personalizado, tem seu próprio histórico, unidade, frequência, lembrete e, se for de aplicação subcutânea, rodízio de locais, e os registros ficam no aparelho. O app registra o que você informa; ele não recomenda produtos, doses ou esquemas, e estar no catálogo não significa que um produto seja aprovado.

## O que o app faz (fatos verificados)

- Ao adicionar um medicamento, a tela oferece "Escolher do catálogo" ou "Adicionar personalizado", com o aviso de que o app registra e não prescreve.
- Catálogo com 26 entradas em 6 classes: GLP-1 (semaglutida, tirzepatida, retatrutida, liraglutida, orforglipron); peptídeos de recuperação (BPC-157, TB-500); peptídeos de GH (CJC-1295, ipamorelina, hexarelin, GHK-Cu, epitalon); hormônios; metformina; vitaminas injetáveis (B12 metilcobalamina, cianocobalamina e hidroxocobalamina, vitamina D3, MIC).
- Classe, via e unidade de um item do catálogo vêm do catálogo e ficam fixas no cadastro do medicamento; a frequência é editável; no registro de cada aplicação a unidade pode ser escolhida.
- Medicamento personalizado: nome, classe (inclui "outro"), via (sc/im/oral/transdérmica/outra), unidade (mg/mcg/UI/mL), frequência (diária, duas vezes por semana, semanal, quinzenal, mensal, personalizada), interruptor de rodízio (só em medicamentos de aplicação subcutânea) e notas.
- O medicamento não guarda dose. No registro da aplicação a dose nunca vem preenchida ("Dose prescrita pelo seu médico"); "Usar última dose" copia valor e unidade.
- Registro da aplicação: medicamento, data (Hoje / Ontem / Outro; até 365 dias para trás e 7 para frente, com confirmação acima de 30 dias para trás ou mais de 1 dia para frente), dose (maior que 0, até 10.000), local no mapa do corpo (12 zonas, frente e costas, com "Não informar"; um local por aplicação), "Lote (opcional)" até 40 caracteres, nota até 500 caracteres. Editar e excluir depois.
- O detalhe de cada medicamento mostra o histórico com dose e local por aplicação, a identidade (classe, via, unidade), o esquema, o rodízio (em medicamentos de aplicação subcutânea, inclusive os do catálogo com via SC ou IM; medicamentos só IM não têm), as notas e o lembrete.
- Lembretes: liga/desliga e horário por medicamento (padrão 08:00), interruptor geral, check-in semanal de peso e medidas (segunda-feira). Só notificações locais; não há opção de adiar.
- Efeitos colaterais: 15 do catálogo mais personalizados, intensidade 1–5, vínculo opcional com um medicamento e com a aplicação mais recente registrada — de qualquer medicamento, não necessariamente o escolhido.
- Exportação em PDF ou ZIP de CSVs, com as aplicações de todos os medicamentos no período escolhido; cada aplicação traz o nome do medicamento, o local e o lote (detalhes no G03).
- Sem conta, sem nuvem, sem backup. Hoje o app é gratuito (período de lançamento, situação em outubro de 2026); quando os planos pagos forem ativados, quem já instalou continua com acesso gratuito naquele aparelho (sem conta, reinstalar o app ou trocar de aparelho não preserva esse acesso) e novos usuários pagam (convenção 13 do plano). Telemetria pseudônima ligada por padrão e desligável (G04).

## Estrutura do guia

Setas "→ Gxx" para guias ainda não publicados só viram link depois que o guia de destino for publicado (convenção 11 do plano).

| Âncora | H2 (pt-BR) | O que cobre | Fatos/refs | Tela |
|---|---|---|---|---|
| `what-the-tracker-records` | O que um tracker de peptídeos registra | Resposta curta; diferença de uso em relação ao diário de GLP-1; "registra, não prescreve" | [1] [9] | `43-medication-new` |
| `peptides-and-glp-1` | Peptídeos e GLP-1: dois pilares, status diferentes | "Peptídeo" é classe química; mais de 80 medicamentos peptídicos (até 2021); GLP-1 regularizados × peptídeos de "pesquisa" sem aprovação, com data (outubro de 2026); estar no catálogo não é aprovação | [1] [2] [3] [4] [5] | — |
| `choose-from-the-catalog` | Escolher do catálogo | Classes do catálogo; a unidade vem do catálogo e não muda | fatos do app | — (texto, regra 7) |
| `add-a-custom-medication` | Adicionar um medicamento personalizado | Campos; use nome, via, unidade e frequência da receita ou do rótulo; classe "outro" | [8] | `47-medication-custom-1` |
| `log-an-application` | Registrar uma aplicação sem confundir produtos | Escolher o medicamento primeiro; dose e unidade como prescritas, nunca preenchidas; "Usar última dose" só quando a receita não mudou → G05 | [6] [7] [8] | `71-application-form-1` |
| `sites-and-rotation` | Locais de aplicação e rodízio | Mapa do corpo (frente e costas), "Não informar", interruptor de rodízio por medicamento (só em medicamentos de aplicação subcutânea; os só IM ficam com o mapa livre, sem sugestão nem "Último local"); a sugestão considera as aplicações de todos os medicamentos; produtos sem bula não têm orientação de local; o apoio citável vem da insulina → G08 | [15] | `73-application-bodymap-back`, `45-medication-detail-2` |
| `reminders` | Lembretes por medicamento | Ligar por medicamento, horário editável (08:00 é só padrão), interruptor geral; notificação local; depende de permissão e ajustes do aparelho → G09 | [10] [11] [12] [13] [14] | `52-settings-notifications`, `45-medication-detail-2` |
| `observations-and-export` | Observações e exportação | Efeitos com intensidade 1–5 e vínculo com a aplicação mais recente (de qualquer medicamento); levar a lista à consulta → G03 | [9] | `76-effect-log` |
| `several-medications` | Vários medicamentos ao mesmo tempo | Um histórico por medicamento; uma lista completa ajuda a conversa, sobretudo com produtos que não aparecem em registros de farmácia (inferência, não citável) | [9] | — |
| `offline-and-privacy` | Sem internet e sem conta | Registros no aparelho, sem nuvem e sem backup → G04 | fatos do app | — |
| `questions` | Perguntas práticas | FAQ visível | — | — |

**Regra de redação do H2 `peptides-and-glp-1`.** Um parágrafo neutro, com data: em outubro de 2026, a ANVISA afirma que GHK-Cu, BPC-157, TB-500, CJC-1295 e ipamorelina não estão registrados [3]; a FDA mantém a página da Categoria 2 com a justificativa de segurança de cada substância [2]; a Lista Proibida da WADA 2026 proíbe BPC-157, TB-500, CJC-1295, ipamorelina e GHRPs em qualquer momento [4]; a AEMPS lembra que vender medicamento com receita pela internet é ilegal [5]. Fechar com o encaminhamento: dúvidas sobre qualquer produto, com médico ou farmacêutico. Sem eficácia, sem segurança, sem compra.

## Fatos-chave com fonte

- Desde a insulina, "more than 80 peptide drugs have reached the market" (dizer "mais de 80, até 2021") — [1]
- ANVISA: peptídeos "são moléculas produzidas pelo organismo humano… podem atuar como hormônios"; semaglutida e tirzepatida são "medicamentos devidamente regularizados" — [3]
- ANVISA: "GHK-CU, BPC-157, TB500, CJC-1295 e Ipamorelina… NÃO se encontram registrados na Anvisa"; "nenhum suplemento alimentar no Brasil pode ser administrado por via injetável"; "Não existem cosméticos injetáveis" — [3]
- FDA, Categoria 2, sobre o BPC-157: "the agency lacks sufficient information to know whether the drug would cause harm when administered to humans" (página atual em 22/04/2026) — [2]
- WADA 2026: BPC-157 (S0) e TB-500, CJC-1295, ipamorelina e GHRPs (S2) proibidos em qualquer momento — [4]
- AEMPS/EMA/HMA: "fuerte aumento" de GLP-1 ilegais; "la venta online de medicamentos con receta es ilegal" — [5]
- FDA: pacientes receberam "five to 20 times more than the intended dose" de semaglutida manipulada; num caso, a intenção era "0.25 milligrams (5 units), but prescribed 25 units instead" — [6]
- Centro de toxicologia: erros de dez vezes; um paciente "reported dosing in milliliters and units rather than in milligrams" — [7]
- ISMP: "U", "IU" e "µg" são abreviações perigosas; escrever "unit(s)", usar "mcg" e manter o zero à esquerda — [8]
- OMS: manter "a complete, up-to-date list of all medications, in paper or electronic form"; discrepâncias "impact almost every patient that moves across transitions of care" — [9]
- Lembretes por SMS: OR 2,11, caindo para 1,68 após ajuste por viés de publicação — [10]; intervenções de adesão são "mostly complex and not very effective" — [11]
- Android 13+: notificações desligadas até a permissão — [12]; o app não pede permissão de alarme exato, então a regra do Android 14 sobre alarmes exatos [13] não se aplica (não citar no guia); iOS: o usuário pode mudar a autorização a qualquer momento — [14]
- O consenso FITTER liga o rodízio correto à prevenção de lipo-hipertrofia, com evidência de insulina — [15]

## Terminologia pt-BR / en / es

| Conceito | pt-BR | en | es |
|---|---|---|---|
| Peptídeo | peptídeo(s) | peptide | péptido |
| Aplicação (evento) / dose (quantidade) | aplicação / dose | dose taken / dose | aplicación / dosis |
| Caneta / frasco | caneta / frasco | pen / vial | pluma / vial |
| Unidade internacional | unidade internacional (UI), por extenso na primeira menção | international unit (evitar "IU" solto) | unidad internacional (UI) |
| Micrograma | micrograma (mcg; nunca "µg") | microgram (mcg) | microgramo (mcg) |
| Medicamento personalizado | medicamento personalizado | custom medication | medicamento personalizado |
| Sem registro | sem registro na Anvisa | unapproved / not FDA-approved | no autorizado |
| Manipulado | manipulado | compounded | fórmula magistral (não verificado) |
| Registro / histórico | registro / histórico | record / log | registro / historial |
| Lembrete / permissão | lembrete / permissão de notificações | reminder / notification permission | recordatorio / permiso de notificaciones |

"Tracker" pode aparecer no título e em pontos naturais; no corpo do texto, preferir "registro" e "histórico".

## O que não afirmar

| Frase proibida | Por quê | Alternativa segura |
|---|---|---|
| Qualquer eficácia ou segurança ("BPC-157 ajuda na recuperação") | FDA, ANVISA e revisões apontam falta de dados humanos | "O app registra o que você informar" |
| "A FDA aprovou/liberou BPC-157", "agora pode manipular" | Voto do PCAC não vincula; sair da Categoria 2 não autoriza | Status com data: "sem aprovação em outubro de 2026" |
| "Estar no catálogo significa que é aprovado/seguro" | O catálogo descreve o que as pessoas registram | "O catálogo facilita o registro; não indica aprovação" |
| "Uso em pesquisa" como uso legítimo | Cartas de advertência da FDA rejeitam | Não mencionar |
| Reconstituição, diluição, água bacteriostática, concentração, conversão de unidades, calculadora | A FDA trata isso como evidência de uso humano; issue #77 veta | "Medição e preparo: com seu prescritor ou farmacêutico" |
| Doses, protocolos, ciclos, combinações | É prescrição | Não incluir |
| Fornecedores, "onde comprar", testes de pureza | Sourcing | "Compre só em farmácias regularizadas, com receita" |
| "O app evita erros de dose" | Sem evidência | "Registrar dose e unidade como prescritas ajuda a notar discrepâncias" |
| Peptídeo como suplemento ou cosmético | ANVISA: não há suplemento nem cosmético injetável | — |
| "Indetectável", "permitido no esporte" | WADA proíbe em qualquer momento | Citar a WADA |
| "Lembretes dobram a adesão", "lembrete garantido", "adiar" | Efeito modesto; o sistema pode atrasar; o app não tem opção de adiar | "Dependem das permissões e ajustes do aparelho" |
| "Faça backup da sua lista", "sincronize entre aparelhos" | Sem backup nem nuvem | "Os registros ficam guardados neste aparelho, sem backup nem nuvem" |
| Estudos de pureza específicos de BPC-157/TB-500 | Nenhum estudo encontrado | Não afirmar |

## Perguntas práticas

- **Posso registrar vários medicamentos ao mesmo tempo?** Sim. Cada aplicação é ligada a um medicamento, e cada um tem histórico, unidade e lembrete próprios. O interruptor de rodízio também é por medicamento (nos de aplicação subcutânea), mas a sugestão de próximo local e o "Último local" consideram as aplicações de todos os medicamentos. No registro, escolha o medicamento antes de digitar a dose.
- **O produto que uso não está no catálogo. E agora?** Adicione um medicamento personalizado com o nome, a via, a unidade e a frequência que constam na receita ou no rótulo. A classe "outro" existe para o que não se encaixa.
- **A unidade do catálogo não é a da minha receita. E agora?** Fale com o prescritor ou farmacêutico antes de registrar; o guia de unidades explica o porquê.
- **O app funciona sem internet?** Os registros, o histórico e os lembretes funcionam no aparelho, e não há conta. Veja no guia de privacidade o que sai do aparelho (telemetria desligável) e o que acontece se você trocar de celular.
- **O lembrete não tocou. O que verificar?** Se o lembrete daquele medicamento está ligado, se o interruptor geral está ligado e se o sistema permite notificações do app. Detalhes no guia de lembretes.
- **Posso levar essa lista ao médico?** Sim, exportando PDF ou CSV com o período e as seções que você escolher. O arquivo só sai do aparelho quando você compartilha.

## Links internos

- `glp-1-tracking` (G01) — pilar irmão; reforçar "GLP-1 e peptídeos" na abertura
- `doctor-report` (G03) — seção `#observations-and-export`
- `on-device-privacy` (G04) — seção `#offline-and-privacy`
- `dose-units-as-prescribed` (G05) — seção `#log-an-application` (só depois de publicado; até lá, sem link)
- `injection-site-rotation` (G08), `medication-reminders` (G09), `log-and-report-side-effects` (G07) — só quando publicados
- Legais: `/aviso-medico` (perto do H2 de status regulatório), `/termos`, `/privacidade`

## Metadados (rascunho)

| locale | title (≤60) | description (≤160) |
|---|---|---|
| pt-BR | Tracker de peptídeos: registros e lembretes \| Bymax Bio | Organize vários medicamentos, do catálogo ou personalizados, com dose e unidade da receita, local de aplicação e lembrete próprio, tudo no seu aparelho. |
| en | Peptide tracker: records and reminders \| Bymax Bio | Keep separate records for each medication, from the catalog or custom, with the prescribed dose and unit, injection site and its own reminder, on your device. |
| es | Tracker de péptidos: registros y recordatorios \| Bymax Bio | Organiza varios medicamentos, del catálogo o personalizados, con la dosis y unidad de tu receta, la zona de aplicación y su recordatorio, en tu dispositivo. |

## Referências

1. Muttenthaler M, King GF, Adams DJ, Alewood PF. Trends in peptide drug discovery. Nat Rev Drug Discov. 2021;20(4):309-325. doi:10.1038/s41573-020-00135-8. PMID 33536635. https://pubmed.ncbi.nlm.nih.gov/33536635/ [verificado: resumo]
2. U.S. Food and Drug Administration. Certain Bulk Drug Substances for Use in Compounding that May Present Significant Safety Risks (content current as of 04/22/2026). https://www.fda.gov/drugs/human-drug-compounding/certain-bulk-drug-substances-use-compounding-may-present-significant-safety-risks [verificado]
3. Agência Nacional de Vigilância Sanitária. Checamos: peptídeos que prometem milagres NÃO estão registrados na Anvisa. 02/07/2026. https://www.gov.br/anvisa/pt-br/assuntos/noticias-anvisa/2026/checamos-peptideos-que-prometem-milagres-nao-estao-registrados-na-anvisa [verificado]
4. World Anti-Doping Agency. The 2026 Prohibited List (in force 1 January 2026). https://www.wada-ama.org/en/prohibited-list [verificado pelo PDF oficial obtido de espelho; o site da WADA bloqueou o acesso automático. Confirmar o link antes de publicar]
5. Agencia Española de Medicamentos y Productos Sanitarios. La EMA y HMA advierten del aumento de medicamentos ilegales comercializados como análogos de GLP-1. Ref. AEMPS 26/2025, 03/09/2025. https://www.aemps.gob.es/informa/la-ema-y-hma-advierten-del-aumento-de-medicamentos-ilegales-comercializados-como-analogos-de-glp1/ [verificado]
6. U.S. Food and Drug Administration. FDA alerts health care providers, compounders and patients of dosing errors associated with compounded injectable semaglutide products. 26 Jul 2024. https://www.fda.gov/drugs/human-drug-compounding/fda-alerts-health-care-providers-compounders-and-patients-dosing-errors-associated-compounded [verificado]
7. Lambson JE, Flegal SC, Johnson AR. Administration errors of compounded semaglutide reported to a poison control center—Case series. J Am Pharm Assoc (2003). 2023;63(5):1643-1645. doi:10.1016/j.japh.2023.06.017. PMID 37392810. https://pubmed.ncbi.nlm.nih.gov/37392810/ [verificado: resumo]
8. Institute for Safe Medication Practices. ISMP List of Error-Prone Abbreviations, Symbols, and Dose Designations. 2024. https://online.ecri.org/hubfs/ISMP/Resources/ISMP_ErrorProneAbbreviation_List.pdf [verificado]
9. World Health Organization. Medication safety in transitions of care: technical report. WHO/UHC/SDS/2019.9. Geneva: WHO; 2019. https://www.who.int/publications/i/item/WHO-UHC-SDS-2019.9 [verificado: texto completo]
10. Thakkar J, Kurup R, Laba TL, et al. Mobile Telephone Text Messaging for Medication Adherence in Chronic Disease: A Meta-analysis. JAMA Intern Med. 2016;176(3):340-349. doi:10.1001/jamainternmed.2015.7667. PMID 26831740. https://pubmed.ncbi.nlm.nih.gov/26831740/ [verificado: resumo]
11. Nieuwlaat R, Wilczynski N, Navarro T, et al. Interventions for enhancing medication adherence. Cochrane Database Syst Rev. 2014;(11):CD000011. doi:10.1002/14651858.CD000011.pub4. PMID 25412402. https://pubmed.ncbi.nlm.nih.gov/25412402/ [verificado: resumo; não foi checado se há atualização posterior a 2014]
12. Android Developers. Notification runtime permission. https://developer.android.com/develop/ui/views/notifications/notification-permission [verificado]
13. Android Developers. Schedule exact alarms are denied by default (Android 14). https://developer.android.com/about/versions/14/changes/schedule-exact-alarms [verificado]
14. Apple Developer. Asking permission to use notifications. https://developer.apple.com/documentation/usernotifications/asking-permission-to-use-notifications [verificado]
15. Frid AH, Kreugel G, Grassi G, et al. New Insulin Delivery Recommendations. Mayo Clin Proc. 2016;91(9):1231-1255. doi:10.1016/j.mayocp.2016.06.010. PMID 27594187. https://pubmed.ncbi.nlm.nih.gov/27594187/ [verificado: resumo; trata de insulina]

Opcionais: Mendias CL, Awan TM. Sports Med. 2026;56(8):1921-1935. doi:10.1007/s40279-026-02437-0. PMID 41966639 [verificado: resumo] (o "gray market" com "rigorous human safety data… scarce"). Armitage LC, Kassavou A, Sutton S. BMJ Open. 2020;10(1):e032045. doi:10.1136/bmjopen-2019-032045. PMID 32005778 [verificado: resumo] (apps de adesão). O voto do PCAC (RAPS, NCPA) é **[secundário]** e não entra na lista.

### Substituições por locale

Cada versão diz de que país é o órgão citado (convenção 12 do plano): o BeSafeRx vale para farmácias online nos EUA; o conselho de procurar médico ou farmacêutico vale em qualquer país.

- **pt-BR**: encaminhamento profissional — ANVISA, "Manipulação caseira de tirzepatida não é segura", 23/09/2026 ("o mais seguro é procurar orientação de um médico ou de um farmacêutico antes de qualquer aplicação"). https://www.gov.br/anvisa/pt-br/assuntos/noticias-anvisa/manipulacao-caseira-de-tirzepatida-nao-e-segura [verificado nas notas].
- **en**: compra segura — FDA BeSafeRx. https://www.fda.gov/drugs/buying-using-medicine-safely/besaferx-your-source-online-pharmacy-information [verificado nas notas]; FDA's Concerns with Unapproved GLP-1 Drugs Used for Weight Loss (content current as of 01/10/2026). https://www.fda.gov/drugs/postmarket-drug-safety-information-patients-and-providers/fdas-concerns-unapproved-glp-1-drugs-used-weight-loss [verificado].
- **es**: a ref. [5] (AEMPS) já cobre o encaminhamento: "deben consultarlo con un médico y no comprarlos sin receta ni en fuentes que no sean oficinas de farmacia".

## Pendências antes de escrever

- **Data dos status regulatórios**: revalidar ANVISA, FDA Categoria 2 e WADA na data de publicação e manter o carimbo "em outubro de 2026" (ou a data nova). A situação nos EUA depois do voto do PCAC (jul/2026) muda rápido; a Lista Proibida 2027 entra em vigor em 01/01/2027.
- **Link da WADA**: confirmar a URL oficial (o acesso automático foi bloqueado).
- **URL da página da FDA sobre GLP-1 sem aprovação**: o relatório 2 usa `/drugs/postmarket-drug-safety-information-patients-and-providers/…` e as notas da rodada 1 usam `/drugs/drug-alerts-and-statements/…`. Abrir as duas e manter uma.
- **Zonas e via** — verificado: o mapa não filtra zonas (decisão de 2026-10-07). Medicamentos SC e os do catálogo com via SC ou IM mantêm as 12 zonas, a sugestão de próximo local e o rodízio; medicamentos só IM ficam com o mapa livre, sem sugestão, sem "Último local" e sem interruptor de rodízio. Não dizer que o app restringe locais por produto. `73` não precisa de recaptura.
- **Unidade `iu` na tela** — verificado: aparece "UI" em pt-BR e es e "IU" em en (`src/shared/i18n/bundles/`).
- **Exportação** — verificado: o PDF identifica cada aplicação pelo nome do medicamento (`src/features/export/`).
- **Permissões de notificação** — verificado no código: o app pede a permissão só ao salvar um medicamento do catálogo com lembrete ligado ou ao ligar "Lembretes ativos". Falta conferir no aparelho os nomes de menu do sistema em pt-BR/es (pendência #9 do relatório 1).
- **Capturas**: só telas com a Tirzepatida (regra 7 de `telas.md`); o catálogo de peptídeos fica em texto; alt text em `messages/*.json`.
- **Decisão editorial**: o guia cita produtos sem aprovação só no H2 de status e no catálogo; nenhum outro trecho deve nomeá-los como exemplo de uso.
