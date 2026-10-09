# Material dos guias do bymax.bio

Tudo que foi levantado para escrever os guias da seção **Guias / Guides / Guías** (issue
[#77](https://github.com/bymaxone/bymax-bio-web/issues/77)). O plano de execução está em
[`docs/plans/guides-plan.md`](../plans/guides-plan.md).

| Pasta / arquivo                                                        | Conteúdo                                                                                                  |
| ---------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------- |
| [`briefs/`](briefs/)                                                   | um brief por guia (G01–G15): intenção, estrutura, fatos com fonte, terminologia, o que não afirmar, referências, telas, pendências |
| [`telas.md`](telas.md)                                                 | telas do app por guia, inventário das 62 capturas pt-BR, capturas pendentes e recapturas                   |
| [`research/relatorio-rodada-1-guias-base.md`](research/relatorio-rodada-1-guias-base.md) | pesquisa dos 4 guias da #77 (GLP-1, peptídeos, relatório, privacidade)                     |
| [`research/relatorio-rodada-2-guias-novos.md`](research/relatorio-rodada-2-guias-novos.md) | pesquisa dos 11 guias novos e os 17 pontos do app a corrigir                             |
| [`research/notas-rodada-1/`](research/notas-rodada-1/), [`research/notas-rodada-2/`](research/notas-rodada-2/) | notas brutas de cada frente de pesquisa, com cada fonte, DOI/PMID/URL, data de acesso e marca de verificação. Ficam em inglês, como foram produzidas: são evidência, não texto publicado |
| [`capturas/`](capturas/)                                               | roteiros Maestro que recriam as capturas do app                                                           |

## Como usar

1. Escolha o guia no plano e abra o brief dele.
2. Escreva a partir do brief; quando precisar da evidência completa de uma afirmação, siga o número da
   referência até a nota da rodada correspondente.
3. Confira cada fato de produto no código atual do `bymax-bio-mobile` — os briefs refletem o commit
   `23c7b5e6`, que já inclui as correções enviadas ao mobile em 2026-10-07; `c60d228b` é só o commit
   das capturas de referência (ver `telas.md`).
4. Use só as telas listadas em `telas.md`, na versão do idioma da página.

## Limites conhecidos

- Algumas fontes brasileiras não puderam ser abertas (o Bulário da ANVISA bloqueia acesso automático);
  estão marcadas nos briefs e listadas na fase GP0 do plano.
- As notas trazem dois setids da DailyMed para Ozempic e Mounjaro; escolher um por produto antes de
  publicar.
- Nenhuma fonte mostra que um app de registro melhora adesão, perda de peso ou segurança. Os guias se
  limitam a dizer que o registro deixa a conversa com o profissional mais concreta.
