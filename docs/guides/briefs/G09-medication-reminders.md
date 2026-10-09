# G09 — Lembretes de aplicação no Android e no iPhone

> **Slug**: `medication-reminders` · **Onda**: 2 · **Status**: 📋 Brief pronto · **Títulos**: pt-BR "Lembretes de aplicação no Android e no iPhone: como configurar e por que podem falhar" / en "Medication reminders on Android and iPhone: setup and why they can fail" / es "Recordatorios de aplicación en Android y iPhone: cómo configurarlos y por qué pueden fallar" · **Depende de**: captura pendente nº 11 de `telas.md` (pedido de permissão e notificação do iOS) e nº 1 (en/es)

## Intenção

A pergunta típica é: "Configurei o lembrete e ele não tocou. O que aconteceu?". O guia mostra onde ligar o lembrete de cada medicamento, onde fica o interruptor geral e o check-in semanal de peso e medidas, e como chega a notificação. A parte mais útil é um roteiro de diagnóstico: permissão, bateria e Foco. No Android e no iOS, é o sistema operacional que decide se o aviso toca.

O guia também é honesto sobre o alcance. O lembrete ajuda a lembrar do **seu** esquema, mas não o define. O horário padrão (08:00) e a frequência sugerida pelo catálogo são pontos de partida editáveis, não recomendações. A evidência de que lembretes melhoram a adesão é modesta. O app não tem opção de "adiar" (snooze).

## Resposta direta

O Bymax Bio cria os lembretes como notificações locais, no próprio aparelho, sem servidor e sem e-mail. Cada medicamento tem um lembrete próprio, com liga/desliga e horário. Há também um interruptor geral e um lembrete semanal para pesar e medir. Para o aviso chegar, o sistema precisa permitir notificações do app, e ajustes de bateria ou Foco podem atrasá-lo ou segurá-lo. Ajuste o horário conforme a sua prescrição.

## O que o app faz (fatos verificados)

Fonte: fatos de produto confirmados no código mobile (brief da tarefa) e `telas.md`.

- **Lembrete por medicamento.** Cada medicamento tem liga/desliga e horário próprio. O horário padrão (08:00) preenche o de medicamentos novos e define o do check-in semanal; mudá-lo não altera medicamentos já configurados. Fica no card "Lembrete" (en "Reminder"; es "Recordatorio") do detalhe do medicamento (`45-medication-detail-2`, recorte) e na lista de Ajustes › Notificações (`52-settings-notifications`).
- **Interruptor geral** "Lembretes ativos" (en "Reminders enabled"; es "Recordatorios activos") e **horário padrão** "Horário padrão" (en "Default time"; es "Hora predeterminada"), em Ajustes › Notificações (`52-settings-notifications`). Desligar o interruptor geral cancela todos os avisos, inclusive o check-in semanal, e mantém a configuração de cada medicamento.
- **Check-in semanal de peso e medidas**, "Pesagem semanal" (en "Weekly check-in"; es "Pesaje semanal"), com segunda-feira como dia padrão (`52-settings-notifications`).
- **Permissão.** O app pede a permissão de notificação só em dois momentos: ao salvar um medicamento do catálogo com o lembrete ligado e ao ligar "Lembretes ativos". Não pede no onboarding, ao criar medicamento personalizado nem no detalhe do medicamento. Com a permissão negada, Ajustes › Notificações mostra "Permissão não concedida" e o botão "Abrir ajustes do sistema".
- **Agendamento.** Diária, semanal e dias da semana fixos usam aviso repetitivo; as demais, avisos avulsos datados; máximo de 40 pendentes. O app não pede permissão de alarme exato no Android (do 12 em diante os lembretes não são exatos; no 11 e anteriores a biblioteca de notificações usa alarme exato) nem usa o nível "Time Sensitive" no iOS.
- **Fuso e horário de verão.** O lembrete segue o horário local de parede, e a mudança de horário de verão é tratada. Uma troca de fuso só é aplicada na próxima abertura do app, no próximo registro ou na próxima edição.
- **Só notificações locais.** Não há servidor, push remoto nem e-mail.
- **Tocar na notificação abre a tela relacionada**: o lembrete de medicamento abre o formulário de nova aplicação com aquele medicamento; o de peso abre Métricas › Peso.
- **Próxima aplicação** no Início, com contagem, calculada pela última aplicação (ou pela data de início) mais o intervalo da frequência cadastrada (`10-home-1`, recorte).
- **Não há "adiar" (snooze)** no app.
- Sem conta: os lembretes e os registros ficam no aparelho.

