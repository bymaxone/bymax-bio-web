# G15 — Como avaliar a privacidade de um app de saúde

> **Slug**: `evaluate-health-app-privacy` · **Onda**: 3 · **Status**: 📋 Brief pronto · **Títulos**: pt-BR "Como avaliar a privacidade de um app de saúde" / en "How to evaluate a health app's privacy" / es "Cómo evaluar la privacidad de una app de salud" · **Depende de**: ponto #17 do relatório R2 (eventos de uso e `dataExtractionRules` verificados; falta conferir os relatórios de erro em produção), item 16 do relatório R1 (coerência entre o guia e os rótulos da App Store e do Google Play), verificação em aparelho da exclusão do banco do backup do iOS; tarefa 2.5 do plano (cópia do site sem promessas absolutas); captura #1 (en/es) de `telas.md`

## Intenção

Quem está escolhendo, ou já usa, um app para registrar dados de saúde e se pergunta: "como eu sei se este app compartilha os meus dados?". O guia é um **checklist genérico para o consumidor**: perguntas que servem para qualquer app de saúde, cada uma com o motivo e com onde procurar a resposta. Só no fim aplica a mesma lista ao Bymax Bio, de forma honesta, incluindo o que o app envia.

O G04 explica como o Bymax Bio guarda os registros. Este guia olha para fora. Regras: **nenhum nome de concorrente** na prosa, **nenhuma captura de loja** (rótulos descritos em texto), nenhuma promessa de conformidade. Guia curto (P, risco médio).

## Resposta direta

Para avaliar a privacidade de um app de saúde, pergunte onde ficam os registros, se há conta, quais serviços de terceiros recebem dados e com que conteúdo, o que vem ligado por padrão e o que acontece quando você apaga o app ou exporta um arquivo. Os rótulos das lojas ajudam pouco, porque são autodeclarações. No Bymax Bio, os registros ficam no aparelho, sem conta, e o app desativa o backup deles (a exclusão no iOS ainda não foi conferida em aparelho físico). A telemetria de uso e de erros vem ligada, é pseudônima e pode ser desligada em Ajustes › Privacidade & dados; os eventos de uso não levam nomes de medicamentos nem valores de saúde (abrir a aba Ciclo é registrado como uso), e os relatórios de erro passam por um filtro de palavras-chave, ainda não conferido no tráfego de produção. Além disso, quando o build tem a chave de compras, o RevenueCat recebe o identificador local original e, pelo próprio SDK, o tipo de aparelho e o sistema, a data do último uso e, se houver compra ou restauração, o recibo ou token da loja e o histórico de compras e assinaturas que o RevenueCat monta a partir dele, e os interruptores de telemetria não desligam isso.

## O que o app faz (fatos verificados)

Usado só na última seção, como exemplo concreto:

- **Sem conta.** Os registros de saúde ficam no aparelho (SQLite + MMKV), sem sincronização em nuvem e sem importação ou restauração.
- **Backup desativado.** No Android, `allowBackup=false` e `dataExtractionRules` excluindo todos os domínios do backup em nuvem, da transferência entre aparelhos e da transferência entre plataformas para iOS (`plugins/dataExtractionRules.js`). No iOS, o banco é excluído do backup (ainda não verificado em aparelho). Não conte com recuperar os registros depois de apagar o app. O guia não propõe backup nem restauração.
- **Criptografia:** só a do sistema operacional. Não há criptografia própria do app.
- **Telemetria ligada por padrão:** PostHog para uso e Sentry para erros.
  - Dois interruptores em **Ajustes › Privacidade & dados**: "Dados de uso" (eventos pseudônimos) e "Relatórios de erro".
  - Identificador: hash SHA-256 (pseudônimo, não anônimo).
  - Os eventos de uso não levam valores de saúde; os relatórios de erro passam por um filtro de palavras-chave, ainda não conferido no tráfego de produção.
  - Base legal declarada: legítimo interesse.
