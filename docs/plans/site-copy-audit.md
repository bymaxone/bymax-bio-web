# Site copy audit vs. app @ 23c7b5e6 and guides-plan rules

Scope: `apps/landing/messages/{pt-BR,en,es}.json` (home + `/privacidade`, `/termos`, `/aviso-medico`),
`src/lib/llmsTxt.ts`, `src/lib/jsonLd.ts`, `src/lib/seo.ts` (`LOCALE_META`). Mobile evidence read only via
`git show 23c7b5e6:<path>`. The three catalogs are line-parallel, so `msg:N` means line N in every locale file.
Mobile paths are relative to `bymax-bio-mobile`; `bundle/<l>` = `src/shared/i18n/bundles/<l>.json`.

Propagation: `faq.items` feed the FAQPage JSON-LD (`src/app/[locale]/page.tsx:62`) and `/llms.txt` (en);
`pricing.freeFeatures` feed JSON-LD `featureList` and llms.txt "Features"; `LOCALE_META.definition` feeds the
JSON-LD description and the llms.txt blockquote. Fixing the catalog fixes those surfaces.

Severity: **high** = false promise about privacy/health/money · **medium** = outdated feature fact · **low** = wording.

---

## 1. Privacy promises (home page, FAQ)

**P1 · high** — `privacy.title` (pt-BR, en, es) · `msg:246`
- Quote: "Seus dados de saúde nunca saem do seu aparelho." / "Your health data never leaves your device."
- App: health data leaves the device in exports the user shares (`src/features/export/services/csvBuilders.ts:414-479`, `generatePdf.ts`, `shareExportedFile.ts`); crash reports go to Sentry with only a key-name/regex filter (`src/shared/observability/sanitize.ts:22-50`, `:75-77`), not yet verified in production (convention 7).
- Direction: scope to storage ("ficam no aparelho"), name export as the user-chosen exit, add the crash-report caveat.

**P2 · high** — `privacy.cards[1]` title "100% local" + body (all) · `msg:255-256`
- Quote: "vivem num banco local e nunca saem do aparelho — mesmo offline."
- App: besides P1, the app talks to the network on every launch regardless of the privacy switches: RevenueCat is configured in the boot pipeline (`src/shared/navigation/boot.ts:165`, `src/shared/monetization/client.ts:81`); PostHog/Sentry start ON (`bundle/pt-BR:1109`); Expo Updates checks `u.expo.dev` (`app.config.ts:26-31`, no `checkAutomatically` override, so the on-launch default applies; manual check `src/features/settings/sections/AboutSection.tsx:155`).
- Direction: drop "100%"; say records are stored locally and list what does use the network.

**P3 · high** — `faq.items[2].a` (all) · `msg:374` (also FAQPage JSON-LD + llms.txt)
- Quote: "só saem quando você exporta e compartilha … relatórios de erro … não incluem seus registros de saúde"
- App: same as P1/P2; Sentry exclusion is a keyword filter (`sanitize.ts:22,75`), unverified in production; RevenueCat not named.
- Direction: keep "events carry no health records", add the crash-report caveat and name RevenueCat (task 2.5).

**P4 · medium** — `privacy.cards[2].body` (all) · `msg:260`
- Quote: "Um toque limpa tudo no aparelho" / "One tap wipes everything on your device."
- App: "Apagar todos os dados" keeps `local_user_id` and `firstInstallDate` (`src/features/settings/services/resetAllDataService.ts:77-80`) and puts both telemetry switches back ON, as on a fresh install (`:111-130`); data already sent is untouched.
- Direction: "apaga seus registros do aparelho"; mention the kept identifier and that the privacy question is asked again with both on.

**P5 · medium** — `privacy.eyebrow` (all) · `msg:245`
- Quote: "Privacidade por padrão" / "Private by default" / "Privacidad por defecto"
- App: usage data and crash reports are ON by default (`bundle/pt-BR:1109` "Os dois já começam ligados").
- Direction: avoid the "by default" framing (the GDPR term implies opt-in); lead with "sem conta".

