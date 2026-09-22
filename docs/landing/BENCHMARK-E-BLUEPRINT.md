# Bymax Bio — Benchmark Competitivo & Blueprint da Landing Page

> **Objetivo deste documento:** reunir, num só lugar, toda a inteligência competitiva coletada dos
> 10 principais apps rastreadores de GLP-1 (ranking do `theglp1list.com/pt-BR`), cruzar com o que o
> app **Bymax Bio** já faz, e traduzir isso num **blueprint acionável** para construir uma landing
> page que seja *bonita, tecnológica, com animações de scroll e efeitos glass* — e, principalmente,
> que **rankeie no topo** entre os concorrentes.
>
> **Status:** pesquisa concluída · blueprint pronto para execução.
> **Data:** 2026-06-03
> **Autor:** pesquisa multi-agente (6 agentes de browser + mapeamento do repo) + síntese de design.
> **Não contradiz** `DESIGN.md` nem `STACK.md` — **estende**. Onde há tensão (ex.: "glass"), a
> seção §10 reconcilia explicitamente.

---

## Índice

0. [TL;DR — a estratégia em 1 minuto](#0-tldr)
1. [O produto: Bymax Bio](#1-o-produto-bymax-bio)
2. [Metodologia & especialistas consultados](#2-metodologia)
3. [Benchmark — tabela mestre + preços verificados](#3-benchmark-tabela-mestre)
4. [Ficha por concorrente — o que cada um faz de melhor](#4-ficha-por-concorrente)
5. [Padrões vencedores da categoria](#5-padroes-vencedores)
6. [Como os concorrentes apresentam as telas do app](#6-como-apresentam-telas)
7. [Quais telas do Bymax mostrar — e como](#7-quais-telas-do-bymax)
8. [Diferenciação do Bymax (o "wedge")](#8-diferenciacao)
9. [Blueprint da landing — seção por seção](#9-blueprint)
10. [Estratégia de "glass effects" (reconciliação)](#10-glass)
11. [Animações de scroll & sensação tecnológica](#11-animacoes)
12. [Estratégia de preços](#12-precos)
13. [SEO & ranking — incluindo como subir no theglp1list](#13-seo-ranking)
14. [Hero — vencendo os primeiros 3 segundos](#14-hero)
15. [Checklist de assets/telas a produzir](#15-assets)
16. [Riscos, lacunas e decisões em aberto](#16-riscos)
17. [Fontes & screenshots de referência](#17-fontes)

---

<a name="0-tldr"></a>
## 0. TL;DR — a estratégia em 1 minuto

A categoria "GLP-1 tracker" virou um mar de **roxo/coral, fundo claro, mascotes e glass genérico**.
Todos os 10 concorrentes se parecem. **A maior alavanca do Bymax é não parecer com nenhum deles**:
o design system travado (lime `#A3FF3C` sobre quase-preto `#08070D`, Instrument Serif editorial,
cards hairline "de engenharia") é um diferencial visual real — e o `/ui-ux-pro-max` confirmou que
"AI purple/pink gradients" são **anti-pattern** justamente porque viraram clichê.

**As 5 jogadas de maior alavancagem para rankear em #1:**

1. **Liderar com o gráfico farmacocinético "nível na corrente".** É a feature-âncora da categoria
   inteira — Shotsy, Glapp, DoseDiary, Mingo, Phaze e Vivy todos colocam isso no centro. O Bymax
   **já tem** (feature `medication-level`). Mostrar como visual vivo, animado e cientificamente
   credível (linha + faixa de confiança + projeção tracejada do decaimento).
2. **Ser dono de uma identidade visual que nenhum concorrente tem.** Lime-sobre-preto + serif
   editorial + hairline = memorável. Memorabilidade → votos → ranking.
3. **Alargar o "wedge" além de GLP-1.** "GLP-1 **+ peptídeos + TRT + vitaminas injetáveis**" — é o
   único tracker multi-protocolo. Some a **privacidade radical** (sem cadastro, registros no aparelho) e
   o **PDF pronto pro médico**: três diferenciais que nenhum concorrente combina.
4. **Preço transparente + tabela comparativa.** A maioria esconde o preço. O Bymax planeja o
   **premium mais barato do set** (US$ 3,99/mês · R$ 14,90) — mostrar isso aberto, com uma tabela
   "Bymax vs Phaze / Shotsy / DoseDiary", constrói confiança que os rivais não têm.
5. **Montar a máquina de SEO/ranking.** Páginas por-medicamento, páginas de comparação, ferramentas
   grátis (a **calculadora de reconstituição** já existe no app!), e um funil honesto que leva o
   usuário satisfeito a **votar no theglp1list**.

**Sobre o "glass" que você pediu:** sim, vamos ter glass — mas como **camada HUD frosted flutuando
sobre os mockups do app** (cards de "próxima dose", "nível estimado", "aderência 96%") + nav + barra
sticky mobile + overlays. **Não** vamos frostar todo card (isso vira template de AI e *derruba* a
percepção premium). Detalhe em §10.

---

<a name="1-o-produto-bymax-bio"></a>
## 1. O produto: Bymax Bio

**Posicionamento real (do repo `bymax-bio-mobile`):** tracker *privacy-first, local-first* para
protocolos injetáveis — não só GLP-1, mas **peptídeos** (BPC-157, TB-500, CJC-1295, Ipamorelin),
**hormônios** (testosterona/TRT, HGH) e **vitaminas injetáveis** (B12, D3). Catálogo curado de 21
medicamentos + customizados.

- **Nome:** Bymax Bio
- **Tagline primária:** "Seu protocolo, em tempo real." (`app.tagline.primary`)
- **Tagline secundária:** "Inteligência para seu protocolo." (`app.tagline.secondary`)
- **Idiomas:** pt-BR (primário), en, es — copy **curada por idioma**, não tradução automática.
- **Disclaimer de marca (tom honesto/clínico):** "Bymax Bio registra, não prescreve."

### 1.1 Telas que o app já tem (inventário — fonte: `app/` expo-router)

| Tela | Rota | O que mostra | Vale na landing? |
|---|---|---|---|
| **Home / Dashboard** | `(tabs)/index` | Próxima dose (countdown), aderência, último peso + tendência, resumo de efeitos, FAB de log | ⭐ **Protagonista do hero** |
| **Aplicação (log) + boneco 2D** | `application/new` | Form de 4 toques: medicamento, dose, data/hora, **sítio de injeção em boneco 2D com rotação inteligente** | ⭐ Diferencial visual |
| **Progresso** | `(tabs)/progress` | **Heatmap de aderência de 90 dias**, gráfico de peso, medidas, correlação dose × efeito | ⭐ Diferencial visual |
| **Métricas (abas)** | `(tabs)/metrics` | Peso · Medidas (cintura/quadril/peito/braço) · Efeitos colaterais (1–5) · Nutrição · Ciclo menstrual | ✅ Carrossel de telas |
| **Nível do medicamento** | `medication-level` | **Curva farmacocinética** de concentração estimada na corrente (gauge + curva + carrossel) | ⭐⭐ **Feature-âncora da categoria** |
| **Exportar PDF/CSV** | `export/*` | Relatório PDF formatado + CSV (5 arquivos) prontos pro médico, filtro por período | ⭐ Diferencial (poucos mostram) |
| **Catálogo de medicamentos** | `medication/catalog` | 21 medicamentos curados + adicionar customizado | ✅ Prova de amplitude (multi-protocolo) |
| **Onboarding (sem cadastro)** | `(onboarding)/*` | welcome → idioma → como funciona → disclaimer → privacidade → 1º medicamento → pronto | ✅ Âncora da seção de privacidade |
| **Calculadora de reconstituição** | `calculator` | Cálculo de reconstituição de peptídeos | ✅ Ferramenta grátis = isca de SEO |
| **Lembretes** | `reminders` | Notificações de próxima aplicação, peso semanal, snooze | ✅ Cards flutuantes de notificação |

### 1.2 Branding (já definido — fonte `tailwind.config.js` + `DESIGN.md`)

- **Acento único:** lime bioluminescente `#A3FF3C` (soft `#C6F36B`, deep `#6abf20`).
- **Base:** canvas `#08070D`, surface ladder `#131015 → #1A1820 → #221F28 → #2A2733`.
- **Tipografia:** **Instrument Serif** (display 40–112px) + **DM Sans** (corpo) + **JetBrains Mono**
  (eyebrows uppercase tracking +2.5px, contadores, código).
- **Tom:** premium, clínico, "de engenharia". Referências: VoltAgent (restrição anti-AI), Linear
  (surface ladder + screenshot-protagonista), Sanity (monumentalismo editorial).
- **Logo:** hélice de DNA (asset `logo-mark-512.png`, `bymax-bio-logo-transparent.png`).
- **Assets web prontos:** `src/assets/images/web/` (favicons, OG image, PWA icons) — copiar pro
  `public/` da landing.

### 1.3 Monetização (dormante no MVP, mas configurada)

- **Premium:** US$ 3,99/mês · US$ 24,99/ano — **R$ 14,90 / R$ 89,90** (produtos RevenueCat
  `bio_monthly` / `bio_annual`). Paywall **desligado** no MVP (`useIsPremium()` retorna `true`).
- **Implicação para a landing:** ver §12. Há espaço para "early adopters mantêm premium grátis"
  (FOMO honesto, à la Glippy).

---

<a name="2-metodologia"></a>
## 2. Metodologia & especialistas consultados

- **6 agentes de browser** (agent-browser, sessões isoladas) abriram, fotografaram (full-page) e
  extraíram dados estruturados dos **10 sites** concorrentes — copy verbatim, preços, estrutura,
  apresentação de telas, paleta, efeitos.
- **1 agente Explore** mapeou o repo `bymax-bio-mobile` (features, telas, branding, preços, copy,
  stack) — fonte de verdade sobre o produto.
- **Especialista de design `/ui-ux-pro-max`** consultado para: design-system, estrutura de landing,
  reconciliação de glassmorphism e tipo de chart. Principais sinais aproveitados:
  - Glassmorphism: "Best for **modal overlays, navigation**", perf ⚠ — confirma glass restrito a
    nav/overlays/HUD, não como superfície primária. "Liquid Glass" = perf ruim → evitar.
  - Anti-pattern explícito: **"AI purple/pink gradients"** → exatamente o que os rivais usam.
  - Chart farmacocinético: **"Line with Confidence Band"** (linha sólida = real; tracejada =
    projeção; faixa = sombreamento) → casa com a curva de decaimento + benchmark.
  - Landing: "Comparison Table + CTA" (destacar sua linha, incluir 'free'), "Hero + Testimonials"
    (prova social antes do CTA, 3–5 depoimentos com foto+nome+papel).
- **Design system travado** (`DESIGN.md`, 1216 linhas + `STACK.md`) lido integralmente — o blueprint
  abaixo referencia os 20 *section patterns* já definidos lá.

---

<a name="3-benchmark-tabela-mestre"></a>
## 3. Benchmark — tabela mestre + preços verificados

> **Preços verificados em 2026-06-03.** "Oculto" = o site/listing não publica preço (defere à loja).
> Todos os 10 sites responderam HTTP 200 na verificação.

| # | App | Plataformas | **Preço (verificado)** | Trial | Modelo | Prova social |
|---|---|---|---|---|---|---|
| 1 | **Phaze** | iOS · Android · Web | **Grátis** / Premium **R$ 29,90/mês · R$ 199,90/ano** (≈ US$ 4,99/mês · US$ 34,99/ano) | 7 dias (anual) | Freemium transparente | 4.9 · 2.400+ reviews · Trustpilot |
| 2 | **Shotsy** | iOS · Android | Grátis + Premium **(oculto)** | — | Freemium | "milhares" (sem número) |
| 3 | **MeAgain** | iOS | App **US$ 10/mês** + Care **US$ 30/mês** (bundle US$ 40, 1º mês grátis); meds US$ 149–299/mês | 1º mês (care) | App + telessaúde + farmácia | 4.8 · 372 mil usuários · RDN |
| 4 | **Glapp** | Web (+ badges loja) | **Grátis** (doação Ko-fi) | — | Grátis | Trustpilot "Excellent" |
| 5 | **Vivy** | iOS / iPad | Grátis + IAP mensal/anual **(oculto)** | — | Freemium | **4.8 · 654 ratings** · "#1 Dr Approved" |
| 6 | **Mingo** | iOS · Android | Grátis + premium **(oculto)** | "experimente antes" | Freemium | "2.000+" · mural de depoimentos |
| 7 | **Dose AI** | iOS | Grátis + premium **(~US$ 10/mês, implícito)** | — | Freemium + IA | 4.9 · 50 mil+ · "Featured by Apple" · endocrinologista |
| 8 | **Glippy** | iOS · Android | **Grátis** ("free lifetime" p/ early adopters) | — | Grátis (pré-lançamento + waitlist) | LegitScript · (sem rating) |
| 9 | **Pep** | iOS · Android | Grátis **(oculto)** | — | Freemium | **4.7 · 2.000+ usuários** |
| 10 | **DoseDiary** | Web/PWA · iOS · Android | **Mês US$ 8,09 · Ano US$ 60,74 · Vitalício US$ 107,99** (£5,99/£44,99/£79,99) | **8 dias** | Freemium transparente + lifetime | Imprensa **BBC · New Scientist** |
| — | **➡️ Bymax Bio** | iOS · Android | **US$ 3,99/mês · US$ 24,99/ano · R$ 14,90 / R$ 89,90** (premium dormente; hoje grátis) | a definir | Freemium (privacy-first) | pré-lançamento |

**Leituras-chave:**

- **O premium planejado do Bymax (US$ 3,99/mês) é o mais barato do set** — abaixo de Phaze (4,99),
  DoseDiary (8,09) e MeAgain/Dose AI (~10). Isso é uma âncora de preço a usar abertamente.
- **Só 2 de 10 publicam preço na página** (Phaze, DoseDiary). Transparência = oportunidade de
  confiança (a maioria empurra o install pra esconder o preço).
- **Posicionamentos opostos:** MeAgain (telessaúde+farmácia, caro) vs Glapp/Glippy (100% grátis). O
  Bymax fica no meio premium: tracker que *out-designa* todos, sem a bagagem de farmácia.

---

<a name="4-ficha-por-concorrente"></a>
## 4. Ficha por concorrente — o que cada um faz de melhor

### 1. Phaze — `phaze.fit` · *"Lose the Weight. Keep It Off."*
O mais **completo e maduro**. Tema claro/editorial, acento laranja. Trio de iPhones em leque no
hero + **phone "pinado" enquanto a copy rola ao lado** (sticky-pin) + **cards de dados flutuantes**
(resultados de lab, escada de taper, streak). Trust strip soldado embaixo do CTA: "4.9 · iOS+Android
· 7-day trial". Publica **tabela Free vs Premium transparente** e até uma página **"Phaze vs Shotsy"**.
- 🏆 **Roubar:** o **phone pinado + cards flutuantes** (uma tela conta muitas features em scroll
  cinematográfico) e o **trust strip embaixo do CTA**.

### 2. Shotsy — `shotsyapp.com` · *"Personalized GLP-1 tracking made easy"*
Limpo, calmo, slab-serif editorial, acento teal. Esconde preço. Diferencial-herói = **"estimated
medication levels in your system"** (curva de decaimento) — reforçado em quase todo depoimento.
Card flutuante "It's shot day!" humaniza o loop central.
- 🏆 **Roubar:** **a curva farmacocinética como herói** + o **card "dia da aplicação"** como visual
  instantâneo do loop do produto.

### 3. MeAgain — `meagain.com` · *"Your Trusted GLP-1 Partner"*
App + **telessaúde + farmácia**. Tema claro, **glass roxo com "abas de quebra-cabeça"**, mascote
capivara. Esconde a UI atrás de **bento illustrado** (fraco pra um tracker). Forte em **price-
anchoring**: depoimentos com foto + perda de peso exata + **$ que pagava antes vs agora**, e seção da
**nutricionista (RDN) real** (E-E-A-T).
- 🏆 **Roubar:** o **deck de depoimentos com price-anchoring** (foto + antes→depois + valor) e a
  **autoridade de especialista nomeado**.

### 4. Glapp — `glapp.io` · *"Maximize your GLP-1 results"*
Tracker **grátis, privacy-first, orientado a insight**. ~**7 mockups realistas com moldura de
device**, um por feature (abordagem literal — ótima pra tracker). Hero = **roda de "Shot Phases"**.
Diferencial defensável: gráfico **"vs ensaios clínicos / vs pares"** (sua linha dentro de uma faixa).
Anti-dieta (sem tela de caloria), Trustpilot no hero.
- 🏆 **Roubar:** o **gráfico "vs ensaios clínicos / vs pares"** (faixa de confiança) e a disciplina
  de **mostrar 1 tela real por feature** com moldura de device.

### 5. Vivy — `App Store` · *"#1 Dr Approved All-in-One"*
Listing com **galeria de 8 telas, cada uma com legenda verbo+resultado**: "Track your shots",
"Lose weight", "Get 24/7 answers"… + **resultado quantificado dentro do screenshot** ("38.7 lbs
lost"). 4.8 · 654 ratings. Comunidade + AI coach.
- 🏆 **Roubar:** a **fórmula de legenda verbo+resultado em cada screenshot** + **resultado real
  dentro da tela**.

### 6. Mingo — `mingo.fit` · *"The GLP-1 tracker your journey deserves"*
**Dark-mode premium** (o mais próximo do Bymax esteticamente!), acento coral, mascote flamingo.
Abre com **problema-agitação das dores não-óbvias** ("até 40% do peso perdido pode ser músculo",
desidratação, constipação, timing). **Gráfico de peso que se desenha no scroll com marcadores de
escalonamento de dose** (2.5→5→7.5→10→15mg). Decompõe a UI em **cards de componentes flutuantes**.
- 🏆 **Roubar:** a **seção problema-agitação** (prova expertise + cria urgência) e o **gráfico de
  peso animado com marcadores de dose**.

### 7. Dose AI — `trydoseai.com` · *"Your GLP-1 Journey, Precisely Tracked"*
**IA + autoridade clínica**. Tema claro/clínico, headline serif bicolor. 1 device premium no hero +
phones alternados com **conteúdo real em contexto** (um prato de comida com IA detectando macros).
"Featured by Apple", 50k+ usuários, endocrinologista citada 2×, **portal web + PDF pro médico**.
- 🏆 **Roubar:** **mostrar a IA fazendo algo** (tela real de detecção) em vez de só alegar; e o
  **portal/PDF pro médico** como prova de seriedade clínica.

### 8. Glippy — `glippy.app` · *"Track Your GLP-1 Journey, Together"*
**Dark theme**, glow verde, **clusters de phones flutuantes**. Community-first ("Reddit privado").
**Captura de e-mail no hero** (waitlist). **Tabela "Glippy vs Shotsy"** com "Free" vs "🔒 Paywalled
$39.99/yr" + **"free lifetime" pra early adopters** (FOMO). LegitScript.
- 🏆 **Roubar:** a **tabela comparativa direta vs concorrente nomeado** + **e-mail/early-access com
  FOMO honesto**.

### 9. Pep — `pepglp1.com` · *"Take Control of Your GLP-1 Journey"*
"Tudo num só app". Tema claro/azul. 2 telas em moldura de device + **fragmentos de UI flutuantes**
(anel de countdown pra próxima dose, **cards de notificação** "Good morning, hydrate"). "4.7 ·
2.000+" embaixo do CTA.
- 🏆 **Roubar:** os **"fragmentos vivos" do app** (anel de countdown + cards de notificação)
  flutuando no fundo — fazem o produto parecer vivo sem vídeo.

### 10. DoseDiary — `dosediary.app` · *"Track Your GLP-1 Journey with Confidence"*
**Dark + verde menta**, vibe "indie SaaS / dev". **Instalável em tudo** (iOS/Android/**web/PWA**) —
mata a objeção "preciso baixar?". **Preço 100% transparente** (mês/ano/**vitalício**) + tabela Free
vs Premium. **Logos de imprensa (BBC, New Scientist)**. Depoimento que cita trocar o **Shotsy** por
ele. Curva de **concentração estimada** como diferencial.
- 🏆 **Roubar:** **preço transparente + opção vitalícia** na própria página, **logos de imprensa**,
  e o ângulo **"vindo de [concorrente]?"**.

---

<a name="5-padroes-vencedores"></a>
## 5. Padrões vencedores da categoria (o que TODOS fazem — e o Bymax precisa igualar)

1. **A curva farmacocinética "nível na corrente" é table-stakes-herói.** 6+ dos 10 a colocam no
   centro. Não é diferencial — é *requisito*. O Bymax tem; precisa liderar com ela.
2. **A categoria virou "companheiro do medicamento", não "contador de caloria".** Hero fala de
   doses, fases, sítio de injeção, efeitos colaterais — não de calorias. Glapp/Mingo até evitam tela
   de comida. O hero do Bymax deve falar a língua de **protocolo/dose/efeito**.
3. **Nomear as marcas (Ozempic®, Wegovy®, Mounjaro®, Zepbound®) é obrigatório** — qualifica o
   visitante e é SEO. Quase todos têm um marquee "works with every GLP-1".
4. **Telas do app vendidas como phones flutuantes com dados reais** (não imagens chapadas), +
   **cards de componentes flutuantes** lift-ados da UI.
5. **Prova social estratificada:** rating + contagem no hero, **depoimentos com foto+nome+medicamento
   +antes→depois**, e badge de legitimidade (Trustpilot / LegitScript / imprensa).
6. **Problema-agitação das dores não-óbvias do GLP-1** (Mingo) antes de vender feature.
7. **Preço:** os fortes (Phaze, DoseDiary) mostram aberto; os fracos escondem. Mostrar = confiança.
8. **Máquina de SEO:** FAQ gigante + **footer com páginas por-medicamento** + **ferramentas grátis**
   (calculadoras/plotters) + **páginas de comparação** vs concorrentes nomeados.
9. **Copy emocional/identitária** ("volte a se sentir você") vence copy puramente clínica — mas o
   Bymax pode fazer isso **sem emoji** e mantendo o tom honesto (o DESIGN.md proíbe emoji).

**O que NENHUM concorrente mostra (brechas a explorar):** tela de **onboarding**, **medidas
corporais**, **heatmap de aderência**, **mapa 2D de sítio de injeção** bem destacado, e
**multi-protocolo** (peptídeos/TRT/vitaminas). São telas/ângulos onde o Bymax mostra algo que o
resto não tem.

---

<a name="6-como-apresentam-telas"></a>
## 6. Como os concorrentes apresentam as telas do app

> Você pediu explicitamente: *"veja como eles colocam as telas do app no site"*. Aqui está o padrão,
> técnica por técnica, com quem usa cada uma.

| Técnica de apresentação | Quem usa | Quando funciona melhor | Veredito p/ Bymax |
|---|---|---|---|
| **Moldura de device realista (1 phone premium)** no hero | Dose AI, Pep | Quando a tela tem **dados reais convincentes** → lê como premium/confiável | ✅ **Usar no hero** (Dashboard) |
| **Trio/leque de phones** no hero | Phaze, Glippy | Energia, "tem muita coisa" — mas pode poluir | ⚠️ Opcional (1 device é mais premium) |
| **Phone "pinado" (sticky) + copy rolando** | Phaze | Uma tela conta várias features em scroll cinematográfico | ⭐ **Usar** (pattern 14 do DESIGN.md) |
| **Cards de componentes flutuantes** (lift da UI) | Mingo, Pep, Shotsy | Destacar 1 elemento (anel de dose, card de notificação, gráfico) | ⭐ **Usar** (+ glass, §10) |
| **1 tela real por feature, em sequência vertical** | Glapp (~7) | Tracker com data-viz forte — prova literal | ⭐ **Usar** nas seções de feature |
| **Galeria/carrossel com legenda verbo+resultado** | Vivy (8 telas) | Escaneável, "ladder de benefícios" | ⭐ **Usar** (pattern 15 — carrossel de telas) |
| **Resultado quantificado DENTRO do screenshot** | Vivy, Dose AI | "−38.7 lbs", "−79 lbs em 221 dias" — aspiracional | ✅ Embutir números reais nas telas |
| **Gráfico animado que se desenha no scroll** | Mingo (peso + dose) | Momento "wow" memorável | ⭐ **Usar** no chart farmacocinético + heatmap |
| **Bento illustrado / mascote (sem telas reais)** | MeAgain | Marca/calor — **fraco pra tracker** (esconde a UI) | ❌ **Evitar** |
| **Laptop/desktop frame** (multi-device) | DoseDiary | Provar "web também" | ➖ Só se houver web app |

**Síntese da melhor prática (o que o Bymax deve fazer):** **1 device premium no hero** (Dashboard com
dados reais) → **sticky-pin** pra deep-dive do nível farmacocinético + boneco 2D → **cards de
componentes flutuantes frosted** (anel de próxima dose, "nível estimado 11,7mg", "aderência 96%",
card de notificação) → **carrossel de telas com legendas verbo+resultado** pras métricas → **mockup
do PDF** flutuando pra exportação. Sempre com **dados reais e números honestos** dentro das telas.

---

<a name="7-quais-telas-do-bymax"></a>
## 7. Quais telas do Bymax mostrar — e como (o mapa)

> Resposta direta à sua pergunta *"pra eu saber quais telas colocar"*. Prioridade ⭐ = obrigatória.

| Prioridade | Tela do app | Seção da landing | Técnica de apresentação | Inspiração |
|---|---|---|---|---|
| ⭐⭐ | **Nível do medicamento (curva farmacocinética)** | §9.4 "O que está acontecendo no seu corpo" | **Sticky-pin** + chart que se desenha (linha+faixa+projeção tracejada) | Shotsy, Glapp, DoseDiary |
| ⭐⭐ | **Home / Dashboard** | §9.1 Hero | **1 device premium** + 3 cards HUD frosted flutuando | Dose AI, Pep |
| ⭐ | **Aplicação + boneco 2D (rotação de sítio)** | §9.5 "Registre em 4 toques" | **Sticky-pin** (frame 2) ou product-showcase (→ seção `register` nativa, ver fase-04) | Glapp |
| ⭐ | **Heatmap de aderência (90 dias)** | §9.6 "Consistência que vira evidência" | **Card de componente flutuante** que preenche células no scroll | Mingo (anim) |
| ⭐ | **Exportar PDF pro médico** | §9.7 "Pronto pra consulta" | **Mockup do PDF** flutuando + selo "registra, não prescreve" | Dose AI (portal), DoseDiary |
| ✅ | **Métricas (peso/medidas/efeitos/nutrição/ciclo)** | §9.8 "Tudo num lugar" | **Carrossel de telas** (5 abas) com legenda verbo+resultado | Vivy |
| ✅ | **Gráfico de peso + marcadores de dose** | dentro de §9.8 | Gráfico animado com marcadores de escalonamento | Mingo |
| ✅ | **Onboarding (sem cadastro)** | §9.9 Privacidade | Mini-fluxo (3 telas) mostrando "sem login" | brecha (ninguém mostra) |
| ✅ | **Catálogo de medicamentos** | §9.3 "Não é só GLP-1" | Grade/chips dos 21 medicamentos (GLP-1, peptídeos, TRT, vitaminas) | brecha (multi-protocolo) |
| ➖ | **Calculadora de reconstituição** | rodapé / página de ferramenta | Página standalone (isca de SEO) | Glapp/Mingo (tools) |
| ➖ | **Cards de notificação/lembrete** | hero + §9.5 | Fragmentos flutuantes "Hora da aplicação", "Pese-se hoje" | Pep |

**Telas que o Bymax NÃO tem (e a decisão):** sem **feed de comunidade** e sem **AI chat/coach**
(Vivy/Glippy/Glapp/Dose AI têm). **Decisão: não fingir.** Transformar a ausência de comunidade em
*feature* ("seus dados de saúde não saem do aparelho") e usar a tagline secundária "**Inteligência para seu
protocolo**" + a curva farmacocinética como o ângulo "inteligente" — sem chatbot. (Reavaliar um
módulo de *insights* tipo Glapp Wisdom no futuro.)

---

<a name="8-diferenciacao"></a>
## 8. Diferenciação do Bymax (o "wedge")

Três coisas que **nenhum concorrente combina** — devem aparecer acima da dobra ou logo abaixo:

1. **Multi-protocolo de verdade.** Não é "mais um tracker de Ozempic". É GLP-1 **+ peptídeos
   (BPC-157, TB-500…) + TRT/HGH + vitaminas injetáveis (B12, D3)**. Mensagem: *"O único tracker que
   acompanha todo o seu protocolo — não só a caneta."*
2. **Privacidade radical / local-first.** **Sem cadastro, sem login, seus registros no
   aparelho.** Phaze/Mingo/DoseDiary tocam em privacidade; o Bymax é o **mais extremo** (não existe
   conta). É um hook emocional forte numa categoria sensível.
3. **Pronto pra consulta (PDF/CSV) sem fricção de paywall.** Relatório formatado que vira
   ferramenta clínica — poucos *mostram* isso como tela.

Reforçadores secundários (também ownable): **mapa 2D de sítio de injeção**, **heatmap de aderência**,
**ciclo menstrual** (relevante pra usuárias de GLP-1), **trilíngue com copy nativa pt-BR**, e a
**estética lime-on-dark** que destaca o app no mar de roxo/pastel.

---

<a name="9-blueprint"></a>
## 9. Blueprint da landing — seção por seção (top → bottom)

> Cada seção referencia um **section pattern do `DESIGN.md`** (nº entre colchetes). Copy em pt-BR é
> sugestão de partida (curar com os bundles i18n do app). Animações em §11; glass em §10.

### 9.0 — Nav `[pattern: nav-bar]`
- Sticky, **frosted glass** (`rgba(8,7,13,0.80)` + `backdrop-blur(12px)`) — *a exceção sancionada de
  glass do brand*. Logo-hélice à esquerda; links (Recursos · Privacidade · Preços · FAQ) + seletor
  pt/en/es; CTA `button-primary` "Baixar grátis" à direita.

### 9.1 — Hero `[pattern 1]` ⭐
- **Eyebrow (mono):** `TRACKER DE GLP-1 · PEPTÍDEOS · TRT · VITAMINAS` (GLP-1 primeiro = ranking).
- **Headline (Instrument Serif 80–112px):** **"Seu protocolo, em tempo real."**
- **Subhead (≤2 frases):** *"Registre cada aplicação, veja o nível do medicamento na sua corrente e
  exporte um relatório pronto pro seu médico. Seus registros ficam no aparelho — sem cadastro."*
- **CTAs:** `button-primary-lg` "Baixar grátis" + `button-ghost` "Ver o app ↓".
- **Trust strip soldado embaixo do CTA** (tática Phaze) — honesto, pré-lançamento: `Grátis · iOS +
  Android · Sem login · 3 idiomas` (+ `live-data-card` lime pulsante quando houver números reais).
- **Visual:** **1 device premium** com o **Dashboard** + **3 cards HUD frosted** flutuando (Próxima
  dose 2d · Nível estimado 11,7mg · Aderência 96%). **Hélice lime se desenha** (SVG path-draw) atrás.
  Spotlight cursor lime 6%.

### 9.2 — Marquee "Funciona com todo protocolo" `[pattern 2 adaptado]`
- Faixa altura-de-nav com **pills de marca rolando**: Ozempic® · Wegovy® · Mounjaro® · Zepbound® ·
  Rybelsus® · Saxenda® · **+ BPC-157 · TB-500 · Testosterona · B12 · D3**. (Marquee, pausa no hover.)
- *Por quê:* qualifica + SEO + já planta o diferencial multi-protocolo.

### 9.3 — Problema-agitação `[pattern 3 / section-band]`
- **Eyebrow:** `POR QUE UM TRACKER DE VERDADE`.
- **Headline:** *"Gerenciar um protocolo é mais difícil do que parece."*
- 4–5 cards hairline com as **dores não-óbvias** (à la Mingo, sem emoji): timing da dose · efeitos
  que ninguém te avisou · perda de músculo junto com o peso · rotação de sítio · **dados espalhados
  em apps que vendem sua informação**. Fecha com linha-ponte: *"O Bymax resolve cada um — no seu
  aparelho."*

### 9.4 — Feature-âncora: o nível na corrente `[pattern 14: sticky-pin]` ⭐⭐
- **Eyebrow:** `INTELIGÊNCIA FARMACOCINÉTICA`.
- **Headline:** *"Veja o que está acontecendo no seu corpo."*
- **Sticky-pin:** phone pinado mostrando a **curva de nível estimado**; 3 frames de texto rolam ao
  lado: (1) "Cada dose sobe, atinge o pico e decai." (2) "Saiba quando o efeito enfraquece." (3)
  "Antecipe fome, efeitos e o melhor momento da próxima dose."
- **Chart:** linha sólida (real) + **faixa de confiança** + **projeção tracejada** do decaimento
  (recomendação do `/ui-ux-pro-max`). O chart **se desenha** no scroll.

### 9.5 — Registro em 4 toques + boneco 2D `[pattern 4: product-showcase]` ⭐ (→ seção `register` nativa, ver fase-04)
- **Headline:** *"Registre uma aplicação em 4 toques."*
- Copy à esquerda; à direita **card-product-screenshot** da tela de Aplicação com o **boneco 2D de
  rotação de sítio** (diferencial visual). **Cards de notificação flutuantes** ("Hora da aplicação",
  "Pese-se hoje") à la Pep.

### 9.6 — Aderência como evidência `[pattern 6/4]` ⭐
- **Headline:** *"Consistência que vira evidência."*
- **Heatmap de aderência de 90 dias** como **card de componente flutuante** que **preenche as células
  no scroll**. Ao lado, `metric-counter` (mono) contando: dias registrados, % de aderência, doses.

### 9.7 — Pronto pra consulta `[pattern 4]` ⭐
- **Headline:** *"Um relatório pronto pro seu médico."*
- **Mockup do PDF** real flutuando (não só um phone). Bullet: PDF + CSV · filtro 30/90/180 dias ·
  compartilha por WhatsApp/e-mail/AirDrop. Selo de tom honesto: *"Bymax Bio registra, não prescreve."*

### 9.8 — Tudo num lugar (carrossel de telas) `[pattern 15]` ✅
- **Carrossel com 5 abas:** Dashboard · Aplicação · Progresso · Métricas · Exportar — cada screenshot
  com **legenda verbo+resultado** (à la Vivy): "Registre a aplicação", "Veja o nível na corrente",
  "Acompanhe o peso e as medidas", "Monitore efeitos colaterais", "Exporte pro médico". Gráfico de
  peso com **marcadores de escalonamento de dose** (à la Mingo).

### 9.9 — Privacidade radical `[pattern 3]` ⭐ (diferencial)
- **Eyebrow:** `PRIVACIDADE POR PADRÃO`.
- **Headline:** *"Seus dados de saúde nunca saem do seu aparelho."*
- 3 cards: sem cadastro/login · registros num banco local (SQLite no device) · apague tudo no
  aparelho quando quiser. Mini-fluxo
  de **onboarding** mostrando que não há tela de "criar conta". (Cadeado lime sutil — *não* glass
  pesado.)

### 9.10 — Lime divider `[pattern 5]`
- Faixa lime 1px — usar 2–3× no máximo na página inteira.

### 9.11 — Comparativo "Bymax vs ..." `[pattern 9: comparison table]` ⭐ (ranking)
- Tabela **Bymax vs Phaze vs Shotsy vs DoseDiary** com linha do Bymax destacada (borda lime). Linhas:
  Multi-protocolo (GLP-1+peptídeos+TRT) · Nível na corrente · **Sem cadastro** · PDF pro médico ·
  Boneco 2D de sítio · **Preço** (R$ 14,90/mês — o mais barato) · pt-BR nativo. `pill-success` nos ✓.

### 9.12 — Prova social `[pattern 8: testimonials]`
- 3–5 `card-testimonial` (foto + nome + medicamento + antes→depois quando houver). Pré-lançamento:
  começar com **early-access/waitlist** honesto e ir preenchendo. (Quando houver, considerar
  price-anchoring à la MeAgain e logos de imprensa à la DoseDiary.)

### 9.13 — Preços `[pattern 10: pricing grid]` ⭐ (ver §12)
- Free vs Premium **transparente**. Premium R$ 14,90/mês · R$ 89,90/ano (US$ 3,99 / 24,99). Considerar
  **vitalício** (à la DoseDiary) e **"early adopters mantêm premium grátis"** (FOMO honesto à la
  Glippy). Preço em Instrument Serif (pattern do DESIGN.md).

### 9.14 — FAQ `[pattern 18: accordion]`
- 6–8 perguntas (preço, privacidade/dados, disclaimer médico, quais medicamentos, multiplataforma,
  exportação). Duplica como **conteúdo de SEO**.

### 9.15 — CTA de fechamento `[pattern 12: cta-banner]`
- `cta-banner` Instrument Serif 40px: *"Comece seu protocolo hoje."* + `button-primary-lg`. Em mobile,
  **barra sticky frosted** aparece após o hero sair da tela.

### 9.16 — Footer `[pattern 13]`
- 4 colunas + **link farm de SEO**: páginas por-medicamento (Tracker de Ozempic / Wegovy / Mounjaro /
  Zepbound / Tracker de Peptídeos / Tracker de TRT), Ferramentas (Calculadora de reconstituição),
  Comparações (Bymax vs Phaze / vs Shotsy), Legal (Privacidade/Termos/Disclaimer), idiomas, social.

**Ordem resumida:** Nav → Hero → Marquee → Problema → **Nível na corrente (sticky-pin)** → Registro+
boneco 2D → Aderência → PDF médico → Carrossel de telas → Privacidade → *lime divider* → Comparativo →
Depoimentos → Preços → FAQ → CTA → Footer.

---

<a name="10-glass"></a>
## 10. Estratégia de "glass effects" (reconciliação)

> **A tensão:** você pediu "efeitos glass". O `DESIGN.md` **bane glassmorphism overuse** (regra
> mandatória #8 — "só o nav-bar recebe backdrop blur"). O `/ui-ux-pro-max` reforça: glass é "best for
> **overlays e navigation**", perf ⚠, e "Liquid Glass" tem perf ruim. **Frostar tudo faria o site
> parecer template genérico de AI — exatamente o que derruba a percepção premium e o ranking.**

**A reconciliação (regra de ouro):** o glass é uma **camada HUD que flutua *sobre* os mockups do app
e nas chrome (nav/overlays/sticky)** — **nunca** a superfície primária dos cards. A superfície
primária continua **hairline-on-dark**. Assim você ganha o visual glass tecnológico *e* mantém o
"engenheirado, não-template" que rankeia.

### ✅ Onde aplicar glass frosted (on-brand, premium, tecnológico)
1. **Nav bar** — frosted `backdrop-blur(12px)` (já no DESIGN.md). *A exceção sancionada.*
2. **Cards HUD flutuando sobre o phone do hero** — "Próxima dose 2d", "Nível estimado 11,7mg",
   "Aderência 96%". Glass lime-tinted (`rgba(19,16,21,0.6)` + `blur(12px)` + 1px hairline + leve
   inner-glow lime). **Este é o "glass" que você quer** — HUD sobre o produto.
3. **Barra de controles do carrossel de telas** (abas/tab-strip) — frosted sutil.
4. **Barra de controles do `video-player`** (já especificada no DESIGN.md).
5. **Barra CTA sticky mobile** — frosted, aparece após o hero.
6. **Overlays/dropdowns/modais** (seletor de idioma, menu mobile) — frosted.

### ❌ Onde NÃO usar glass (viraria template)
- Em **todo card de feature/preço/depoimento** (a superfície primária fica hairline-on-dark).
- Sobre **gradient mesh** (não existe mesh no brand).
- **Liquid/iridescent glass** (perf ruim + clichê).
- Como **fundo de seção** inteira.

**Resumo:** *glass = HUD lime-tinted sobre screenshots + chrome translúcida. Não é a pele do site.*
Isso entrega a sensação "glass + tecnológica" sem violar a disciplina que diferencia o Bymax dos
concorrentes de glass-roxo-genérico.

---

<a name="11-animacoes"></a>
## 11. Animações de scroll & sensação tecnológica

> Stack (ver `docs/plans/landing-page-plan.md`, Decision #2): animações **nativas** — CSS `@keyframes` +
> IntersectionObserver + `requestAnimationFrame` (sem Lenis/Motion). Tudo desligado em `prefers-reduced-motion`.

**Momentos-assinatura (o "tecnológico"):**

| Animação | Onde | Efeito |
|---|---|---|
| **Hélice SVG path-draw** (lime) | Hero | A hélice "se desenha" em 2,4s — o momento de marca mais memorável |
| **Cards HUD frosted entram com fade-up + leve parallax** | Hero | Sensação de "instrumento vivo" sobre o phone |
| **Chart farmacocinético que se desenha** | §9.4 | Linha + faixa de confiança se traçam no scroll |
| **Sticky-pin** (phone pinado, 3 frames de texto) | §9.4, §9.5 | Narrativa cinematográfica (Linear/Phaze) |
| **Heatmap preenchendo células** | §9.6 | Células de aderência acendem em lime no scroll |
| **Scroll-linked 8° rotate Y** no card-product-screenshot | §9.5/9.7 | 3D sutil sem WebGL |
| **Count-up dos `metric-counter`** (JetBrains Mono) | §9.6, métricas | Números sobem ao entrar na viewport |
| **Spotlight cursor** lime 6% | Hero + Preços | Glow radial seguindo o mouse (off em touch) |
| **Gráfico de peso com marcadores de dose** | §9.8 | Linha se desenha + marcadores 2.5→…→15mg |
| **Marquee** de marcas | §9.2 | Scroll horizontal contínuo, pausa no hover |

**Proibido (já no DESIGN.md — e são "tells" de template que prejudicam ranking):** parallax full-page/
scroll-jacking, reveal letra-a-letra, gradientes animados/mesh, partículas, blobs 3D girando,
entrada > 800ms (exceto a hélice).

---

<a name="12-precos"></a>
## 12. Estratégia de preços

- **Mostrar na página** (não esconder) — só 2 de 10 concorrentes fazem isso; é confiança fácil.
- **Tabela Free vs Premium transparente** (pattern 10). Premium: **R$ 14,90/mês · R$ 89,90/ano**
  (US$ 3,99 / 24,99). **É o premium mais barato do set** — dizer isso ("a partir de R$ 14,90/mês,
  o mais acessível da categoria").
- **Considerar opção Vitalícia** (à la DoseDiary US$ 107,99) — desarma a fadiga de assinatura.
- **FOMO honesto:** como o paywall está dormente no MVP, oferecer **"early adopters mantêm o premium
  grátis"** (à la Glippy "free lifetime") — converte e cria base de defensores (= votos no ranking).
- **Free tier generoso** (à la Phaze "free where it matters"): registro de aplicação, lembretes,
  nível na corrente e export básico no grátis; IA/insights avançados e temas no premium.
- **Sem dark patterns** — alinhado ao tom honesto ("sem trial-bait", já sugerido no DESIGN.md
  `/pricing`).

---

<a name="13-seo-ranking"></a>
## 13. SEO & ranking — incluindo como subir no `theglp1list`

### 13.1 Como o `theglp1list` realmente rankeia
O ranking é por **votos da comunidade** (Phaze +5, Shotsy +4, MeAgain +4, Glapp +3, Vivy +1, resto 0).
**A landing sozinha não rankeia lá** — o que rankeia são **votos** e **avaliações**. Portanto:
- **Pré-requisito:** garantir que o Bymax esteja **listado** no site (há um "Request an app").
- **Motor de votos:** landing ótima → mais instalações → mais defensores → **pedir o voto** (no app,
  pós-onboarding satisfeito, e num CTA discreto na landing "Curte o Bymax? Vote no The GLP-1 List").
- **Avaliações escritas** contam (MeAgain tem 3, Phaze 1) — incentivar reviews honestos.

### 13.2 SEO orgânico (igualar a máquina dos concorrentes)
- **Páginas por-medicamento** (App Router): `/tracker-ozempic`, `/tracker-wegovy`,
  `/tracker-mounjaro`, `/tracker-zepbound`, `/tracker-peptideos`, `/tracker-trt` — cada uma com copy
  própria + a marca no `<h1>`.
- **Páginas de comparação:** `/bymax-vs-phaze`, `/bymax-vs-shotsy`, `/bymax-vs-dosediary`
  (Phaze e Glippy já publicam comparativos — é esperado no nicho).
- **Ferramentas grátis (iscas de link):** **Calculadora de reconstituição** (já existe no app!),
  Plotter de nível farmacocinético.
- **FAQ rico** (pattern 18) + **footer link-farm** (§9.16).
- **Metadata API do Next 16** + OG image (assets já prontos em `src/assets/images/web/`).
- **i18n:** pt-BR / en / es com `hreflang` — o Bymax tem copy nativa nos 3 (vantagem real sobre os
  EN-only).
- **Selo de legitimidade:** considerar Trustpilot (Phaze/Glapp usam) e/ou LegitScript (Glippy).

---

<a name="14-hero"></a>
## 14. Hero — vencendo os primeiros 3 segundos

**Hierarquia de leitura (o que o olho pega em ordem):**
1. **Eyebrow mono** qualificando (`GLP-1 · PEPTÍDEOS · TRT`) — relevância imediata + SEO.
2. **Headline serif** "Seu protocolo, em tempo real." — voz editorial, anti-template.
3. **Device com Dashboard + 3 cards HUD glass** — prova que é real, vivo e premium em 1 relance.
4. **Trust strip** soldado ao CTA — remove objeção ("grátis, sem login").
5. **Hélice lime se desenhando** — assinatura de marca.

**Princípios:**
- Falar a língua do **medicamento** (dose/nível/efeito), não de caloria.
- **Não** prometer perda de peso médica (o Bymax registra, não prescreve) — diferenciar pelo
  controle/privacidade/clareza.
- Pré-lançamento: trust honesto (privacidade, local-first, 3 idiomas) no lugar de rating fake.
- Um único device premium > leque de phones (mais premium/credível, à la Dose AI).

---

<a name="15-assets"></a>
## 15. Checklist de assets/telas a produzir (do app → landing)

Capturar do app `bymax-bio-mobile` (em alta resolução, tema dark, dados realistas e honestos):

- [ ] **Dashboard** (hero) — com próxima dose, aderência, peso, efeitos.
- [ ] **Nível do medicamento** — curva + gauge (para a feature-âncora).
- [ ] **Aplicação + boneco 2D** de rotação de sítio.
- [ ] **Heatmap de aderência** 90 dias.
- [ ] **Métricas** — peso (com marcadores de dose), medidas, efeitos (severidade 1–5), nutrição, ciclo.
- [ ] **PDF exportado** — render real do relatório.
- [ ] **Onboarding** — 2–3 telas mostrando "sem cadastro".
- [ ] **Catálogo** — mostrando GLP-1 + peptídeos + TRT + vitaminas (prova multi-protocolo).
- [ ] **Cards/fragmentos** isolados p/ flutuar: anel de countdown, card "nível estimado", card de
  notificação, célula de aderência.
- [ ] Reaproveitar `src/assets/images/web/` (favicons, OG, PWA, `logo-mark-512.png`,
  `bymax-bio-logo-transparent.png` → `public/logo-helix.png`).

> **Especificação de screenshots:** o app já tem `docs/marketing/screenshot-specs.md` no repo mobile —
> seguir dimensões/safe-areas de lá.

---

<a name="16-riscos"></a>
## 16. Riscos, lacunas e decisões em aberto

- **Glass vs disciplina de marca** — resolvido em §10 (glass = HUD + chrome, não superfície). ⚠️
  Garantir que o builder não "frostre tudo".
- **Sem comunidade / sem AI chat** — decisão: virar privacidade em feature; usar curva
  farmacocinética + tagline "Inteligência para seu protocolo" como ângulo inteligente. Reavaliar um
  módulo de insights depois.
- **Pré-lançamento sem prova social** — usar waitlist/early-access honesto; não inventar ratings.
- **Posicionamento "wellness" vs "médico"** — o app **não** prescreve; manter o disclaimer como ativo
  de confiança, não escondê-lo.
- **theglp1list rankeia por voto, não por SEO** — a landing é o motor de aquisição/defensores; o voto
  precisa ser pedido (in-app + CTA discreto). **Confirmar que o Bymax está listado lá.**
- **Decisões a confirmar com você:**
  1. Incluir **plano vitalício** no pricing? (recomendo sim)
  2. Ativar **"early adopters: premium grátis"** como gancho de lançamento? (recomendo sim)
  3. Hero com **1 device** (recomendado) ou leque de 3?
  4. Construir as **páginas por-medicamento + comparação** já no MVP da landing ou na fase 2?

---

<a name="17-fontes"></a>
## 17. Fontes & screenshots de referência

- **Mapeamento do app:** repo `~/Documents/MyApps/bymax-bio-mobile` (README, `app/`, `tailwind.config.js`,
  `docs/marketing/aso/*`, i18n bundles).
- **Design system travado:** `docs/landing/DESIGN.md` (1216 linhas) + `docs/landing/STACK.md`.
- **Especialista de design:** skill `/ui-ux-pro-max` (design-system, landing, glassmorphism, charts).
- **Concorrentes:** 10 sites do ranking `theglp1list.com/pt-BR`, analisados por 6 agentes de browser
  (full-page screenshots + extração estruturada), 2026-06-03.
- **Screenshots de referência (curados, no repo):** `docs/landing/research/competitor-screens/`
  (25 imagens — heroes, apresentação de telas e pricing dos 10 apps). Use como referência visual de
  "como eles colocam as telas". Conjunto completo (full-page) ficou em `/tmp/glp1/` (volátil).

**Links diretos dos concorrentes (todos verificados HTTP 200):**
Phaze `phaze.fit` · Shotsy `shotsyapp.com` · MeAgain `meagain.com` · Glapp `glapp.io` ·
Vivy `apps.apple.com/app/id6736508784` · Mingo `mingo.fit` · Dose AI `trydoseai.com` ·
Glippy `glippy.app` · Pep `pepglp1.com` · DoseDiary `dosediary.app`.

---

*Documento gerado por pesquisa multi-agente + síntese de design. Próximo passo sugerido: aprovar o
blueprint (§9) e as decisões em aberto (§16), depois scaffoldar a landing seguindo
[`docs/plans/landing-page-plan.md`](../plans/landing-page-plan.md) + `docs/tasks/` (STACK.md está superseded
para stack/estrutura — vale apenas como referência de tokens e metas de performance).*