## Estrutura do guia

| Âncora | H2 (pt-BR) | O que cobre | Fatos/refs | Tela |
|---|---|---|---|---|
| `how-reminders-work` | Como os lembretes funcionam | Notificação local, criada no aparelho. Tocar abre o registro da aplicação (ou Métricas › Peso). Sem servidor | app | — |
| `per-medication-reminder` | Ligar o lembrete de um medicamento | Liga/desliga e horário no detalhe do medicamento. O horário vem da sua prescrição | app; [11] [12] | `45-medication-detail-2` (recorte: card Lembrete) |
| `general-settings` | Interruptor geral e horário padrão | Ajustes › Notificações. 08:00 é o ponto de partida para medicamentos novos. Desligar o geral cancela tudo e preserva a configuração de cada medicamento | app | `52-settings-notifications` |
| `weekly-check-in` | O lembrete semanal de peso e medidas | Segunda-feira por padrão, e editável. Não é uma frequência recomendada. Link para o G10 | app | `52-settings-notifications` |
| `next-application` | A próxima aplicação no Início | O card com contagem: última aplicação (ou início) mais o intervalo da frequência cadastrada | app | `10-home-1` (recorte) |
| `permissions` | Permissões no Android e no iPhone | Quando o app pede a permissão (ao salvar medicamento do catálogo com lembrete ou ao ligar "Lembretes ativos"); o aviso "Permissão não concedida" e o atalho para os ajustes do sistema. Android 13+: notificações desligadas até você permitir. iOS: a autorização pode ser mudada a qualquer momento | [1] [4] | 📷 pedido de permissão do iOS (pendente nº 11) |
| `why-a-reminder-may-not-fire` | Por que um lembrete pode não tocar | Roteiro: permissão; bateria e Doze; Foco e Resumo Programado; aparelho desligado | [1] [2] [3] [4] [5] [6] | 📷 notificação na tela de bloqueio (pendente nº 11) |
| `what-reminders-do-not-do` | O que um lembrete não faz | Não garante a adesão. A evidência é modesta e heterogênea. Não define dose nem horário | [7] [8] [9] [10] [11] [12] | — |
| `questions` | Perguntas práticas | Ver abaixo | — | — |

## Fatos-chave com fonte

- **Android 13+**: as notificações ficam **desligadas por padrão** até o usuário conceder a permissão [1].
- **Android 14**: o alarme exato fica **negado por padrão** na maioria das instalações novas [2]. O Bymax Bio não pede permissão de alarme exato, então esse ajuste não entra no guia.
- **Modo Doze**: adia alarmes comuns para a próxima janela de manutenção [3]. Bateria e otimização podem atrasar o aviso.
- **iOS**: "People can change your app's authorization settings at any time" [4]. O Foco e o Resumo Programado podem segurar avisos que não sejam "Time Sensitive" [5]. O Bymax Bio não usa esse nível, então o passo do roteiro é conferir se o Foco ou o Resumo permitem o app.
- **iOS, avisos pendentes**: o sistema mantém só 64 notificações locais pendentes por app, segundo um engenheiro da Apple no fórum [6]. O app limita os próprios avisos pendentes a 40, então esse teto não entra no roteiro.
- **Lembretes ajudam pouco, e a evidência é heterogênea.**
  - Mensagens de texto tiveram OR de 2,11 sobre a adesão, que caiu para **1,68** após ajuste por viés de publicação. As medidas eram autorrelatadas e os ensaios, curtos [7].
  - Apps tiveram OR de 2,12 em adesão autorrelatada, em 9 ECRs [8].
  - Uma meta-análise de 26 ECRs achou OR de 2,37, com SMD de 0,28 [9].
  - A Cochrane conclui que as intervenções de adesão são "mostly complex and not very effective" [10].
  - Nenhuma revisão trata de dose semanal injetável, e o Bymax Bio não foi estudado.