- **Compras (RevenueCat):** quando o build tem a chave de compras, o RevenueCat recebe o identificador local original e, pelo próprio SDK, o tipo de aparelho e o sistema, a data do último uso e, se houver compra ou restauração, o recibo ou token da loja e o histórico de compras e assinaturas que o RevenueCat monta a partir dele, e os interruptores de telemetria não desligam isso (categorias na política de privacidade do RevenueCat, https://www.revenuecat.com/privacy, e no histórico de transações do cliente, https://www.revenuecat.com/docs/dashboard-and-metrics/customer-profile [verificados em 2026-10-09]; `boot.ts` → `initMonetization`, `monetization/client.ts`). O app também consulta atualizações (Expo Updates, `app.config.ts`).
  - Nunca escrever "anônimo", "só com opt-in", "sem rastreamento" nem "nada sai do aparelho".
- A mesma tela traz a política, os termos, o aviso médico, as versões online e **"Apagar todos os dados"**, que pede para digitar uma palavra de confirmação. A ação apaga todas as tabelas de registros (os catálogos ficam), o MMKV (exceto o identificador local e a data de instalação), a fila de telemetria pendente e os lembretes agendados; os dois interruptores de telemetria voltam ligados; o identificador da telemetria é mantido (`resetAllDataService.ts`).
- **Ciclo menstrual** (opcional, desligado por padrão): fica no aparelho; abrir a aba Ciclo gera o evento de uso `metrics_tab_viewed` com `tab: 'cycle'`, sem dados do ciclo.
- **Exportação iniciada pelo usuário** pela folha de compartilhar do sistema. Depois disso, o arquivo segue as regras de quem o recebe.
- Hoje o app é gratuito (período de lançamento, situação em outubro de 2026); quando os planos pagos forem ativados, quem já instalou continua com acesso gratuito naquele aparelho (sem conta, reinstalar o app ou trocar de aparelho não preserva esse acesso) e novos usuários pagam (convenção 13 do plano).

## Estrutura do guia

| Âncora | H2 (pt-BR) | O que cobre | Fatos/refs | Tela |
| --- | --- | --- | --- | --- |
| `why-it-matters` | Por que a pergunta importa | O vazamento típico passa por serviços de terceiros embutidos no app, não pelo telefone; números dos estudos sempre com a amostra | [1] [2] [3] [4] [5] | — |
| `where-records-live` | 1. Onde ficam os registros, e existe conta? | No aparelho ou num servidor; conta, login e sincronização; o que isso muda | [6] | — |
| `third-parties-and-events` | 2. Quem mais recebe dados, e o que vai junto? | Serviços de análise, de anúncios e de relatório de erros; perguntar o que os eventos contêm | [1] [2] [4] [5] | — |
| `anonymous-or-pseudonymous` | 3. "Anônimo" ou pseudônimo? | Um identificador com hash continua sendo dado pessoal; desconfiar de "anônimo" | [11] [10] | — |
| `defaults-and-switches` | 4. O que vem ligado, e como desligar? | Procurar interruptores nos ajustes; ver o padrão; ler a base legal na política | [10] [11] | `55-settings-privacy-1` (exemplo do que procurar) |
| `backup-and-deletion` | 5. O que acontece se eu apagar o app ou trocar de telefone? | Backup do sistema e recuperação; apagar dentro do app; backup desativado; não contar com recuperação | [13] [14] | — |
| `encryption` | 6. Quem criptografa os dados? | Criptografia do sistema e bloqueio de tela; desconfiar de "criptografia de nível militar" sem detalhe | [15] [16] | — |
| `exports` | 7. O que sai quando eu exporto? | O arquivo passa a seguir as regras de quem recebe; onde ele fica salvo | Fatos do app | — |
| `store-labels` | Rótulos das lojas: um sinal, não uma prova | Definições de "coleta"; autodeclaração; estudos de imprecisão; descrever em texto, sem captura | [6] [7] [8] [9] | — (não usar captura de loja) |
| `what-the-law-says` | O que a lei diz sobre dados de saúde (em outubro de 2026) | LGPD, RGPD e HIPAA, em uma frase cada; nenhuma promessa de conformidade | [10] [11] [12] | — |
| `bymax-bio-answers` | A mesma lista aplicada ao Bymax Bio | Tabela de sete respostas honestas, incluindo o que o app envia; link para G04 | Fatos do app; [11] [15] [16] | `55-settings-privacy-1` |
| `practical-questions` | Perguntas práticas | 4–6 perguntas abaixo | — | — |

Formato sugerido: as sete perguntas numeradas como H2 curtos, cada um com "por que perguntar" e "onde achar a resposta" (política, ajustes do app, rótulo da loja).

## Fatos-chave com fonte

1. **Medicamentos.** Em 24 apps ligados a medicamentos, 19 (79%) compartilhavam dados de usuário, recebidos ou processados por 55 entidades [1].
2. **Depressão e tabagismo.** Em 36 apps, 92% transmitiam dados a terceiros, e só 43% dos que enviavam ao Google declaravam isso [2]. Citar sempre com a amostra, sem generalizar para "todos os apps de saúde".
3. **Grande amostra.** Em 20.991 apps de saúde, 88% tinham código capaz de coletar dados, mas só 3,9% transmitiram dados no tráfego observado [3]. **Citar os dois números juntos, ou nenhum.**
4. **O caminho do vazamento.** A FTC puniu um app de fertilidade que enviava dados de saúde como "app events" a ferramentas de análise [4]. Em 2023, uma plataforma de descontos em medicamentos pagou US$ 1,5 milhão na primeira ação sob a Health Breach Notification Rule [5]. Daí sai a pergunta central do checklist: **o que os eventos de análise contêm?** Na prosa, não nomear as empresas.
5. **Rótulos das lojas são autodeclarações** (definições em 07/10/2026; revisar anualmente).
   - Para a Apple, "Data that is processed only on device is not 'collected'" [6].
   - O Google Play põe a exatidão sob responsabilidade do desenvolvedor [7].
   - Em 97% dos apps com "Data Not Collected", a política de privacidade dizia outra coisa [8].
   - No Android, 81% tinham divulgações incompletas [9].
6. **Dado de saúde é categoria sensível.** A LGPD classifica "dado referente à saúde" como dado pessoal sensível e limita as bases legais para tratá-lo (arts. 5º II e 11) [10].
7. **Pseudônimo não é anônimo.** Pelo RGPD, dado pseudonimizado "should be considered to be information on an identifiable natural person" (Considerando 26) [11]. Um hash SHA-256 é, portanto, pseudônimo.
8. **HIPAA.** O HHS diz que a HIPAA geralmente não protege dados que a pessoa insere em apps para uso pessoal [12]. Ninguém deve presumir proteção da HIPAA num app de consumo.
9. **Backup é uma troca.** O backup do sistema pode trazer dados de volta e também os leva para fora do aparelho. No Android 12 ou superior, `allowBackup="false"` sozinho pode não impedir a transferência direta entre aparelhos [13]; o Bymax Bio também define `dataExtractionRules` para excluí-la, mas o comportamento final é do aparelho. No iOS, o Backup do iCloud "includes app data" dos apps baixados [14].
10. **A criptografia em repouso é do sistema.**
    - No iOS, a classe padrão para dados de apps de terceiros é "Protected Until First User Authentication" [15].
    - No Android, "All devices launching with Android 10 and higher are required to use file-based encryption" [16].
    - Frase segura: "o sistema criptografa o armazenamento quando há bloqueio de tela; definir um código ou PIN é a proteção mais importante".

## Terminologia pt-BR / en / es

| Conceito | pt-BR | en | es |
| --- | --- | --- | --- |
| Dado de saúde (legal) | dado referente à saúde; dado pessoal sensível | data concerning health | datos relativos a la salud |
| Pseudônimo | pseudonimizado / pseudônimo | pseudonymous | seudonimizado |
| Anonimizado | anonimizado (não usar para telemetria) | anonymised | anonimizado |
| Controlador | controlador (não "responsável pelo tratamento", que é pt-PT) | controller | responsable del tratamiento |
| Telemetria / relatório de erros | telemetria, dados de uso / relatório de erros | analytics, usage data / crash reporting | telemetría, datos de uso / informe de errores |
| Rótulo da loja | rótulo de privacidade (App Store) / Segurança dos dados (Google Play; conferir) | privacy label / Data safety | etiqueta de privacidad / Seguridad de los datos (conferir) |
| Backup | Backup do iCloud; fazer backup / restaurar (Android) | iCloud Backup; back up / restore | copia de seguridad de iCloud; crear copias de seguridad / restaurar |
| Apagar o app | Apagar App (iOS) / desinstalar (Android) | Delete App / uninstall | Eliminar app / desinstalar |
| Ponta a ponta | criptografado de ponta a ponta | end-to-end encrypted | cifrado de extremo a extremo |

## O que não afirmar

| Frase proibida | Por quê | Alternativa segura |
| --- | --- | --- |
| "Sem rastreamento", "só com opt-in", "nada sai do aparelho" (sobre o Bymax Bio) | A telemetria vem ligada e sai do aparelho; exportações também saem | "A telemetria vem ligada; você pode desligá-la; os eventos de uso não levam valores de saúde" |
| "Anônimo" para a telemetria | Pseudonimizado é dado pessoal [11] | "Pseudônimo (hash), não anônimo" |
| "Criptografado pelo app" | Não há criptografia própria | "O sistema criptografa o armazenamento quando há bloqueio de tela" [15] [16] |
| Recuperação após desinstalar ou trocar de aparelho | O backup está desativado | "O app desativa o backup: não conte com recuperar os registros" |
| "É impossível transferir os dados para outro aparelho" | A configuração exclui a transferência, mas o comportamento final é do sistema do aparelho [13] | "O app foi configurado para não incluir os registros no backup nem na transferência; não conte com ela" |
| Conformidade ou certificação (HIPAA, LGPD, RGPD) | Não há certificação; a HIPAA não cobre apps de uso pessoal [12] | Descrever comportamentos verificáveis |
| "Ao contrário de 92% dos apps" | Os estudos não avaliaram o Bymax Bio | Usar os estudos só como contexto |
| Nomes de concorrentes, ou de empresas punidas na prosa | Regra deste guia | "Um app de fertilidade", "uma plataforma de descontos em medicamentos" |
| Capturas de rótulos das lojas | Marca de terceiros | Descrever em texto |
| "O rótulo da loja prova que o app é seguro" | Autodeclaração com erros frequentes [8] [9] | "Um sinal entre outros" |
| "Se o app diz 'anônimo', está tudo bem" | O RGPD trata pseudônimo como pessoal [11] | "Pergunte se o identificador pode ser religado a você" |

## Perguntas práticas

- **"A política de privacidade é longa demais. O que procuro primeiro?"** Quais serviços de terceiros recebem dados, o que vai nos eventos, se há conta e como apagar tudo.
- **"O rótulo da loja diz que o app não coleta dados. Posso confiar?"** É uma declaração do próprio desenvolvedor. Estudos acharam divergências frequentes entre rótulo e política. Confira também os ajustes do app.
- **"O app diz que os dados são anônimos. O que isso significa?"** Muitas vezes, quer dizer um identificador com hash. Pela lei europeia, isso é pseudônimo e continua sendo dado pessoal.
- **"É melhor um app com backup ou sem backup?"** É uma troca. Com backup, você pode recuperar os registros, mas eles saem do aparelho. Sem backup, ficam no telefone e não conte com recuperá-los se você apagar o app ou perder o aparelho.
- **"No Bymax Bio, o que sai do meu telefone?"** Os eventos de uso, sem valores de saúde, e os relatórios de erro, com um filtro de palavras-chave ainda não conferido em produção, ambos pseudônimos, a menos que você desligue os dois em Ajustes › Privacidade & dados. Também saem os arquivos que você mesmo exportar; a consulta de atualizações do app usa rede; e, quando o build tem a chave de compras, o RevenueCat recebe o identificador local original e, pelo próprio SDK, o tipo de aparelho e o sistema, a data do último uso e, se houver compra ou restauração, o recibo ou token da loja e o histórico de compras e assinaturas que o RevenueCat monta a partir dele, e os interruptores de telemetria não desligam isso.
- **"Como apago tudo no Bymax Bio?"** Em Ajustes › Privacidade & dados, use "Apagar todos os dados" e digite a palavra de confirmação. Saem os registros, as preferências, a fila de telemetria ainda não enviada e os lembretes agendados; os dois interruptores de telemetria voltam ligados, e o identificador da telemetria é mantido. A Bymax não tem cópia para recuperar.

## Links internos

- `/guides/on-device-privacy` (G04): o detalhe de como o Bymax Bio guarda os registros. Link forte, nos dois sentidos.
- `/guides/doctor-report` (G03): o que sai quando você exporta.
- `/guides/menstrual-cycle-alongside-treatment` (G14): dado de ciclo como caso sensível.
- Páginas legais: `/privacidade`, `/termos`.

## Metadados (rascunho)

| locale | title | description |
| --- | --- | --- |
| pt-BR | Como avaliar a privacidade de um app de saúde | Sete perguntas para saber onde ficam seus dados de saúde, quem mais os recebe, o que vem ligado e o que acontece ao apagar o app. Com as respostas do Bymax Bio. |
| en | How to evaluate a health app's privacy | Seven questions to find out where your health data lives, who else receives it, what is on by default and what happens when you delete the app. |
| es | Cómo evaluar la privacidad de una app de salud | Siete preguntas para saber dónde quedan tus datos de salud, quién los recibe, qué viene activado y qué pasa al borrar la app. Con las respuestas de Bymax Bio. |

## Referências

1. Grundy Q, Chiu K, Held F, Continella A, Bero L, Holz R. Data sharing practices of medicines related apps and the mobile ecosystem: traffic, content, and network analysis. BMJ. 2019;364:l920. doi:10.1136/bmj.l920. PMID 30894349. https://pubmed.ncbi.nlm.nih.gov/30894349/ [verificado: resumo]
2. Huckvale K, Torous J, Larsen ME. Assessment of the Data Sharing and Privacy Practices of Smartphone Apps for Depression and Smoking Cessation. JAMA Netw Open. 2019;2(4):e192542. doi:10.1001/jamanetworkopen.2019.2542. PMID 31002321. https://pubmed.ncbi.nlm.nih.gov/31002321/ [verificado: resumo]
3. Tangari G, Ikram M, Ijaz K, Kaafar MA, Berkovsky S. Mobile health and privacy: cross sectional study. BMJ. 2021;373:n1248. doi:10.1136/bmj.n1248. PMID 34135009. https://pubmed.ncbi.nlm.nih.gov/34135009/ [verificado: resumo]
4. Federal Trade Commission. Developer of Popular Women's Fertility-Tracking App Settles FTC Allegations that It Misled Consumers About the Disclosure of their Health Data. 13 Jan 2021. https://www.ftc.gov/news-events/news/press-releases/2021/01/developer-popular-womens-fertility-tracking-app-settles-ftc-allegations-it-misled-consumers-about [verificado]
5. Federal Trade Commission. FTC Enforcement Action to Bar GoodRx from Sharing Consumers' Sensitive Health Info for Advertising. 1 Feb 2023. https://www.ftc.gov/news-events/news/press-releases/2023/02/ftc-enforcement-action-bar-goodrx-sharing-consumers-sensitive-health-info-advertising [verificado]
6. Apple Developer. App Privacy Details on the App Store. https://developer.apple.com/app-store/app-privacy-details/ [verificado]
7. Google Play Console Help. Provide information for Google Play's Data safety section (answer 10787469). https://support.google.com/googleplay/android-developer/answer/10787469 [verificado pelo resumidor; conferir redação literal antes de citar]
8. Ali MM, Balash DG, Kodwani M, Kanich C, Aviv AJ. Honesty is the Best Policy: On the Accuracy of Apple Privacy Labels Compared to Apps' Privacy Policies. Proc Priv Enhancing Technol. 2024;(4). doi:10.56553/popets-2024-0111. https://petsymposium.org/popets/2024/popets-2024-0111.php [verificado]
9. Arkalakis I, Diamantaris M, Moustakas S, Ioannidis S, Polakis J, Ilia P. Abandon All Hope Ye Who Enter Here: A Dynamic, Longitudinal Investigation of Android's Data Safety Section. USENIX Security 2024. https://www.usenix.org/conference/usenixsecurity24/presentation/arkalakis [verificado: resumo pelo resumidor]
10. Brasil. Lei nº 13.709, de 14 de agosto de 2018 (LGPD), arts. 5º, 11, 12, 13 e 18. https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709.htm [verificado]
11. Regulation (EU) 2016/679 (General Data Protection Regulation), arts. 4, 9, 17 and Recital 26. https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX:32016R0679 (es: https://eur-lex.europa.eu/legal-content/ES/TXT/HTML/?uri=CELEX:32016R0679) [verificado]
12. U.S. Department of Health and Human Services, Office for Civil Rights. Protecting the Privacy and Security of Your Health Information When Using Your Personal Cell Phone or Tablet. https://www.hhs.gov/hipaa/for-professionals/privacy/guidance/cell-phone-hipaa/index.html [verificado pela cópia arquivada]
13. Android Developers. Behavior changes: Android 12. https://developer.android.com/about/versions/12/behavior-changes-12 [verificado]
14. Apple. iCloud Backup: what it includes (support article 108770). https://support.apple.com/en-us/108770 (pt-BR: https://support.apple.com/pt-br/108770; es: https://support.apple.com/es-es/108770) [verificado]
15. Apple. Apple Platform Security: Data Protection classes. https://support.apple.com/guide/security/data-protection-classes-secb010e978a/web [verificado]
16. Android Open Source Project. File-based encryption. https://source.android.com/docs/security/features/encryption/file-based [verificado]

**Substituições por locale.**

- pt-BR: a ref. 10 (LGPD) é a âncora legal. A ref. 12 (HIPAA) pode sair da versão pt-BR ou ficar como uma frase de contexto.
- es: ref. 11 na versão espanhola do EUR-Lex. Opcional: AEPD, nota de imprensa de 17/09/2019 sobre apps de saúde ("información clara y consistente tanto en la tienda de aplicaciones como en la propia aplicación"), https://www.aepd.es/prensa-y-comunicacion/notas-de-prensa/la-aepd-publica-unas-directrices-orientadas-aplicaciones [verificado pela cópia arquivada; o PDF da nota técnica **não verificado**].
- en: refs. 4, 5 e 12 são as âncoras americanas.

Opcional, em todos os locales: Koch S, Wessels M, Altpeter B, Olvermann M, Johns M. Keeping Privacy Labels Honest. Proc Priv Enhancing Technol. 2022(4):486-506. doi:10.56553/popets-2022-0119. https://petsymposium.org/popets/2022/popets-2022-0119.php [verificado] (ao menos 276 de 1.687 apps iOS violavam o próprio rótulo).

Não usar: o estudo CHI 2024 da Duke e o número de 84% da ORCHA (ambos **[não verificados]**); as diretrizes EDPB 01/2025 sobre pseudonimização, cuja versão final está **[não verificada]** (a ref. 11 basta); o caso *EDPS v SRB* (C-413/23 P), não aberto.

## Pendências antes de escrever

- **Cópia do site** (tarefa 2.5 do plano, que lista as chaves): publicar só depois que as mensagens do site, inclusive o FAQ, deixarem de prometer que os dados de saúde "nunca saem do aparelho", "só saem quando você exporta" ou "não são enviados à telemetria nem a quaisquer terceiros", com a ressalva dos relatórios de erro e, onde listam destinatários, o RevenueCat, para que site e guia não se contradigam.
- **Ponto #17 (eventos de uso verificados; relatórios de erro pendentes):** a lista de eventos permitidos (`src/shared/observability/events.ts`) proíbe nomes de medicamentos, doses, valores e locais. Ressalva: abrir a aba Ciclo (`metrics_tab_viewed`, `tab: 'cycle'`), mantido por decisão do produto; o texto menciona essa ressalva. Relatórios de erro (Sentry): o filtro `sanitize.ts` remove dados por palavra-chave e não é lista de campos permitidos; a conferência do tráfego de produção ainda não foi feita (inventário de telemetria do app, seções 6 e 7). Até lá, nada de "não leva" para os relatórios de erro.
- **Android 12+** — configuração verificada (`plugins/dataExtractionRules.js`, `app.config.ts`): todos os domínios excluídos de `<cloud-backup>`, `<device-transfer>` e `<cross-platform-transfer platform="ios">`; `allowBackup=false`. Como o comportamento final é do aparelho, o guia descreve a configuração e mantém "não conte com", sem afirmar impossibilidade de transferência.
- **iOS:** verificar em aparelho que o banco fica fora do Backup do iCloud. Até lá, escrever "o app desativa o backup dos registros" e não "os registros nunca aparecem num backup" (a exclusão no iOS é só uma dica ao sistema).
- Verificado no código (`src/features/export/services/cleanup.ts`): o app apaga a própria cópia exportada do cache em 1 hora, se continuar aberto, ou na primeira abertura depois disso. O arquivo já compartilhado fica fora do controle do app; o guia não promete mais que isso.
- Conferir se os rótulos da App Store e do Google Play declaram uso e falhas de forma coerente com este guia (pedido de consistência da AEPD).
- Conferir os nomes localizados das seções das lojas ("Segurança dos dados", "Seguridad de los datos") antes de citá-los.
- **Guia separado do G04** — decidido em 2026-10-07 (plano, "Decisões"): G15 é um guia próprio da onda 3.
- Revisar anualmente as definições das lojas e o estado de LGPD, RGPD e HIPAA citados. Nenhuma frase do guia promete conformidade.
- Revisão jurídica leve do parágrafo `what-the-law-says`. O relatório R2 observa que o legítimo interesse não está entre as bases do art. 11 da LGPD para dado sensível. Essa é uma inferência interna, que sustenta a regra de nunca enviar valores de saúde, e **não** entra no texto público.
