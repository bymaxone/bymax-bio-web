# G14 — Ciclo menstrual junto com o tratamento: o que o app registra e o que ele não prevê

> **Slug**: `menstrual-cycle-alongside-treatment` · **Onda**: 3 · **Status**: 📋 Brief pronto · **Títulos**: pt-BR "Ciclo menstrual junto com o tratamento: o que o app registra e o que ele não prevê" / en "Your menstrual cycle alongside treatment: what the app logs and what it doesn't predict" / es "El ciclo menstrual junto al tratamiento: qué registra la app y qué no predice" · **Depende de**: captura #10 (gráficos por fase), recaptura de `94` e captura #1 (en/es) de `telas.md`; tarefa 2.5 do plano (cópia do site sem promessas absolutas)

## Intenção

Quem usa um tratamento injetável (na maioria das vezes, GLP-1) e quer registrar o ciclo menstrual no mesmo lugar, para mostrar à ginecologista ou ao prescritor. A pergunta típica é: "meu ciclo mudou desde que comecei o tratamento. Como registro isso para mostrar na consulta?". O guia explica como ligar o recurso, registrar início, fim e sintomas, ler o calendário como estimativa e cruzar peso e bem-estar por fase. Também deixa claro o que o recurso não é: não é rastreador de fertilidade, não prevê ovulação e não entra na exportação por padrão.

Guia curto (M, risco **alto**: contracepção e gravidez). Não traz conselho sobre contracepção, fertilidade, gravidez ou amamentação. Não haverá página por marca (por exemplo, "Mounjaro e anticoncepcional").

## Resposta direta

No Bymax Bio, o registro do ciclo vem desligado e é ativado em Ajustes › Saúde feminina. Com ele, você marca o início e o fim da menstruação e seis sintomas com intensidade de 1 a 5, e compara peso e bem-estar por fase. As fases e a previsão da próxima menstruação são estimativas de calendário: o app não é um rastreador de fertilidade, e os dados do ciclo ficam no aparelho; ao exportar, só entram se você marcar a seção Ciclo menstrual (vem desmarcada). Os eventos de uso não levam dados do ciclo, e os relatórios de erro passam por um filtro de palavras-chave ainda não conferido em produção.

## O que o app faz (fatos verificados)

- **Opt-in:** desligado por padrão. É ativado em **Ajustes › Saúde feminina** pelo interruptor "Rastreio de ciclo menstrual" (en "Menstrual cycle tracking"; es "Seguimiento del ciclo menstrual"), com a descrição "Acompanhe seu ciclo junto com seus medicamentos.", depois de um aviso que diz que a ferramenta "não é um rastreador de fertilidade".
- **Durações típicas** ajustáveis: ciclo de 21 a 45 dias (padrão 28) e menstruação de 2 a 10 dias (padrão 5).
- **Registro do dia:** início do período, fim do período e seis sintomas com intensidade de 1 a 5: cólica, inchaço, alteração de humor, cansaço, dor de cabeça e sensibilidade mamária.
- **Não há campo de fluxo.** Também não há temperatura basal, teste de LH nem lembrete de pílula.
- **Previsão da próxima menstruação:** média dos intervalos registrados entre inícios. Sem registros suficientes, usa a duração típica configurada. A interface mostra "Próximo período em ~N dias".
- **Fases** (menstrual, folicular, ovulatória, lútea) são **estimativas de calendário com dias fixos**. A fase ovulatória é fixa em D13–15. A interface mostra a fase como "{{phase}} (estimada)" (en "(estimated)"; es "(estimada)") e a legenda "As fases são estimadas pelas datas do calendário, não medidas."
- **Gráficos** em Progresso › Análises avançadas, só com o ciclo ligado: "Peso por fase do ciclo (últimos 90 dias)" e "Bem-estar por fase do ciclo (últimos 90 dias)". O de bem-estar precisa de cerca de 3 semanas de notas (ver G11).
- **Textos do app:** no registro do dia, "Seus dados de ciclo ficam somente neste dispositivo, a menos que você os exporte e compartilhe." (texto do app; o guia só o cita junto da ressalva dos relatórios de erro, cujo filtro de palavras-chave ainda não foi conferido em produção); o aviso de Ajustes diz que a ferramenta "não é um rastreador de fertilidade".
- **Telemetria:** nenhum evento de uso leva datas, sintomas ou fases (os relatórios de erro passam por um filtro de palavras-chave ainda não conferido em produção); abrir a aba Ciclo gera o evento de uso `metrics_tab_viewed` com `tab: 'cycle'` (decisão do produto), então o uso da aba não é invisível à telemetria. O guia não repete "nunca são enviados a terceiros".
- **"Limpar dados de ciclo"** (en "Clear cycle data"; es "Borrar datos del ciclo") em Ajustes, com o diálogo de confirmação "Apagar todos os registros de ciclo? Esta ação não pode ser desfeita."
- **Exportação do ciclo:** seção opcional "Ciclo menstrual", **desmarcada por padrão**, que só aparece no modal com o ciclo ligado e traz o aviso "Dado sensível. Sai deste aparelho só no arquivo que você compartilhar." Sai só o que foi registrado (início, fim e sintomas, com data, intensidade e nota), nunca as fases estimadas.
- Contexto geral: sem conta; registros locais (SQLite + MMKV); **backup desativado** (Android `allowBackup=false`; no iOS o banco fica excluído do backup, ainda não verificado em aparelho); sem criptografia própria do app. Telemetria (PostHog + Sentry) ligada por padrão, com dois interruptores; eventos de uso sem valores de saúde (relatórios de erro: ver G04). Ver G04.

