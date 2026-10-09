# Plano — Cópia do site alinhada ao app (`23c7b5e6`)

> Corrigir o que a landing, o FAQ, as páginas legais, o JSON-LD e o `/llms.txt` afirmam e o app não faz.
> Origem: [auditoria de 2026-10-09](site-copy-audit.md) contra `bymax-bio-mobile@23c7b5e6` (52 itens: 12 altos, 27 médios,
> 13 baixos; os códigos P1, PP3, A4… abaixo são os dela) e as convenções 1, 7, 12 e 13 de [`guides-plan.md`](guides-plan.md). Este plano executa e
> amplia a tarefa 2.5 daquele plano, que bloqueia a publicação de G04, G14 e G15.

## Visão geral

| Fase | Nome | Status | Itens | Esforço | Atualizado |
| ---- | ---- | ------ | ----- | ------- | ---------- |
| SC0 | Decisões de produto | ✅ Feito | 4/4 | S | 2026-10-09 |
| SC1 | Promessas absolutas: privacidade, saúde e preço (altos) | ✅ Feito | 12/12 | M | 2026-10-09 |
| SC2 | Páginas legais sincronizadas com as versões do app (7/10) | ✅ Feito | 4/4 | M | 2026-10-09 |
| SC3 | Fatos de produto desatualizados (médios) | ✅ Feito | 6/6 | M | 2026-10-09 |
| SC4 | Redação (baixos) | 🔄 Quase | 0/1 (M5 pendente) | S | 2026-10-09 |
| SC5 | Guarda automática contra regressão | ✅ Feito | 2/2 | S | 2026-10-09 |
| SC6 | Itens que o app precisa corrigir (mobile) | 📋 A fazer | 0/1 | S | 2026-10-09 |

