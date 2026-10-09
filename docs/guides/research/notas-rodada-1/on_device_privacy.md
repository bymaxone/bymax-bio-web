# How a privacy-first health tracker stores records on the device: evidence, law, platform behaviour and terminology (sources for the Bymax Bio guide)

Access date for every source below: 2026-10-07 unless noted. "Verified" means the page/abstract was opened and the quoted text read in this session. Verification route is noted where the primary host blocked automated access (PubMed returned a cookie wall, so abstracts were read via the Europe PMC REST API for the same PMID; hhs.gov returned 403 and aepd.es returned 503, so their pages were read via Wayback Machine snapshots of the official URL).

Guide statements referenced below (shorthand):
- G1 no account/login
- G2 health records stored locally on the device
- G3 works offline
- G4 health records kept separate from optional pseudonymous usage telemetry and sanitized error reports, both switchable off
- G5 user-initiated PDF/CSV sharing
- G6 deletion, device loss, reinstall, OS backups

Guide must NOT claim: absolute anonymity, "nothing ever leaves the device", encryption guarantees, recoverability after uninstall, regulatory certification.

## Q1. Peer-reviewed evidence on data sharing by health/medicine apps (context for why on-device storage matters)

### Takeaway
Four peer-reviewed studies (2019–2022), using traffic analysis, code analysis and policy audits, show the same pattern. Health, medicine, mental-health and women's-health apps routinely send user data to third parties, mostly analytics and advertising services, and often without matching disclosure. This is the strongest factual basis for the guide's "why local storage matters" framing. None of these studies evaluates on-device-only apps, so they support the problem statement, not a claim that Bymax Bio is safe.

