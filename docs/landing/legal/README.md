# Legal

Textos legais do Bymax Bio. Fontes versionadas neste diretório; versão final publicada em `bymax.bio/privacy` e `bymax.bio/terms` (páginas estáticas).

Os textos aqui valem como **referência canônica** — qualquer alteração em produção espelha nestes arquivos no mesmo PR.

## Arquivos

| Arquivo                                        | Status MVP                                                   | Publicação                     |
| ---------------------------------------------- | ------------------------------------------------------------ | ------------------------------ |
| [privacy-policy.md](privacy-policy.md) | Espelho do texto publicado em pt-BR; o texto vive em `apps/landing/messages/*.json` (`legal.privacy`) | `bymax.bio/privacy`, `/en/privacy`, `/es/privacy` |
| [terms-of-use.md](terms-of-use.md) | Espelho do texto publicado em pt-BR; o texto vive em `apps/landing/messages/*.json` (`legal.terms`) | `bymax.bio/terms`, `/en/terms`, `/es/terms` |
| [medical-disclaimer.md](medical-disclaimer.md) | Texto canônico PT/EN/ES                                      | In-app (onboarding + settings) |

## Quando atualizar

- Antes de qualquer submissão às lojas (Fase 22 em diante)
- Quando mudar a stack de terceiros que tocam em dados (Sentry, PostHog, RevenueCat) — Política de Privacidade precisa listar
- Quando mudar jurisdição de lançamento (ver `knowledge-base/15` § Países D1)
- Quando mudar escopo de dados coletados

## Processo de atualização

1. PR com mudança no arquivo `.md` aqui + motivo no commit
2. Se publicado: atualizar `bymax.bio/privacy` ou `bymax.bio/terms` no mesmo ciclo
3. Se em-app (disclaimer): atualizar copy em `src/shared/i18n/bundles/*` e aqui
4. Atualizar "Última atualização" no topo dos arquivos

## Referência externa

Versão "executiva" dos textos base (escritos como anexos ao plano de desenvolvimento) vive em [../knowledge-base/15-security-privacy.md](../knowledge-base/15-security-privacy.md) § "Política de Privacidade (texto base)" e § "Termos de Uso (texto base)".

Quando a marca crescer ou houver ameaça legal real, **validar com advogado** antes de publicar.

## Jurisdição

- Brasil (LGPD)
- União Europeia (GDPR — via ES)
- EUA (privacy patchwork + HIPAA-adjacent)

## Notas de compliance

### Apple App Store Privacy Nutrition Labels

Preenchimento detalhado em [../knowledge-base/15-security-privacy.md](../knowledge-base/15-security-privacy.md) § "Apple privacy nutrition labels (App Store)".

### Google Play Data Safety

Preenchimento em [../knowledge-base/15-security-privacy.md](../knowledge-base/15-security-privacy.md) § "Google Play Data Safety".