**Próximo passo**: SC1–SC5 saíram numa PR só (fica M5, o `offers` sem validade no JSON-LD); depois, SC6 para a sessão do mobile. Em paralelo, o
plano de guias segue em GP2 (redação da onda 1) e GP3 (infra da #77); G04 só vai ao ar depois de SC1 e SC2.

## Escopo

- Arquivos: `apps/landing/messages/{pt-BR,en,es}.json` (as três páginas são paralelas linha a linha),
  `src/lib/llmsTxt.ts`, `src/lib/jsonLd.ts`, `src/lib/seo.ts` (`LOCALE_META`).
- Propagação: `faq.items` alimentam o JSON-LD `FAQPage` e o `/llms.txt`; `pricing.freeFeatures` alimentam
  o `featureList`; `LOCALE_META.definition` alimenta a descrição do JSON-LD e o blockquote do `/llms.txt`.
  Corrigir o catálogo corrige essas superfícies.
- Fora do escopo: layout, design, novas seções, preço em si. A cópia muda; a estrutura da página não.
- Fonte de verdade: o app em `23c7b5e6` (o projeto mobile não muda por este plano). As páginas legais do
  app (política e termos de 7/10, aviso médico) já trazem a maior parte da redação correta.

## Regras de redação (valem para todas as fases)

1. **Armazenamento, não "nunca sai".** "Os registros ficam no aparelho" é verdade; "nunca saem",
   "100% local" e "não são enviados a ninguém" não são. O que sai: exportações que a pessoa compartilha,
   dados de uso e relatórios de erro (ligados por padrão, desligáveis; o filtro do Sentry ainda não foi
   conferido em produção), o RevenueCat (identificador local, tipo de aparelho e sistema, último uso e,
   depois de compra ou restauração, recibo e histórico de compras) e a verificação de atualizações (Expo).
2. **Saúde: registrar, não medir nem prever.** Nada de "melhor momento", "quanto ainda tem no corpo",
   "o efeito cai", "mostra o padrão antes de virar problema" ou "resolve". A atividade estimada é um
   desenho relativo ao pico do seu próprio padrão, opcional, para medicamentos do catálogo compatíveis.
3. **Preço com data e condição** (convenção 13): grátis no lançamento, "situação em <mês/ano>"; quem já
   instalou mantém o acesso **naquele aparelho**.
4. **Recurso de país com o país nomeado** (convenção 12): telefones e autoridades com país e saída local.
5. **Três idiomas escritos, não traduzidos**, com paridade conferida por `check:i18n`.

## SC0 — Decisões de produto

| # | Decisão | Opções | Sugestão |
| --- | --- | --- | --- |
| 0.1 | "Sem paywall" na exportação (M4) | (a) exportar fica grátis para todos, para sempre, e o site diz isso com data; (b) tirar a promessa | ✅ (b): tirar a promessa até existir decisão de preço por recurso |
| 0.2 | Selo "Grátis" no hero e nos CTAs (M3) | (a) "Grátis no lançamento" no selo e "Baixar" nos CTAs; (b) manter "Baixar grátis" nos CTAs | ✅ (a) |
| 0.3 | Páginas legais (SC2) | (a) copiar o texto do app (política e termos de 7/10) e redatar; (b) reescrever no site | ✅ (a): uma fonte só, revisão jurídica num lugar |
| 0.4 | Seção de atividade estimada da home (A1–A3) | (a) reescrever os três quadros como "recurso opcional para conversar com o médico"; (b) reduzir a um quadro | ✅ (a) |

## SC1 — Promessas absolutas (12 itens altos)

Uma PR. Cada item cita a chave; o texto final segue as regras acima e passa pela revisão Claude + Codex.

| # | Itens | Chaves | O que muda |
| --- | --- | --- | --- |
| 1.1 | P1, P2, P3 | `privacy.title`, `privacy.cards[1]` (título "100% local" e corpo), `faq.items[2].a` | Armazenamento local; exportação como saída escolhida; dados de uso, relatórios de erro (ressalva do filtro), RevenueCat e Expo nomeados |
| 1.2 | PP1, PP2, PP3 | `legal.privacy.cards[3].paragraphs[2]`, `cards[6].paragraphs[1]`, `cards[4].paragraphs[1]` | "Não enviado" só para eventos de uso; exceção da exportação (o ciclo sai se a seção for marcada); lista completa do RevenueCat; ressalva do Sentry |
| 1.3 | A1, A2, A3, A4 | `nivel.frames[0..2]`, `problem.cards[0]`, `faq.items[4].a` | Sem momento ideal, apetite, "efeito cai", "exatamente", "a bordo"; % relativo ao pico do próprio padrão; catálogo compatível; opcional |
| 1.4 | H1 | `problem.cards[1].body` | "Registre para mostrar ao seu médico"; sem prevenção |
| 1.5 | M1 | `faq.items[0].a` | Acesso grátis do early adopter "neste aparelho", com data |
| 1.6 | L1 | `src/lib/llmsTxt.ts:63` | Mesma regra de 1.1 no texto fixo do `/llms.txt` |

**Aceite**: nenhuma das frases do inventário de altos sobrevive nos três idiomas; `pnpm test` cobre o
`/llms.txt` e o JSON-LD derivados; SC5 falha se uma delas voltar.

## SC2 — Páginas legais sincronizadas (decisão 0.3)

| # | Itens | O que muda |
| --- | --- | --- |
| 2.1 | PP4–PP9, PP10 | Política: RevenueCat e Expo na lista de provedores; base legal "começa ligado, desligar é oposição"; direito de oposição; retenção (apagar tudo mantém o identificador e religa os interruptores); eventos "sem valores de saúde", com os eventos de uso de recurso; ANPD identificada como do Brasil e o equivalente do GDPR para en/es |
| 2.2 | T1, T2, T3, T5 | Termos: "Acesso" sem conta; rescisão sem conta; lista de marcas igual à do catálogo (sem Durateston®, com as sete que faltam); marca "Bymax" |
| 2.3 | D1, D3, D4 | Aviso médico: en/es com número local primeiro (192 Brasil, 911 EUA, 112 UE; conferir México e outros); "médias do catálogo (bula ou literatura)"; status regulatório de peptídeos com "situação em <mês/ano>" |
| 2.4 | PP8, T4 | Datas reais de revisão nas três páginas (as do app são 7/10) |

**Aceite**: o texto do site e o do app dizem o mesmo; datas iguais às do app; nenhuma página fala em conta.

## SC3 — Fatos de produto desatualizados (médios)

| # | Itens | O que muda |
| --- | --- | --- |
| 3.1 | E1, E2, E3, E4 | Exportação: sem "tudo"; "PDF ou CSV"; "até 8" CSVs (ou sem número); você escolhe as seções, e ciclo, bem-estar e atividade estimada vêm desmarcados |
| 3.2 | C1, C2 | 26 medicamentos no catálogo |
| 3.3 | R1 | Rodízio, último local e sugestão "em aplicações subcutâneas" (9 dos 26 são só IM) |
| 3.4 | A5, A6 | Medidor "Alta" em vez de "No pico"; atividade estimada apresentada como opcional (Ajustes › Ferramentas) |
| 3.5 | H2, H3, P4, P5 | "Quadro completo", "resolve cada um", "um toque limpa tudo", "privacidade por padrão" |
| 3.6 | M2, M3, M4 | Preço com data e condição; selo e "sem paywall" conforme 0.1 e 0.2 |

## SC4 — Redação (baixos)

| # | Itens | O que muda |
| --- | --- | --- |
| 4.1 | P6, P7, PP9, E5, C3, A7, H4, M5, D2 | Superlativo "o mais extremo"; "WhatsApp, e-mail ou AirDrop" vira "menu de compartilhar"; classe oral (metformina) nomeada; eyebrow "Inteligência farmacocinética"; afirmação sem fonte sobre concorrentes; `offers.price` sem validade no JSON-LD; lembretes sem "falta de conexão" (limites do sistema) |

## SC5 — Guarda automática contra regressão

O comentário de review vale mais que uma varredura manual quando vira teste.

| # | Tarefa | Onde |
| --- | --- | --- |
| 5.1 | Teste que percorre os três catálogos e falha nas frases removidas por serem falsas contra o app (a lista fica no próprio teste) | `src/i18n/copyClaims.test.ts` (novo, ao lado de `messages.test.ts`, que já guarda invariantes de conteúdo; `catalogGuards.ts` só cobre a forma) |
| 5.2 | O mesmo teste roda sobre a saída de `buildLlmsTxt` e o `LOCALE_META` (fonte do JSON-LD) | no mesmo arquivo do 5.1 |

**Aceite**: o teste falha no `main` atual (prova de que pega o problema) e passa depois de SC1–SC3.

## SC6 — Itens do app (mobile)

O app é a fonte da verdade e não muda por este plano. Estes quatro pontos vão para a sessão do mobile
como sugestão, sem bloquear o site:

- Política do app: RevenueCat "recebe apenas o identificador local" (`bundle/*:868`).
- Diálogo de ativação do ciclo: "nunca são enviados a terceiros" (`bundle/pt-BR:822`), embora o ciclo
  possa ser exportado.
- Aviso médico do app: "ausência de conexão" nos lembretes e "extraídos da literatura" (`bundle/pt-BR:863`).
- Comentário em `src/shared/storage/user-id.ts`: "Never transmitted raw", que contradiz `client.ts:81`.

## Dependências

```
SC0 ─> SC1–SC5 (uma PR) ─> GP4 (publicar G04) e, depois, G14/G15
                 ▲
GP2 (redação da onda 1) ─┘ (em paralelo; só a publicação espera)
```

## Riscos

| Nível | Risco | Mitigação |
| --- | --- | --- |
| ALTO | Promessa de privacidade falsa no ar hoje (P1–P3, PP1–PP3) | SC1 primeiro, numa PR pequena |
| MÉDIO | Texto jurídico divergente entre app e site | Decisão 0.3: copiar do app; uma fonte |
| MÉDIO | A correção reintroduzir outra promessa absoluta | SC5 transforma as regras em teste |
| BAIXO | Perda de apelo comercial ao tirar "exatamente", "melhor momento" | Benefício concreto: histórico para levar ao médico |

## Decisões

| Data | Decisão | Status |
| --- | --- | --- |
| 2026-10-09 | Plano criado a partir da auditoria; executa e amplia a tarefa 2.5 do plano de guias | ✅ |
| 2026-10-09 | Páginas legais: texto do app (7/10) com as correções que o app ainda não tem (RevenueCat, Expo, ressalva do Sentry, retenção, número local primeiro, lembretes sem "conexão"); data de revisão do site 9/10, porque o texto passou a diferir do app | ✅ |
| 2026-10-09 | SC0: tirar "sem paywall"; selo "Grátis no lançamento" e CTAs "Baixar"; páginas legais copiadas do app; reescrever os três quadros da atividade estimada | ✅ Decidido (usuário) |