**P6 · low** — `privacy.body` (all) · `msg:247`
- Quote: "O Bymax Bio é o mais extremo da categoria" / "goes further than any of them"
- App: unverifiable superlative; RevenueCat/Expo network traffic (P2) weakens it.
- Direction: replace the superlative with the concrete fact (no account to create).

**P7 · low** — `hero.subhead` `msg:36`, `compare.rows[2].label` `msg:310`, `privacy.steps[3].alt` `msg:278`, `legal.privacy.metaDescription` `msg:479`, `src/lib/seo.ts:322-342` (`LOCALE_META.description/definition`) (all)
- Quote: "Seus registros ficam no aparelho" / "keeps your health records on your device"
- App: true as a storage fact; convention 7 asks the sweep to accept it only without implying "nothing leaves".
- Direction: keep as storage claim; make sure no sibling sentence turns it into "never leaves" (only P1–P3 do today).

---

## 2. Privacy policy (`/privacidade`)

**PP1 · high** — `legal.privacy.cards[3].paragraphs[2]` (all) · `msg:512`
- Quote: "ficam armazenados exclusivamente no seu dispositivo, não são enviados à telemetria nem a quaisquer terceiros"
- App: export exit (P1); crash-report filter caveat; task 2.5 names this paragraph.
- Direction: limit the "not sent" claim to usage events, add the crash-report caveat and the export exception.

**PP2 · high** — `legal.privacy.cards[6].paragraphs[1]` (cycle data) (all) · `msg:536`
- Quote: "não são enviados para nossos servidores, telemetria ou qualquer terceiro."
- App: cycle rows can be exported when the user ticks the section, which is unchecked by default (`src/features/export/hooks/useExport.ts:110`, `csvBuilders.ts:458-462`). The in-app policy dated 7 Oct already says so ("Eles só saem do aparelho se você mesmo marcar a seção de ciclo numa exportação… a seção vem desmarcada", `bundle/pt-BR:868`). The site lacks it.
- Direction: copy the app's export exception plus the crash-report caveat.

**PP3 · high** — `legal.privacy.cards[4].paragraphs[1]` (provider list) (all) · `msg:519`
- Quote: Sentry "sem registros de saúde"; RevenueCat "recebe apenas o identificador local do aplicativo"
- App: RevenueCat is configured with the raw UUID on every boot, not gated by any switch (`client.ts:81`, `boot.ts:165`). Through its SDK it also receives device type/OS, last-seen, the store receipt/token and the purchase/subscription history. That is SDK behaviour, not app code. Sentry's exclusion is the unverified filter (`sanitize.ts`).
- Direction: list everything RevenueCat receives and add the Sentry filter caveat (task 2.5). The in-app policy repeats "apenas" (`bundle/pt-BR:868`), so it needs the same fix on the mobile side.

**PP4 · medium** — `legal.privacy.cards[1].paragraphs[1]` (all) · `msg:495`
- Quote: "o identificador é compartilhado em sua forma original com o provedor (RevenueCat) apenas para vincular suas compras."
- App: the identifier part is accurate, but the paragraph presents it as the only thing RevenueCat gets (see PP3).
- Direction: cross-reference the fuller RevenueCat list.

**PP5 · medium** — `legal.privacy.cards[4]` (provider list omits Expo) (all) · `msg:518-522`
- Quote: list names only PostHog, Sentry, RevenueCat.
- App: `expo-updates` is a dependency (`package.json:99`) with `updates.url` set (`app.config.ts:26-31`). It checks Expo's update server on launch and from Settings › About (`AboutSection.tsx:155`), sending device/runtime metadata.
- Direction: name the update check (Expo) as a network service or explain why it is excluded.

**PP6 · medium** — `legal.privacy.cards[3].paragraphs[1]` (legal basis) `msg:511`; `cards[8].paragraphs[0]` (rights) `msg:550` (all)
- Quote: "tratados com base em legítimo interesse, ficam ativos por padrão e podem ser desativados"
- App: the 7 Oct in-app policy says it is not consent: the services start on first open, before the question, and switching off is the user's objection. Its rights list adds "oposição ao tratamento baseado em legítimo interesse" (`bundle/pt-BR:868`). Neither point is on the site.
- Direction: align with the in-app text (start-before-asking, objection right).