## Estrutura do guia

| Âncora | H2 (pt-BR) | O que cobre | Fatos/refs | Tela |
| --- | --- | --- | --- | --- |
| `turn-it-on` | Ligar o registro do ciclo (vem desligado) | Ajustes › Saúde feminina; o aviso; durações típicas e para que servem | Fatos do app | `54-settings-health` |
| `log-period-and-symptoms` | Registrar início, fim e sintomas | Início e fim da menstruação; seis sintomas com intensidade 1–5; sem campo de fluxo; "ficam somente neste dispositivo, a menos que você os exporte e compartilhe", com a ressalva dos relatórios de erro (filtro não conferido em produção) junto do texto e da legenda da tela | Fatos do app | `96-cycle-daylog` |
| `calendar-and-estimates` | Calendário, fases e previsão: tudo estimado | Fases por calendário; a faixa "ovulatória" é fixa; a previsão melhora com mais ciclos, mas continua estimativa; não é rastreador de fertilidade; ressalva para contracepção hormonal | [1] [2] [3] | `94-metrics-cycle-2` (🔧 recapturar com "(estimada)" e a legenda), `91-home-cycle-2` (recorte do card) |
| `weight-and-wellbeing-by-phase` | Peso e bem-estar por fase | Gráficos descritivos; variação média pequena em torno da menstruação; comparar dias parecidos do ciclo | [4] [5] | Captura #10 (📷) |
| `dose-dates-in-your-history` | As datas de início e de aumento de dose no seu histórico | As bulas divergem sobre anticoncepcional oral; pergunte ao prescritor ou ao farmacêutico; o histórico mostra as datas a que elas se referem | [6] [7] [8] [9] | `44-medication-detail-1` (recorte: histórico com dose) |
| `bring-it-to-your-appointment` | Levar o ciclo para a consulta | Marcar a seção Ciclo menstrual, que vem desmarcada e sai sem as fases estimadas; ou mostrar a tela; o resto do histórico vai pelo G03 | Fatos do app | `93-metrics-cycle-1` |
| `privacy-and-clearing` | Privacidade e como apagar os dados do ciclo | Opt-in, no aparelho, sem backup; num arquivo, só sai se você marcar a seção; a ressalva dos relatórios de erro (filtro não conferido em produção); o evento de uso ao abrir a aba Ciclo; "Limpar dados de ciclo" com confirmação; por que dado de ciclo é sensível | [10] [11] [12] | `54-settings-health` |
| `practical-questions` | Perguntas práticas | 4–6 perguntas abaixo | — | — |

## Fatos-chave com fonte

1. **A previsão por calendário não localiza a ovulação.**
   - Em 949 mulheres, 34% achavam ter ciclo de 28 dias, mas só 15% tinham. A precisão dos apps para prever a ovulação "was no better than 21%" [1]. O estudo foi financiado pela Clearblue.
   - Em mais de 600 mil ciclos, a fase folicular variou de 10 a 30 dias, e a variação do ciclo foi 14% maior com IMC acima de 35 [2]. Os autores são ligados à Natural Cycles.
   - Entre 1,58 milhão de usuárias, só 16,32% tinham mediana de 28 dias [3].
   - A faixa "ovulatória" fixa do app é exatamente o método de calendário que esses estudos descrevem. O guia chama as fases de "estimadas a partir das datas registradas" e repete o aviso do app.
