# Roadmap — Guias do bymax.bio

> **Spec de origem**: issue [#77](https://github.com/bymaxone/bymax-bio-web/issues/77) — hub de Guias
> trilíngue (estrutura, rotas, SEO, regras editoriais). Este plano estende a #77 de 4 para **15 guias**
> e reúne todo o material levantado para escrevê-los.
>
> **Material de apoio** (tudo em [`docs/guides/`](../guides/)):
>
> 1. [`docs/guides/briefs/`](../guides/briefs/) — um brief por guia (intenção, estrutura, fatos com
>    fonte, terminologia pt/en/es, o que não afirmar, referências, telas, pendências).
> 2. [`docs/guides/telas.md`](../guides/telas.md) — quais telas do app aparecem em cada guia, inventário
>    das capturas e o que falta capturar.
> 3. [`docs/guides/research/`](../guides/research/) — os dois relatórios de pesquisa (rodada 1: guias
>    base; rodada 2: guias novos) e as notas brutas com cada fonte verificada (em inglês).
> 4. [`docs/guides/capturas/`](../guides/capturas/) — roteiros Maestro que recriam as capturas.
>
> **Última atualização**: 2026-10-07 · **Status**: ✅ Aprovado (2026-10-07) — GP2 e GP3 liberadas em paralelo

---

## Legenda de status

| Emoji | Significado  |
| ----- | ------------ |
| 📋    | A fazer      |
| 🔄    | Em andamento |
| 👀    | Em revisão   |
| ✅    | Concluído    |
| ⛔    | Bloqueado    |
| 🟡    | Parcial      |

---

## Progresso

**Geral**: 🔄 3 / 8 fases concluídas (GP1–GP3 salvo 1.2) · 15 guias escritos nos três idiomas, 13 prontos para ir ao ar
na PR da `feat/guides-hub`; G11 e G12 seguem rascunho até as revisões humanas dos briefs.
**Próximo passo**: merge da PR dos guias e do roteiro de captura (feito pelo dono do repositório), deploy,
pós-deploy e IndexNow (GP4.2–4.3); depois as revisões de G11 (leitura nativa do quadro de crise em es) e
G12 (revisão de publicidade no Brasil), e as capturas 📷 restantes (GP1.2).
**Bloqueado**: nada além das revisões humanas citadas.

---

## Painel de fases

| ID  | Fase                                                          | Status  | Progresso | Tamanho | Atualizado |
| --- | ------------------------------------------------------------- | ------- | --------- | ------- | ---------- |
| GP0 | Pré-requisitos: correções no app, decisões, checagens manuais | 🔄 Em andamento | 2/5 | M       | 2026-10-09 |
| GP1 | Capturas finais pt-BR/en/es e preparo dos assets              | 🔄 Em andamento | 3/4 | M       | 2026-10-10 |
| GP2 | Redação da onda 1 (G01–G04) nos três idiomas e cópia do site  | ✅ Concluída | 5/5 | L       | 2026-10-10 |
| GP3 | Infraestrutura dos guias (issue #77)                          | ✅ Concluída | 7/7 | L       | 2026-10-10 |
| GP4 | Publicação da onda 1 e verificação pós-deploy                 | 🔄 Em andamento | 0/3 | S       | 2026-10-10 |
| GP5 | Onda 2 (G05–G10)                                              | 🔄 Em andamento | 6/6 escritos | L       | 2026-10-10 |
| GP6 | Onda 3 (G11–G15)                                              | 🔄 Em andamento | 5/5 escritos | L       | 2026-10-10 |
| GP7 | Manutenção contínua                                           | 📋 A fazer | —      | S       | 2026-10-07 |

---

## Escopo — os 15 guias

Slugs estáveis em inglês, iguais nos três idiomas (`/guides/<slug>`, `/en/guides/<slug>`,
`/es/guides/<slug>`), como define a #77. Numeração GNN igual à dos relatórios de pesquisa.

| ID  | Slug                                    | Título de trabalho (pt-BR)                          | Onda | Brief                                                                  |
| --- | --------------------------------------- | --------------------------------------------------- | ---- | ---------------------------------------------------------------------- |
| G01 | `glp-1-tracking`                        | Diário de GLP-1: aplicações, peso e sintomas        | 1    | [G01](../guides/briefs/G01-glp-1-tracking.md)                          |
| G02 | `peptide-tracking`                      | Tracker de peptídeos: registros e lembretes         | 1    | [G02](../guides/briefs/G02-peptide-tracking.md)                        |
| G03 | `doctor-report`                         | Como preparar seu relatório para a consulta         | 1    | [G03](../guides/briefs/G03-doctor-report.md)                           |
| G04 | `on-device-privacy`                     | Como o Bymax Bio guarda seus registros no aparelho  | 1    | [G04](../guides/briefs/G04-on-device-privacy.md)                       |
| G05 | `dose-units-as-prescribed`              | Unidades de dose: registre exatamente como prescrito | 2   | [G05](../guides/briefs/G05-dose-units-as-prescribed.md)                |
| G06 | `estimated-activity-explained`          | Atividade estimada: o que a curva mostra e o que não | 2   | [G06](../guides/briefs/G06-estimated-activity-explained.md)            |
| G07 | `log-and-report-side-effects`           | Como registrar efeitos colaterais e notificá-los    | 2    | [G07](../guides/briefs/G07-log-and-report-side-effects.md)             |
| G08 | `injection-site-rotation`               | Rodízio de locais de aplicação com o mapa do corpo  | 2    | [G08](../guides/briefs/G08-injection-site-rotation.md)                 |
| G09 | `medication-reminders`                  | Lembretes no iPhone e no Android                    | 2    | [G09](../guides/briefs/G09-medication-reminders.md)                    |
| G10 | `consistent-weight-and-measurements`    | Peso e medidas: como medir sempre do mesmo jeito    | 2    | [G10](../guides/briefs/G10-consistent-weight-and-measurements.md)      |
| G11 | `daily-wellbeing-check-in`              | Bem-estar diário                                    | 3    | [G11](../guides/briefs/G11-daily-wellbeing-check-in.md)                |
| G12 | `testosterone-trt-log`                  | Diário de TRT                                       | 3    | [G12](../guides/briefs/G12-testosterone-trt-log.md)                    |
| G13 | `injectable-vitamins-log`               | Vitaminas injetáveis (B12)                          | 3    | [G13](../guides/briefs/G13-injectable-vitamins-log.md)                 |
| G14 | `menstrual-cycle-alongside-treatment`   | Ciclo menstrual junto ao tratamento                 | 3    | [G14](../guides/briefs/G14-menstrual-cycle-alongside-treatment.md)     |
| G15 | `evaluate-health-app-privacy`           | Como avaliar a privacidade de um app de saúde       | 3    | [G15](../guides/briefs/G15-evaluate-health-app-privacy.md)             |

**Seções, não guias**: nutrição e hidratação (dentro de G01, âncora `nutrition-and-hydration`);
atividade estimada resumida em G01 com link para G06; abrir o CSV no Excel/Sheets (dentro de G03);
lote da caneta (dentro de G01, via campo "Lote (opcional)" da aplicação, sem dizer que o lote autentica a caneta); descarte de agulhas (dentro de G08).

**Fora de escopo, por decisão**: guia de backup/troca de aparelho (o app desativa backup — não há o
que restaurar); calculadora de reconstituição (só Android, rejeitada pela Apple na 1.4.2, e a #77
proíbe); status regulatório de peptídeos como página própria (vira quadro datado em G02); páginas por
marca; artigos médicos gerais (reganho de peso, dietas, protocolos); guias para estradiol,
progesterona, somatropina e metformina (sem pesquisa nesta rodada).

**Contagem de URLs**: 12 atuais + 3 hubs + 15 guias × 3 idiomas = **60 URLs canônicas** com tudo
publicado (27 ao fim da onda 1, como a #77 prevê; 45 ao fim da onda 2).

---

## Grafo de dependências

```
GP0 (correções no app, decisões, checagens) ─┬─> GP1 (capturas finais + assets) ─┐
                                              │                                    ├─> GP4 (publicar onda 1) ─> GP5 (onda 2) ─> GP6 (onda 3) ─> GP7
GP2 (redação onda 1) ─────────────────────────┤                                    │
GP3 (infra #77) ──────────────────────────────┴────────────────────────────────────┘
```

- **GP2 e GP3 andam em paralelo** desde já: redação não depende de código e a infra não depende do
  texto final (usa o brief para a estrutura de seções).
- **GP1 espera GP0** nas telas marcadas 🔧 em [`telas.md`](../guides/telas.md) e a GP1.1 (só
  Tirzepatida) em todas: as telas ✅ são referência, e a versão publicada sai da recaptura.
- **GP5/GP6** reaproveitam toda a infra de GP3 — cada guia novo é conteúdo nos catálogos + entrada no
  registro + assets, sem código novo.

---

## Convenções globais

### Editoriais (valem para todo guia)

1. **Escopo de software.** O guia explica como usar o app num tratamento que a pessoa já segue com
   orientação profissional. Nunca recomenda tratamento, dose, intervalo, o que fazer após dose
   esquecida, ciclos, protocolos, reconstituição ou fornecedor; nunca diz que o app melhora resultado
   clínico, adesão ou segurança (nenhuma fonte sustenta isso — conclusão das duas rodadas).
2. **Resposta direta no início**, intenção distinta por guia, H2 úteis, passos reais, limitações,
   guias relacionados e CTA de download (`#download`, que leva aos badges do rodapé).
3. **Fatos de produto só se verificados** no código atual do mobile ou numa captura. Os briefs listam
   os fatos verificados; qualquer fato novo precisa de leitura de código antes de entrar.
4. **Afirmação de saúde só com fonte** listada no brief, com a marca de verificação preservada. Fonte
   marcada "não verificado" ou "só metadados" não entra no texto publicado até ser aberta.
5. **"O que não afirmar"** de cada brief é checklist de revisão obrigatório.
6. **Marcas** só quando necessárias, com o aviso de marcas de terceiros (proprietários: Novo Nordisk
   A/S — Ozempic, Wegovy, Victoza, Saxenda; Eli Lilly and Company — Mounjaro, Zepbound, Trulicity) e
   princípio ativo primeiro.
7. **Telemetria**: "pseudônima", ligada por padrão com interruptores para desligar; nunca "anônima",
   "só com consentimento" ou "nada sai do aparelho". Toda frase dizendo que um dado de saúde fica
   fora da telemetria, só sai por exportação ou não chega a ninguém vale para os eventos de uso e leva
   a ressalva dos relatórios de erro (filtro de palavras-chave ainda não conferido em produção),
   inclusive quando cita um texto do app ou mostra uma tela com essa promessa.
8. **Datas reais.** Byline da organização Bymax (sem revisor médico inventado). Data de revisão só a
   real; afirmações regulatórias que mudaram em 2025–2026 levam "situação em <mês/ano>" e entram no
   calendário de revisão (GP7). Nunca "atualizado hoje" pelo relógio do build.
9. **Três idiomas escritos, não traduzidos.** pt-BR primeiro; en e es com redação natural e fontes
   locais quando o brief indicar (ANVISA/AEMPS/CIMA nas versões pt-BR/es).
10. **Toda prosa, título, descrição, legenda, alt text e rótulo** nos catálogos
    `messages/{pt-BR,en,es}.json`, com paridade verificada por `check:i18n`.
11. **Link para outro guia só depois que ele for publicado.** As setas "→ Gxx" das tabelas de
    estrutura e a lista de links internos de cada brief indicam o destino final; enquanto o guia de
    destino não estiver no ar (de onda posterior ou da mesma onda, publicado depois), o trecho sai
    sem o link (sem link quebrado nem "em breve"). Os guias da onda 1 vão ao ar no mesmo deploy
    (GP4); nas ondas 2 e 3, cada publicação acrescenta os links que os guias já publicados guardavam
    para ela (GP5, GP6).
12. **Recurso de um país sai com o país nomeado.** Cada página de idioma atende a família toda
    (não há página regional: en-GB lê a en, pt-PT a pt-BR, a América Latina a es), então canal de
    notificação, linha de apoio, compra segura ou regra de descarte citados por idioma dizem de que país
    são e, quando o leitor precisa agir por eles, trazem a saída para quem está em outro país
    ("a autoridade sanitária / o número de emergência do seu país").
13. **Preço é a oferta vigente, com data.** Nunca "grátis" ou "tudo gratuito" sem condição: a cópia do
    site (`pricing`, `faq.items[0]`) diz que o app é gratuito no período de lançamento, que quem já
    instalou continua com acesso gratuito quando os planos pagos forem ativados e que novos usuários
    pagam. No app, esse acesso fica no aparelho (`earlyAdopter.ts`: sem conta, reinstalar ou trocar de
    aparelho não o preserva), e o guia diz isso. O guia repete a condição com "situação em <mês/ano>" e
    é revisto quando os planos pagos forem ativados (GP7).

### Referências

- Lista numerada **no fim de cada guia**, na forma original da citação (autores, título, periódico,
  ano, DOI/PMID/URL). Fontes reguladoras com data de acesso.
- **Substituições por idioma** quando o brief indicar (ex.: bula ANVISA no pt-BR, ficha técnica CIMA
  no es, bula FDA no en).
- Dados bibliográficos ficam num registro tipado (ver GP3), não espalhados nos catálogos; o texto em
  volta (legenda "Referências", nota de acesso) fica nos catálogos.

### Telas

Todas as regras em [`telas.md`](../guides/telas.md): dados fictícios, uma captura por idioma,
804×1748 PNG paleta, Dynamic Island composta quando sem moldura, alt text nos catálogos, cuidado com
marcas e nomes de peptídeos.

---

## Reuso (escada de simplicidade)

| Necessidade                         | Existe? → uso                                                                                     |
| ----------------------------------- | ------------------------------------------------------------------------------------------------- |
| Rotas por idioma, `as-needed`       | `src/i18n/routing.ts` — sem mudança; slug igual nos três idiomas mantém o `LanguageSwitcher`       |
| Links internos                      | `src/components/ui/AppLink.tsx` (prefetch desligado) — obrigatório; `linkPrefetch.test.ts` garante |
| Layout, tipografia, botões          | `Container`, `Button`, `BrandLockup`, `Section`, `SectionHead`, `Eyebrow`, tokens existentes       |
| Telas dentro de moldura             | `AppScreenshot`, `PhoneChrome`; caminho por idioma via `src/lib/screens.ts` (estender)            |
| Download                            | `StoreBadge` no `Footer` (`id="download"`) — CTAs apontam para `#download`                        |
| Metadados, hreflang, OG/Twitter     | `src/lib/seo.ts` (`localeUrl`, `buildLanguages`, `buildOpenGraph`, `buildTwitter`) — estender     |
| JSON-LD                             | `src/lib/jsonLd.ts` (`jsonLdGraph`, `organizationLd`, `serializeJsonLd`, `parseStringList`)       |
| Validar `t.raw()`                   | `src/lib/catalogGuards.ts` e os parsers de `jsonLd.ts` — estender em vez de criar outro guard      |
| Sitemap, llms.txt                   | `src/app/sitemap.ts`, `src/lib/llmsTxt.ts` + `src/app/llms.txt/route.ts` — estender               |
| 404 de slug desconhecido            | `generateStaticParams` + `dynamicParams = false`; `[...rest]` e `not-found.tsx` já existem         |
| IndexNow                            | `scripts/submit-indexnow.mjs` (lê o sitemap publicado) — reaproveitar, sem ferramenta nova         |
| Preparar PNG das telas              | sem dependência nova: passo manual documentado em `telas.md` (o `sharp` do `node_modules`)         |

**Arquivos novos** (cada um justificado — nada existente cobre):

| Arquivo (em `apps/landing/`)                  | Por que é novo                                                                                       |
| --------------------------------------------- | ---------------------------------------------------------------------------------------------------- |
| `src/lib/guides.ts`                           | registro tipado: IDs/slugs, ordem, grupo do hub, âncoras, telas, relacionados, datas reais, `published` — as listas legais não modelam guias |
| `src/lib/guideSources.ts`                     | registro tipado das referências (id, citação, DOI/PMID/URL, idiomas, data de acesso); não há modelo bibliográfico no projeto |
| `src/lib/guides.test.ts`                      | invariantes do registro: slugs únicos, relacionados existentes, referências resolvem, telas existem nos três idiomas, só `published` no sitemap |
| `src/app/[locale]/guides/layout.tsx`          | casca de navegação/rodapé dos guias; o layout legal é específico das páginas legais                  |
| `src/app/[locale]/guides/page.tsx`            | hub                                                                                                  |
| `src/app/[locale]/guides/[slug]/page.tsx`     | artigo: valida params, `setRequestLocale`, metadados, compõe o guia                                  |
| `src/components/guides/GuidesNav.tsx`         | navegação compacta (avaliar antes adaptar `LegalNav`, que já é compacta e aponta para a home)        |
| `src/components/guides/GuideArticle.tsx`      | coluna de leitura: resposta direta, sumário de âncoras, seções, telas, referências, relacionados, CTA |
| `src/components/guides/GuideCard.tsx`         | cartão do hub e dos relacionados (só se usado nos dois)                                              |

---

## Detalhes das fases

### GP0 — Pré-requisitos

**Objetivo**: tirar do caminho tudo que bloqueia texto ou tela.

| #   | Tarefa                                                                                                                   | Dono               | Status |
| --- | ------------------------------------------------------------------------------------------------------------------------ | ------------------ | ------ |
| 0.1 | Aplicar as 20 correções enviadas à sessão do mobile (via, descrições de vitaminas, regra IM do mapa, títulos do bem-estar, fase "estimada", cards vazios, telemetria/`dataExtractionRules` etc.); incluídas em `23c7b5e6` | sessão mobile      | ✅     |
| 0.2 | Decisões de produto: ciclo e bem-estar na exportação; link de apoio em crise na tela de bem-estar; "adiar" e período "tudo"; hidroxocobalamina no catálogo; múltiplos locais por aplicação | usuário            | ✅     |
| 0.3 | Abrir manualmente as bulas que o Bulário da ANVISA bloqueou (Mounjaro, Victoza, Saxenda, Trulicity, Deposteron, Durateston, Rubranova) e a RDC 970/2025 | editorial          | 📋     |
| 0.4 | Escolher um setid da DailyMed por produto (Ozempic e Mounjaro têm dois nas notas; usar o do fabricante)                  | editorial          | 📋     |
| 0.5 | Atualizar a issue #77: escopo de 15 guias em ondas, hub agrupado por necessidade, registro de referências                | usuário/web        | 📋     |

**Aceite**: correções do mobile mergeadas e com versão identificada; decisões registradas em
"Decisões" abaixo; fontes de 0.3/0.4 marcadas como verificadas nos briefs.

### GP1 — Capturas finais e assets

| #   | Tarefa                                                                                                                         | Status |
| --- | ------------------------------------------------------------------------------------------------------------------------------ | ------ |
| 1.1 | Generalizar os roteiros de [`capturas/flows/`](../guides/capturas/flows/) para en/es (toques por `testID` ou rótulos por idioma via `-e`) e garantir só Tirzepatida nas capturas publicadas (regra 7 de `telas.md`) | ✅ |
| 1.2 | Capturar o que está 📷 em `telas.md` | 📋 |
| 1.3 | Recapturar o que está 🔧 depois de GP0.1, nos três idiomas                                                                     | ✅ |
| 1.4 | Preparar os PNG publicados (804×1748, paleta, pílula quando sem moldura) em `public/assets/guides/<locale>/` e escrever o alt text | ✅ |

**Aceite**: cada tela listada nos briefs da onda existe nos três idiomas; nenhuma com dado real;
alt text nos três catálogos.

### GP2 — Redação da onda 1 (G01–G04)

Para cada guia, nesta ordem: rascunho pt-BR a partir do brief → conferência factual contra o código
e as capturas → checklist "o que não afirmar" → verificação dos links das referências → versões en e
es (naturais, com as substituições de fonte do brief) → revisão final nos três idiomas.

| #   | Guia | Status |
| --- | ---- | ------ |
| 2.1 | G01 `glp-1-tracking` (com seções de nutrição e atividade estimada) | ✅ |
| 2.2 | G02 `peptide-tracking` (quadro regulatório datado)                 | ✅ |
| 2.3 | G03 `doctor-report` (exemplo fictício do PDF; PDF × CSV)            | ✅ |
| 2.4 | G04 `on-device-privacy` (sem backup; telemetria pseudônima)         | ✅ |
| 2.5 | Cópia do site nos três idiomas (`messages/*.json`, que também alimentam o JSON-LD do FAQ e o `llms.txt`): tirar as promessas absolutas de `privacy.title` e `privacy.cards[1].body` ("nunca saem do aparelho"), `faq.items[2].a` ("só saem quando você exporta"; relatórios de erro "não incluem seus registros"), `legal.privacy.cards[3].paragraphs[2]` e `cards[6].paragraphs[1]` ("não são enviados à telemetria nem a terceiros") e `legal.privacy.cards[4].paragraphs[1]` (Sentry "sem registros de saúde"; RevenueCat "recebe apenas o identificador local", quando o SDK também recebe dados do aparelho, o último uso, o recibo da compra e o histórico de compras e assinaturas), pondo a ressalva dos relatórios de erro (filtro ainda não conferido em produção) e, onde a frase lista destinatários, o RevenueCat; aceite: a varredura da convenção 7 sobre os catálogos não acha promessa sem a ressalva. Pré-requisito para publicar G04 (e, depois, G14 e G15) | ✅ |

**Aceite**: 12 versões completas e distintas; cada afirmação rastreável a uma fonte do brief ou ao
código; notas de fonte prontas para o PR (a #77 pede notas que tornem os fatos revisáveis); a cópia do
site cumpre o aceite da tarefa 2.5 antes de G04 ir ao ar.

### GP3 — Infraestrutura (issue #77)

Segue a seção "Architecture and reuse plan" da #77, com dois acréscimos deste plano: o registro de
referências e o agrupamento do hub.

| #   | Tarefa                                                                                                                                    | Status |
| --- | ----------------------------------------------------------------------------------------------------------------------------------------- | ------ |
| 3.1 | `src/lib/guides.ts` + `src/lib/guideSources.ts` + testes (100% de cobertura, como o gate de `src/lib`)                                   | ✅     |
| 3.2 | Modelo de conteúdo nos catálogos (seções com IDs estruturais; guardas para `t.raw()` falhando o build com mensagem clara)               | ✅     |
| 3.3 | Rotas hub + artigo com `generateStaticParams`, `setRequestLocale`, `dynamicParams = false`; slug desconhecido → 404                     | ✅     |
| 3.4 | `GuideArticle`, `GuideCard`, navegação; telas com `AppScreenshot`; referências renderizadas do registro                                  | ✅     |
| 3.5 | `Nav` (link "Guias" junto dos outros links acima de 900px e ao lado do seletor de idioma abaixo) e `Footer` (coluna de guias com um link por grupo do hub, de altura fixa) com prop de contexto (âncoras de produto viram `/<locale>#…` nas páginas de guia) | ✅ |
| 3.6 | SEO: metadados próprios, canônico, hreflang recíproco + `x-default`, OG/Twitter; JSON-LD `Article` (com `citation` das referências) + `BreadcrumbList`; hub `CollectionPage`; sitemap só com `published`; `llms.txt` | ✅ |
| 3.7 | Gates: `pnpm turbo run type-check lint build test check:i18n`, `pnpm format:check`, `pnpm --filter @bymax/landing test:coverage`, `pnpm --filter @bymax/landing preview` (runtime do Worker) | ✅ |

**Aceite**: checklist de verificação da #77 inteiro, mais: referência inexistente ou tela ausente num
idioma quebra o teste; guia sem `published` não aparece em navegação, hub, sitemap nem `llms.txt`.

### GP4 — Publicação da onda 1

| #   | Tarefa                                                                                                  | Status |
| --- | ------------------------------------------------------------------------------------------------------- | ------ |
| 4.1 | PR com as notas de fonte, revisão Claude + Codex pelo protocolo do projeto, merge, deploy autorizado    | 🔄 |
| 4.2 | Pós-deploy: status, conteúdo, metadados, robots e sitemap (27 URLs) em produção                         | 📋     |
| 4.3 | `submit:indexnow` + inspeção no Search Console; registrar evidências no PR                              | 📋     |

### GP5 — Onda 2 (G05–G10)

Ordem de publicação recomendada pela pesquisa: G05 → G06 → G07 → G08 → G09 → G10. Cada guia segue o
fluxo de GP2 e entra no registro com `published` só quando os três idiomas estiverem prontos. G08
descreve a regra IM do mapa, já no app (`23c7b5e6`); G09 depende das capturas de
permissão (GP1.2). Ao publicar cada guia, acrescentar os links para ele nos guias já publicados
(convenção 11).

### GP6 — Onda 3 (G11–G15)

Ordem: G11 → G12 → G13 → G14 → G15. G11 leva o quadro de apoio em crise (CVV 188 / 988 / 024, cada um com a linha genérica para quem está fora do país);
as correções de catálogo e zonas (G12, G13) e a exportação opcional do ciclo (G14) já estão no app
em `23c7b5e6`; G15 é checklist genérico, sem concorrentes nem capturas de loja. Ao publicar cada guia,
acrescentar os links para ele nos guias já publicados (convenção 11).

### GP7 — Manutenção contínua

- **Revisão trimestral** das afirmações datadas: situação dos peptídeos na FDA (comitê de jul/2026,
  sem regra final), lista da WADA (anual), advertências de bula (remoção da advertência de suicídio em
  jan–fev/2026; mudanças de classe da testosterona em 2025), orientação sobre anticoncepcional oral com
  tirzepatida (difere entre EUA, UE e Reino Unido).
- **A cada release do mobile**: rodar os roteiros de captura e comparar; recapturar o que mudou.
- **Na ativação dos planos pagos**: revisar a frase de preço de todos os guias (convenção 13).
- **Monitorar** descoberta, impressões e cliques; nenhuma meta de ranking é critério de release.

---

## Riscos

| Nível | Risco                                                                                                   | Mitigação                                                                                  |
| ----- | ------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------ |
| ALTO  | Texto do site muda o enquadramento regulatório do app (ANVISA/MDCG julgam o uso pretendido também pelo que o fabricante publica) | G05/G06 sem conversão, sem "nível no sangue", sem "quando reaplicar"; checklist "não afirmar" obrigatório |
| ALTO  | Afirmação de saúde desatualizada (bulas e reguladores mudaram várias vezes em 2025–2026)                 | "situação em <data>", revisão trimestral (GP7), só fontes verificadas                       |
| MÉDIO | Telas com nomes de peptídeos sem aprovação ou marcas em destaque                                         | só Tirzepatida nas capturas (regra 7 de `telas.md`); o resto em texto; aviso de marcas       |
| MÉDIO | Guias publicados antes das correções do app mostram comportamento que vai mudar                          | dependências explícitas por guia; `published` só com telas finais                           |
| MÉDIO | Volume editorial (15 guias × 3 idiomas = 45 textos)                                                      | ondas; infra uma vez; briefs fecham a pesquisa antes da escrita                             |
| BAIXO | Simulador desta máquina (Xcode 27 sem Simulator.app)                                                     | build manual + Maestro documentados no vault (`bymax-bio-mobile/Learnings`, 2026-10-07)     |

---

## Decisões e questões abertas

| Data       | Decisão / questão                                                                                         | Estado     |
| ---------- | --------------------------------------------------------------------------------------------------------- | ---------- |
| 2026-10-07 | Sem guia de backup: o app desativa backup (Android `allowBackup=false`; iOS exclui o banco)                | ✅ Decidido (usuário) |
| 2026-10-07 | 15 guias em 3 ondas (G15 separado de G04); nutrição vira seção de G01; atividade estimada tem guia próprio e seção em G01 | ✅ Decidido (usuário) |
| 2026-10-07 | Hub agrupado por necessidade (registrar · acompanhar · levar à consulta · privacidade) em vez da lista simples de 4 da #77 | ✅ Decidido (usuário) |
| 2026-10-07 | Referências num registro tipado (`guideSources.ts`), com `citation` no JSON-LD                            | ✅ Decidido (usuário) |
| 2026-10-07 | Início: GP2 (redação onda 1) e GP3 (infra #77) em paralelo                                                 | ✅ Decidido (usuário) |
| 2026-10-07 | App: ciclo e bem-estar entram na exportação como seções **desmarcadas por padrão**                         | ✅ Decidido (usuário) → mobile (PR 2); no app em `23c7b5e6` |
| 2026-10-07 | App: remover o "adiar" (não ligado) e o preset "tudo" da exportação (sem chip)                             | ✅ Decidido (usuário) → mobile; no app em `23c7b5e6` |
| 2026-10-07 | App: incluir hidroxocobalamina; campo de lote na aplicação                                                | ✅ Decidido (usuário) → mobile (PR 2); no app em `23c7b5e6` |
| 2026-10-07 | App: o mapa **não filtra zonas**. SC mantém as 12 zonas, sugestão, último local e rodízio (inclusive GLP-1); medicamento só IM fica com mapa livre, sem sugestão, sem último local e sem rodízio. Guias não dizem que o app restringe locais | ✅ Decidido (usuário, na sessão do mobile) → PR 1; no app em `23c7b5e6` |
| 2026-10-07 | App: telemetria `metrics_tab_viewed{tab:'cycle'}` mantida; banco/MMKV excluídos da transferência direta entre aparelhos no Android; `parameterBasis: 'label'` só com bula citável | ✅ Decidido (usuário, na sessão do mobile) |
| 2026-10-07 | App: vários locais por aplicação (Wegovy 7,2 mg no Brasil)                                                 | ❌ Não aprovado — guia orienta usar a nota |
| 2026-10-07 | App: link de apoio em crise na tela de bem-estar                                                           | ⏸ Não agora (usuário) — o quadro de apoio fica só no guia G11 |

---

## Protocolo de atualização

Ao mudar o status de uma tarefa: atualizar a linha na fase, recalcular o painel e o progresso geral,
registrar no log abaixo e, se um guia mudou de estado, atualizar o cabeçalho do brief.

## Log de conclusão

| Data       | Item                                                                                           |
| ---------- | ---------------------------------------------------------------------------------------------- |
| 2026-10-07 | Pesquisa (duas rodadas, 11 frentes), 62 capturas pt-BR, 15 briefs e este plano                  |
| 2026-10-10 | GP1.1/1.3/1.4: preparo só com Tirzepatida e captura em três idiomas (30 telas por idioma); GP2: 15 guias escritos, cada afirmação sobre o app conferida contra o código por leitor independente; GP3: infraestrutura, gates e prévia no runtime do Worker (54 URLs no sitemap, 2,0 MiB gzip); G11 e G12 ficam rascunho até as revisões humanas dos briefs |
