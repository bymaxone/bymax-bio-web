# Política de Privacidade — Bymax Bio

**Última atualização**: 13 de outubro de 2026
**URL pública**: bymax.bio/privacy (a ser ativada antes da submissão às lojas)

Texto base abaixo. Revisão final com advogado recomendada antes do lançamento em jurisdições múltiplas (BR, US, UE).

---

## 1. Quem somos

Bymax Bio é um aplicativo de registro de protocolos de saúde (peptídeos, hormônios e vitaminas injetáveis), desenvolvido e mantido pela **Bymax One LTDA**, empresa registrada no Brasil.

**Contato de privacidade**: support@bymax.one

**Controlador de dados (LGPD Art. 5, VI; GDPR Art. 4(7))**: Bymax One LTDA.

## 2. Dados que NÃO coletamos

Bymax Bio foi desenhado com privacidade por padrão. **NÃO coletamos**:

- Nome, sobrenome
- E-mail
- Telefone
- CPF ou documentos
- Foto
- Localização (GPS)
- Contatos
- Histórico de navegação externo
- Dados biométricos

## 3. Dados que coletamos

### 3.1 Dados armazenados apenas no seu aparelho

Registros que você faz no app permanecem exclusivamente no seu dispositivo:

- Aplicações registradas (data, dose, sítio, medicamento)
- Peso, medidas corporais, fotos (se existirem)
- Efeitos colaterais e intensidade
- Métricas de nutrição
- Medicamentos ativos (do catálogo curado ou customizados)
- Configurações (idioma, tema, preferências de notificação)

**Esses dados nunca são enviados para servidores.** Saem do dispositivo apenas quando você explicitamente exporta PDF/CSV e compartilha.

### 3.2 Identificador pseudônimo

No primeiro uso, o app gera um UUID aleatório (`local_user_id`) que fica salvo localmente. Esse identificador:

- É usado como chave interna nas tabelas do app
- É passado para o **RevenueCat** como `appUserID` para atribuir futuras compras in-app
- É enviado **hasheado (SHA-256)** para serviços de telemetria, não em claro

Para telemetria e relatórios de erro, o hash unidirecional não permite reconstituir o identificador original nem vinculá-lo a você. Já para o RevenueCat, o identificador é compartilhado em sua forma original junto ao recibo de compra da Apple ou do Google — que essas lojas associam à conta usada na compra — então esse identificador não deve ser tratado como não vinculável a você nesse fluxo.

### 3.3 Telemetria pseudonimizada (ativa por padrão fora da UE, do EEE e do Reino Unido)

Fora da União Europeia, da Noruega, da Islândia, de Liechtenstein e do Reino Unido, dados de uso e relatórios de erro ficam ativos por padrão a partir do primeiro uso, com base em interesse legítimo (LGPD Art. 7, IX). Na União Europeia, na Noruega, na Islândia, em Liechtenstein e no Reino Unido — conforme a região ou o fuso horário do aparelho —, os dois começam desligados e só são enviados se você os ligar; ali a base é o seu consentimento (GDPR Art. 6(1)(a)). Em nenhum caso incluem seus registros de saúde:

- **Eventos de uso** (ex: "aplicação registrada", "exportação gerada") — sem conteúdo pessoal, sem nome de medicamento, sem dose, associados ao identificador pseudônimo descrito em 3.2
- **Relatórios de erro técnico** — sem conteúdo pessoal, stack traces sanitizadas, associados ao mesmo identificador

Pseudonimizado não é anônimo: o identificador é estável por instalação, então os eventos formam uma série contínua ligada ao seu aparelho. Você pode ligar ou desligar cada opção a qualquer momento em **Ajustes → Privacidade**; apagar os dados locais ou desinstalar o app não exclui a telemetria já enviada — consulte a seção 6 (Retenção) para solicitar essa exclusão.

## 4. Terceiros que processam dados