2. **Contracepção hormonal** (ressalva por inferência da nota de pesquisa). Para quem usa contracepção hormonal, o sangramento é de privação, e as "fases" do calendário perdem sentido.
3. **O peso oscila pouco em torno da menstruação.** Num estudo, o peso ficou cerca de 0,45 kg mais alto na menstruação do que na primeira semana do ciclo, quase tudo água extracelular [4]. Outro estudo, com e sem contraceptivo hormonal, achou só variações "small intraindividual" [5]. Isso sustenta o gráfico "peso por fase" como recurso descritivo. **Não** sustenta "1–2 kg de retenção na fase lútea" (frase que o app não usa).
4. **As bulas divergem sobre anticoncepcional oral** (em 07/10/2026; revisar a cada 6 meses). O guia aponta a divergência sem resolvê-la.
   - EUA: a bula da tirzepatida orienta trocar para método não oral ou acrescentar método de barreira "for 4 weeks after initiation and for 4 weeks after each dose escalation" [6].
   - UE: a mesma redução de exposição é "not considered clinically relevant" [7].
   - Reino Unido: o MHRA aplica a orientação a quem usa a pílula, e a bula britânica a restringe a mulheres com sobrepeso ou obesidade [8].
   - Uma revisão achou redução significativa só com tirzepatida, não com os outros GLP-1 [9].
   - Frase segura: "algumas bulas trazem orientação sobre anticoncepcionais orais nas primeiras semanas e depois de cada aumento de dose; pergunte ao prescritor ou ao farmacêutico o que vale para você".
   - O valor de software é concreto: o histórico de aplicações mostra a data de início e a de cada aumento de dose, que são os marcos citados pelas bulas.
5. **Dado de ciclo é sensível, e o desenho do app responde a casos documentados.**
   - A FTC fechou acordo com um app de fertilidade que compartilhou dados de saúde com Facebook e Google [10].
   - Em apps de saúde da mulher, 87% compartilhavam dados com terceiros [11].
   - Os dados reprodutivos eram, "in most cases, completely disregarded" nas políticas de privacidade [12].
   - No Bymax Bio, o ciclo vem desligado, fica no aparelho, sem backup, entra num arquivo exportado só se você marcar a seção (desmarcada por padrão) e pode ser apagado em Ajustes. Os eventos de uso registram a abertura da aba Ciclo, sem dados do ciclo, e os relatórios de erro passam por um filtro de palavras-chave ainda não conferido em produção. O guia descreve esse comportamento sem prometer proteção jurídica.

## Terminologia pt-BR / en / es

| Conceito | pt-BR | en | es |
| --- | --- | --- | --- |
| Recurso | registro do ciclo menstrual (Ajustes: "Rastreio de ciclo menstrual") | menstrual cycle tracking (Ajustes: "Menstrual cycle tracking") | seguimiento del ciclo (Ajustes: "Seguimiento del ciclo menstrual") |
| Limpar dados | "Limpar dados de ciclo" | "Clear cycle data" | "Borrar datos del ciclo" |
| Início / fim | Início do período / Fim do período; na prosa, "menstruação" ("Período" também é intervalo de datas na exportação) | Period start / Period end | Inicio del período / Fin del período |
| Fases | Menstrual / Folicular / Ovulatória / Lútea (estimadas) | Menstrual / Follicular / Ovulatory / Luteal (estimated) | Menstrual / Folicular / Ovulatoria / Lútea (estimadas) |
| Sintomas | Cólica, Inchaço, Alteração de humor, Cansaço, Dor de cabeça, Sensibilidade mamária | Cramp, Bloating, Mood changes, Tiredness, Headache, Breast tenderness | Cólico, Hinchazón, Cambios de humor, Cansancio, Dolor de cabeza, Sensibilidad mamaria |
| Previsão | Previsão; "Próximo período em ~N dias" | Predicted; "Next period in ~N days" | Previsión; "Próximo período en ~N días" |
| Anticoncepcional oral | anticoncepcional oral (pílula) | oral contraceptive (the pill) | anticonceptivo oral (píldora) |
| Aumento de dose | aumento de dose | dose escalation | aumento de dosis |
| Fluxo menstrual | fluxo (não é campo do app) | flow (not an app field) | flujo (no es un campo de la app) |
| SOP | SOP (síndrome dos ovários policísticos); "PMOS" sem tradução oficial verificada | PCOS (now also called PMOS) | SOP |