**PP7 · medium** — `legal.privacy.cards[9].paragraphs[1]` (retention) (all) · `msg:559`
- Quote: "peça antes de desinstalar ou apagar os dados locais, já que o identificador … existe só no seu aparelho"
- App: erase-all keeps the identifier (`resetAllDataService.ts:77-80`), so only uninstall loses it. Erase-all also turns both switches back ON (`:111-130`). The in-app policy states this, and the site does not.
- Direction: limit the warning to uninstall and add the erase-all behaviour.

**PP8 · medium** — `legal.privacy.lastUpdated` (all) · `msg:481`
- Quote: "Última atualização: 22 de setembro de 2026"
- App: the in-app policy is "Última atualização: 7 de outubro de 2026" (`bundle/pt-BR:871`, en/es same key) and carries the newer content (PP2, PP6, PP7, expanded event exclusions, the "pending queue discarded" note).
- Direction: sync the content and set the real revision date. Consider an explicit effective date.

**PP9 · low** — `legal.privacy.cards[5].paragraphs[1]` (all) · `msg:529`
- Quote: events "nunca incluem … dados de ciclo menstrual ou outras informações sensíveis de saúde"
- App: no values are sent, but feature-use events exist: `metrics_tab_viewed{tab:'cycle'}` (`src/shared/observability/events.ts:288`), `wellbeing_logged`, application/medication events. The in-app version lists more excluded fields.
- Direction: say "no health values" and acknowledge feature-use events.

**PP10 · low** — `legal.privacy.cards[10].paragraphs[1]` `msg:566`; `cards[3].paragraphs[0]` `msg:510` (en, es)
- Quote: "notify you and the ANPD"; legal basis cites only LGPD Art. 7 IX
- App: n/a. The policy claims GDPR alignment, but en/es readers get a Brazilian authority that is not identified as Brazil's, and no GDPR article (convention 12).
- Direction: name ANPD as Brazil's and add the equivalent for EU readers (or GDPR Art. 6(1)(f)).

---

## 3. Terms of use (`/termos`)

**T1 · medium** — `legal.terms.cards[2]` title + `paragraphs[0]` (all) · `msg:616-618`
- Quote: "Conta e acesso … pelas credenciais da sua conta"
- App: there is no account. The in-app terms (7 Oct) title the section "Acesso" and say "não tem cadastro, login nem conta de usuário" (`bundle/pt-BR:875`).
- Direction: adopt the in-app wording.

**T2 · medium** — `legal.terms.cards[12].paragraphs[0]` (Rescisão) (all) · `msg:695`
- Quote: "desinstalando o aplicativo e, quando aplicável, encerrando sua conta"
- App: in-app terms: "Como não há conta, não há nada a encerrar do nosso lado; assinaturas … canceladas na conta da loja" (`bundle/pt-BR:875`).
- Direction: adopt the in-app wording.

**T3 · medium** — `legal.terms.cards[5].paragraphs[1]` (brand list) (all) · `msg:645`
- Quote: "…Depo-Testosterona®, Durateston®, Deca-Durabolin®, Saizen®, Genotropin® e Humatrope®…"
- App: catalog trade names (`src/shared/db/seeds/medications.ts:47-593`, `tradeNames`) include Deposteron®, Depo-Testosterone® (that spelling), Natifa®, Utrogestan®, Progestan®, Estradot®, Glifage®, Rubranova®. Durateston® is not in the catalog. The in-app terms list matches the catalog.
- Direction: replace the list with the catalog's (the in-app terms text).

**T4 · medium** — `legal.terms.lastUpdated` (all) · `msg:596`
- Quote: "Última atualização: 22 de setembro de 2026"
- App: in-app terms are dated 7 Oct 2026 (`bundle/pt-BR:878`) with T1–T3 already fixed.
- Direction: sync and redate.

**T5 · low** — `legal.terms.cards[5].paragraphs[0]` `msg:644`; `cards[1].paragraphs[2]` `msg:612` (all)
- Quote: "as marcas \"Bymax\" e \"Bymax Bio\""; "não é permitido, mesmo sob supervisão dos pais"
- App: in-app terms say "a marca \"Bymax\"" and dropped the supervision sentence.
- Direction: align with the in-app text.

