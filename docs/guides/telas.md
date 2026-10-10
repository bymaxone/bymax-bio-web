# Telas do app nos guias

> Especificação de **quais telas do Bymax Bio aparecem em cada guia**, de onde vêm e o que falta
> capturar. Fonte das capturas: iPhone 17 (iOS 26.5), build de desenvolvimento do
> `bymax-bio-mobile` @ `c60d228b`, coletadas em 2026-10-07 com dados **fictícios**. Os briefs descrevem o app em
> `23c7b5e6`; as telas que mudaram entre os dois commits estão em [Recapturas](#recapturas-depois-das-correções-no-mobile).
>
> **Plano**: [`docs/plans/guides-plan.md`](../plans/guides-plan.md) · **Briefs**: [`briefs/`](briefs/)
> · **Roteiros de captura**: [`capturas/`](capturas/)

---

## Regras para toda tela publicada

1. **Só dados fictícios.** Cenários de seed do app (`featureRichUser`, `cycleEnabled`), nunca dados
   reais. Relógio: o `now` fixo do seed se perde quando o app reinicia, e a preparação reinicia o app para
   remover o BPC-157; as capturas publicadas usam por isso o relógio real do dia, e uma leva inteira tem
   de sair no mesmo dia.
2. **Uma captura por idioma.** O texto da tela tem de estar no idioma da página: a versão `en` usa a
   captura `en`, a `es` usa a `es`. Nunca mostrar tela em português numa página em inglês ou espanhol
   (mesma regra de [`src/lib/screens.ts`](../../apps/landing/src/lib/screens.ts)).
3. **Formato publicado.** 804×1748 px, PNG 8-bit com paleta (`sharp` →
   `resize(804,1748,{kernel:'lanczos3'}).png({palette:true,quality:90,effort:10})`), servido sem
   otimização em tempo de execução, igual às telas atuais da landing.
4. **Dynamic Island.** `simctl io screenshot` não desenha a pílula. Telas exibidas dentro de
   `PhoneChrome` já recebem a moldura; telas exibidas soltas precisam da pílula
   composta (`rect x=276.5 y=27.5 w=251 h=73 rx=36.5 fill=rgb(8,8,9)` em 804×1748).
5. **Barra de status padronizada**: 11:11, Wi-Fi, 4 barras, bateria branca (`--batteryState
   discharging --batteryLevel 100`).
6. **Tela inteira, com a legenda apontando a região.** O artigo mostra cada tela dentro da moldura de
   celular, que tem a proporção da tela inteira; por isso `publicar.mjs` só reduz a captura 1206×2622 e
   as tabelas abaixo, onde dizem "recorte", marcam a região que a legenda e o texto alternativo devem
   destacar. Um recorte de verdade pede um componente próprio no artigo e sai da captura original, não
   da versão reduzida.
7. **Só Tirzepatida.** Toda captura publicada no site mostra **apenas a Tirzepatida** como
   medicamento (decisão do usuário, 2026-10-09). Telas de outro medicamento (catálogo de peptídeos,
   hormônios e vitaminas; mapa de aplicação intramuscular) não são publicadas: esses trechos dos guias
   ficam em texto. Os roteiros ainda não garantem a regra: todo cenário com dados ricos traz outro
   medicamento (`featureRichUser` cria BPC-157; `cycleEnabled` e `effectsByMedication`, semaglutida),
   e o seed roda de novo no início de cada roteiro. Medido em 2026-10-09: apagar o BPC-157 na mesma
   sessão deixa o Início com os números antigos até o app reabrir, e reabrir perde o idioma e o
   relógio fixos do seed. A preparação de `capturas/preparar.sh` resolve isso (GP1.1); as capturas
   do inventário continuam só como referência.
8. **Estado padrão.** `featureRichUser` deixa a atividade estimada e o ciclo **ligados** (estado
   herdado das execuções). O texto do guia deve dizer que os dois vêm **desligados** na instalação.
9. **Alt text** em `messages/{pt-BR,en,es}.json`, descrevendo o que a tela mostra (não "captura de tela").

---

## Inventário das capturas (pt-BR)

Arquivos originais (1206×2622) em `.claude/research/screens/pt-BR/` — pasta local ignorada pelo git;
os roteiros em [`capturas/flows/`](capturas/flows/) recriam todas.

| ID | Tela | O que mostra |
| --- | --- | --- |
| `10-home-1` | Início (topo) | saudação, sequência de dias, semana, próxima aplicação, resumo da semana |
| `11-home-2` | Início (meio) | bem-estar do dia, atividade estimada (card), últimos 14 dias |
| `12-home-3` | Início (fim) | igual a `11` (fim da rolagem) — descartável |
| `20-metrics-weight` | Métricas › Peso | gráfico 30d/90d/180d/Tudo e histórico |
| `21-metrics-measures` | Métricas › Medidas | cintura, quadril, peito, braço com mini-gráficos |
| `21b-metrics-measures-2` | Métricas › Medidas | igual a `21` — descartável |
| `22-metrics-effects` | Métricas › Efeitos | catálogo de efeitos por grupo com contagem |
| `22b-metrics-effects-2` | Métricas › Efeitos | resto do catálogo + histórico com intensidade |
| `23-metrics-nutrition` | Métricas › Nutrição | gráfico da semana (hidratação/calorias/proteína) e campos de hoje |
| `23b-metrics-nutrition-2` | Métricas › Nutrição | proteína, nota, histórico por dia |
| `30-progress-1` | Progresso | adesão diária (mapa de calor), peso |
| `30m-activity-methodology-1` | Folha "Como esta estimativa é calculada" | o que o percentual significa, de onde vêm os números |
| `30m-activity-methodology-2` | idem | onde a estimativa é frágil, o que a tela não diz |
| `31-progress-2` | Progresso | atividade estimada (medidor + curva), link da metodologia |
| `32-progress-3` | Progresso | medidas 2×2, análises avançadas, botão exportar |
| `33-progress-4` | Progresso | igual a `32` — descartável |
| `34-progress-advanced-1` | Análises avançadas | aberto: dose × efeitos |
| `35-progress-advanced-2` | Análises avançadas | "Efeitos" (agrupado por medicamento), bem-estar após aplicação (vazio) |
| `36-progress-advanced-3` | Análises avançadas | igual a `35` — descartável |
| `37-export-1` | Exportar | formato PDF/ZIP CSV, período 30/90/180/personalizado, seções |
| `38-export-2` | Exportar | idem, botão Gerar |
| `39-export-custom-period` | Exportar › Intervalo personalizado | seletor de datas |
| `40-catalog-1` | Catálogo | GLP-1 (com marcas), peptídeos de recovery, GH |
| `41-catalog-2` | Catálogo | GH, hormônios |
| `42-catalog-3` | Catálogo | hormônios, metformina, vitaminas injetáveis |
| `42b-catalog-4` | Catálogo | igual a `42` — descartável |
| `43-medication-new` | Novo medicamento | "Escolher do catálogo" × "Adicionar personalizado" + aviso "registra, não prescreve" |
| `44-medication-detail-1` | Detalhe do medicamento | histórico com dose e local por aplicação |
| `45-medication-detail-2` | Detalhe do medicamento | identidade (classe, via, unidade), esquema, rodízio, notas, lembrete |
| `46-medication-detail-3` | Detalhe do medicamento | igual a `45` — descartável |
| `47-medication-custom-1` | Medicamento personalizado | nome, classe, via, unidade, primeira aplicação, frequência, rodízio |
| `48-medication-custom-2` | idem | igual a `47` — descartável |
| `50-settings-1` | Ajustes | conta, recursos, sistema |
| `51-settings-2` | Ajustes | fim da lista, versão |
| `52-settings-notifications` | Notificações | lembretes ativos, horário padrão 08:00, pesagem semanal, por medicamento |
| `53-settings-tools` | Ferramentas | atividade estimada (interruptor + descrição) |
| `54-settings-health` | Saúde feminina | rastreio de ciclo, durações, limpar dados |
| `55-settings-privacy-1` | Privacidade & dados | dados de uso, relatórios de erro (interruptores), políticas |
| `56-settings-privacy-2` | Privacidade & dados | termos, versões online, apagar todos os dados |
| `57-settings-medications` | Medicamentos | ativos + adicionar |
| `58-settings-account` | Conta & perfil | idioma, unidades |
| `59-settings-appearance` | Aparência | ordem dos cards |
| `60-settings-about` | Sobre & suporte | versão, site, suporte, redes |
| `70-fab-menu` | Menu do botão + | aplicar, peso, medida, efeito, bem-estar |
| `71-application-form-1` | Registrar aplicação | medicamento, data/hora, dose "prescrita pelo seu médico", "Usar última dose", unidade |
| `72-application-bodymap-front` | Registrar aplicação | mapa do corpo (frente), último local, "Não informar" |
| `73-application-bodymap-back` | Registrar aplicação | mapa do corpo (costas) |
| `74-application-form-end` | Registrar aplicação | nota, Registrar |
| `75-effect-catalog` | Efeito › catálogo | grupos (gastrointestinal, apetite, energia, sono…) |
| `76-effect-log` | Registrar efeito | intensidade 1–5 (Moderado), medicamento, nota, vincular à última aplicação |
| `77-weight-log` | Registrar peso | peso + nota |
| `78-measure-log` | Botão + › Medida | abre Métricas › Medidas — descartável |
| `79-measure-waist-log` | Cintura › Histórico | registros com data, "Novo registro" |
| `79b-measure-waist-log-2` | idem | igual a `79` — descartável |
| `80-wellbeing-log` | Bem-estar | "Como foi hoje?" com 5 rostos |
| `90-home-cycle-1` | Início (ciclo ligado) | topo com Semaglutida |
| `91-home-cycle-2` | Início (ciclo ligado) | card do ciclo (fase, previsão), atalhos de registro |
| `92-home-cycle-3` | idem | igual a `91` — descartável |
| `93-metrics-cycle-1` | Métricas › Ciclo | calendário mensal |
| `94-metrics-cycle-2` | Métricas › Ciclo | mês atual com fases e legenda (menstrual, folicular, ovulatória, lútea, previsão) |
| `95-metrics-cycle-3` | idem | igual a `94` — descartável |
| `96-cycle-daylog` | Registro do dia | início/fim do período, sintoma, "ficam somente neste dispositivo" (a legenda leva a ressalva dos relatórios de erro) |

---

## Telas por guia

Legenda de estado: ✅ capturada (pt-BR, referência; a versão publicada vem da recaptura só com Tirzepatida) · 🔧 recapturar depois da correção no app · 📷 falta capturar.

### G01 — `glp-1-tracking` · Diário de GLP-1

| Ordem | Tela | Seção do guia | Estado |
| --- | --- | --- | --- |
| 1 | `10-home-1` (recorte: próxima aplicação + resumo) | o que o diário registra | ✅ |
| 2 | `71-application-form-1` | como registrar uma aplicação | ✅ / 🔧 (campo "Lote (opcional)") |
| 3 | `72-application-bodymap-front` | local de aplicação | ✅ |
| 4 | `44-medication-detail-1` | histórico | ✅ |
| 5 | `20-metrics-weight` | peso | ✅ |
| 6 | `76-effect-log` | sintomas | ✅ |
| 7 | `23-metrics-nutrition` | seção nutrição e hidratação | ✅ |
| 8 | `31-progress-2` (recorte do medidor) | seção atividade estimada → link G06 | ✅ |
| 9 | `37-export-1` | levar ao médico → link G03 | ✅ |

### G02 — `peptide-tracking` · Tracker de peptídeos

| Ordem | Tela | Seção | Estado |
| --- | --- | --- | --- |
| 1 | `43-medication-new` | catálogo × personalizado | ✅ |
| 2 | — (texto; o catálogo não é publicado, regra 7) | escolher do catálogo | — |
| 3 | `47-medication-custom-1` | entrada personalizada (classe, via, unidade, frequência) | ✅ |
| 4 | `71-application-form-1` | registrar aplicação | ✅ / 🔧 (campo "Lote (opcional)") |
| 5 | `73-application-bodymap-back` | locais e rodízio → link G08 | ✅ |
| 6 | `45-medication-detail-2` | esquema, rodízio, lembrete | ✅ |
| 7 | `52-settings-notifications` | lembretes por medicamento → link G09 | ✅ |
| 8 | `76-effect-log` | observações | ✅ |

### G03 — `doctor-report` · Relatório para a consulta

| Ordem | Tela | Seção | Estado |
| --- | --- | --- | --- |
| 1 | `30-progress-1` | onde fica o histórico | ✅ |
| 2 | `37-export-1` | escolher formato, período e seções | ✅ / 🔧 (seções de ciclo e bem-estar) |
| 3 | `39-export-custom-period` | período personalizado | ✅ |
| 4 | Folha de compartilhar com o PDF gerado (o app não tem etapa de conferência) | gerar e compartilhar | 📷 |
| 5 | Página de **exemplo fictício** do PDF (render do arquivo) | o que o relatório contém | 📷 |
| 6 | Conteúdo do ZIP (lista de CSVs) | PDF × CSV | 📷 |
| 7 | `34-progress-advanced-1` | análises que ajudam a conversa | ✅ |

### G04 — `on-device-privacy` · Registros no aparelho

| Ordem | Tela | Seção | Estado |
| --- | --- | --- | --- |
| 1 | Onboarding › privacidade (já no site: `onboardingAsset(locale,'04-privacy')`) | sem conta, registros no aparelho | ✅ (site) |
| 2 | `55-settings-privacy-1` | dados de uso e relatórios de erro (interruptores) | ✅ |
| 3 | `56-settings-privacy-2` | apagar todos os dados | ✅ |
| 4 | `37-export-1` | o arquivo sai só quando você exporta | ✅ |
| 5 | Confirmação de "Apagar todos os dados" (digitar a palavra) | apagar | 📷 |

### G05 — `dose-units-as-prescribed` · Unidades de dose

| Ordem | Tela | Seção | Estado |
| --- | --- | --- | --- |
| 1 | `71-application-form-1` (recorte: campo de dose + unidade + "Usar última dose") | registrar como prescrito | ✅ |
| 2 | `45-medication-detail-2` (recorte: "Unidade de dose", "vêm do catálogo") | de onde vem a unidade | ✅ |
| 3 | `47-medication-custom-1` (recorte: seletor de unidade mg/mcg/UI/mL) | medicamento personalizado | ✅ |

### G06 — `estimated-activity-explained` · Atividade estimada

| Ordem | Tela | Seção | Estado |
| --- | --- | --- | --- |
| 1 | `53-settings-tools` | vem desligada; onde ligar | ✅ |
| 2 | `31-progress-2` | o medidor Alta/Média/Baixa e a curva | ✅ |
| 3 | `30m-activity-methodology-1` | o que o percentual significa | ✅ |
| 4 | `30m-activity-methodology-2` | onde é frágil, o que não diz | ✅ |
| 5 | `11-home-2` (recorte do card) | card no Início | ✅ |
| 6 | Estado "registre pelo menos 3 aplicações" | quando aparece | 📷 |

### G07 — `log-and-report-side-effects` · Efeitos colaterais

| Ordem | Tela | Seção | Estado |
| --- | --- | --- | --- |
| 1 | `75-effect-catalog` | catálogo de efeitos | ✅ |
| 2 | `76-effect-log` | intensidade 1–5 e vínculo com a aplicação | ✅ |
| 3 | `22b-metrics-effects-2` | histórico | ✅ |
| 4 | `34-progress-advanced-1` | dose × efeitos | ✅ |
| 5 | `35-progress-advanced-2` | "Efeitos" agrupado por medicamento | ✅ |

### G08 — `injection-site-rotation` · Rodízio de locais

| Ordem | Tela | Seção | Estado |
| --- | --- | --- | --- |
| 1 | `72-application-bodymap-front` | mapa do corpo e último local | ✅ |
| 2 | `73-application-bodymap-back` | costas | ✅ |
| 3 | `44-medication-detail-1` | histórico de locais | ✅ |
| 4 | `45-medication-detail-2` (recorte: "Habilitar rotação de locais") | ligar/desligar o rodízio | ✅ |
| 5 | — (texto; sem captura de medicamento intramuscular, regra 7) | medicamentos intramusculares | — |

### G09 — `medication-reminders` · Lembretes

| Ordem | Tela | Seção | Estado |
| --- | --- | --- | --- |
| 1 | `52-settings-notifications` | lembretes gerais, horário padrão, pesagem semanal | ✅ |
| 2 | `45-medication-detail-2` (recorte: card Lembrete) | lembrete por medicamento | ✅ |
| 3 | `10-home-1` (recorte: próxima aplicação com contagem) | próxima aplicação | ✅ |
| 4 | Pedido de permissão de notificação do iOS | permissões | 📷 |
| 5 | Notificação recebida na tela de bloqueio | como o lembrete chega | 📷 |

### G10 — `consistent-weight-and-measurements` · Peso e medidas

| Ordem | Tela | Seção | Estado |
| --- | --- | --- | --- |
| 1 | `77-weight-log` | registrar peso | ✅ |
| 2 | `20-metrics-weight` | gráfico e histórico | ✅ |
| 3 | `21-metrics-measures` | quatro medidas | ✅ |
| 4 | Folha de nova medida com as instruções de como medir (`measures.protocol.*`) | medir sempre igual | 📷 |
| 5 | `79-measure-waist-log` | histórico da cintura | ✅ |
| 6 | `32-progress-3` (recorte medidas 2×2) | variação no período | ✅ |

### G11 — `daily-wellbeing-check-in` · Bem-estar diário

| Ordem | Tela | Seção | Estado |
| --- | --- | --- | --- |
| 1 | `80-wellbeing-log` | "Como foi hoje?" | ✅ |
| 2 | `11-home-2` (recorte do card) | card no Início | ✅ |
| 3 | Gráfico "Bem-estar após aplicação" **com dados** (≥3 semanas) | ler o gráfico | 📷 (títulos en/es já dizem "application"/"aplicación") |

### G12 — `testosterone-trt-log` · Diário de TRT

| Ordem | Tela | Seção | Estado |
| --- | --- | --- | --- |
| 1 | — (texto; sem captura de testosterona, regra 7) | escolher no catálogo, local IM, esquema da receita | — |
| 4 | `37-export-1` | levar ao médico | ✅ |

> Pela regra 7, o G12 não mostra telas de testosterona; o fluxo é descrito em texto.

### G13 — `injectable-vitamins-log` · Vitaminas injetáveis

| Ordem | Tela | Seção | Estado |
| --- | --- | --- | --- |
| 1 | — (texto; sem captura de vitaminas, regra 7) | catálogo, frequência como prescrita, registrar | — |

### G14 — `menstrual-cycle-alongside-treatment` · Ciclo junto ao tratamento

| Ordem | Tela | Seção | Estado |
| --- | --- | --- | --- |
| 1 | `54-settings-health` | ligar o rastreio (vem desligado) | ✅ |
| 2 | `96-cycle-daylog` | registrar início/fim e sintomas; "ficam somente neste dispositivo", com a ressalva dos relatórios de erro na legenda | ✅ |
| 3 | `94-metrics-cycle-2` | calendário, fases estimadas, previsão | ✅ / 🔧 (fase "(estimada)" e legenda) |
| 4 | `91-home-cycle-2` (recorte do card) | card no Início | ✅ |
| 5 | Gráficos "Peso por fase" e "Bem-estar por fase" | cruzar com peso e bem-estar | 📷 |

### G15 — `evaluate-health-app-privacy` · Avaliar a privacidade de um app de saúde

| Ordem | Tela | Seção | Estado |
| --- | --- | --- | --- |
| 1 | `55-settings-privacy-1` | exemplo: o que procurar nos ajustes de um app | ✅ |
| — | Rótulos de privacidade das lojas | **não** usar captura das lojas (marca/terceiros); descrever em texto | — |

---

## Capturas pendentes (consolidado)

| # | Captura | Guia | Como obter |
| --- | --- | --- | --- |
| 1 | Todas as telas usadas, em **en** e **es** | todos | rodar os roteiros com `LOCALE=en` / `LOCALE=es`; trocar os toques por texto pelos rótulos do idioma (ou por `testID`) |
| 2 | Folha de compartilhar com o PDF e página de exemplo | G03 | Exportar › Gerar no simulador; a folha de compartilhar abre direto com o PDF; salvar o arquivo e renderizar a página 1 |
| 3 | Lista de CSVs do ZIP | G03 | gerar ZIP e listar o conteúdo (pode ser tabela em HTML em vez de captura) |
| 4 | Confirmação de apagar dados | G04 | Ajustes › Privacidade › Apagar todos os dados (não confirmar) |
| 5 | Estado "registre pelo menos 3 aplicações" | G06 | cenário com < 3 aplicações (`twoApplications`) |
| 6 | Folha de nova medida com instruções | G10 | Métricas › Medidas › card › "Novo registro" |
| 7 | Bem-estar após aplicação com dados | G11 | GP1.1: `effectsByMedication` tem bem-estar, mas traz semaglutida |
| 10 | Gráficos por fase do ciclo | G14 | GP1.1: `cycleEnabled` traz semaglutida; Progresso › Análises avançadas |
| 11 | Permissão e notificação do iOS | G09 | instalação nova; salvar um medicamento do catálogo com lembrete ligado (é quando o app pede a permissão); aceitar; disparar lembrete com relógio próximo |

## Recapturas depois das correções no mobile

As correções enviadas à sessão do mobile (20 itens, 2026-10-07) já estão no app em `23c7b5e6` e mudam
telas usadas aqui. Recapturar: `71` (campo "Lote (opcional)"), `37`/`38` (seções opcionais de ciclo e
bem-estar; sem preset "tudo"), `35` com dados (título do gráfico de bem-estar em en/es), `94` (fase
"(estimada)" e legenda), `23b` (placeholder "Observação do dia"). `47` não muda: a unidade já aparece
como "UI" em pt-BR.