### Cited Findings
- **Grundy Q, Chiu K, Held F, Continella A, Bero L, Holz R.** "Data sharing practices of medicines related apps and the mobile ecosystem: traffic, content, and network analysis." *BMJ* 2019;364:l920. DOI 10.1136/bmj.l920; PMID 30894349; PMCID PMC6425456. Verified (abstract via Europe PMC). [DOI](https://doi.org/10.1136/bmj.l920) · [PubMed](https://pubmed.ncbi.nlm.nih.gov/30894349/)
  - The researchers took 24 of 821 top-rated medicines-related Android apps (UK/US/CA/AU) and ran laboratory traffic analysis. **19/24 (79%) shared user data.** **55 unique entities owned by 46 parent companies** received or processed user data. 67% (37) of those provided "collection and analysis of user data, including analytics or advertising". Third parties advertised the ability to share data with **216 "fourth parties"**. The authors conclude: "Sharing of user data is routine, yet far from transparent." — [Grundy et al. 2019](https://doi.org/10.1136/bmj.l920)
  - Supports the "why it matters" context and G4 (telemetry as a separate, disclosed, switchable flow). The guide must not imply that Bymax Bio was tested in, or compared against, this study.
- **Huckvale K, Torous J, Larsen ME.** "Assessment of the Data Sharing and Privacy Practices of Smartphone Apps for Depression and Smoking Cessation." *JAMA Netw Open* 2019;2(4):e192542. DOI 10.1001/jamanetworkopen.2019.2542; PMID 31002321; PMCID PMC6481440. Verified (abstract via Europe PMC). [DOI](https://doi.org/10.1001/jamanetworkopen.2019.2542)
  - Sample: 36 top-ranked apps (Android + iOS, US/AU). 25/36 (69%) had a privacy policy. Transmission to a third party was **detected in 33/36 (92%)**. **29/36 (81%) sent data for advertising/marketing or analytics to just Google and Facebook.** Disclosure was low: only 12/28 (43%) of the apps sending to Google said so, and 6/12 (50%) of those sending to Facebook. The authors write that "Most health apps fall outside government regulation." — [Huckvale et al. 2019](https://doi.org/10.1001/jamanetworkopen.2019.2542)
  - Supports context that privacy policies alone are not reliable. Do not generalise "81%" to all health apps; the figure applies to depression and smoking-cessation apps in 2018.
- **Tangari G, Ikram M, Ijaz K, Kaafar MA, Berkovsky S.** "Mobile health and privacy: cross sectional study." *BMJ* 2021;373:n1248. DOI 10.1136/bmj.n1248; PMID 34135009; PMCID PMC8207561. Verified (abstract via Europe PMC). [DOI](https://doi.org/10.1136/bmj.n1248)
  - Sample: 20,991 mHealth apps on Google Play Australia, with in-depth analysis of 15,838 free apps. **88.0% (18,472) included code that could potentially collect user data.** 3.9% (616) transmitted user information in observed traffic. The **top 50 third parties accounted for 68.0%** of collection operations and transmissions. **23.0% of user-data transmissions used insecure protocols.** **28.1% (5,903) had no privacy policy.** Only 47.0% of transmissions complied with the app's own policy. — [Tangari et al. 2021](https://doi.org/10.1136/bmj.n1248)
  - Nuance for the writer: "could potentially collect" (88%) is not the same as "did transmit" (3.9% in observed traffic). Quote both or neither.
- **Alfawzan N, Christen M, Spitale G, Biller-Andorno N.** "Privacy, Data Sharing, and Data Security Policies of Women's mHealth Apps: Scoping Review and Content Analysis." *JMIR Mhealth Uhealth* 2022;10(5):e33735. DOI 10.2196/33735; PMID 35522465. Verified (abstract via Europe PMC). [DOI](https://doi.org/10.2196/33735)
  - Sample: 23 most popular women's mHealth apps. All 23 collected health-related data. **20/23 (87%) shared user data with third parties.** Only 16 (70%) displayed a privacy policy and 12 (52%) requested consent. 3/23 (13%) collected data before consent. 61% allowed location tracking. — [Alfawzan et al. 2022](https://doi.org/10.2196/33735)
- Additional 2023–2026 femtech studies (verified, abstracts via Europe PMC; weaker or smaller, so use as secondary support only):
  - Nielsen-Tehranchian Y, Strotbaum V, Pobiruchin M. "Menstrual Cycle Tracking Apps: An Applied Combined Medical and Data Privacy Scoring." *Stud Health Technol Inform* 2023;307:208-214. DOI 10.3233/SHTI230715; PMID 37697855. Across 18 cycle apps the average data-privacy score was 0.4 (0–1 scale), and **"89% of the apps had permissions that were not necessary."** — [DOI](https://doi.org/10.3233/SHTI230715)
  - Baltzer C, Bonacina S. "Enhancing Women's Health: An Assessment of Data Privacy and Security of Menopause FemTech Applications." *Stud Health Technol Inform* 2023;309:155-159. DOI 10.3233/SHTI230765; PMID 37869830. Of 14 menopause apps on Google Play in the EU, most "lack adequate data privacy and security sufficiency". — [DOI](https://doi.org/10.3233/SHTI230765)
  - White PM, Fuller N, Holmes AM, Franqueira V. "Experiential case study audit of three popular period trackers using GDPR and intimate privacy assessment criteria." *Contraception* 2026;157:111235. DOI 10.1016/j.contraception.2025.111235; PMID 41005602. A corrigendum was published at *Contraception* 2026;162:111506, DOI 10.1016/j.contraception.2026.111506. The study audited Flo, Clue and Eve in the UK in 2023 and flagged "few user-determined data retention and deletion processes". — [DOI](https://doi.org/10.1016/j.contraception.2025.111235)
  - Mohan S, Jenkins J. "Flowing data: women's views and experiences on privacy and data security when using menstrual cycle tracking apps." *Oxford Open Digital Health* 2025;3:oqaf011. DOI 10.1093/oodh/oqaf011; PMID 40463855. This is a qualitative study (n=25). Participants "expressed a desire to have ownership over their data". — [DOI](https://doi.org/10.1093/oodh/oqaf011)

### Inferences
- Across these studies, the main pathway for health-app data leaving the phone is **third-party SDKs (analytics/ads) plus server-side accounts**. An app that has no account (G1), keeps records locally (G2) and makes any telemetry opt-out and separate from records (G4) avoids the specific mechanism these papers measured. It still has *some* off-device flow (telemetry, error reports, OS backups, user exports), so "nothing leaves the device" would be false.
- The repeated mismatch between policy text and observed behaviour (Huckvale, Tangari) argues for the guide to describe concrete, checkable behaviours ("you can turn telemetry off in Settings → …") rather than assurances.

### Gaps
- No peer-reviewed 2022–2026 study specific to **weight-loss / GLP-1 / injectable-medication tracker apps' privacy** was found in Europe PMC title searches. Searches for "weight loss"/"obesity" + "privacy" returned only an unrelated behavioural-intervention study (McVay et al. 2023). This should not be claimed as studied.
- The CHI 2024 Duke study (183 women; "only 9% took steps") and the ORCHA "84% of 25 period apps share data" figure appeared only in news/aggregator snippets. They were **not verified** from the primary paper and should not be cited as-is.

## Q2. Regulatory enforcement examples (US) and HIPAA scope

### Takeaway
The FTC, not HIPAA, is the main US enforcer for consumer health apps. It brought its first Health Breach Notification Rule (HBNR) actions in 2023 (GoodRx, Premom) and updated the rule in 2024 to cover health apps explicitly. In the same period it took deception-based actions (Flo 2021, BetterHelp 2023) over sharing health data with advertising platforms. HHS states that HIPAA generally does not protect data people enter into apps for personal use.

### Cited Findings
- **FTC — "FTC Finalizes Changes to the Health Breach Notification Rule"**, press release, 26 Apr 2024. Verified. [ftc.gov](https://www.ftc.gov/news-events/news/press-releases/2024/04/ftc-finalizes-changes-health-breach-notification-rule)
  - Revised definitions "underscore the final rule's application to health apps and similar technologies not covered by HIPAA". A breach now includes "an unauthorized acquisition of identifiable health information that occurs as a result of a data security breach **or an unauthorized disclosure**". Effective 60 days after Federal Register publication. — [FTC 2024](https://www.ftc.gov/news-events/news/press-releases/2024/04/ftc-finalizes-changes-health-breach-notification-rule)
  - Context only. The guide must not claim Bymax Bio is "HBNR compliant" or certified.
- **FTC — GoodRx**, 1 Feb 2023. Verified. GoodRx allegedly shared prescription and health-condition information with Facebook, Google, Criteo, Branch and Twilio, and used it for targeted ads. The **$1.5 million civil penalty** was the FTC's **first enforcement action under the HBNR**. — [ftc.gov](https://www.ftc.gov/news-events/news/press-releases/2023/02/ftc-enforcement-action-bar-goodrx-sharing-consumers-sensitive-health-info-advertising)
- **FTC — BetterHelp**, 2 Mar 2023. Verified. BetterHelp allegedly shared emails, IP addresses and mental-health questionnaire data with Facebook, Snapchat, Criteo and Pinterest for advertising, despite promising privacy. Settlement: **$7.8 million** for consumer refunds. — [ftc.gov](https://www.ftc.gov/news-events/news/press-releases/2023/03/ftc-ban-betterhelp-revealing-consumers-data-including-sensitive-mental-health-information-facebook)
- **FTC — Flo Health**, 13 Jan 2021. Verified. The app had **more than 100 million** users. Flo allegedly sent health information, including pregnancy status, as "app events" to Facebook's and Google's analytics divisions, Google's Fabric, AppsFlyer and Flurry, after promising to keep it private. The order required user notice, independent review, consent before sharing, and that third parties destroy the data. — [ftc.gov](https://www.ftc.gov/news-events/news/press-releases/2021/01/developer-popular-womens-fertility-tracking-app-settles-ftc-allegations-it-misled-consumers-about)
  - Directly relevant to G4. Flo's leak path was **analytics "events"**, so Bymax Bio's guide should say what its telemetry events do *not* contain (no record contents) only if the codebase confirms it.
- **FTC — Premom (Easy Healthcare Corp.)**, 17 May 2023. Verified. Premom allegedly shared reproductive-health data, precise geolocation and device identifiers with AppsFlyer, Google and two China-based SDK firms (Umeng, Jiguang). Penalty: **$100,000 civil penalty** for the HBNR violation, plus $100,000 to CT, DC and OR. This was the FTC's **second** HBNR action. — [ftc.gov](https://www.ftc.gov/news-events/news/press-releases/2023/05/ovulation-tracking-app-premom-will-be-barred-sharing-health-data-advertising-under-proposed-ftc)
- **HHS OCR — "Protecting the Privacy and Security of Your Health Information When Using Your Personal Cell Phone or Tablet"**, content last reviewed 29 Jun 2022. Verified via Wayback snapshot of 2026-10-01 (hhs.gov returned 403). [hhs.gov](https://www.hhs.gov/hipaa/for-professionals/privacy/guidance/cell-phone-hipaa/index.html)
  - "The HIPAA Rules generally do not protect the privacy or security of your health information when it is accessed through or stored on your personal cell phones or tablets." HHS also says: "In most cases, unless the app is provided to you by a covered entity or its business associate, the HIPAA Rules also do not protect the privacy of data you've downloaded or entered into mobile apps for your personal use". — [HHS 2022](https://www.hhs.gov/hipaa/for-professionals/privacy/guidance/cell-phone-hipaa/index.html)
  - Supports the guide **not** claiming HIPAA protection or compliance.
- **HHS OCR — "The Access Right, Health Apps, & APIs"** (FAQs from 2019), content last reviewed 30 May 2025. Verified via Wayback snapshot of 2025-11-22. An app that "does not create, receive, maintain, or transmit ePHI on behalf of or for the benefit of the covered entity" is not a business associate. — [hhs.gov](https://www.hhs.gov/hipaa/for-professionals/privacy/guidance/access-right-health-apps-apis/index.html)

### Inferences
- In every case above the harm came from **disclosure to third parties (ads/analytics SDKs)**, not from data sitting on the user's phone. That supports the guide's emphasis on separating records from telemetry (G4).
- Bymax Bio is a consumer app outside HIPAA. Its US exposure would be FTC Act §5 plus possibly the HBNR. The guide should avoid regulatory claims entirely.

### Gaps
- The 2024 HBNR final rule's Federal Register citation and effective date (reportedly 29 Jul 2024) were not opened. Only the FTC press release was verified.
- Later Flo private litigation (e.g., reported 2025 jury verdict against Meta) was not verified and is out of scope.

## Q3. Brazil (LGPD/ANPD) and Spain/EU (GDPR/AEPD): health data, legal bases, rights

### Takeaway
Both LGPD and GDPR classify health data as a special/sensitive category. Both restrict the legal bases for processing it (LGPD art. 11; GDPR art. 9), and both give data subjects rights to access and delete data held by a **controller** (LGPD art. 18; GDPR art. 17). For a no-account, on-device design, those rights apply to whatever the developer actually receives (telemetry, error reports). The records on the phone are deleted by the user, not "erased on request". Regulators' app guidance (AEPD 2019) stresses clear information about third-party libraries and sensor/storage access.

### Cited Findings
- **Brazil — Lei nº 13.709/2018 (LGPD)**, compiled text on Planalto. Verified. [planalto.gov.br](https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709.htm)
  - Art. 5º II, **dado pessoal sensível**: "dado pessoal sobre origem racial ou étnica, … **dado referente à saúde** ou à vida sexual, dado genético ou biométrico, quando vinculado a uma pessoa natural".
  - Art. 5º VI, **controlador**: "pessoa natural ou jurídica … a quem competem as decisões referentes ao tratamento de dados pessoais".
  - Art. 11, sensitive data may be processed only on listed bases. The first is: "I - quando o titular ou seu responsável legal consentir, **de forma específica e destacada, para finalidades específicas**". Without consent it is allowed only where "indispensável" for listed purposes (legal obligation, health protection by health professionals, etc.).
  - Art. 18, rights against the controller "a qualquer momento e mediante requisição": confirmação, acesso, correção, anonimização/bloqueio/eliminação, portabilidade, "VI - eliminação dos dados pessoais tratados com o consentimento do titular", informação sobre compartilhamento, revogação do consentimento.
  - Art. 4º I: LGPD does not apply to processing "realizado por pessoa natural para fins exclusivamente particulares e não econômicos". This is context only. Do **not** argue in the guide that LGPD doesn't apply to the app; the developer is still a controller for telemetry and error reports.
  - All articles above: [LGPD](https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709.htm)
- **EU — Regulation (EU) 2016/679 (GDPR)**, EUR-Lex consolidated HTML (EN/ES/PT). Verified. [eur-lex EN](https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX:32016R0679) · [ES](https://eur-lex.europa.eu/legal-content/ES/TXT/HTML/?uri=CELEX:32016R0679)
  - Art. 4(15), "'data concerning health' means personal data related to the physical or mental health of a natural person, including the provision of health care services, which reveal information about his or her health status". Recital 35 extends this to "any information on … disease risk, medical history, clinical treatment or the physiological or biomedical state".
  - Art. 4(7), controller = the body that "determines the purposes and means of the processing".
  - Art. 9(1), processing of "data concerning health … shall be prohibited". The exceptions in Art. 9(2) include "(a) the data subject has given **explicit consent** … for one or more specified purposes".
  - Art. 17, right to erasure "without undue delay", e.g., when consent is withdrawn.
  - Art. 2(2)(c), GDPR does not apply to processing "by a natural person in the course of a purely personal or household activity". Context only, same caution as LGPD art. 4.
  - All articles above: [GDPR](https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX:32016R0679)
- **AEPD — "La AEPD publica unas directrices orientadas a aplicaciones móviles educativas y de actividad física, bienestar y salud"**, press release, 17 Sep 2019. Verified via Wayback snapshot of 2025-10-20 (aepd.es returned 503). The linked document is the *Nota técnica* at `/sites/default/files/2019-11/nota-tecnica-apps-moviles.pdf`; the PDF itself was not opened. [aepd.es](https://www.aepd.es/prensa-y-comunicacion/notas-de-prensa/la-aepd-publica-unas-directrices-orientadas-aplicaciones) · [PDF](https://www.aepd.es/guias/nota-tecnica-apps-moviles.pdf)
  - The note is aimed at controllers, app developers "y de librerías". It is based on analysis of the 10 most-downloaded apps in each field, done with Universidad Politécnica de Madrid.
  - The AEPD stresses: easy access to the privacy policy; clearly identifying the *responsable*; "información clara y consistente tanto en la tienda de aplicaciones como en la propia aplicación"; privacy by design and by default. When an app requests access to "datos obtenidos a partir de sensores y almacenes de datos del móvil", the purpose must be explained in the privacy policy.
  - Supports G4 (separate, explained telemetry) and consistency between the guide, the store labels and the in-app text.
- **ANPD (Brazil)**, "ANPD abre consulta à sociedade sobre o Guia de Anonimização e Pseudonimização" (gov.br news, Jan 2024). **Partially unverified.** The gov.br page returned HTTP 401 to automated fetch. Facts confirmed only through gov.br search snippets and law-firm summaries: consultation opened 30 Jan 2024 and was extended to 14 Mar 2024, with a draft guide plus technical studies including the "Estudo técnico sobre a anonimização de dados na LGPD: análise jurídica". [gov.br/anpd news](https://www.gov.br/anpd/pt-br/assuntos/noticias/anpd-abre-consulta-a-sociedade-sobre-o-guia-de-anonimizacao-e-pseudonimizacao) · [estudo técnico PDF](https://www.gov.br/anpd/pt-br/centrais-de-conteudo/documentos-tecnicos-orientativos/estudo_tecnico_sobre_anonimizacao_de_dados_na_lgpd___analise_juridica.pdf/@@display-file/file)

### Inferences
- Guide wording for "your rights" should say that LGPD art. 18 and GDPR art. 15–17 rights are exercised against the **controlador / responsable del tratamiento** for data it actually holds (telemetry/error reports). Records that never reach the developer are deleted by the user on the device.
- Under LGPD art. 11 I and GDPR art. 9(2)(a), the "privacy switches" and opt-in/opt-out design matter legally if any telemetry could be health-revealing. The guide should not say telemetry contains "no personal data" unless that has been engineered and reviewed (see Q4).

### Gaps
- No ANPD guidance specifically on **health apps** was found. The closest items are the anonymisation/pseudonymisation consultation and generic security guides. Whether ANPD published a final anonymisation guide by Oct 2026 was **not verified**.
- No AEPD guidance newer than 2019 specific to health apps was opened. The 2019 PDF's full content was not read.

## Q4. Pseudonymisation vs anonymisation: explaining "pseudonymous telemetry" honestly

### Takeaway
Under both GDPR and LGPD, **pseudonymised data is still personal data**, because it can be re-linked with additional information. **Anonymised data falls outside both laws only if re-identification is not reasonably possible.** "Pseudonymous telemetry" is therefore an accurate and honest label. "Anonymous telemetry" would be an overclaim unless true anonymisation is demonstrated.

### Cited Findings
- GDPR Art. 4(5): "'pseudonymisation' means the processing of personal data in such a manner that the personal data can no longer be attributed to a specific data subject without the use of additional information, provided that such additional information is kept separately and is subject to technical and organisational measures…" — [EUR-Lex](https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX:32016R0679)
- GDPR Recital 26: "Personal data which have undergone pseudonymisation, which could be attributed to a natural person by the use of additional information should be considered to be information on an identifiable natural person." Identifiability considers "all the means reasonably likely to be used, such as singling out". The Regulation "does not … concern the processing of such anonymous information". — [EUR-Lex](https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX:32016R0679)
- LGPD Art. 5º III, **dado anonimizado**: "dado relativo a titular que não possa ser identificado, considerando a utilização de meios técnicos razoáveis e disponíveis na ocasião de seu tratamento". Art. 5º XI, **anonimização**: "utilização de meios técnicos razoáveis … por meio dos quais um dado perde a possibilidade de associação, direta ou indireta, a um indivíduo". — [LGPD](https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709.htm)
- LGPD Art. 12: anonymised data are not personal data "salvo quando o processo de anonimização … for revertido … ou quando, com esforços razoáveis, puder ser revertido". §2: data used to form a "perfil comportamental" of an identified person may be treated as personal data. — [LGPD](https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709.htm)
- LGPD **Art. 13 §4** (note: pseudonymisation is defined here, not in art. 5): "a pseudonimização é o tratamento por meio do qual um dado perde a possibilidade de associação, direta ou indireta, a um indivíduo, **senão pelo uso de informação adicional mantida separadamente pelo controlador** em ambiente controlado e seguro." — [LGPD](https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709.htm)
- **EDPB Guidelines 01/2025 on Pseudonymisation.** Published 17 Jan 2025 as a **draft for public consultation**; the consultation closed March 2025. The page offers the full guidelines and a summary, "pseudonymisation, when and how to apply it". Verified (consultation page). [edpb.europa.eu](https://www.edpb.europa.eu/our-work-tools/documents/public-consultations/2025/guidelines-012025-pseudonymisation_en)
- Apple's App Privacy definitions draw the same line. Data is "Linked to You" unless de-identified or anonymised *before* collection, and developers must not re-link it afterwards. — [Apple App Privacy Details](https://developer.apple.com/app-store/app-privacy-details/)

### Inferences
- Suggested honest framing for G4: "Telemetry uses a random install identifier, not your name or account. That makes it *pseudonymous*, not anonymous: legally it can still count as personal data, and you can switch it off." This aligns with GDPR Recital 26 and LGPD art. 13 §4.
- Avoid "anonymous", "anônimo" and "anónimo" for telemetry or error reports.

### Gaps
- Whether the EDPB adopted a **final** version of Guidelines 01/2025 by Oct 2026 was not verified.
- The CJEU ruling in *EDPS v SRB* (C-413/23 P, reportedly Sept 2025) on whether pseudonymised data is personal data *from the recipient's perspective* was **not opened**. Do not cite it without verification.

## Q5. Mobile OS backup and uninstall behaviour (Android and iOS)

### Takeaway
On both platforms, **uninstalling an app deletes its on-device data**. Whether it can come back depends on **OS-level backups that the user controls**, not on the app:
- **Android:** Auto Backup (Google Drive, 25 MB/app) and device-to-device transfer.
- **iOS:** iCloud Backup or a computer backup.

The app developer controls which files are eligible. On iOS, exclusion is a hint "not a mechanism to guarantee". On Android 12+, `allowBackup="false"` does not necessarily stop device-to-device transfer. So the guide may say "your records may be included in your phone's backup, depending on your settings and the app's configuration". It must not promise recoverability after uninstall, and must not promise that records never appear in a backup.

### Cited Findings
**Android (developer.android.com, source.android.com, support.google.com):**
- **Auto Backup scope.** It "automatically backs up a user's data from apps that target and run on Android 6.0 (API level 23) or higher". By default it includes shared preferences, `getFilesDir()`, `getDatabasePath()` (including SQLite) and `getExternalFilesDir()`. It excludes `getCacheDir()`, `getCodeCacheDir()` and `getNoBackupFilesDir()`. — [Back up user data with Auto Backup](https://developer.android.com/identity/data/autobackup)
- **Storage.** "Backup data is stored in a private folder in the user's Google Drive account, **limited to 25 MB per app**." It "does not count toward the user's personal Google Drive quota". It is "end-to-end encrypted on devices running Android 9 or higher using the device's PIN, pattern, or password." — [Android Auto Backup](https://developer.android.com/identity/data/autobackup)
- **When backup runs.** All of these must hold: the user has enabled backup; 24 h since the last backup; the device is idle; the device is on Wi-Fi (unless mobile-data backup was opted into). — [Android Auto Backup](https://developer.android.com/identity/data/autobackup)
- **Restore.** "Data is restored whenever the app is installed, whether from the Play Store, during device setup … or by running adb install." Restore happens before first launch. — [Android Auto Backup](https://developer.android.com/identity/data/autobackup)
- **Controls.** `android:allowBackup` defaults to `true`. Rules are set with `android:fullBackupContent` (Android ≤11) or `android:dataExtractionRules` (Android 12+), which has separate `<cloud-backup>` and `<device-transfer>` sections. `requireFlags="clientSideEncryption"` can restrict backup to client-side-encrypted backups. — [Android Auto Backup](https://developer.android.com/identity/data/autobackup)
- **Android 12 behaviour change.** For apps targeting Android 12+, the old include/exclude rules "doesn't affect D2D transfers". Also: "On devices from some device manufacturers, specifying `android:allowBackup="false"` does disable backups to Google Drive, but **doesn't disable D2D transfers** for the app." — [Behavior changes: Android 12](https://developer.android.com/about/versions/12/behavior-changes-12)
- **Uninstall.** App-specific storage (internal and external) and app databases: "Files removed on app uninstall? Yes". Shared storage (media/documents saved to shared folders): "No". — [Data and file storage overview](https://developer.android.com/training/data-storage)
  - Implication for G5: a PDF/CSV the user exported to Downloads or another app may **survive** uninstall. The guide should say so.
- **Consumer help (Google).** Backed-up data includes "Apps and app data". "Not all apps can back up or restore all settings and data." "Some of your data is end to end encrypted with your device's screen lock PIN, pattern, or password." pt-BR title: "Fazer backup ou restaurar dados no dispositivo Android"; es title: "Crear copias de seguridad o restaurar datos de tu dispositivo Android". — [Android Help EN](https://support.google.com/android/answer/2819582?hl=en) · [pt-BR](https://support.google.com/android/answer/2819582?hl=pt-BR) · [es](https://support.google.com/android/answer/2819582?hl=es)

**iOS (support.apple.com, developer.apple.com):**
- **Deleting an app.** "Deleting an app removes it and its data from your iPhone… If the app's data is stored in iCloud—such as photos or documents you saved through the app—that data isn't deleted when you delete the app." The page is current for iOS 27.
  - pt-BR: "O apagamento de um app faz com que ele e os respectivos dados sejam removidos do seu iPhone."
  - es-ES: "Al eliminar una app, se eliminará la app y sus datos del iPhone."
  - [EN](https://support.apple.com/guide/iphone/remove-or-delete-apps-iph248b543ca/ios) · [pt-BR](https://support.apple.com/pt-br/guide/iphone/iph248b543ca/ios) · [es-ES](https://support.apple.com/es-es/guide/iphone/iph248b543ca/ios)
- **What iCloud backs up.** "iCloud Backup includes app data for the apps that you've downloaded on your device." Data already synced to iCloud (iCloud Drive, Photos, etc.) is stored in iCloud rather than in the backup.
  - pt-BR: "O Backup do iCloud inclui dados dos apps que você baixou no dispositivo."
  - es-ES: "La copia de seguridad de iCloud incluye los datos de la app…"
  - [EN](https://support.apple.com/en-us/108770) · [pt-BR](https://support.apple.com/pt-br/108770) · [es-ES](https://support.apple.com/es-es/108770)
- **Developer side.** `/tmp` and `/Library/Caches` are excluded by default. Other app-container data is backed up unless the app sets the `isExcludedFromBackup` resource value. Apple: that value "exists only to provide guidance to the system … **it's not a mechanism to guarantee those items never appear in a backup or on a restored device.**" — [Optimizing your app's data for iCloud backup](https://developer.apple.com/documentation/foundation/optimizing-your-app-s-data-for-icloud-backup)
- **iCloud Backup encryption.** Under standard data protection, "the keys to your backups are secured in Apple data centers". With Advanced Data Protection (opt-in), "iCloud Backup and everything inside it is end-to-end encrypted". — [iCloud data security overview](https://support.apple.com/en-us/102651)

### Inferences
- Honest G6 wording:
  - Delete in-app or uninstall → records are removed from the phone.
  - Lost or replaced phone → records can come back only if the user's own OS backup or device transfer included them. Bymax Bio has no copy (G1, G2).
  - Exported PDF/CSV files live wherever the user saved or sent them.
  - Whether OS backups include the app's records depends on the user's backup settings and the app's backup configuration.
- Before publishing, the guide author should check the app's real `allowBackup`/`dataExtractionRules` (Android) and any `isExcludedFromBackup` use (iOS). The guide's backup sentence depends on them.
- Do not say backups are "encrypted" as a blanket statement. Android encrypts end-to-end only on Android 9+ with a screen lock. iCloud Backup is end-to-end encrypted only with Advanced Data Protection.

### Gaps
- Behaviour of iOS **Offload Unused Apps**, which keeps documents and data, was not captured verbatim from Apple in this session.
- The exact restore preconditions on Android (same Google account, backup enabled at uninstall time) are implied by the docs but not quoted verbatim.

## Q6. App store privacy disclosures and their accuracy

### Takeaway
Apple's App Privacy labels and Google Play's Data safety section are **developer self-declarations**. Both define "collection" as data transmitted **off the device**, so data processed only on the device does not count as collected. Peer-reviewed measurements (2022–2024) find substantial inaccuracies in both systems. The guide can point users to the store label as one signal, but it should rely on concrete in-app controls rather than on the label as proof.

### Cited Findings
- **Apple App Privacy Details** (developer page). Verified. [developer.apple.com](https://developer.apple.com/app-store/app-privacy-details/)
  - "'Collect' refers to transmitting data off the device in a way that allows you and/or your third-party partners to access it for a period longer than what is necessary to service the transmitted request in real time." "Data that is processed only on device is not 'collected'."
  - Categories include Health, Fitness, Crash Data, Performance Data and Other Diagnostic Data. Labels also distinguish "Data Used to Track You", "Data Linked to You" and "Data Not Linked to You". Developers are "responsible for keeping their responses accurate and up to date".
- **Google Play Data safety section** (Play Console Help, answer 10787469). Verified (content read via summariser; exact wording of exemptions should be re-checked before quoting). [support.google.com](https://support.google.com/googleplay/android-developer/answer/10787469)
  - "You alone are responsible for making complete and accurate declarations." Collection means "transmitting data from your app off a user's device", including via third-party SDKs. Data processed only on-device is not "collected".
  - Developers declare whether users can request deletion and whether data is encrypted in transit. Categories include health info, fitness, crash logs and diagnostics.
- **Koch S, Wessels M, Altpeter B, Olvermann M, Johns M.** "Keeping Privacy Labels Honest." *PoPETs* 2022(4):486–506. DOI 10.56553/popets-2022-0119. Verified. Traffic study of 1,687 iOS apps (German App Store): "at least 276 of these apps violate their privacy label by transmitting data without declaration." — [PoPETs](https://petsymposium.org/popets/2022/popets-2022-0119.php)
- **Xiao Y, Li Z, Qin Y, Bai X, Guan J, Liao X, Xing L.** "Lalaine: Measuring and Characterizing Non-Compliance of Apple Privacy Labels." USENIX Security 2023. Verified (abstract). Data-flow vs label analysis of 5,102 iOS apps found prevalent non-compliance. — [USENIX](https://www.usenix.org/conference/usenixsecurity23/presentation/xiaoyue)
- **Ali MM, Balash DG, Kodwani M, Kanich C, Aviv AJ.** "Honesty is the Best Policy: On the Accuracy of Apple Privacy Labels Compared to Apps' Privacy Policies." *PoPETs* 2024(4). DOI 10.56553/popets-2024-0111. Verified. Sample: 474,669 iOS apps. "228K apps' privacy policies may indicate data collection linked to users than what is reported" in the labels, and "97% of the apps with a 'Data Not Collected' privacy label have a privacy policy indicating otherwise." — [PoPETs](https://petsymposium.org/popets/2024/popets-2024-0111.php)
- **Khandelwal R, Nayak A, Chung P, Fawaz K.** "Unpacking Privacy Labels: A Measurement and Developer Perspective on Google's Data Safety Section." USENIX Security 2024. Verified (abstract). Analysis of 1.1M Play apps found "internal inconsistencies within the reported practices" and "trends of both over and under-reporting". — [USENIX](https://www.usenix.org/conference/usenixsecurity24/presentation/khandelwal)
- **Arkalakis I, Diamantaris M, Moustakas S, Ioannidis S, Polakis J, Ilia P.** "Abandon All Hope Ye Who Enter Here: A Dynamic, Longitudinal Investigation of Android's Data Safety Section." USENIX Security 2024. Verified (abstract via summariser). Of ~5,000 apps, **81% had incomplete disclosures**. 79.4% of those did not request consent, and 78.6% of apps that requested consent ignored the user's choice. The authors conclude the Data safety section "does not effectively achieve its goal". — [USENIX](https://www.usenix.org/conference/usenixsecurity24/presentation/arkalakis)

### Inferences
- If Bymax Bio's telemetry and error reports leave the device, they are "collected" under both stores' definitions and must appear on the label (likely Diagnostics/Crash Data and Usage/Product Interaction). The guide text and the store labels should match, as the AEPD's call for consistency between store and app also requires.
- The guide can say "check our App Store / Google Play privacy label". It should not present the label as independent certification.

### Gaps
- The exact Google Play wording on end-to-end-encrypted or ephemeral-processing exemptions was paraphrased by the summariser and not quoted verbatim.

## Q7. Device-level protections (context only, no overclaiming)

### Takeaway
Modern iOS and Android encrypt app data at rest by default, tied to the device passcode. That is an OS property the app inherits; it is not a Bymax Bio guarantee. Both also offer weaker protection classes. Without the app's own verified implementation details, the guide must not state "your records are encrypted".

### Cited Findings
- **Apple Platform Security, "Data Protection classes."**
  - Class C, *Protected Until First User Authentication* (`NSFileProtectionCompleteUntilFirstUserAuthentication`), is "the default class for all third-party app data not otherwise assigned to a Data Protection class".
  - Class A, *Complete Protection*, is keyed to "the user passcode or password and the device UID".
  - Class D, *No Protection*, is "protected only with the UID".
  - [Apple Platform Security](https://support.apple.com/guide/security/data-protection-classes-secb010e978a/web)
- **Android file-based encryption (AOSP).** "All devices launching with Android 10 and higher are required to use file-based encryption." Credential Encrypted (CE) storage is "the default location, accessible only after the user unlocks the device"; Device Encrypted (DE) storage is available during Direct Boot. — [source.android.com FBE](https://source.android.com/docs/security/features/encryption/file-based)

### Inferences
- Safe phrasing: "Your phone's operating system encrypts app storage when your device has a screen lock. Setting a passcode/PIN is the most important protection for records kept on the device." This is an OS fact plus a user action, not an app guarantee.
- The protection depends on the user setting a screen lock, and older or upgraded Android devices may differ. That is a further reason to avoid absolute statements.

### Gaps
- The Apple Platform Security PDF edition/date and an Android CDD clause number were not captured.
- Whether Bymax Bio applies its own encryption (e.g., SQLCipher, Keychain/Keystore-wrapped keys) is unknown and must be confirmed in the app codebase before any encryption statement.

## Q8. Terminology (pt-BR / en / es)

### Takeaway
Use statute and platform wording where it exists. Brazil's LGPD uses **controlador**, **dado pessoal sensível**, **pseudonimização** and **eliminação**. Spain's GDPR text uses **responsable del tratamiento**, **datos relativos a la salud**, **seudonimización** and **supresión**. EU Portuguese GDPR terms ("responsável pelo tratamento") are pt-PT and should not be used for pt-BR. Platform UI terms come from Apple's and Google's localized help.

### Cited Findings

| Concept | pt-BR | en | es | Source |
|---|---|---|---|---|
| Health data (legal) | dado referente à saúde; dado pessoal sensível | data concerning health; special category | datos relativos a la salud; categorías especiales | [LGPD art. 5 II](https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709.htm); [GDPR EN/ES art. 4(15), 9](https://eur-lex.europa.eu/legal-content/ES/TXT/HTML/?uri=CELEX:32016R0679) |
| Data controller | controlador | controller | responsable del tratamiento | LGPD art. 5 VI; GDPR art. 4(7) |
| Pseudonymous / pseudonymisation | pseudonimizado / pseudonimização | pseudonymous / pseudonymisation | seudonimizado / seudonimización | LGPD art. 13 §4; GDPR ES art. 4(5) |
| Anonymised | anonimizado / anonimização | anonymised | anonimizado / anonimización | LGPD art. 5 III, XI; GDPR Recital 26 |
| Erasure / deletion right | eliminação dos dados | erasure ("right to be forgotten") | supresión («derecho al olvido») | LGPD art. 18 VI; GDPR ES art. 17 |
| Delete the app (iOS UI) | Apagar App | Delete App | Eliminar app | [Apple pt-BR](https://support.apple.com/pt-br/guide/iphone/iph248b543ca/ios), [es-ES](https://support.apple.com/es-es/guide/iphone/iph248b543ca/ios) |
| iCloud backup | Backup do iCloud | iCloud Backup | copia de seguridad de iCloud | [Apple 108770 pt-BR](https://support.apple.com/pt-br/108770), [es-ES](https://support.apple.com/es-es/108770) |
| Android backup | fazer backup / restaurar | back up / restore | crear copias de seguridad / restaurar | [Android Help](https://support.google.com/android/answer/2819582?hl=pt-BR) |
| App data | dados dos apps | app data | datos de la app / datos de apps | Apple 108770 (3 locales) |
| End-to-end encrypted | criptografados de ponta a ponta | end-to-end encrypted | cifrado de extremo a extremo (not quoted verbatim) | [Android Help pt-BR](https://support.google.com/android/answer/2819582?hl=pt-BR) |
| On-device storage | armazenamento no dispositivo | on-device storage | almacenamiento en el dispositivo | Editorial suggestion, not statute |
| Telemetry / usage data | telemetria / dados de uso | telemetry / usage data | telemetría / datos de uso | Editorial suggestion |
| Crash / error reporting | relatório de erros / de falhas | crash / error reporting | informe de errores / de fallos | Editorial suggestion; Apple EN category is "Crash Data" |
| Uninstall (Android) | desinstalar | uninstall | desinstalar | Common usage |

### Inferences
- Use "eliminação" (LGPD) and "supresión" (GDPR-ES) only for the **legal right**. For the user action, use the platform verbs: "Apagar App" / "Eliminar app" on iOS, "desinstalar" on Android.

### Gaps
- The localized App Store label category names ("Crash Data", "Diagnostics" in pt-BR/es) and Google Play Data safety category names in pt-BR/es were **not verified**. The table's editorial suggestions should be checked against the live localized store pages before publication.