---

## 4. Medical disclaimer (`/aviso-medico`) and country resources

**D1 · medium** — `legal.disclaimer.cards[2].paragraphs[1]` (en, es) · `msg:748`
- Quote: "call SAMU 192 immediately in Brazil, or your country's local emergency service." / "llama de inmediato al SAMU 192 en Brasil…"
- App: the country is named and a fallback given (convention 12 minimally met), but the en/es pages, which serve whole language families, lead with Brazil's number. The in-app en/es text under the same "2 October" date is local-first: "(192 SAMU in Brazil, 911 in the United States, 112 in the European Union)" (`bundle/en:863`, `bundle/es:863`). pt-BR matches the app.
- Direction: use the app's local-first sentence in en/es. Check that 911/112 cover the es audience (e.g. Spain 112, Mexico 911).

**D2 · low** — `legal.disclaimer.cards[10].paragraphs[0]` (all) · `msg:806`
- Quote: reminders may fail due to "ausência de conexão" / "lack of connectivity"
- App: reminders are local scheduled notifications, so the network is irrelevant. Real limits: an app-wide budget of 40 scheduled (`src/features/reminders/services/scheduleApplicationReminderService.ts:364`), the iOS ~64 cap, no exact-alarm permission. The in-app disclaimer has the same sentence (`bundle/pt-BR:863`).
- Direction: replace connectivity with OS scheduling limits, on both sides.

**D3 · low** — `legal.disclaimer.cards[5].paragraphs[1]` (all) · `msg:769`
- Quote: "parâmetros farmacocinéticos médios extraídos da literatura"
- App: the catalog records source kind (`label` vs `literature`), and most values were never checked individually (`medications.ts:16-25`). The methodology also lists weight, liver function, injection site and rotation as unconsidered (`bundle/pt-BR:1114`). The in-app disclaimer has the same sentence.
- Direction: "médias populacionais do catálogo (bula ou literatura)"; align the "doesn't consider" list.

**D4 · low** — `legal.disclaimer.cards[6].paragraphs[1]` (all) · `msg:777`
- Quote: peptides "não possuem aprovação regulatória … ANVISA, FDA ou EMA"
- App: n/a. This is a regulatory claim without "situação em <mês/ano>" (convention 8).
- Direction: add the as-of date and put it on the GP7 review calendar.

---

## 5. Export

**E1 · medium** — `pdf.features[1]` (all) · `msg:166`
- Quote: "Filtro por período: 30, 90, 180 dias, tudo ou personalizado"
- App: presets are `last_30d | last_90d | last_180d | custom`. "tudo" is gone (`src/features/export/components/PeriodChips.tsx:18`, `services/types.ts:22`).
- Direction: drop "tudo/all/todo".

**E2 · medium** — `faq.items[6].a` (all) · `msg:390` (also JSON-LD + llms.txt)
- Quote: "filtrados por 30, 90 ou 180 dias, tudo ou um período personalizado"; "um relatório PDF formatado e arquivos CSV"
- App: same as E1. Each export is either a PDF or a CSV ZIP (`FormatChips`, `generateCsvZip.ts`), not both.
- Direction: drop "tudo"; say "PDF ou CSV".

**E3 · medium** — `pdf.features[0]` (all) · `msg:165`
- Quote: "um CSV por seção (até 6)" / "(up to 6)" / "(hasta 6)"
- App: 8 CSV builders: applications, weights, body-measures, side-effects, nutrition, cycle, wellbeing, medication-level (`csvBuilders.ts:427-475`), zipped (`generateCsvZip.ts:39-41`).
- Direction: "até 8", or drop the count.

**E4 · medium** — `pdf.lead` (all) · `msg:163`
- Quote: "Exporte tudo — aplicações, peso, medidas e efeitos"
- App: sections are picked by the user. Five are on by default (applications, weights, measures, effects, nutrition). Cycle, wellbeing and estimated activity are off by default (`useExport.ts:100-111`), and each is offered only when its feature is on (`SectionToggles.tsx:73-78`, `csvBuilders.ts:471`).
- Direction: describe "you choose the sections" and the opt-in ones. Drop "tudo".