- **O horário é do usuário, e isso tem leitura regulatória.** A FDA coloca em discricionariedade de fiscalização os "Software functions that keep track of medications and provide user-configured reminders" [11]. A ANVISA põe lembretes com agenda e histórico fora da regulação de dispositivo (Q16) [12]. Daí a frase do guia: o horário padrão e a frequência do catálogo são pontos de partida editáveis.
- **Peso semanal não é recomendação.** Nenhuma fonte encontrada define com que frequência pesar durante o tratamento. O check-in de segunda-feira é só um ajuste do app.

## Terminologia pt-BR / en / es

| Conceito | pt-BR | en | es |
|---|---|---|---|
| Lembrete | lembrete | reminder | recordatorio |
| Notificação local | notificação local (criada no aparelho) | local notification | notificación local |
| Permissão de notificação | permissão de notificações | notification permission | permiso de notificaciones |
| Foco (iOS) | Foco | Focus | Concentración (conferir) |
| Resumo programado (iOS) | Resumo Programado (conferir) | Scheduled Summary | Resumen programado (conferir) |
| Otimização de bateria | otimização de bateria | battery optimization | optimización de batería |
| Check-in semanal | "Pesagem semanal" | "Weekly check-in" | "Pesaje semanal" |
| Interruptor geral | "Lembretes ativos" | "Reminders enabled" | "Recordatorios activos" |
| Horário padrão | "Horário padrão" | "Default time" | "Hora predeterminada" |
| Card do medicamento | "Lembrete" | "Reminder" | "Recordatorio" |
| Permissão negada (Ajustes) | "Permissão não concedida" / "Abrir ajustes do sistema" | "Permission not granted" / "Open system settings" | "Permiso no concedido" / "Abrir configuración del sistema" |

## O que não afirmar

