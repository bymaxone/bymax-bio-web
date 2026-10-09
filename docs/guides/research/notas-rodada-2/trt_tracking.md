# TRT diary: recording testosterone applications — evidence and regulatory base (pt-BR / en / es)

Scope: sources for a consumer guide that explains how to USE Bymax Bio to log a testosterone treatment the user ALREADY follows under prescription. Not a treatment guide. All sources accessed 2026-10-07 unless stated. "Verified" = opened the primary page/label/abstract (PubMed was blocked by a cookie wall, so abstracts were read through the Europe PMC REST API, which mirrors PubMed records). Items not opened are marked UNVERIFIED.

## Q0. What the Bymax Bio app actually contains (read-only code check, bymax-bio-mobile)

### Takeaway
The catalog has three testosterone esters, all intramuscular-only (cypionate, enanthate, propionate), plus nandrolone; there is NO testosterone undecanoate (Nebido/Aveed/Reandron) and NO subcutaneous testosterone product (Xyosted). The body map offers the same 12 zones for every injectable route, including abdomen and flank zones that no IM testosterone label names.

### Cited Findings
- Catalog rows (file `src/shared/db/seeds/medications.ts`, "Hormone (8)" block): `testosterone_cypionate` (trade names `Deposteron®`, `Depo-Testosterone®`; `typicalRoutes: ['im']`; `typicalFrequency: 'weekly'`; `doseUnit: 'mg'`; `requiresRotation: true`; `parameterBasis: 'label'`), `testosterone_enanthate` (no trade name; Durateston deliberately removed because it is a four-ester blend; `['im']`, weekly, mg), `testosterone_propionate` (`['im']`, `twice_weekly`, `parameterBasis: 'literature'` because no current FDA/ANVISA standalone approval was found), `nandrolone_decanoate` (`Deca-Durabolin®`, `['im']`). — local code, https://github.com/bymaxone/bymax-bio-mobile/blob/c60d228b77694ef59f7db2708d043a8a372909ea/src/shared/db/seeds/medications.ts (lines ~305–402)
- i18n labels: pt-BR "Testosterona Cipionato / Enantato / Propionato"; en "Testosterone Cypionate / Enanthate / Propionate"; es "Testosterona Cipionato / Enantato / Propionato"; descriptions "Éster de testosterona de liberação lenta / ação prolongada / ação curta". — `src/shared/i18n/bundles/{pt-BR,en,es}.json` lines 494–499
- Routes recognised: `sc`, `im`, `oral`, `transdermal`, `other`; only oral/transdermal/other are "siteless". — `src/features/medication/types.ts`, `src/features/medication/services/medicationRoute.ts`
- Dose units: `mg`, `mcg`, `iu`, `ml` (no default dose: "doseValue is REQUIRED and positive — but NEVER has a default"); note field max 500 chars. — `src/shared/utils/doseUnit.ts`, `src/features/application/schemas.ts`
- Body sites (12): `abdomen_l/r/upper/lower`, `thigh_l/r`, `arm_l/r`, `gluteus_l/r`, `flank_l/r`; same list for SC and IM; no ventrogluteal/dorsogluteal/deltoid distinction. — `src/features/application/types.ts`
- Terms of use (in-app, pt-BR/en) still list "Durateston®" and, in pt-BR, "Depo-Testosterona®" as cited trademarks. — `src/shared/i18n/bundles/pt-BR.json` / `en.json` key `settings.privacy.terms.body`
- App terms already state: "Bymax Bio does not auto-fill dose values and does not validate incorrect entries" and the app "does not constitute medical advice, diagnosis, prescription, treatment". — same key, en.json

### Inferences
- The guide should describe IM logging (product, mg, date/time, site, note) as the primary flow; mention SC testosterone (Xyosted, US only) and undecanoate only as "if your product is not in the catalog, add it as a custom medication" — do not imply catalog support.
- Site copy for IM testosterone should defer to the user's prescriber/label: every IM testosterone label found names the gluteal muscle (see Q4). The app's abdomen/flank zones are SC zones; the guide should NOT suggest abdomen/flank for IM testosterone. Worth flagging to product: per-route site filtering for IM (the codebase already tracks a similar issue for transdermal).
- Code comment says "Deposteron® is the Brazilian registration (Eurofarma)"; the Conitec 2026 report lists EMS Sigma Pharma as the registration holder for cipionato 100 mg/mL (2 mL ampoule) and links DEPOSTERON® to cipionato 200 mg/2 mL without naming the holder (see Q1). Registrant attribution is UNVERIFIED — do not name the manufacturer in the guide.

### Gaps
- Did not inspect export/report screens in detail; the guide's "export for appointments" section should be checked against the export feature before publishing.

## Q1. Official labels for injectable testosterone: route, labelled intervals (context only), boxed warnings, monitoring

### Takeaway
All IM testosterone esters are labelled for deep gluteal intramuscular injection with clinician-adjusted intervals; Xyosted (enanthate) is the only SC product and is labelled for the abdomen only. After the FDA's 2025 class labeling change, Xyosted and Kyzatrex NO LONGER carry a boxed warning for blood pressure (moved to Warnings & Precautions); Aveed keeps its POME/anaphylaxis boxed warning. Labels ask clinicians to monitor hematocrit/hemoglobin, blood pressure and PSA/prostate.

