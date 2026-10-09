# G04 — Como o Bymax Bio guarda seus registros no aparelho

> **Slug**: `on-device-privacy` · **Onda**: 1 · **Status**: 📋 Brief pronto · **Títulos**: pt-BR "Como o Bymax Bio guarda seus registros no aparelho" / en "How Bymax Bio stores your records on your device" / es "Cómo Bymax Bio guarda tus registros en el dispositivo" · **Depende de**: capturas pendentes #1 (en/es) e #4 (confirmação de "Apagar todos os dados") de telas.md; verificação da exclusão de backup do iOS em aparelho físico; pendência #16 do relatório 1 (rótulos das lojas coerentes com o guia); tarefa 2.5 do plano (cópia do site sem promessas absolutas)

## Intenção

**Pergunta do leitor:** "Onde ficam os meus registros de saúde, o que sai do meu celular e o que acontece se eu apagar o app ou perder o aparelho?"

**Para quem:** quem usa ou avalia o app e quer entender, antes de registrar dados sensíveis, o caminho dos dados. Vale para os dois pilares (GLP-1 e peptídeos).

**O que distingue este guia:** explica o **Bymax Bio** (não "como avaliar qualquer app", que é o G15 `evaluate-health-app-privacy`). Separa três fluxos que costumam ser confundidos: registros de saúde (ficam no aparelho), telemetria e relatórios de erro (saem, são pseudônimos e desligáveis) e arquivos exportados (saem só quando você compartilha). É o guia que diz com clareza que não há backup nem recuperação.

## Resposta direta

O Bymax Bio não tem conta: os registros de saúde que você digita ficam guardados no próprio aparelho, sem sincronização em nuvem, e a Bymax não tem cópia deles. O que sai do aparelho inclui dados de uso, sem nomes de medicamentos nem valores de saúde, e relatórios de erro com um filtro de palavras-chave ainda não conferido em produção, ambos pseudônimos, ligados por padrão e desligáveis, e os arquivos que você mesmo decide exportar; além disso, quando o build tem a chave de compras, o RevenueCat recebe o identificador local original e, pelo próprio SDK, o tipo de aparelho e o sistema, a data do último uso e, se houver compra ou restauração, o recibo ou token da loja e o histórico de compras e assinaturas que o RevenueCat monta a partir dele, e os interruptores de telemetria não desligam isso. O app desativa o backup dos registros (no Android, por configuração que também exclui os dados da transferência entre aparelhos; no iOS, a pasta do banco e a dos ajustes ficam fora do backup, mas a exclusão no iOS ainda não foi conferida em aparelho físico), então não conte com recuperar os registros ao apagar o app ou perder o aparelho.

## O que o app faz (fatos verificados)