## O que não afirmar

| Frase proibida | Por quê | Alternativa segura |
| --- | --- | --- |
| "O app prevê ovulação, janela fértil ou dias seguros" | Calendário não localiza ovulação [1] [2]; o app diz que não é rastreador de fertilidade | "As fases são estimativas de calendário a partir das datas registradas" |
| Registro de fluxo, temperatura basal, testes de LH ou lembrete de pílula | Não existem no app | Não mencionar |
| "Mounjaro corta o efeito da pílula"; "use camisinha por 4 semanas"; prazos de suspensão antes de engravidar | As bulas divergem [6] [7] [8]; seria conselho de contracepção | "As bulas divergem; pergunte ao prescritor ou ao farmacêutico" |
| "GLP-1 regula o ciclo, aumenta a fertilidade ou trata SOP"; "bebês Ozempic" como fato | Alegação de eficácia; termo de mídia sem dados | Não incluir |
| "Usar GLP-1 no início da gravidez é seguro" | Os próprios autores dos estudos negam prova de segurança | Não incluir |
| "A fase lútea causa 1–2 kg de retenção" | Sem respaldo; a média medida é de cerca de meio quilo, em torno da menstruação [4] | "Em estudos, a variação média em torno da menstruação é de cerca de meio quilo" |
| "Ciclo fora de X–Y dias é anormal"; "28 dias é o normal" | Diagnóstico; só 15–16% têm 28 dias [1] [3] | Não incluir. As durações do app são só ajustes |
| "O ciclo vai no PDF" (sem condição); "as fases saem no relatório" | É seção opcional, desmarcada por padrão, e sai sem as fases estimadas | "Marque a seção Ciclo menstrual ao exportar, se quiser incluí-la" |
| "Seus dados de ciclo nunca são enviados a ninguém" | A abertura da aba Ciclo gera um evento de uso | "Datas, sintomas e fases ficam no aparelho; os eventos de uso só registram que a aba foi aberta, e os relatórios de erro passam por um filtro ainda não conferido em produção" |
| "Protegido por lei", "100% privado", "não pode ser intimado", "nunca sai do aparelho" | Sem fonte para proteção jurídica; a exportação de outros dados e a telemetria existem | "Fica no aparelho, sem backup, por padrão fora da exportação, e você pode apagar" |
| "Correlacione o ciclo com o seu protocolo" | "Protocolo" é termo evitado pela issue #77; o app já diz "junto com seus medicamentos" | "Veja o ciclo ao lado das suas aplicações" |
| Conselho sobre amamentação | As bulas conflitam | Não incluir |

## Perguntas práticas

- **"Meu ciclo é irregular. A previsão serve para mim?"** Ela é a média dos intervalos que você registrou, então pode errar bastante. Use-a como lembrete aproximado, não como data.
- **"O app avisa se a menstruação atrasar?"** Não. Ele estima a próxima data. Se o seu ciclo mudar, converse com um profissional de saúde.
- **"Uso pílula. Faz sentido ligar o recurso?"** Você pode registrar o sangramento e os sintomas. As fases do calendário, porém, não descrevem um ciclo com contracepção hormonal.
- **"Comecei a tirzepatida e uso pílula. O que faço?"** O guia não responde a isso. As bulas divergem entre países: pergunte ao prescritor ou ao farmacêutico. O histórico do app mostra as datas de início e de cada aumento de dose.
- **"Como mostro o ciclo à ginecologista?"** Abra o calendário na consulta, ou marque a seção Ciclo menstrual ao exportar (ela vem desmarcada e leva só o que você registrou, sem as fases estimadas).
- **"Quero apagar só os dados do ciclo."** Em Ajustes › Saúde feminina, use "Limpar dados de ciclo" e confirme. A ação não pode ser desfeita.

## Links internos