**E5 · low** — `pdf.features[2]` `msg:167`; `faq.items[6].a` `msg:390` (all)
- Quote: "Compartilhe por WhatsApp, e-mail ou AirDrop"
- App: the native share sheet (`shareExportedFile.ts`); AirDrop is iOS-only.
- Direction: "pelo menu de compartilhar do celular (ex.: …)".

---

## 6. Catalog size

**C1 · medium** — `carousel.slides[4].body` (all) · `msg:239`
- Quote: "25 medicamentos curados em 6 classes"
- App: 26 entries in 6 classes (`src/shared/db/seeds/medications.ts:4`). `b12_hydroxocobalamin` was added (`:589`).
- Direction: 26.

**C2 · medium** — `faq.items[1].a` (all) · `msg:370` (also JSON-LD + llms.txt)
- Quote: "São 25 medicamentos curados em 6 classes"
- App: same as C1.
- Direction: 26. The B12 mention can stay generic, or name the three forms.

**C3 · low** — `carousel.slides[4].body` `msg:239`; `faq.items[1].a` `msg:370` (all)
- Quote: classes "GLP-1, peptídeos, hormônios e injetáveis"; GHK-Cu/Epithalon under "peptídeos de GH"; MIC under "vitaminas"
- App: the sixth class is `oral_antidiabetic` (metformin). GHK-Cu/Epithalon only share the `peptide_gh` bucket (seed note near `medications.ts:266`).
- Direction: wording only. Name the oral antidiabetic class and avoid calling GHK-Cu a GH peptide.

---

## 7. Injection-site rotation

**R1 · medium** — `register.subhead` `msg:137`, `register.featureSiteMap` `msg:140`, `problem.cards[3].body` `msg:97`, `carousel.slides[1].body` `msg:218` (all)
- Quote: "mostra onde você aplicou da última vez e sugere a rotação inteligente"; "Mapa 2D … com rotação sugerida"; "lembra onde foi a última — e sugere a próxima"; "rotacionar o local de injeção com inteligência"
- App: suggestion, last site and rotation only apply when a route other than IM/oral/transdermal/other exists (`src/features/medication/services/medicationRoute.ts:43-63`, `supportsSiteRotation` `:141-150`, used in `ApplicationForm.tsx:140`). IM-only meds (9 of 26: three testosterone esters, nandrolone, three B12, D3, MIC) get a free map with none of these. Oral/transdermal (5) get no map.
- Direction: qualify as "para aplicações subcutâneas". The "machuca" health claim in `problem.cards[3]` is unsourced (low).

---

## 8. Estimated activity

**A1 · high** — `nivel.frames[2]` title + body (all) · `msg:121-122`
- Quote: "Antecipe o melhor momento. Veja como o padrão do apetite acompanha a curva"
- App: methodology: "Não indica o melhor momento para aplicar, não avalia eficácia, apetite ou segurança" (`bundle/pt-BR:1114`). No appetite data reaches `src/features/medication-level` (no references). Appetite exists only as a side-effect label.
- Direction: remove the timing/appetite promise. Frame it as a visual aid to discuss with the doctor.

**A2 · high** — `nivel.frames[1]` title + body (all) · `msg:116-117`
- Quote: "Saiba quando o efeito cai … Sem adivinhação — você vê exatamente onde está nela."
- App: "100% quer dizer 'no pico do seu padrão', não concentração máxima nem efeito máximo"; "Estimativa relativa. Não é uma medição." (`bundle/pt-BR:1112-1114`).
- Direction: talk about the estimated curve, not the effect. Drop "exatamente" and "sem adivinhação".

**A3 · high** — `problem.cards[0]` (all) · `msg:84-85`
- Quote: "Quando aplicar, o que muda se atrasar um dia, e quando o efeito começa a enfraquecer. Difícil de sentir, fácil de medir."
- App: the app measures nothing and never advises on timing or late doses (convention 1, methodology `bundle/pt-BR:1114`).
- Direction: reframe as "registrar quando aplicou"; no missed-dose or effect-fading promise.