| Terceiro            | Propósito                                      | Dados enviados                                             | Base legal                     | Jurisdição |
| ------------------- | ---------------------------------------------- | ---------------------------------------------------------- | ------------------------------ | ---------- |
| **PostHog**         | Analytics de uso pseudonimizado                | Eventos nomeados (ex: `application_logged`), UUID hasheado | Interesse legítimo (Art. 7, IX LGPD); consentimento na UE, no EEE e no Reino Unido (GDPR Art. 6(1)(a)) | EUA        |
| **Sentry**          | Relatórios de erro técnico                     | Stack traces sanitizadas, UUID hasheado                    | Interesse legítimo (Art. 7, IX LGPD); consentimento na UE, no EEE e no Reino Unido (GDPR Art. 6(1)(a)) | EUA        |
| **RevenueCat**      | Gerenciamento de compras in-app (quando ativo) | UUID, recibo de compra da Apple/Google                     | Contrato (Art. 7, V LGPD)      | EUA        |
| **Apple App Store** | Distribuição e pagamentos                      | Conforme Apple Privacy Policy                              | Contrato                       | EUA        |
| **Google Play**     | Distribuição e pagamentos                      | Conforme Google Privacy Policy                             | Contrato                       | EUA        |

Transferência internacional: nossos provedores podem processar dados fora do Brasil; adotamos salvaguardas apropriadas, como cláusulas contratuais padrão, para garantir um nível de proteção compatível com a LGPD e o GDPR.

## 5. Seus direitos (LGPD Art. 18, GDPR Art. 15-21)

Você pode, a qualquer momento:

- **Acessar** seus dados — tudo visível no próprio app
- **Corrigir** dados — editando registros no app
- **Exportar** dados — PDF ou CSV em Ajustes → Exportar
- **Apagar** todos os dados — Ajustes → "Apagar todos os dados" (ação irreversível)
- **Desativar** os dados de uso e relatórios de erro (opor-se ao tratamento por interesse legítimo, ou revogar o consentimento na UE, no EEE e no Reino Unido) — Ajustes → Privacidade
- **Solicitar informações** adicionais — support@bymax.one

Respondemos em até **15 dias corridos** (LGPD Art. 19).

## 6. Retenção

Dados ficam no seu dispositivo enquanto você usar o app. Ao desinstalar, SQLite e MMKV são removidos pelo sistema operacional — isso remove tudo que está no seu aparelho, mas não remove o que já tiver sido enviado a um provedor enquanto a telemetria estava ativa.

Telemetria em PostHog e Sentry tem retenção padrão desses serviços (consulte suas políticas). Para solicitar a exclusão do que já foi enviado, use o contato da seção 11.

## 7. Segurança

- Dados armazenados em SQLite e MMKV do próprio app (não expostos a outros apps)
- Comunicações com terceiros usam TLS
- Não usamos senhas (não há cadastro)
- Script de CI verifica ausência de PII em eventos de telemetria

## 8. Crianças

Bymax Bio é classificado **18+**. Não é destinado a menores de 18 anos. Não coletamos deliberadamente dados de crianças. Se descobrir que um menor forneceu dados, apague o app — isso remove os dados locais, mas não a telemetria já enviada a um provedor enquanto o app esteve em uso; para essa exclusão, entre em contato pela seção 11.

## 9. Mudanças nesta política

Podemos atualizar esta política. Alterações significativas serão notificadas na próxima abertura do app. Versão em vigor está sempre datada no topo.

## 10. Lei aplicável

- Brasil: **Lei Geral de Proteção de Dados (LGPD, Lei nº 13.709/2018)**
- União Europeia: **General Data Protection Regulation (GDPR)**
- EUA: leis estaduais aplicáveis (CCPA/CPRA onde houver)

Foro: Comarca de [cidade], Brasil (a preencher).

## 11. Contato

support@bymax.one

---

_Esta política de privacidade é redigida em português brasileiro. Versões em EN e ES estão disponíveis em `bymax.bio/privacy` após tradução profissional._