- `/guides/consistent-weight-and-measurements` (G10): peso por fase e comparação de dias parecidos.
- `/guides/daily-wellbeing-check-in` (G11): bem-estar por fase.
- `/guides/glp-1-tracking` (G01): datas de início e de aumento de dose.
- `/guides/doctor-report` (G03): o que entra no relatório (o ciclo é seção opcional, desmarcada por padrão).
- `/guides/on-device-privacy` (G04) e `/guides/evaluate-health-app-privacy` (G15; só depois de publicado; até lá, sem link).
- Páginas legais: `/privacidade`, `/aviso-medico`.

## Metadados (rascunho)

| locale | title | description |
| --- | --- | --- |
| pt-BR | Ciclo menstrual junto com o tratamento no Bymax Bio | Como registrar menstruação e sintomas ao lado das aplicações, ler fases como estimativa e o que o app não prevê. Não é rastreador de fertilidade. |
| en | Your menstrual cycle alongside treatment | How to log your period and symptoms next to your applications, read phases as estimates, and what Bymax Bio doesn't predict. Not a fertility tracker. |
| es | El ciclo menstrual junto al tratamiento | Cómo registrar la menstruación y los síntomas junto a tus aplicaciones, leer las fases como estimación y qué no predice la app. No es un monitor de fertilidad. |

## Referências

1. Johnson S, Marriott L, Zinaman M. Can apps and calendar methods predict ovulation with accuracy? Curr Med Res Opin. 2018;34(9):1587-1594. doi:10.1080/03007995.2018.1475348. PMID 29749274. https://europepmc.org/article/MED/29749274 [verificado: resumo; financiado pela SPD/Clearblue]
2. Bull JR, Rowland SP, Scherwitzl EB, Scherwitzl R, Danielsson KG, Harper J. Real-world menstrual cycle characteristics of more than 600,000 menstrual cycles. NPJ Digit Med. 2019;2:83. doi:10.1038/s41746-019-0152-7. PMID 31482137. https://europepmc.org/article/MED/31482137 [verificado: resumo; autores ligados à Natural Cycles]
3. Grieger JA, Norman RJ. Menstrual Cycle Length and Patterns in a Global Cohort of Women Using a Mobile Phone App. J Med Internet Res. 2020;22(6):e17109. doi:10.2196/17109. PMID 32442161. https://europepmc.org/article/MED/32442161 [verificado: resumo]
4. Kanellakis S, et al. Changes in body weight and body composition during the menstrual cycle. Am J Hum Biol. 2023;35:e23951. doi:10.1002/ajhb.23951. PMID 37395124. https://europepmc.org/article/MED/37395124 [verificado: resumo]
5. Stein-Brüggemann D, et al. Are Body Composition Estimates Affected by the Menstrual Cycle in Females With or Without Hormonal Contraception? Eur J Sport Sci. 2025;25:e12283. doi:10.1002/ejsc.12283. PMID 40254779. https://europepmc.org/article/MED/40254779 [verificado: resumo]
6. U.S. Food and Drug Administration. ZEPBOUND (tirzepatide) Prescribing Information, revised 02/2026 (sections 7.2, 8.3, 12.3). https://www.accessdata.fda.gov/drugsatfda_docs/label/2026/217806s042lbl.pdf [verificado]
7. European Medicines Agency. Mounjaro: EPAR – Product Information (sections 4.5, 4.6). https://www.ema.europa.eu/en/documents/product-information/mounjaro-epar-product-information_en.pdf [verificado]
8. Medicines and Healthcare products Regulatory Agency. GLP-1 medicines for weight loss and diabetes: what you need to know (last updated 5 Feb 2026). https://www.gov.uk/government/publications/glp-1-medicines-for-weight-loss-and-diabetes-what-you-need-to-know/glp-1-medicines-for-weight-loss-and-diabetes-what-you-need-to-know [verificado]
9. Skelley JW, Swearengin K, York AL, Glover LH. The impact of tirzepatide and glucagon-like peptide 1 receptor agonists on oral hormonal contraception. J Am Pharm Assoc (2003). 2024;64(1):204-211.e4. doi:10.1016/j.japh.2023.10.037. PMID 37940101. https://europepmc.org/article/MED/37940101 [verificado: resumo]
10. Federal Trade Commission. FTC Finalizes Order with Flo Health, a Fertility-Tracking App that Shared Sensitive Health Data with Facebook, Google. 22 Jun 2021. https://www.ftc.gov/news-events/news/press-releases/2021/06/ftc-finalizes-order-flo-health-fertility-tracking-app-shared-sensitive-health-data-facebook-google [verificado]
11. Alfawzan N, Christen M, Spitale G, Biller-Andorno N. Privacy, Data Sharing, and Data Security Policies of Women's mHealth Apps: Scoping Review and Content Analysis. JMIR Mhealth Uhealth. 2022;10(5):e33735. doi:10.2196/33735. PMID 35522465. https://europepmc.org/article/MED/35522465 [verificado: resumo]
12. Shipp L, Blasco J. How private is your period?: A systematic analysis of menstrual app privacy policies. Proc Priv Enhancing Technol. 2020;2020(4):491-510. doi:10.2478/popets-2020-0083. https://petsymposium.org/popets/2020/popets-2020-0083.php [verificado]