**A4 · high** — `faq.items[4].a` (all) · `msg:382` (also JSON-LD + llms.txt)
- Quote: "quanto você ainda tem a bordo"; "a meia-vida estimada de cada medicamento"
- App: "Ele não mede nada no seu sangue" (`bundle/pt-BR:1114`). Estimates exist only for catalog entries that qualify: SC/IM route, both parameters set, basis recorded (`src/features/medication-level/services/qualifyEstimate.ts:52,147,167`). That is 18 of 26 (orforglipron, hexarelin, epithalon, oral/transdermal estradiol, progesterone, metformin and hydroxocobalamin are excluded), and never custom medications. It also needs enough history and a usable interval (`estimatePlasmaLevel.ts:228-235`).
- Direction: "% relative to the peak of your own pattern"; say "medicamentos do catálogo compatíveis".

**A5 · medium** — `nivel.gaugeStatus` (all) · `msg:127`
- Quote: "No pico" / "At peak" / "En el pico"
- App: gauge labels are "Alta / Média / Baixa", "High / Medium / Low", "Alta / Media / Baja" (`bundle/*:530-532`, `medicationLevel.gauge.*`).
- Direction: use the app's label ("Alta").

**A6 · medium** — `hero.subhead` `msg:36`, `hero.hudLevelLabel/Value` `msg:48-49`, `nivel.frames[0].body` `msg:112`, `pricing.freeFeatures[1]` `msg:343`, `compare.rows[1]` `msg:306` (all)
- Quote: "veja a atividade estimada do medicamento"; dashboard HUD "Atividade estimada 94%"
- App: the feature is off by default (`src/features/settings/store.ts:96`) and limited to 18 catalog entries (A4). Only the FAQ says it must be switched on.
- Direction: mention once, near the feature, that it is optional (Ajustes › Ferramentas) and covers compatible catalog medications.

**A7 · low** — `nivel.eyebrow` (all) · `msg:107`
- Quote: "Inteligência farmacocinética" / "Pharmacokinetic intelligence"
- App: the app calls it a "Modelo educacional" / "modelo matemático simplificado" (`bundle/pt-BR:909-910`).
- Direction: a plainer eyebrow ("Estimativa de atividade").

---

## 9. Other health or outcome claims (convention 1)

**H1 · high** — `problem.cards[1].body` (all) · `msg:89`
- Quote: "Registrar a severidade … mostra o padrão antes de virar problema."
- App: the app records intensity 1–5 (`bundle/pt-BR:215-219`). Convention 1 bars claims that the app improves safety or outcomes.
- Direction: "registre para mostrar ao seu médico". No prevention promise.

**H2 · medium** — `problem.cards[2].body` (all) · `msg:93`
- Quote: "Acompanhar medidas e bem-estar dá o quadro completo" (about muscle loss)
- App: tape measures (waist/hip/chest/arm) plus a wellbeing score. Nothing measures body composition.
- Direction: drop "quadro completo" and the implied muscle-vs-fat insight.

**H3 · medium** — `problem.bridge` (all) · `msg:104`
- Quote: "O Bymax Bio resolve cada um — no seu aparelho."
- App: the app does not resolve dose timing, muscle loss or side effects. It records them.
- Direction: "ajuda a registrar cada um".

**H4 · low** — `problem.cards[4].body` (all) · `msg:101`
- Quote: "apps que vendem sua informação de saúde"
- App: n/a. This is an unsourced competitor claim.
- Direction: soften or drop.

---

## 10. Pricing and "free" claims (convention 13)

**M1 · high** — `faq.items[0].a` (all) · `msg:366` (also JSON-LD + llms.txt)
- Quote: "quem já instalou continua com acesso gratuito enquanto usar o app"
- App: early-adopter status is the `firstInstallDate` in MMKV on that device (`src/shared/monetization/earlyAdopter.ts:36-38,111-114`). There is no account and backup is disabled (`app.config.ts:63,80-86`), so reinstalling or changing phones loses it. No "situação em <mês/ano>".
- Direction: "neste aparelho; reinstalar ou trocar de aparelho não preserva", plus a dated status.