### Cited Findings
**USA (DailyMed / FDA SPL)**
- Depo-Testosterone (testosterone cypionate, Pfizer/Pharmacia & Upjohn), SPL setid cfbb53d4-b868-4a28-8436-f9112eb01c39, effective 2026-08-21, label text "Revised September 2025": "DEPO-Testosterone Injection is for intramuscular use only. It should not be given intravenously. Intramuscular injections should be given deep in the gluteal muscle."; "For replacement in the hypogonadal male, 50 - 400 mg should be administered every two to four weeks."; "Hemoglobin and hematocrit levels (to detect polycythemia) should be checked periodically in patients receiving long-term androgen administration."; "Testosterone can increase blood pressure which can increase cardiovascular (CV) risk over time. Monitor blood pressure periodically..."; "contains testosterone, a Schedule III controlled substance in the Controlled Substances Act"; contraindicated in "Males with known or suspected carcinoma of the prostate gland". — [DailyMed SPL XML](https://dailymed.nlm.nih.gov/dailymed/services/v2/spls/cfbb53d4-b868-4a28-8436-f9112eb01c39.xml); also [Pfizer labeling](https://labeling.pfizer.com/showlabeling.aspx?id=548) (same text, revised Sept 2025)
  - Supports: "Cypionate is labelled for intramuscular use, deep in the gluteal muscle"; "the interval is set by your doctor"; "your doctor may order periodic blood tests and blood pressure checks".
- Xyosted (testosterone enanthate) auto-injector, Antares Pharma, setid 8a3d204c-be26-49e0-8599-0ac12a272e81, effective 2025-07-01: "XYOSTED is for subcutaneous injection in the abdominal region only. Avoid intramuscular or intravascular injection."; starting dose "75 mg, administered subcutaneously in the abdominal region once a week"; "Recent Major Changes: Boxed Warnings, Blood Pressure Increases — Removed 03/2025; Warnings and Precautions, Blood Pressure Increases (5.4) 03/2025; Cardiovascular Risk (5.4) Removed 03/2025"; W&P 5.4: ABPM showed mean +3.9/+1.5 mm Hg after 12 weeks; "Evaluate hematocrit approximately every 3 months"; "Monitor prostatic specific antigen (PSA) and lipid concentrations periodically"; CIII. The Instructions for Use include a figure titled "Record the abdomen injection site". — [DailyMed Xyosted](https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=8a3d204c-be26-49e0-8599-0ac12a272e81); [SPL XML](https://dailymed.nlm.nih.gov/dailymed/services/v2/spls/8a3d204c-be26-49e0-8599-0ac12a272e81.xml)
  - Supports: "Some testosterone products are subcutaneous (e.g., an abdominal auto-injector); others are intramuscular — record the route your product uses"; "the manufacturer's own instructions for this product ask the patient to record the injection site" (strong, citable product-design justification).
  - CORRECTS the brief: Xyosted no longer has a boxed BP warning (removed 03/2025).
- Kyzatrex (oral testosterone undecanoate, Marius) setid 7f7167a7-2a25-47e2-acf5-33f499fce971, effective 2026-08-26: "Recent Major Changes: Boxed Warnings, Blood Pressure Increases — Removed 07/2025 ... Warnings and Precautions, Blood Pressure Increases (5.4) 07/2025". — [SPL XML](https://dailymed.nlm.nih.gov/dailymed/services/v2/spls/7f7167a7-2a25-47e2-acf5-33f499fce971.xml)
  - Oral product: out of scope for an injection diary; cited only to correct the brief's "BP boxed warning" assumption.
- Aveed (testosterone undecanoate 750 mg/3 mL), setid f80f025b-17d8-40af-8739-20ce07902045, revised July 2025: BOXED WARNING "Serious POME reactions, involving urge to cough, dyspnea, throat tightening, chest pain, dizziness, and syncope; and episodes of anaphylaxis ... have been reported to occur during or immediately after the administration"; "observe patients in the healthcare setting for 30 minutes"; available only through the Aveed REMS Program; injected deep into the gluteus medius, slowly over 60–90 seconds; dosing 750 mg at initiation, week 4, then every 10 weeks; hematocrit before, 3–6 months after start, then annually. — [DailyMed Aveed](https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=f80f025b-17d8-40af-8739-20ce07902045) (read via WebFetch summary; boxed-warning sentence quoted verbatim)
  - Supports: "Some long-acting products are only given in a clinic under observation — the app records the visit; it does not replace it."
- FDA class-wide labeling change, announced 2025-02-28 ("Content current as of 02/28/2025"): recommends "adding the results of the TRAVERSE trial to all testosterone products", "retaining 'Limitation of Use' language for age-related hypogonadism", "removing language from the Boxed Warning related to an increased risk of adverse cardiovascular outcomes"; requires "adding a new warning about increased blood pressure for testosterone products which currently do not have such a warning". — [FDA: FDA issues class-wide labeling changes for testosterone products](https://www.fda.gov/drugs/drug-alerts-and-statements/fda-issues-class-wide-labeling-changes-testosterone-products)

**Brazil**
- Conitec, Relatório de Recomendação Nº 1.101 (maio de 2026), "Uso da testosterona injetável em homens e em adolescentes do sexo masculino com hipogonadismo hipogonadotrófico orgânico" — drug sheets "Fonte: Bulas do medicamento registradas na Anvisa": undecilato de testosterona 250 mg/mL ampola 4 mL, "Uma injeção via intramuscular de 4 mL (1.000mg) a cada 10 a 14 semanas" (registration holder Eurofarma); four-ester combination "Propionato 30 mg + fempropionato 60 mg + isocaproato 60 mg + decanoato 100 mg", ampola 1 mL, "Uma injeção via intramuscular de 1 mL (250mg) a cada 3 semanas" (holder Aspen Pharma; this is DURATESTON®); cipionato de testosterona 100 mg/mL ampola 2 mL, "Uma injeção via intramuscular de 2 mL (200mg) a cada 2 semanas" (holder EMS Sigma Pharma); the report names "cipionato de testosterona (200 mg/2 mL) (DEPOSTERON®)" and "undecilato de testosterona (1000 mg/4 mL) (NEBIDO®)". Final recommendation (6 May 2026, 151ª reunião): unanimous to incorporate undecilato, cipionato and the four-ester combination for men with organic hypogonadotropic hypogonadism. — [Conitec Relatório (PDF)](https://www.gov.br/conitec/pt-br/midias/relatorios/2026/relatorio-de-recomendacao-no-2-001-uso-da-testosterona-injetavel-homens-e-adolescentes/@@display-file/file) (note: the URL slug says "no-2-001" but the PDF cover reads "N° 1.101")
  - Supports: pt-BR product vocabulary (ampola, via intramuscular, undecilato, cipionato), and that Brazilian injectable testosterone is IM.
- CFF news, 17/06/2026: Ministry of Health incorporated testosterone undecylate, cypionate and the four-ester combination into SUS for organic hypogonadotropic hypogonadism. — [CFF](https://site.cff.org.br/noticia/Noticias-gerais/17/06/2026/sus-passa-a-oferecer-testosterona-para-pacientes-com-hipogonadismo-hipogonadotrofico-organico)
- Deposteron bula: "A injeção intramuscular deve ser administrada profundamente no músculo glúteo por profissional habilitado" — PARTIALLY VERIFIED (search-result snippet of pharmacy-hosted bula; Drogasil page returned 403; ANVISA Bulário API blocked by Cloudflare). — [Droga Raia bula Deposteron](https://www.drogaraia.com.br/bulas/deposteron)

**Spain (CIMA/AEMPS)**
- Testex Prolongatum (cipionato) ficha técnica, revised Febrero 2026: "Se recomienda administrar en el glúteo vía intramuscular profunda", slow administration; 100–250 mg IM every 2–4 weeks; contraindicated if hematocrit >50% or PSA >4 ng/ml; "La testosterona puede aumentar la presión arterial"; "Se debe informar que este medicamento contiene un componente que puede dar positivo en los análisis de control de dopaje". — [CIMA FT 61865](https://cima.aemps.es/cima/dochtml/ft/61865/FT_61865.html) (read via WebFetch summary)
- Reandron 1000 mg/4 ml (undecanoato), ficha técnica revised Enero 2026 (verbatim from page): "Las inyecciones deben administrarse muy lentamente (durante dos minutos). Reandron sólo debe administrarse por vía intramuscular. Se debe tener cuidado de inyectar Reandron en el músculo glúteo de forma profunda"; "El microembolismo pulmonar relacionado con las soluciones oleosas puede dar lugar en raras ocasiones a signos o síntomas tales como tos, disnea, malestar, hiperhidrosis, dolor torácico, mareos, parestesia o síncope"; patient observed during and immediately after each injection; suspected anaphylaxis reported; periodic hemoglobin/hematocrit, liver tests and lipids; "Los andrógenos no son apropiados para mejorar el desarrollo muscular en personas sanas o para aumentar la capacidad física"; may cause positive doping tests; one ampoule every 10–14 weeks. — [CIMA FT 66470](https://cima.aemps.es/cima/dochtml/ft/66470/FT_66470.html)
  - Supports (es): "inyección intramuscular profunda en el glúteo", "ampolla/vial", and the no-performance framing straight from a regulator-approved text.

### Inferences
- Any interval in the guide must be phrased as "the interval your doctor prescribed"; labels themselves give wide, clinician-adjusted ranges (every 2–4 weeks for cypionate; every 10–14 weeks for undecanoate; weekly for Xyosted), so the app's catalog default `weekly` is a reminder starting point, not a label value — the guide should say the user sets frequency from the prescription.
- Safe monitoring phrasing: "Labels ask prescribers to check things such as hematocrit, blood pressure and PSA periodically; a dated log of your applications can help you answer questions at those appointments." Avoid stating thresholds as user actions.

### Gaps
- Brazilian bulas (Deposteron, Durateston, Nebido) not opened directly (ANVISA Bulário blocked; pharmacy pages 403). Conitec's summary of Anvisa-registered bulas used instead.
- Delatestryl/generic enanthate IM label and AZMIRO (cypionate) label not opened in this pass (AZMIRO is cited in app code).

## Q2. Clinical guidelines (Endocrine Society, AUA, EAU, Brazil SBEM/SBU/ABEMSS, Spain)

### Takeaway
All major guidelines restrict testosterone therapy to confirmed hypogonadism (symptoms + repeated low morning testosterone) and require structured monitoring (testosterone, hematocrit, prostate risk). A first joint Brazilian position statement (SBEM/SBU/ABEMSS) was published in 2026. No newer Endocrine Society guideline than 2018 was found; AUA 2018 was "reviewed and validity confirmed 2024"; EAU is on its 2026 edition. No SEEN/ASESA document was found.

### Cited Findings
- Endocrine Society: Bhasin S, Brito JP, Cunningham GR, Hayes FJ, Hodis HN, Matsumoto AM, Snyder PJ, Swerdloff RS, Wu FC, Yialamas MA. Testosterone Therapy in Men With Hypogonadism: An Endocrine Society Clinical Practice Guideline. J Clin Endocrinol Metab. 2018;103(5):1715–1744. doi:10.1210/jc.2018-00229. PMID 29562364. Abstract: "We recommend making a diagnosis of hypogonadism only in men with symptoms and signs consistent with testosterone (T) deficiency and unequivocally and consistently low serum T concentrations"; recommends T therapy for symptomatic deficiency "after discussing the potential benefits and risks of therapy and of monitoring therapy and involving the patient in decision making"; "Clinicians should monitor men receiving T therapy using a standardized plan that includes: evaluating symptoms, adverse effects, and compliance; measuring serum T and hematocrit concentrations; and evaluating prostate cancer risk during the first year". — [Europe PMC / PubMed 29562364](https://europepmc.org/article/MED/29562364)
  - Supports: "Treatment is decided with your doctor, who follows a monitoring plan; adherence ('compliance') is one of the things evaluated — an accurate application log is directly useful for that conversation."
  - Europe PMC search (2019–2026, JCEM, "testosterone" + "guideline") returned only 2021 corrigenda to the 2018 guideline; no newer ES guideline found.
- AUA: Mulhall JP, Trost LW, Brannigan RE, et al. Evaluation and Management of Testosterone Deficiency: AUA Guideline. J Urol. 2018;200(2):423–432. doi:10.1016/j.juro.2018.03.115. PMID 29601923. AUA page: "Published 2018, Reviewed and Validity Confirmed 2024". Statements: (11) measure hemoglobin/hematocrit before therapy and inform about polycythemia risk; (12) PSA in men over 40 before starting; (16) discuss long-term impact on spermatogenesis; (23) "Exogenous testosterone therapy should not be prescribed to men who are currently trying to conceive"; (30) "Testosterone levels should be measured every 6-12 months while on testosterone therapy." — [AUA guideline page](https://www.auanet.org/guidelines-and-quality/guidelines/testosterone-deficiency-guideline); [Europe PMC 29601923](https://europepmc.org/article/MED/29601923)
  - The brief's "updated 2024?" = reviewed/validity confirmed in 2024, not a new edition.
- EAU Guidelines on Sexual and Reproductive Health, 2026 edition, Male Hypogonadism chapter (verbatim from page): "Do not use testosterone therapy (TTh) in eugonadal men." (Strong); "Do not use TTh for the treatment of male infertility and in males wishing to be fathers." (Strong); "Monitor testosterone and haematocrit at three, six and 12 months after testosterone therapy initiation, and thereafter annually. A haematocrit > 54% requires TTh adjustment or withdrawal and venesection if required."; absolute contraindications include "Haematocrit ≥ 54%" and "Men with an active desire to have children". — [EAU SRH Guidelines 2026 – Male hypogonadism](https://uroweb.org/guidelines/sexual-and-reproductive-health/chapter/male-hypogonadism); full PDF linked from the page: https://d56bochluxqnz.cloudfront.net/documents/full-guideline/EAU-Guidelines-on-Sexual-and-Reproductive-Health-2026.pdf (not opened)
- EAU 2026 summary article: Corona G, Morgado LA, Boeri L, et al.; Minhas S, Salonia A. EAU Guidelines on Sexual and Reproductive Health: A Summary of the 2026 Recommendations for Measurement and Biochemical Confirmation of Hypogonadism. Eur Urol Focus. 2026 (online May 2026). doi:10.1016/j.euf.2026.04.015. PMID 42177105. Total T measured fasting, morning (7:00–10:00 AM); ≤12 nmol/l threshold for symptomatic hypogonadism. — [Europe PMC 42177105](https://europepmc.org/article/MED/42177105)
- Brazil: Hohl A, Lopes L, Ronsoni MF, Miranda EP, Fighera TM, Facio FN, Marchesan LB, Torres LO. Care of Patients with Male Hypogonadism: A Joint Position Statement from the Brazilian Society of Endocrinology and Metabolism (SBEM), the Brazilian Society of Urology (SBU), and the Brazilian Association for Sexual Medicine and Health (ABEMSS). Int Braz J Urol. 2026;52(3):e20250610. doi:10.1590/s1677-5538.ibju.2025.0610. PMID 41678706. Abstract: "Rising obesity rates, metabolic syndrome, and anabolic-androgenic steroid use have increased the frequency of functional hypogonadism in Brazil"; recommends TRT "for confirmed organic hypogonadism, preferential use of long-acting intramuscular or transdermal formulations"; "addresses monitoring protocols, safety considerations"; "first multidisciplinary Brazilian guideline". — [Europe PMC 41678706](https://europepmc.org/article/MED/41678706)
  - Supports (pt-BR): national-society anchor for "tratamento indicado e acompanhado por médico"; IM is a preferred Brazilian formulation, matching the app's IM-only catalog.
- Spain: Searches for a SEEN or ASESA position statement on testosterone therapy found none (only a press quote and an Actas Urológicas Españolas article that was not opened). — [search result: Actas Urol Esp "Management of male hypogonadism: testosterone therapy" (UNVERIFIED)](https://www.elsevier.es/en-revista-actas-urologicas-espanolas-english-392-articulo-management-male-hypogonadism-testosterone-therapy-S2173578618300167)

### Inferences
- For the es guide, cite CIMA fichas (AEMPS) + EAU 2026 as the Spain/Europe anchors rather than a SEEN document.
- Every guideline frames adherence/compliance and follow-up as part of care; this is the evidence-backed reason a diary is useful, without claiming outcome benefit.

### Gaps
- No SEEN/ASESA document verified. Endocrine Society full-text monitoring specifics (e.g., timing of T measurement relative to injection) not opened — do not quote them.

## Q3. TRAVERSE trial and the FDA 2025 class labeling change

### Takeaway
TRAVERSE (NEJM, June 2023 online / July 2023 print) found transdermal testosterone gel noninferior to placebo for MACE in men 45–80 with hypogonadism and CV risk, with higher incidence of atrial fibrillation, acute kidney injury and pulmonary embolism. FDA announced the class labeling change on 28 Feb 2025; labels were updated during 2025 (Xyosted 03/2025, Kyzatrex 07/2025, Aveed July 2025).

### Cited Findings
- Lincoff AM, Bhasin S, Flevaris P, et al.; TRAVERSE Study Investigators. Cardiovascular Safety of Testosterone-Replacement Therapy. N Engl J Med. 2023;389(2):107–117. doi:10.1056/NEJMoa2215025. PMID 37326322. NCT03518034. 5,246 men 45–80 years; daily transdermal 1.62% gel vs placebo; primary MACE 7.0% vs 7.3% (HR 0.96; 95% CI 0.78–1.17; P<0.001 for noninferiority); "A higher incidence of atrial fibrillation, of acute kidney injury, and of pulmonary embolism was observed in the testosterone group." Funded by AbbVie and others. — [Europe PMC 37326322](https://europepmc.org/article/MED/37326322)
- FDA statement 2025-02-28 (see Q1). — [FDA](https://www.fda.gov/drugs/drug-alerts-and-statements/fda-issues-class-wide-labeling-changes-testosterone-products)

### Inferences
- The guide should NOT use TRAVERSE as a "testosterone is safe for the heart" claim: it used a gel (not injections), in a specific population, and labels added a blood-pressure warning at the same time. If mentioned at all, mention only that labels were updated in 2025 and that blood pressure monitoring is in the label — reason to keep notes/log for appointments.

### Gaps
- No injectable-specific CV outcome trial equivalent to TRAVERSE was searched.

## Q4. Legal status: Brazil, USA, Spain; WADA

### Takeaway
Testosterone is a controlled prescription substance in all three markets: Brazil (Portaria SVS/MS 344/1998 List C5, prescription retained; Lei 9.965/2000), USA (Schedule III), Spain (prescription medicine; supply without therapeutic justification to sportspeople is a crime under Código Penal art. 362 quinquies; anti-doping law LO 11/2021). The CFM bans prescription for aesthetics, muscle gain and performance (Res. 2.333/2023). WADA prohibits testosterone and, explicitly from 2026, its esters, at all times.

### Cited Findings
- Brazil – Lei nº 9.965, de 27/04/2000, art. 1º: "A dispensação ou a venda de medicamentos do grupo terapêutico dos esteróides ou peptídeos anabolizantes para uso humano estarão restritas à apresentação e retenção, pela farmácia ou drogaria, da cópia carbonada de receita emitida por médico ou dentista..."; parágrafo único requires prescriber ID, CRM/CRO, CPF, patient name/address and CID, retained for five years; art. 2º non-compliance is a sanitary infraction (Lei 6.437/1977). — [Planalto – Lei 9.965/2000](https://www.planalto.gov.br/ccivil_03/leis/l9965.htm)
- Brazil – ANVISA RDC nº 970, de 19/03/2025 (update of Anexo I of Portaria SVS/MS 344/1998): "LISTA - C5 LISTA DAS SUBSTÂNCIAS ANABOLIZANTES (Sujeitas a Receita de Controle Especial em duas vias)" item "30. Testosterona" (also 21. Nandrolona); adendo: salts, ethers, esters and isomers are also controlled; topical medicines are "VENDA SOB PRESCRIÇÃO MÉDICA SEM RETENÇÃO DE RECEITA". — [RDC 970/2025 (reproduced at Normas Brasil)](https://www.normasbrasil.com.br/norma/resolucao-970-2025_475506.html) (secondary host of the DOU text; ANVISA original not opened; Anexo I is updated periodically — re-check the latest RDC before publishing)
- Brazil – Resolução CFM nº 2.333/2023 (DOU 11/04/2023, Ed. 69, Seção 1, p. 226): art. 2º "As terapias de reposição hormonal estão indicadas em caso de deficiência específica comprovada..."; art. 3º forbids "I – Utilização em pessoas de qualquer formulação de testosterona sem a devida comprovação diagnóstica de sua deficiência"; "II – ... com a finalidade estética"; "III – ... melhora do desempenho esportivo, seja para atletas amadores ou profissionais"; "V – A prescrição de ... SARMS"; "VI – Realização de cursos, eventos e publicidade com o objetivo de estimular e fazendo apologia a possíveis benefícios de terapias androgênicas com finalidades estéticas, de ganho de massa muscular (hipertrofia) ou de melhora de performance esportiva." The exposição de motivos describes illicit use as "ciclos de administração e retirada, combinação de diferentes compostos ... e administração de doses superiores às recomendadas". — [CFM 2.333/2023 (PDF)](https://sistemas.cfm.org.br/normas/arquivos/resolucoes/BR/2023/2333_2023.pdf)
  - Supports (pt-BR): "O app não é para uso estético ou de desempenho — no Brasil, o CFM veda prescrever testosterona para esses fins." Also a content-risk anchor: Bymax's own marketing must avoid anything that reads as "apologia" to aesthetic/performance use (art. 3º VI targets physicians, but it shows the regulatory climate).
- USA – Anabolic Steroid Control Act of 1990 placed anabolic steroids in Schedule III effective 27 Feb 1991; Anabolic Steroid Control Act of 2004 (Pub. L. 108-358, signed 22 Oct 2004, effective 20 Jan 2005) redefined "anabolic steroid". — [Federal Register 70 FR 74653, 16 Dec 2005 (DEA final rule)](https://www.govinfo.gov/content/pkg/FR-2005-12-16/html/05-23907.htm). Product labels: "contains testosterone, a Schedule III controlled substance in the Controlled Substances Act" (Depo-Testosterone, Xyosted SPL, see Q1). Xyosted Medication Guide: "XYOSTED is a controlled substance (CIII) because it contains testosterone that can be a target for people who abuse prescription medicines. Keep your XYOSTED in a safe place... Never give your XYOSTED to anyone else".
- Spain – Código Penal art. 362 quinquies (added by LO 1/2015): punishes those who "sin justificación terapéutica, prescriban, proporcionen, dispensen, suministren, administren, ofrezcan o faciliten" prohibited substances to federated non-competitive, recreational or competing sportspeople, with prison of six months to two years. — [BOE consolidated Código Penal](https://www.boe.es/buscar/act.php?id=BOE-A-1995-25444)
- Spain – Ley Orgánica 11/2021, de 28 de diciembre, de lucha contra el dopaje en el deporte (BOE 29/12/2021) repealed most of LO 3/2013 (except arts. 2–3 of ch. I tít. I and ch. III tít. II). — [BOE LO 11/2021](https://www.boe.es/eli/es/lo/2021/12/28/11/con) (from search summary; consolidated text page not opened)
  - CORRECTS the brief: "Ley 3/2013" is largely repealed; cite LO 11/2021 for anti-doping and AEMPS/CIMA for the medicine.
- WADA 2026 Prohibited List: S1 anabolic agents prohibited at all times; for 2026 WADA "clarified that esters of prohibited anabolic agents are prohibited ... common esters of testosterone include testosterone cypionate or testosterone propionate"; approved by WADA ExCo 11 Sep 2025, in force 1 Jan 2026. — [USADA – What's new on the 2026 WADA Prohibited List](https://www.usada.org/spirit-of-sport/2026-wada-prohibited-list/) (WADA's own PDF blocked; in-force date from search summary of national-agency pages, UNVERIFIED on WADA site)
  - Supports: "If you compete in tested sport, a prescription alone is not enough — ask your sports federation about a Therapeutic Use Exemption (TUE)." CIMA fichas also say the product can produce positive doping tests.

### Inferences
- Safe legal framing for all three languages: "Testosterone is a prescription-only, specially controlled medicine in Brazil, the US and Spain. Bymax Bio is for people already following a prescription."
- The app is a diary; it should never facilitate acquisition (no sourcing, no pharmacy/"lab" names, no pricing).

### Gaps
- Brazilian Portaria SCTIE/MS numbers for the June 2026 SUS incorporation not found. ANVISA original RDC 970 text not opened (secondary host used). Spain: AEMPS prescription category for testosterone not explicitly extracted from the fichas.

## Q5. Evidence on misuse / non-prescribed use (justifying the "under prescription" framing)

### Takeaway
Non-medical anabolic-androgenic steroid (AAS) use is common and associated with broad harms; supraphysiologic doses and stacking are typical. This justifies a guide that explicitly excludes non-prescribed use and never mentions cycles, stacking or ancillaries.

### Cited Findings
- Pope HG Jr, Wood RI, Rogol A, Nyberg F, Bowers L, Bhasin S. Adverse health consequences of performance-enhancing drugs: an Endocrine Society scientific statement. Endocr Rev. 2014;35(3):341–375. doi:10.1210/er.2013-1058. PMID 24423981. "There is a widespread misperception that PED use is safe or that adverse effects are manageable"; "PED users frequently consume highly supraphysiologic doses of PEDs, combine them with other PEDs and/or other classical drugs of abuse"; "PED use has been linked to an increased risk of death and a wide variety of cardiovascular, psychiatric, metabolic, endocrine, neurologic, infectious, hepatic, renal, and musculoskeletal disorders." — [Europe PMC 24423981](https://europepmc.org/article/MED/24423981)
- Sagoe D, Molde H, Andreassen CS, Torsheim T, Pallesen S. The global epidemiology of anabolic-androgenic steroid use: a meta-analysis and meta-regression analysis. Ann Epidemiol. 2014;24(5):383–398. doi:10.1016/j.annepidem.2014.01.009. PMID 24582699. Global lifetime prevalence 3.3% (95% CI 2.8–3.8); males 6.4%, females 1.6%; "Nonmedical AAS use is a serious widespread public health problem." — [Europe PMC 24582699](https://europepmc.org/article/MED/24582699)
- Pope HG Jr, Kanayama G, Athey A, Ryan E, Hudson JI, Baggish A. The lifetime prevalence of anabolic-androgenic steroid use and dependence in Americans: current best estimates. Am J Addict. 2014;23(4):371–377. doi:10.1111/j.1521-0391.2013.12118.x. PMID 24112239. Estimated 2.9–4.0 million Americans aged 13–50 have used AAS; ~1 million may have experienced dependence. — [Europe PMC 24112239](https://europepmc.org/article/MED/24112239)
- FDA labels (Depo-Testosterone, Xyosted) section 9.2: "Abuse and misuse of testosterone are seen in male and female adults and adolescents"; abuse "typically at doses higher than recommended". — see Q1 SPL links
- Brazil: SBEM/SBU/ABEMSS 2026 notes AAS use as a contributor to functional hypogonadism in Brazil (Q2); CFM 2.333/2023 exposição de motivos describes cycles/stacking/supratherapeutic doses (Q4).

### Inferences
- The guide can say, neutrally: "Using testosterone without a diagnosis and prescription carries documented risks; Bymax Bio is not designed for that use." No numbers needed in consumer copy; the prevalence figures are internal justification.

### Gaps
- No 2020–2026 global prevalence update verified (2024 Addiction review on women only; not opened).

## Q6. Injection sites: IM vs SC, as stated in labels / official sources

### Takeaway
Labels are specific and narrow: IM testosterone (cypionate, undecanoate; Brazilian cipionato; Spanish Testex/Reandron) = deep gluteal muscle (Aveed: gluteus medius, upper outer quadrant); SC testosterone (Xyosted) = abdomen only, avoid IM. Labels do not name deltoid, vastus lateralis or ventrogluteal for testosterone; those appear only in general nursing literature, which could not be opened from authoritative hosts in this pass.

### Cited Findings
- Depo-Testosterone: "deep in the gluteal muscle" — [SPL](https://dailymed.nlm.nih.gov/dailymed/services/v2/spls/cfbb53d4-b868-4a28-8436-f9112eb01c39.xml)
- Aveed: gluteus medius, upper outer quadrant, slow injection over 60–90 s, 30-min observation — [DailyMed](https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=f80f025b-17d8-40af-8739-20ce07902045)
- Xyosted: "subcutaneous injection in the abdominal region only. Avoid intramuscular or intravascular injection"; IFU "Record the abdomen injection site" — [DailyMed](https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=8a3d204c-be26-49e0-8599-0ac12a272e81)
- Testex Prolongatum: "en el glúteo vía intramuscular profunda" — [CIMA 61865](https://cima.aemps.es/cima/dochtml/ft/61865/FT_61865.html); Reandron: "en el músculo glúteo de forma profunda", over two minutes — [CIMA 66470](https://cima.aemps.es/cima/dochtml/ft/66470/FT_66470.html)
- Deposteron (BR): "profundamente no músculo glúteo por profissional habilitado" — PARTIALLY VERIFIED (snippet) — [Droga Raia](https://www.drogaraia.com.br/bulas/deposteron)
- StatPearls "Intramuscular Injection" (Munakomi S, Gillespie E; StatPearls Publishing, updated 2026; PMID 32310581) lists testosterone among common IM hormonal agents ("Hormonal agents: testosterone and medroxyprogesterone"). Site-specific text (ventrogluteal/deltoid/vastus lateralis) not readable (NCBI reCAPTCHA). — [Europe PMC 32310581](https://europepmc.org/article/MED/32310581)
- Nursing textbook claims (ventrogluteal preferred for oily/irritating drugs; deltoid ≤2 mL; dorsogluteal not recommended due to sciatic nerve) appeared only in search snippets of open textbooks (BCcampus Clinical Procedures for Safer Patient Care; WTCS Nursing Skills) — UNVERIFIED (pages returned 403/Cloudflare). — [opentextbc.ca](https://opentextbc.ca/clinicalskills/?p=2877)

### Inferences
- Guide copy for IM: "Record the site where your injection was given, as instructed by your prescriber or the professional who administers it. Testosterone labels for intramuscular products name the gluteal muscle." Do NOT teach site selection, landmarking, needle size, volume limits or self-injection technique.
- The app's "suggested next site"/rotation for IM testosterone could propose abdomen/flank zones (SC zones). Until per-route filtering exists, the guide should tell users to pick the site actually used, and product should consider limiting IM suggestions to gluteal (and possibly thigh/arm only if the prescriber uses them). Rotation rationale in code (lipohypertrophy) is an SC concept; labels for IM testosterone don't discuss rotation.
- Recording the site is supported by a manufacturer instruction (Xyosted IFU), which is the cleanest citation for "why log the site".

### Gaps
- No authoritative (WHO/CDC/NHS/COFEN) IM-site document opened; CDC vaccine page URL 404. If the guide must mention ventrogluteal/deltoid/vastus lateralis, get a verified nursing source first — otherwise omit.

## Q7. Terminology pt-BR / en / es (as used by the cited sources)

### Takeaway
Use the regulator's wording per market. Key trap: Brazil says "undecilato de testosterona", Spain says "undecanoato de testosterona"; Brazil "ampola", Spain "ampolla/vial", US "vial"/"auto-injector".

### Cited Findings
- pt-BR: "terapia com testosterona (TRT)", "reposição hormonal (RH)", "hipogonadismo hipogonadotrófico orgânico", "via intramuscular", "ampola de 2 mL", "undecilato de testosterona", "cipionato de testosterona", "combinação de quatro ésteres" — [Conitec Relatório 1.101](https://www.gov.br/conitec/pt-br/midias/relatorios/2026/relatorio-de-recomendacao-no-2-001-uso-da-testosterona-injetavel-homens-e-adolescentes/@@display-file/file); "terapias de reposição hormonal", "esteroides androgênicos e anabolizantes" — [CFM 2.333/2023](https://sistemas.cfm.org.br/normas/arquivos/resolucoes/BR/2023/2333_2023.pdf); "Receita de Controle Especial em duas vias", "Lista C5 – substâncias anabolizantes" — [RDC 970/2025](https://www.normasbrasil.com.br/norma/resolucao-970-2025_475506.html); "terapia de reposição de testosterona (TRT)" — Afya summary of SBEM/SBU/ABEMSS position (secondary; [Afya](https://portal.afya.com.br/endocrinologia/posicionamento-brasileiro-sobre-hipogonadismo-masculino-tratamento), not opened)
- en: "testosterone replacement therapy", "for intramuscular use only", "subcutaneous", "auto-injector", "vial", "Schedule III / CIII", "hematocrit", "PSA" — FDA SPLs (Q1); "testosterone therapy (TTh)", "haematocrit" (British spelling) — EAU 2026; "T therapy" — Endocrine Society 2018
- es: "terapia de sustitución de testosterona", "hipogonadismo masculino", "vía intramuscular profunda", "glúteo", "ampolla/vial", "undecanoato de testosterona", "testosterona ciclopentilpropionato (cipionato)", "hematocrito", "antígeno prostático específico (PSA)", "control de dopaje" — [CIMA 61865](https://cima.aemps.es/cima/dochtml/ft/61865/FT_61865.html), [CIMA 66470](https://cima.aemps.es/cima/dochtml/ft/66470/FT_66470.html)

### Inferences
- pt-BR: prefer "reposição de testosterona" / "terapia de reposição de testosterona (TRT)" over "TRH" — "terapia de reposição hormonal (TRH)" in Brazilian usage commonly refers to menopausal hormone therapy, so "TRH" is ambiguous (inference; no source checked for this usage claim). Avoid gym slang ("ciclo", "bomba", "TPC", "blast/cruise", "protocolo de hipertrofia").
- es: "terapia de sustitución/reemplazo de testosterona"; avoid "ciclo", "ciclar", "TPC/PCT".
- en: "TRT" is fine; avoid "cycle", "blast", "cruise", "stack", "PCT", "AI".
- App labels currently say "Testosterona Cipionato" (noun-first, brand-like); regulatory pt-BR/es usage is "cipionato de testosterona". Consider aligning guide text with regulatory order.

### Gaps
- Native-speaker review of es (Spain vs LatAm: "ampolla" vs "ampolleta") not done.

## Q8. Statement map: what the guide can say (with source) and what it must avoid

### Takeaway
The guide is safe if it stays on software use, defers every clinical parameter to the prescription, and anchors regulatory/label facts to the cited documents. It must not contain dosing, intervals as advice, cycles, ancillaries, benefit claims or site-selection technique.

### Cited Findings (safe statements -> source)
- "Testosterone is prescription-only and specially controlled (Brazil: receita retida, Lista C5; US: Schedule III; Spain: medicamento con receta; doping-controlled)." -> [Lei 9.965](https://www.planalto.gov.br/ccivil_03/leis/l9965.htm); [RDC 970/2025](https://www.normasbrasil.com.br/norma/resolucao-970-2025_475506.html); [Depo-Testosterone SPL](https://dailymed.nlm.nih.gov/dailymed/services/v2/spls/cfbb53d4-b868-4a28-8436-f9112eb01c39.xml); [CIMA 61865](https://cima.aemps.es/cima/dochtml/ft/61865/FT_61865.html)
- "Treatment is indicated for confirmed testosterone deficiency and decided with a doctor." -> [Bhasin 2018](https://europepmc.org/article/MED/29562364); [EAU 2026](https://uroweb.org/guidelines/sexual-and-reproductive-health/chapter/male-hypogonadism); [Hohl 2026](https://europepmc.org/article/MED/41678706); [CFM 2.333 art. 2–3](https://sistemas.cfm.org.br/normas/arquivos/resolucoes/BR/2023/2333_2023.pdf)
- "Your doctor follows a monitoring plan (e.g., testosterone levels, hematocrit, blood pressure, prostate checks); a dated log of applications helps you report adherence and timing accurately." -> [Bhasin 2018](https://europepmc.org/article/MED/29562364) ("compliance"); [AUA](https://www.auanet.org/guidelines-and-quality/guidelines/testosterone-deficiency-guideline); [Xyosted label](https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=8a3d204c-be26-49e0-8599-0ac12a272e81)
- "Products differ in route: most are intramuscular (gluteal, per their labels); one US product is subcutaneous in the abdomen. Record the route and site your product uses." -> Q1/Q6 labels
- "The manufacturer instructions for one testosterone auto-injector ask patients to record the injection site." -> [Xyosted SPL](https://dailymed.nlm.nih.gov/dailymed/services/v2/spls/8a3d204c-be26-49e0-8599-0ac12a272e81.xml)
- "Some long-acting injections are given only in a clinic with observation afterwards; log the date after the visit." -> [Aveed](https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=f80f025b-17d8-40af-8739-20ce07902045); [CIMA 66470](https://cima.aemps.es/cima/dochtml/ft/66470/FT_66470.html)
- "If you compete in tested sport, testosterone (including its esters) is prohibited; talk to your federation about a TUE." -> [USADA/WADA 2026](https://www.usada.org/spirit-of-sport/2026-wada-prohibited-list/); [CIMA 61865](https://cima.aemps.es/cima/dochtml/ft/61865/FT_61865.html)
- "In Brazil, the CFM forbids prescribing testosterone for aesthetics, muscle gain or sports performance." -> [CFM 2.333/2023](https://sistemas.cfm.org.br/normas/arquivos/resolucoes/BR/2023/2333_2023.pdf)
- "Keep your medicine secure and never share it." -> Xyosted Medication Guide (Q4)
- "If you notice symptoms such as cough, breathlessness, chest pain during/after an injection, or leg pain/swelling, seek care immediately" — ONLY if framed as label safety info with source -> [Reandron FT](https://cima.aemps.es/cima/dochtml/ft/66470/FT_66470.html); [Depo-Testosterone SPL](https://dailymed.nlm.nih.gov/dailymed/services/v2/spls/cfbb53d4-b868-4a28-8436-f9112eb01c39.xml) (VTE symptoms)

### Inferences — statements the guide must AVOID
- Any dose, mg/week figure, "typical dose", starting dose, or dose adjustment (even label ranges like "50–400 mg every 2–4 weeks") presented as guidance. If label ranges appear at all, only as "labels give wide ranges; your prescription sets yours".
- Intervals as advice ("weekly is better", "split doses for stable levels", "every 10 days").
- Cycles, "blast and cruise", "TPC/PCT", "stack", "bulking/cutting", "protocol" in the bodybuilding sense.
- Ancillaries: aromatase inhibitors (anastrozole), hCG, SERMs (clomiphene/tamoxifen), finasteride — even though SBEM/SBU mention SERMs/hCG/AIs for fertility preservation, that is clinician territory.
- Health or performance benefits ("more energy, libido, muscle", "anti-aging", "optimization", "low T fix").
- "TRAVERSE proved testosterone is safe for the heart" or any cardiovascular safety claim; any "FDA removed the warning so it's safe" framing (BP warning was added).
- Site-selection or injection technique teaching (landmarks, needle length, aspiration, Z-track, volume per site); suggesting abdomen/flank for IM products; suggesting self-injection of clinic-only products (Aveed REMS).
- Blood-level interpretation (the app's medication-level estimate must not be presented as "your testosterone level" or as a basis to change dose).
- Sourcing: pharmacies, compounding "labs", underground brands, prices, how to get a prescription "online".
- Nandrolone/Deca or other AAS in a TRT guide (catalog contains nandrolone; keep the guide testosterone-only).
- Calling Durateston "enanthate" (it is a four-ester blend: propionate 30 mg, fenpropionate 60 mg, isocaproate 60 mg, decanoate 100 mg per Conitec).
- Naming the Brazilian registrant of Deposteron (unverified; app comment says Eurofarma, Conitec lists EMS Sigma Pharma for cipionato).
- Claims about women's use (CFM: no proven clinical condition from low testosterone in women) or adolescent use.

### Gaps
- Final copy should be checked by a Brazilian regulatory reviewer for CFM/ANVISA advertising rules (RDC 96/2008 on medicine advertising was not researched in this pass).