O nome do app punido aparece só no título original da ref. 10. Na prosa, "um app de fertilidade".

A ref. 8 tem duas partes. A frase "mulheres com sobrepeso ou obesidade" vem da bula britânica do Mounjaro (emc, revisão de 29/08/2026), que a nota de pesquisa leu: https://www.medicines.org.uk/emc/product/15481/smpc [verificado]. A página do MHRA fala de quem usa a pílula, sem esse recorte. Se o redator citar o recorte, deve usar a bula do emc como fonte.

**Substituições por locale.**

- es (ref. 7): AEMPS CIMA, ficha técnica Mounjaro (nregistro 1221685011), https://cima.aemps.es/cima/dochtml/ft/1221685011/FT_1221685011.html [verificado]. Frase da 4.5: "no se considera clínicamente relevante".
- pt-BR: a bula brasileira do Mounjaro só foi vista por fonte secundária (CNN Brasil). **Não citar a ANVISA literalmente.** Usar [6] e [7] e dizer "a bula do seu produto no Brasil", sem citação. Se o texto pt-BR precisar da LGPD (dado de saúde é sensível), usar a LGPD, art. 5º II, verificada na ref. 10 do G15.

Não usar: o ACOG CO 651 (texto completo e reafirmação **[não verificado]**; trata de adolescentes); a declaração da Febrasgo de 03/07/2025 (**[não verificado]**, só resumo da Afya); o veredito Frasco v. Flo (só jornalismo jurídico); os estudos de exposição na gravidez (Cesta 2024, Dao 2024 e outros), porque o guia não trata de gravidez.

## Pendências antes de escrever

- **Cópia do site** (tarefa 2.5 do plano, que lista as chaves): publicar só depois que as mensagens do site, inclusive o FAQ, deixarem de prometer que os dados de saúde "nunca saem do aparelho", "só saem quando você exporta" ou "não são enviados à telemetria nem a quaisquer terceiros", com a ressalva dos relatórios de erro e, onde listam destinatários, o RevenueCat, para que site e guia não se contradigam.
- **Ponto #10** — verificado: as fases aparecem como "{{phase}} (estimada)" com a legenda "As fases são estimadas pelas datas do calendário, não medidas."; a descrição de Ajustes é "Acompanhe seu ciclo junto com seus medicamentos." Recapturar `94`.
- **Ponto #7** — verificado: o comentário "1–2 kg" saiu de `classifyWeightByPhase.ts` e não há string visível com ele.
- **Ponto #17** — verificado (`src/shared/observability/events.ts`): abrir a aba Ciclo gera `metrics_tab_viewed` com `tab: 'cycle'`; nenhum evento de uso leva dados do ciclo. O aviso de Ajustes ainda diz "nunca são enviados a terceiros"; o guia não repete a frase e descreve o evento.
- **Captura #10:** gráficos "peso por fase" e "bem-estar por fase" com o cenário `cycleEnabled` (Progresso › Análises avançadas), em pt-BR, en e es.
- **Strings de Ajustes** — verificado: "Limpar dados de ciclo" / "Clear cycle data" / "Borrar datos del ciclo", com diálogo de confirmação; interruptor es "Seguimiento del ciclo menstrual"; o aviso ao ligar diz que a ferramenta "não é um rastreador de fertilidade".
- Revisar a cada 6 meses a seção `dose-dates-in-your-history`: as bulas de tirzepatida e o MHRA mudaram em 2025–2026, e a bula brasileira não foi lida.
- Lembrar que o estado das capturas (`cycleEnabled`) deixa o ciclo **ligado**. O texto deve dizer que ele vem **desligado** na instalação.