**M2 · medium** — `pricing.body` `msg:334`, `pricing.freeNote` `msg:340`, `pricing.premiumNote` `msg:351` (all)
- Quote: "Bymax Bio é gratuito agora. Novos usuários pagarão…"; "Para quem instalar após o lançamento dos planos."
- App: same device condition as M1. Paid plans are not wired (`earlyAdopter.ts:15-20`, `MONETIZATION_ACTIVE = false` `:74`). No date stamp.
- Direction: add "situação em <mês/ano>" and the same-device condition. Premium also applies to reinstalls and new phones.

**M3 · medium** — `hero.trustFree` `msg:39`, `nav.cta` `msg:28`, `hero.ctaPrimary` `msg:37`, `cta.cta` `msg:396`, `pricing.freeCta` `msg:358` (all)
- Quote: "Grátis" / "Baixar grátis" / "Download free"
- App: free only during launch (convention 13 forbids unconditional "grátis").
- Direction: condition the trust badge ("Grátis no lançamento"). CTAs may keep "Baixar".

**M4 · medium** — `compare.rows[3].label` `msg:313`, `pdf.lead` `msg:163` (all)
- Quote: "PDF/CSV pronto pro médico, sem paywall"; "sem paywall escondendo seus próprios dados"
- App: Premium is "Acesso completo — os mesmos recursos" for new users once plans start, and no export exemption exists in code (paywall unwired, `earlyAdopter.ts:15-20`).
- Direction: either a product decision that export stays free for everyone (then say it with a date), or condition the claim.

**M5 · low** — `src/lib/jsonLd.ts:39,113-116`; en/es `compare.rows[6]`/`pricing.*Price` `msg:325,337-349`
- Quote: `offers.price "0"` with no validity; "US$ 3,99" on the es page (also Spain)
- App: a launch-only price, and the stores set local prices.
- Direction: add `priceValidUntil` or omit `offers`. Name the currency as a reference price per market.

---

## 11. llms.txt and structured data

**L1 · medium** — `src/lib/llmsTxt.ts:63` (hard-coded, en)
- Quote: "There is no account or login: every health record stays on the device, and the app works offline."
- App: same as P1/P2. Exports leave the device, and the crash-report caveat applies.
- Direction: "health records are stored on the device", with the export exit and the crash-report caveat.

Also restated in llms.txt / JSON-LD via catalogs (no separate count): P3, E2, C2, A4, M1 (FAQ), A6 `pricing.freeFeatures[1]` (featureList), P7 `LOCALE_META.definition` (blockquote and JSON-LD description).

---

## 12. Reminders

The site copy makes no claim of snooze, exact-time alarms or unlimited scheduling. The app has none of these:
no snooze (decision 2026-10-07), no exact-alarm permission, and a cap of 40 scheduled notifications
(`scheduleApplicationReminderService.ts:364`). The only reminder finding is D2. The mock reminder "Pese-se hoje"
matches a real weight reminder type (`events.ts:209`).

---

## Mirrored in the app (fix on the mobile side too; not counted)

- In-app policy RevenueCat "recebe apenas o identificador local" (`bundle/*:868`, same as PP3).
- Cycle opt-in dialog: "nunca são enviados a terceiros" (`bundle/pt-BR:822`). Cycle data can be exported.
- In-app disclaimer has the D2 ("ausência de conexão") and D3 ("extraídos da literatura") sentences.
- `src/shared/storage/user-id.ts` header says the UUID is "Never transmitted raw", which contradicts `client.ts:81` (a code comment only).

---

## Count by severity

| Severity | Count | Items |
| -------- | ----: | ----- |
| high     | 12 | P1, P2, P3, PP1, PP2, PP3, A1, A2, A3, A4, H1, M1 |
| medium   | 27 | P4, P5, PP4, PP5, PP6, PP7, PP8, T1, T2, T3, T4, D1, E1, E2, E3, E4, C1, C2, R1, A5, A6, H2, H3, M2, M3, M4, L1 |
| low      | 13 | P6, P7, PP9, PP10, T5, D2, D3, D4, E5, C3, A7, H4, M5 |
| **total** | **52** | |