- Sem conta e sem login. Registros de saúde em SQLite e MMKV no aparelho; sem sincronização em nuvem; sem importação ou restauração.
- Backup desativado: no Android, `allowBackup=false` e `dataExtractionRules` excluindo todos os domínios do backup em nuvem, da transferência entre aparelhos e da transferência entre plataformas para iOS (`<cross-platform-transfer platform="ios">`, `plugins/dataExtractionRules.js`); no iOS, o banco é excluído do backup (exclusão ainda não verificada em aparelho físico).
- Não há criptografia própria do app; a proteção em repouso é a do sistema operacional.
- Telemetria: PostHog (dados de uso) e Sentry (relatórios de erro) vêm **ligados por padrão**, com dois interruptores para desligar. Os interruptores aparecem no onboarding, na tela de consentimento (`/consent`) e em Ajustes › Privacidade & dados.
- O identificador da telemetria é um hash SHA-256 (pseudônimo, não anônimo). Os eventos de uso não levam valores de saúde; os relatórios de erro passam por um filtro de palavras-chave, ainda não conferido no tráfego de produção.
- Lembretes são notificações locais, criadas no aparelho.
- Exportação: PDF ou ZIP de CSVs, gerados no aparelho, entregues à folha de compartilhamento do sistema. O app apaga a própria cópia do cache 1 hora depois, se continuar aberto, ou na primeira abertura depois disso (`src/features/export/services/cleanup.ts`: timer de 1 h e varredura na abertura). O arquivo já compartilhado fica fora do controle do app.
- Ajustes › Privacidade & dados tem "Apagar todos os dados", com confirmação por digitação de uma palavra, além de links para as políticas e versões online. A ação apaga todas as tabelas de registros (os catálogos ficam), o MMKV (exceto o identificador local e a data de instalação), a fila de telemetria pendente e os lembretes agendados; os dois interruptores de telemetria voltam a ficar ligados e o onboarding pergunta de novo; o identificador da telemetria é mantido (`resetAllDataService.ts`).
- O código das funções do app não faz chamadas de rede: registro, histórico, lembretes e exportação funcionam sem internet. Usam rede o envio de telemetria e de relatórios de erro (quando ligados), a verificação de atualizações do app (Expo Updates), as versões online das políticas, os links da tela Sobre (que abrem o navegador, o e-mail ou a loja) e o pedido de avaliação (janela do sistema), o destino escolhido ao compartilhar e, quando o build tem a chave, o RevenueCat (compras), que recebe o identificador local, o tipo de aparelho e o sistema, o último uso e, se houver compra ou restauração, o recibo da loja e o histórico de compras e assinaturas.
- O registro diário do ciclo informa na tela: "Seus dados de ciclo ficam somente neste dispositivo, a menos que você os exporte e compartilhe." (texto do app; o guia só o cita junto da ressalva dos relatórios de erro, cujo filtro de palavras-chave ainda não foi conferido em produção)
- Hoje o app é gratuito (período de lançamento, situação em outubro de 2026); quando os planos pagos forem ativados, quem já instalou continua com acesso gratuito naquele aparelho (sem conta, reinstalar o app ou trocar de aparelho não preserva esse acesso) e novos usuários pagam (convenção 13 do plano).

## Estrutura do guia

Setas "→ Gxx" para guias ainda não publicados só viram link depois que o guia de destino for publicado (convenção 11 do plano).