| Frase proibida | Por quê | Alternativa segura |
|---|---|---|
| "Adiar", "soneca", "snooze", "lembrar em 10 minutos" | O app não tem esse recurso | Não mencionar |
| "Libere os alarmes exatos" ou "marque o app como Sensível ao Tempo" | O app não pede permissão de alarme exato nem usa o nível Time Sensitive | Descrever permissão, bateria e Foco |
| "O lembrete sempre toca na hora", "garantido" | Depende de permissões e ajustes do sistema [1] [2] [3] [4] [5] | "Depende das permissões e dos ajustes do aparelho" |
| "Lembretes dobram a adesão" ou "ajudam a emagrecer" | OR ajustado de 1,68, medidas autorrelatadas, sem estudo com GLP-1 [7] [10] | "Ajudam a lembrar do seu esquema; o efeito em estudos é modesto" |
| "08:00 é o melhor horário" ou "aplique na frequência do catálogo" | São pontos de partida editáveis | "Ajuste conforme a sua prescrição" |
| "Pese-se toda segunda-feira" como recomendação | Nenhuma fonte define a frequência | "O dia do check-in é um ajuste; mude se quiser" |
| "Chega por e-mail", "vem do nosso servidor", "sincroniza com outro aparelho" | Notificação só local, sem conta | "Criada no próprio aparelho" |
| "Esqueceu a dose? Aplique assim que lembrar" | Conselho de dose esquecida (issue #77) | "Dose esquecida: siga a bula e o seu profissional" |
| Instruções para o app ignorar o modo silencioso ou o Foco | O app não usa nenhum mecanismo para isso | Descrever só os ajustes do sistema |
| "Apple/Google exigem que o app…" sem fonte | Sem verificação | Citar a documentação do sistema |

## Perguntas práticas

1. **O lembrete não tocou. Por onde começo?** Pelo roteiro de diagnóstico, na ordem: (1) notificações do Bymax Bio permitidas no sistema; (2) lembrete do medicamento e interruptor geral ligados no app; (3) no Android, bateria sem restrição; (4) no iPhone, Foco e Resumo Programado; (5) aparelho ligado na hora marcada.
2. **Neguei a permissão sem querer. Como volto atrás?** Em Ajustes › Notificações, o app mostra "Permissão não concedida" e o botão "Abrir ajustes do sistema", que leva aos ajustes de notificação do Bymax Bio no aparelho.
3. **Mudei de fuso horário ou o horário de verão mudou. O lembrete acompanha?** O lembrete segue o horário local do aparelho, e a mudança de horário de verão é tratada. Depois de trocar de fuso, abra o app (ou registre algo) para que os lembretes sejam reagendados no fuso novo.
4. **Tenho dois medicamentos em horários diferentes. Dá?** Sim. Cada medicamento tem o seu lembrete e o seu horário.
5. **Desliguei o interruptor geral. Os lembretes por medicamento somem?** Os avisos param, inclusive o da pesagem semanal, mas a configuração de cada medicamento fica guardada e volta a valer quando você religa.
6. **Lembrete de peso: posso trocar o dia?** Sim, a segunda-feira é só o padrão. Nenhuma fonte define com que frequência pesar.

## Links internos

- `/guides/glp-1-tracking` e `/guides/peptide-tracking`: os dois pilares, onde o lembrete aparece no fluxo do medicamento.
- `/guides/consistent-weight-and-measurements`: o check-in semanal (só depois de publicado; até lá, sem link).
- `/guides/on-device-privacy`: notificação local, sem conta.
- `/guides/dose-units-as-prescribed`: esquema e dose vêm da prescrição.

## Metadados (rascunho)

| Locale | Title (≤60) | Description (≤160) |
|---|---|---|
| pt-BR | Lembretes de aplicação: configurar e resolver falhas | Como ligar o lembrete de cada medicamento no Android e no iPhone, e o que verificar quando a notificação não chega. |
| en | Medication reminders: setup and why they can fail | How to turn on a reminder for each medication on Android and iPhone, and what to check when the notification doesn't arrive. |
| es | Recordatorios de aplicación: configurar y resolver fallos | Cómo activar el recordatorio de cada medicamento en Android y iPhone, y qué revisar cuando la notificación no llega. |

## Referências

1. Android Developers. Notification runtime permission. https://developer.android.com/develop/ui/views/notifications/notification-permission [verificado]
2. Android Developers. Schedule exact alarms are denied by default (Android 14). https://developer.android.com/about/versions/14/changes/schedule-exact-alarms [verificado]
3. Android Developers. Optimize for Doze and App Standby. https://developer.android.com/training/monitoring-device-state/doze-standby [verificado]
4. Apple Developer. Asking permission to use notifications. https://developer.apple.com/documentation/usernotifications/asking-permission-to-use-notifications [verificado]
5. Apple Developer. UNNotificationInterruptionLevel.timeSensitive. https://developer.apple.com/documentation/usernotifications/unnotificationinterruptionlevel/timesensitive [verificado]
6. Apple Developer Forums. Thread 811171 (teto de 64 notificações pendentes; resposta de engenheiro da Apple, jan/2026). https://developer.apple.com/forums/thread/811171 [verificado; não é documentação formal]
7. Thakkar J, Kurup R, Laba TL, et al. Mobile Telephone Text Messaging for Medication Adherence in Chronic Disease: A Meta-analysis. JAMA Intern Med. 2016;176(3):340-349. doi:10.1001/jamainternmed.2015.7667. PMID 26831740. https://pubmed.ncbi.nlm.nih.gov/26831740/ [verificado: resumo]
8. Armitage LC, Kassavou A, Sutton S. Do mobile device apps designed to support medication adherence demonstrate efficacy? A systematic review of randomised controlled trials, with meta-analysis. BMJ Open. 2020;10(1):e032045. doi:10.1136/bmjopen-2019-032045. PMID 32005778. https://pubmed.ncbi.nlm.nih.gov/32005778/ [verificado: resumo]
9. Kim SK, Park SY, Hwang HR, Moon SH, Park JW. Effectiveness of Mobile Health Intervention in Medication Adherence: a Systematic Review and Meta-Analysis. J Med Syst. 2025;49:13. doi:10.1007/s10916-024-02135-2. PMID 39821698. https://pubmed.ncbi.nlm.nih.gov/39821698/ [verificado: resumo]
10. Nieuwlaat R, Wilczynski N, Navarro T, et al. Interventions for enhancing medication adherence. Cochrane Database Syst Rev. 2014;(11):CD000011. doi:10.1002/14651858.CD000011.pub4. PMID 25412402. https://pubmed.ncbi.nlm.nih.gov/25412402/ [verificado: resumo; não foi checado se há atualização posterior]
11. U.S. Food and Drug Administration. Policy for Device Software Functions and Mobile Medical Applications. 28 Sep 2022. https://www.fda.gov/media/80958/download [verificado]
12. Agência Nacional de Vigilância Sanitária. Perguntas & Respostas – RDC nº 657/2022 (v1, 01/09/2022), pergunta 16. https://www.gov.br/anvisa/pt-br/assuntos/noticias-anvisa/2022/software-como-dispositivo-medico-perguntas-e-respostas/perguntas-respostas-rdc-657-de-2022-v1-01-09-2022.pdf/@@download/file [verificado]

**Substituições por locale.**
- pt-BR: a ref. 12 (ANVISA) vem primeiro na seção regulatória, e a ref. 11 é opcional.
- en e es: a ref. 11 (FDA) basta. A ref. 12 sai da versão en; na es, decidir entre manter a FDA e citar só o comportamento.
- Os nomes de menu do sistema em pt-BR e es ("Foco", "Concentración", "Resumo Programado", "Resumen programado") **não foram verificados**. Conferir no aparelho antes de citar.

**Não usar:** o comportamento de fabricantes específicos (Samsung, Xiaomi) para matar apps em segundo plano, porque não há fonte oficial. Também não usar a política do Google Play para `USE_EXACT_ALARM`: o app não pede permissão de alarme exato.

## Pendências antes de escrever

1. **Permissões e agendamento no código** — verificado (`src/features/reminders/`, `src/features/settings/sections/NotificationsSection.tsx`): o app pede a permissão só ao salvar um medicamento do catálogo com lembrete ligado ou ao ligar "Lembretes ativos" e, se negada, mostra "Permissão não concedida" com "Abrir ajustes do sistema"; não pede permissão de alarme exato nem usa "Time Sensitive"; diária, semanal e dias da semana fixos repetem, as demais usam avisos avulsos datados; máximo de 40 pendentes. O roteiro ficou só com permissão, bateria/Doze, Foco/Resumo e aparelho desligado.
2. **"Adiar"** — verificado: o recurso foi removido do app. Nenhum texto do guia o menciona.
3. **Captura pendente nº 11** (`telas.md`): pedido de permissão do iOS e notificação na tela de bloqueio, numa instalação nova, salvando um medicamento do catálogo com lembrete ligado para disparar o pedido. Captura Android equivalente: não está no plano de capturas; decidir se o guia usa só texto para o Android.
4. **Comportamentos no código** — verificado: o lembrete de medicamento abre o formulário de nova aplicação com aquele medicamento e o de peso abre Métricas › Peso; o interruptor geral cancela tudo, inclusive a pesagem semanal, e preserva a configuração por medicamento; horário local com horário de verão tratado, e troca de fuso aplicada só na próxima abertura, registro ou edição.
5. **Strings do app** — verificado nos três idiomas: "Lembretes ativos"/"Reminders enabled"/"Recordatorios activos"; "Horário padrão"/"Default time"/"Hora predeterminada"; "Pesagem semanal"/"Weekly check-in"/"Pesaje semanal"; "Lembrete"/"Reminder"/"Recordatorio". Falta a captura pendente nº 1.
6. **Próxima aplicação** — verificado: o card usa a última aplicação (ou a data de início) mais o intervalo da frequência cadastrada.