| Âncora | H2 (pt-BR) | O que cobre | Fatos/refs | Tela |
|---|---|---|---|---|
| `no-account-records-on-device` | Sem conta: seus registros ficam no aparelho | O que é guardado e onde; a Bymax não tem cópia, então não pode recuperar nem apagar seus registros "a pedido" | fatos do app | onboarding › privacidade (`onboardingAsset(locale,'04-privacy')`, já no site) |
| `why-local-storage-matters` | Por que guardar no aparelho importa | Contexto: estudos de tráfego mostram que apps de saúde compartilham dados com terceiros, sobretudo por SDKs; ações da FTC por "app events"; sempre com a amostra de cada estudo e sem comparar com a Bymax | [1] [2] [3] [4] [5] | — |
| `offline` | O que funciona sem internet | Registro, histórico, lembretes locais e geração do relatório acontecem no aparelho; o que usa rede: envio de telemetria e relatórios de erro quando ligados, a verificação de atualizações do app (Expo Updates), abrir versões online das políticas ou os links da tela Sobre, o pedido de avaliação da loja, compartilhar um arquivo e, quando o build tem a chave, o RevenueCat (compras), que recebe o identificador local, o tipo de aparelho e o sistema, o último uso e, se houver compra ou restauração, o recibo da loja e o histórico de compras e assinaturas | fatos do app (código sem chamadas de rede nas funções) | — |
| `records-vs-telemetry` | Registros de saúde × dados de uso e relatórios de erro | O que a telemetria é, que vem ligada, o que os eventos de uso não levam (valores de saúde) e o filtro dos relatórios de erro, identificador pseudônimo (hash), onde desligar os dois interruptores | [6] [7] | `55-settings-privacy-1` |
| `encryption` | Criptografia: do sistema, não do app | O sistema criptografa o armazenamento quando há bloqueio de tela; definir código ou PIN é a proteção mais importante | [13] [14] | — |
| `exporting-and-sharing` | Quando um arquivo sai do aparelho | Só quando você exporta e compartilha; o app apaga a própria cópia do cache em 1 hora ou na primeira abertura depois dela; cópias salvas em outro app ou enviadas seguem as regras do destino e podem sobreviver à desinstalação → G03 | [15] | `37-export-1` |
| `delete-your-data` | Apagar todos os dados | Onde fica, a confirmação por palavra, o que remove (registros, preferências, fila de telemetria e lembretes agendados; ficam os catálogos, o identificador local e a data de instalação); os interruptores de telemetria voltam ligados; é irreversível | fatos do app | `56-settings-privacy-2`, confirmação (📷 #4) |
| `uninstall-and-device-loss` | Desinstalar, trocar ou perder o aparelho | O app desativa o backup e não tem restauração: não conte com os registros voltando (a exclusão no iOS ainda não foi conferida em aparelho físico); arquivos exportados e guardados em outro lugar continuam onde você os salvou | [9] [10] [15] | — |
| `what-bymax-receives` | O que a Bymax recebe e os seus direitos | Dado de saúde é categoria sensível; direitos de eliminação e portabilidade valem perante o controlador sobre o que ele recebe (telemetria); sem alegação de conformidade ou certificação | [6] [7] [8] | — |
| `store-labels` | Os rótulos de privacidade das lojas | "Coleta" significa sair do aparelho; rótulos são autodeclarações; confira também os controles dentro do app → G15 | [11] [12] | — (sem captura das lojas) |
| `questions` | Perguntas práticas | FAQ visível | — | — |

**Regra de redação para `uninstall-and-device-loss`.** Dizer o que o app faz ("o app foi configurado para não incluir os registros no backup do sistema e não tem como restaurá-los") e a consequência ("não conte com backup para recuperar os registros"). Não prometer que os registros "nunca" aparecem num backup ou numa transferência entre aparelhos: no iOS a exclusão é uma dica ao sistema, "not a mechanism to guarantee" [10], e no Android 12+ `allowBackup="false"` sozinho pode não impedir a transferência direta entre aparelhos [9] — por isso o app também define `dataExtractionRules` excluindo backup em nuvem, transferência entre aparelhos e entre plataformas; o comportamento final continua sendo do sistema do aparelho. Não sugerir nenhuma forma de backup, exportação como backup ou recuperação.

## Fatos-chave com fonte

- 24 apps Android de medicamentos: 19 (79%) compartilhavam dados de usuário, recebidos por 55 entidades de 46 empresas-mãe ("Sharing of user data is routine, yet far from transparent") — [1]
- Apps de depressão e cessação do tabagismo: 33 de 36 (92%) transmitiam a terceiros; só 43% dos que enviavam ao Google declaravam isso (amostra específica, 2019) — [2]
- 20.991 apps de saúde: 88% tinham código capaz de coletar dados, mas só 3,9% transmitiram no tráfego observado (citar os dois números juntos ou nenhum); 28,1% sem política de privacidade — [3]
- FTC × Flo Health: informações de saúde enviadas como "app events" a ferramentas de análise — [4]; GoodRx: US$ 1,5 milhão, primeira ação sob a Health Breach Notification Rule — [5]
- LGPD: "dado referente à saúde" é dado pessoal sensível (art. 5º II); consentimento "de forma específica e destacada" (art. 11 I); eliminação e portabilidade perante o controlador (art. 18); pseudonimização no art. 13 §4 — [6]
- RGPD, Considerando 26: dado pseudonimizado "should be considered to be information on an identifiable natural person" — [7]
- HHS: a HIPAA "generally do[es] not protect" dados inseridos em apps para uso pessoal — [8]
- Android Auto Backup inclui bancos SQLite por padrão e `allowBackup` vem `true` por padrão (o app muda isso); no Android 12+, `allowBackup="false"` pode não desligar a transferência entre aparelhos — [9]
- iOS: o Backup do iCloud "includes app data"; excluir um arquivo do backup "it's not a mechanism to guarantee those items never appear in a backup" — [10] [16]
- Apple: "Data that is processed only on device is not 'collected'" — [11]
- Em 97% dos apps com "Data Not Collected", a política de privacidade dizia outra coisa — [12]
- iOS: classe padrão de proteção para apps de terceiros é "Protected Until First User Authentication" — [13]; Android: "All devices launching with Android 10 and higher are required to use file-based encryption" — [14]
- Android: arquivos específicos do app e bancos são removidos na desinstalação; o armazenamento compartilhado (como Downloads) não é — [15]

## Terminologia pt-BR / en / es

| Conceito | pt-BR | en | es |
|---|---|---|---|
| Armazenamento no aparelho | armazenamento no dispositivo / no aparelho | on-device storage | almacenamiento en el dispositivo |
| Dado de saúde (legal) | dado referente à saúde; dado pessoal sensível | data concerning health | datos relativos a la salud |
| Pseudônimo | pseudônimo / pseudonimizado | pseudonymous | seudonimizado |
| Anonimizado | anonimizado (não usar para telemetria) | anonymised | anonimizado |
| Controlador | controlador (não "responsável pelo tratamento", pt-PT) | controller | responsable del tratamiento |
| Telemetria | dados de uso / telemetria | usage data / analytics | datos de uso / telemetría |
| Relatório de erros | relatório de erros / de falhas | crash / error reports | informe de errores / de fallos |
| Apagar o app (iOS) / desinstalar (Android) | Apagar App / desinstalar | Delete App / uninstall | Eliminar app / desinstalar |
| Backup do iCloud | Backup do iCloud | iCloud Backup | copia de seguridad de iCloud |
| Eliminação (direito) | eliminação dos dados | erasure | supresión |
| Folha de compartilhamento | folha de compartilhamento | share sheet | hoja para compartir (conferir no aparelho) |

## O que não afirmar

| Frase proibida | Por quê | Alternativa segura |
|---|---|---|
| "Anônimo", "dados anônimos" para telemetria ou erros | Pseudonimizado continua sendo dado pessoal | "Pseudônimo: um identificador em hash, não o seu nome" |
| "Sem rastreamento", "só com opt-in", "você escolhe ativar" | A telemetria vem ligada por padrão | "Vem ligada; você pode desligar os dois interruptores" |
| "Nada sai do seu aparelho" | Telemetria, erros e exportações saem | "Seus registros de saúde ficam no aparelho; o que sai é X, e você controla" |
| "Seus registros são criptografados pelo app" | Não há criptografia própria | "O sistema criptografa o armazenamento quando há bloqueio de tela" |
| "Faça backup", "restaure ao trocar de celular", "recupere depois de desinstalar" | Backup desativado; sem restauração | "O app desativa o backup: não conte com recuperar os registros" |
| "Seus registros nunca aparecem em backup" | Exclusão do iOS é dica; no Android a configuração exclui backup e transferência, mas o comportamento final é do aparelho | Descrever a configuração do app, sem garantia absoluta |
| "Exporte para não perder seus dados" | O app não importa arquivos | Não sugerir |
| "A Bymax pode apagar/recuperar seus registros a pedido" | Ela não tem cópia | "Você apaga no app; a Bymax não guarda seus registros" |
| "Em conformidade com LGPD/RGPD/HIPAA", "certificado" | Nenhuma certificação; HIPAA não cobre | Descrever comportamentos verificáveis |
| "Ao contrário de 92% dos apps…" | A Bymax não foi testada nesses estudos | Usar os estudos só como contexto |
| "Nada sobre a sua saúde sai do aparelho" | A lista de eventos proíbe nomes de medicamentos, doses, valores e locais, mas abrir a aba Ciclo é registrado como evento de uso | "Os eventos de uso não levam nomes de medicamentos nem valores de saúde" |
| "O rótulo da loja comprova" | Autodeclaração com erros frequentes | "Veja também nosso rótulo na loja" |

## Perguntas práticas

- **A Bymax consegue ver meus registros?** Não há conta nem servidor com uma cópia dos seus registros; eles ficam no aparelho. O que a Bymax recebe, se você não desligar, são dados de uso, sem valores de saúde, e relatórios de erro, com um filtro de palavras-chave ainda não conferido em produção (um trecho de registro que escape do filtro chegaria num relatório de erro); além disso, quando o build tem a chave de compras, o RevenueCat recebe o identificador local original e, pelo próprio SDK, o tipo de aparelho e o sistema, a data do último uso e, se houver compra ou restauração, o recibo ou token da loja e o histórico de compras e assinaturas que o RevenueCat monta a partir dele, e os interruptores de telemetria não desligam isso.
- **Como desligo os dados de uso e os relatórios de erro?** Pelos dois interruptores, que aparecem no onboarding e em Ajustes › Privacidade & dados.
- **Troquei de celular. Meus registros vêm junto?** Não conte com isso: o app não tem sincronização, backup nem restauração. Os registros ficam no aparelho onde foram feitos.
- **Se eu apagar o app, perco tudo?** Sim, os registros no aparelho são removidos, e não conte com recuperá-los. Arquivos que você exportou e salvou em outro lugar continuam onde você os salvou.
- **O relatório que eu exportei fica guardado no app?** Não. O app apaga a própria cópia em 1 hora, ou na primeira abertura depois dela. Depois de compartilhado, o arquivo segue as regras de quem o recebeu.
- **O que mais protege meus registros no aparelho?** Um bloqueio de tela (código, PIN ou biometria), que ativa a criptografia do sistema.

## Links internos

- `doctor-report` (G03) — seção `#exporting-and-sharing`
- `glp-1-tracking` (G01) e `peptide-tracking` (G02) — pilares
- `evaluate-health-app-privacy` (G15) — só quando publicado
- Legais: `/privacidade` (obrigatório, na resposta direta e em `#what-bymax-receives`), `/termos`, `/aviso-medico` (rodapé)

## Metadados (rascunho)

| locale | title (≤60) | description (≤160) |
|---|---|---|
| pt-BR | Como o Bymax Bio guarda seus registros no aparelho | Sem conta e sem nuvem: onde ficam seus registros de saúde, o que sai do aparelho, como desligar dados de uso e o que acontece se você apagar o app. |
| en | How Bymax Bio stores your records on your device | No account, no cloud: where your health records live, what leaves your phone, how to switch off usage data and what happens if you delete the app. |
| es | Cómo Bymax Bio guarda tus registros en el dispositivo | Sin cuenta ni nube: dónde quedan tus registros de salud, qué sale del teléfono, cómo desactivar los datos de uso y qué pasa si borras la app. |

## Referências

1. Grundy Q, Chiu K, Held F, Continella A, Bero L, Holz R. Data sharing practices of medicines related apps and the mobile ecosystem: traffic, content, and network analysis. BMJ. 2019;364:l920. doi:10.1136/bmj.l920. PMID 30894349. https://pubmed.ncbi.nlm.nih.gov/30894349/ [verificado: resumo]
2. Huckvale K, Torous J, Larsen ME. Assessment of the Data Sharing and Privacy Practices of Smartphone Apps for Depression and Smoking Cessation. JAMA Netw Open. 2019;2(4):e192542. doi:10.1001/jamanetworkopen.2019.2542. PMID 31002321. https://pubmed.ncbi.nlm.nih.gov/31002321/ [verificado: resumo]
3. Tangari G, Ikram M, Ijaz K, Kaafar MA, Berkovsky S. Mobile health and privacy: cross sectional study. BMJ. 2021;373:n1248. doi:10.1136/bmj.n1248. PMID 34135009. https://pubmed.ncbi.nlm.nih.gov/34135009/ [verificado: resumo]
4. Federal Trade Commission. Developer of Popular Women's Fertility-Tracking App Settles FTC Allegations that It Misled Consumers About the Disclosure of their Health Data. 13 Jan 2021. https://www.ftc.gov/news-events/news/press-releases/2021/01/developer-popular-womens-fertility-tracking-app-settles-ftc-allegations-it-misled-consumers-about [verificado]
5. Federal Trade Commission. FTC Enforcement Action to Bar GoodRx from Sharing Consumers' Sensitive Health Info for Advertising. 1 Feb 2023. https://www.ftc.gov/news-events/news/press-releases/2023/02/ftc-enforcement-action-bar-goodrx-sharing-consumers-sensitive-health-info-advertising [verificado]
6. Brasil. Lei nº 13.709, de 14 de agosto de 2018 (Lei Geral de Proteção de Dados Pessoais), arts. 5º, 11, 12, 13 e 18. https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709.htm [verificado]
7. Regulation (EU) 2016/679 (General Data Protection Regulation), arts. 4, 9, 17 and Recital 26. https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX:32016R0679 (es: https://eur-lex.europa.eu/legal-content/ES/TXT/HTML/?uri=CELEX:32016R0679) [verificado]
8. U.S. Department of Health and Human Services, Office for Civil Rights. Protecting the Privacy and Security of Your Health Information When Using Your Personal Cell Phone or Tablet. https://www.hhs.gov/hipaa/for-professionals/privacy/guidance/cell-phone-hipaa/index.html [verificado pela cópia arquivada; o site bloqueou o acesso automático]
9. Android Developers. Back up user data with Auto Backup. https://developer.android.com/identity/data/autobackup [verificado]; Android Developers. Behavior changes: Android 12. https://developer.android.com/about/versions/12/behavior-changes-12 [verificado]
10. Apple. iCloud Backup: what it includes (support article 108770). https://support.apple.com/en-us/108770 (pt-BR: https://support.apple.com/pt-br/108770; es: https://support.apple.com/es-es/108770) [verificado]
11. Apple Developer. App Privacy Details on the App Store. https://developer.apple.com/app-store/app-privacy-details/ [verificado]
12. Ali MM, Balash DG, Kodwani M, Kanich C, Aviv AJ. Honesty is the Best Policy: On the Accuracy of Apple Privacy Labels Compared to Apps' Privacy Policies. Proc Priv Enhancing Technol. 2024;(4). doi:10.56553/popets-2024-0111. https://petsymposium.org/popets/2024/popets-2024-0111.php [verificado]
13. Apple Platform Security. Data protection classes. https://support.apple.com/guide/security/data-protection-classes-secb010e978a/web [verificado]
14. Android Open Source Project. File-based encryption. https://source.android.com/docs/security/features/encryption/file-based [verificado]
15. Android Developers. Data and file storage overview. https://developer.android.com/training/data-storage [verificado nas notas]
16. Apple Developer. Optimizing your app's data for iCloud backup. https://developer.apple.com/documentation/foundation/optimizing-your-app-s-data-for-icloud-backup [verificado nas notas]

Opcionais: Alfawzan N, et al. JMIR Mhealth Uhealth. 2022;10(5):e33735. doi:10.2196/33735 [verificado: resumo] (apps de saúde da mulher, 87% compartilhavam). FTC 2023, BetterHelp, US$ 7,8 milhões [verificado no texto do relatório 1]. Arkalakis I, et al. USENIX Security 2024 [verificado: resumo pelo resumidor]. Não citar: o PDF da nota técnica da AEPD de 2019 **[não verificado]**, as diretrizes EDPB 01/2025 (versão final **[não verificada]**), o estudo CHI 2024 da Duke e o número de 84% da ORCHA (**[não verificados]**).

### Substituições por locale

- **pt-BR**: [10] na versão pt-BR (support.apple.com/pt-br/108770). [8] (HIPAA) pode sair; [6] (LGPD) é a referência legal principal.
- **es**: [7] na versão ES do EUR-Lex; [10] na versão es-es. Acrescentar AEPD, nota de imprensa de 17/09/2019 ("información clara y consistente tanto en la tienda de aplicaciones como en la propia aplicación"). https://www.aepd.es/prensa-y-comunicacion/notas-de-prensa/la-aepd-publica-unas-directrices-orientadas-aplicaciones [verificado pela cópia arquivada]. [8] pode sair.
- **en**: [6] (LGPD) pode sair; manter [7] e [8].

## Pendências antes de escrever

- **Backup no iOS**: a exclusão do banco ainda não foi verificada em aparelho físico. O texto descreve a configuração do app e nunca garante ausência em backup.
- **Transferência entre aparelhos (Android 12+)** — configuração verificada (`plugins/dataExtractionRules.js`, `app.config.ts`): todos os domínios excluídos de `<cloud-backup>`, `<device-transfer>` e `<cross-platform-transfer platform="ios">`; `allowBackup=false`. Como o comportamento final é do aparelho, o texto continua dizendo "não conte com ela".
- **MMKV**: verificado em `plugins/injectBackupExclusion.js`: as pastas `SQLite` e `mmkv` recebem a mesma exclusão de backup no iOS.
- **Conteúdo dos eventos de telemetria**: verificado em `src/shared/observability/events.ts` (lista de eventos permitidos): nenhum nome de medicamento, dose, valor, local de aplicação ou ID de medicamento. Ressalva: abrir a aba Ciclo gera `metrics_tab_viewed` com `tab: 'cycle'` (decisão do produto de manter). Relatórios de erro (Sentry): o filtro `sanitize.ts` remove dados por palavra-chave e não é lista de campos permitidos; a conferência do tráfego de produção ainda não foi feita (inventário de telemetria do app, seções 6 e 7). Até lá, nada de "não leva" para os relatórios de erro.
- **Relatórios de erro**: confirmar a sanitização do Sentry e se os dois interruptores são independentes (pendência #13 do relatório 1).
- **Apagar todos os dados** — verificado (`src/features/settings/services/resetAllDataService.ts`): apaga todas as tabelas exceto os catálogos, o MMKV exceto o identificador local e a data de instalação, a fila de telemetria pendente e os lembretes agendados; os dois interruptores voltam ligados; o identificador da telemetria é mantido. Falta capturar a confirmação sem confirmar (#4).
- **Offline** — verificado no código: o código das funções não faz chamadas de rede; telemetria, relatórios de erro, a verificação de atualizações do app (Expo Updates), versões online das políticas, os links da tela Sobre e o pedido de avaliação da loja (`AboutSection.tsx`; `requestReviewIfEligible.ts`, com `expo-store-review`), o compartilhamento e, quando o build tem a chave, o RevenueCat (compras), que recebe o identificador local, o tipo de aparelho e o sistema, o último uso e, se houver compra ou restauração, o recibo da loja e o histórico de compras e assinaturas, usam rede (`boot.ts` → `initMonetization`; `app.config.ts` `updates.url`). Um teste em modo avião é opcional, para a captura.
- **Rótulos das lojas**: conferir se App Store Privacy e Google Play Data safety declaram dados de uso e falhas de forma coerente com este guia; conferir os nomes das categorias em pt-BR e es.
- **Cópia do site** (tarefa 2.5 do plano, que lista as chaves): antes de publicar o guia, tirar das mensagens do site as promessas absolutas, que hoje dizem que os dados de saúde "nunca saem do aparelho", "só saem quando você exporta" (o FAQ, também servido no JSON-LD e no `llms.txt`) e "não são enviados à telemetria nem a quaisquer terceiros", e que os relatórios de erro vão "sem registros de saúde", nos três idiomas: elas precisam da ressalva dos relatórios de erro (filtro ainda não conferido em produção) e, onde listam destinatários, do RevenueCat, para que site e guia não se contradigam.
