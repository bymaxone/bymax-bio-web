# Menstrual cycle tracking alongside GLP-1 / injectable treatment in Bymax Bio — evidence notes

All sources below were opened on **2026-10-07** (access date for every URL), unless explicitly marked UNVERIFIED. Label PDFs were downloaded and text-extracted locally; quotes are verbatim from the extracted text. Scope of the guide: software use + why logging the cycle next to applications/weight/symptoms helps a clinician conversation. NOT contraceptive, fertility or pregnancy advice; no diagnosis.

## Q0 — What the Bymax Bio menstrual feature actually records and shows (product facts, read-only code review)

### Takeaway
The feature is opt-in, local-only, and records only period start, period end and six symptoms with a 1–5 intensity. It shows a calendar-based phase bar (including a fixed "ovulatory" D13–15 window), a "next period in ~N days" estimate, weight-by-phase and wellbeing-by-phase cards. It does **not** record flow volume, BBT, LH tests or contraception, and cycle data is not in the PDF export.

### Cited Findings
- Opt-in, default off: `cycleTrackingEnabled ... default(false)`; defaults `typicalCycleLength` 28 and `typicalPeriodLength` 5 — `bymax-bio-mobile/src/shared/db/schema.ts` (lines ~527–538).
- Log types are exactly `'period_start' | 'period_end' | 'symptom'` — `src/features/menstrual/services/predictNextPeriod.ts`. **There is no flow/fluxo/flujo field**; "Intensity 1–5" applies to symptoms (`INTENSITY_LEVELS = [1..5]`, `DEFAULT_INTENSITY = 3`) — `src/features/menstrual/dayLogSheet.ts`.
- Symptom catalog (en / pt-BR / es from `src/shared/i18n/bundles/*.json`): cramp = Cramp / Cólica / Cólico; bloating_menstrual = Bloating / Inchaço / Hinchazón; mood_pms = Mood changes / Alteração de humor / Cambios de humor; fatigue_menstrual = Tiredness / Cansaço / Cansancio; headache_menstrual = Headache / Dor de cabeça / Dolor de cabeza; breast_tenderness = Breast tenderness / Sensibilidade mamária / Sensibilidad mamaria.
- Prediction: average interval between recorded `period_start` dates when ≥2 starts exist ("predicted"); otherwise last start + typical cycle length ("estimated"). Calendar arithmetic only — `predictNextPeriod.ts`. UI: "Next period in ~{{days}} days" / "Próximo período em ~{{days}} dias" / "Próximo período en ~{{days}} días"; legend "Predicted / Previsão / Previsión".
- Phases are **fixed calendar day ranges**, not physiology: menstrual D1–D(periodLength); follicular to D12; ovulatory D13–D15; luteal D16–end (`cycleProgress.ts` FOLLICULAR_END_DAY = 12, OVULATION_END_DAY = 15; same in `classifyWeightByPhase.ts`). Labels: Menstrual / Follicular / Ovulatory / Luteal — Menstrual / Folicular / Ovulatória / Lútea — Menstrual / Folicular / Ovulatoria / Lútea.
- Cards: "Weight by cycle phase (last 90 days)" (avg weight per phase), "Wellbeing by cycle phase (last 90 days)" (needs ≥3 weeks of wellbeing + cycle logs) — i18n keys `menstrual.progress.weightByPhaseTitle`, `menstrual.wellbeingCorrelation.*`.
- In-app privacy copy: "Your cycle data stays on this device only." and settings disclaimer "Your cycle data stays on this device only and is never sent to third parties. This tool is not a fertility tracker." (pt-BR: "...Esta ferramenta não é um rastreador de fertilidade."; es equivalent). Settings: "Clear cycle data" with irreversible-delete confirmation; settings description "Correlate your cycle with your medication protocol."
- Export: `src/features/export/hooks/useExport.ts` has no reference to menstrual/cycle data (grep found only the word "cycle" in "export cycle (generate + share)"), i.e., cycle logs are apparently **not** in the PDF/export.
- Internal code comment in `classifyWeightByPhase.ts`: "luteal phase causes 1-2kg fluid retention" — **not supported** by the evidence gathered in Q3 below (do not reuse this in the guide).

### Inferences
- Guide must describe: marking period start/end, logging symptoms with intensity, reading the phase bar as a calendar estimate, and comparing weight/wellbeing by phase. Do not mention flow logging, ovulation detection, fertile window, BBT, LH, or contraception reminders — none exist.
- Because the "ovulatory" band is a fixed D13–15 calendar band, the guide should explicitly call phases "estimated from your logged dates" and repeat the in-app "not a fertility tracker" disclaimer (supported by Johnson 2018 and Bull 2019, Q4).
- Since cycle data does not appear in the export, the guide should not promise "share your cycle in the PDF"; safer: "show the screen to your clinician" or "note the dates" (verify with the product team before publishing).

### Gaps
- Not verified whether OS-level device backups (iCloud/Google backup) include the local SQLite DB; the guide should not claim more than "stored on this device, not sent to Bymax servers/third parties" unless engineering confirms backup behaviour.
- No code path inspected that distinguishes users on hormonal contraception (whose bleeding is withdrawal bleeding and "phases" are not meaningful) — a guide caveat is advisable.

## Q1 — Label statements: tirzepatide and oral contraceptives; semaglutide/liraglutide pregnancy and lactation (FDA, EMA, UK, ANVISA, AEMPS)

### Takeaway
US labels for tirzepatide (Mounjaro, Zepbound) advise oral-contraceptive users to switch to a non-oral method or add a barrier method for 4 weeks after initiation and after each dose escalation; the **EU SmPC (EMA/AEMPS-CIMA) does not** carry that advice (it calls the single-dose PK reduction "not clinically relevant"), while the **UK SmPC and MHRA** carry it for women with overweight/obesity. Semaglutide labels (FDA and EMA) say discontinue at least 2 months before a planned pregnancy; tirzepatide EU/UK: at least 1 month; liraglutide (Saxenda EU): discontinue if pregnancy wished, no washout stated. Labels diverge by jurisdiction — the guide should point users to their prescriber and local bula, not summarise contraceptive rules.

### Cited Findings
**FDA — Mounjaro (tirzepatide), Prescribing Information, Revised 12/2025** — https://www.accessdata.fda.gov/drugsatfda_docs/label/2025/215866s039lbl.pdf
- Highlights: "Females of Reproductive Potential: Advise females using oral contraceptives to switch to a non-oral contraceptive method or add a barrier method of contraception for 4 weeks after initiation and for 4 weeks after each dose escalation. (8.3)".
- 7.2: "Advise patients using oral hormonal contraceptives to switch to a non-oral contraceptive method or add a barrier method of contraception for 4 weeks after initiation and for 4 weeks after each dose escalation with MOUNJARO. Hormonal contraceptives that are not administered orally should not be affected".
- 8.3 Contraception: "Use of MOUNJARO may reduce the efficacy of oral hormonal contraceptives due to delayed gastric emptying. This delay is largest after the first dose and diminishes over time."

**FDA — Zepbound (tirzepatide), Prescribing Information, Revised 02/2026 (Medication Guide rev. 02/2026)** — https://www.accessdata.fda.gov/drugsatfda_docs/label/2026/217806s042lbl.pdf
- Same contraception wording as Mounjaro (Highlights, 7.2, 8.3, 17).
- 12.3: with combined OC (0.035 mg ethinyl estradiol + 0.25 mg norgestimate) and a single tirzepatide 5 mg dose, "mean Cmax of ethinyl estradiol, norgestimate, and norelgestromin was reduced by 59%, 66%, and 55%, while mean AUC was reduced by 20%, 21%, and 23%, respectively. A delay in tmax of 2.5 to 4.5 hours was observed."
- 2.1 dosing: start 2.5 mg weekly for 4 weeks, then 5 mg; increase in 2.5 mg steps "after at least 4 weeks on the current dose" (relevant: each step is a "dose escalation" date users can see in their app log).
- 8.1: "Weight loss offers no benefit to a pregnant patient and may cause fetal harm. Advise pregnant patients that weight loss is not recommended during pregnancy and to discontinue ZEPBOUND when a pregnancy is recognized"; "Available data with tirzepatide in pregnant patients are insufficient to evaluate for a drug-related risk..." Pregnancy exposure registry: Lilly 1-800-545-5979.
- 8.2: single-dose lactation study — tirzepatide in milk "either undetectable or low"; "no available data on the effects of tirzepatide on the breastfed infant or on milk production."

**FDA — Wegovy (semaglutide injection + tablets), Prescribing Information, Revised 05/2026** — https://www.accessdata.fda.gov/drugsatfda_docs/label/2026/215256s031lbl218316s003lbl.pdf
- 8.3: "Because of the potential for fetal harm, discontinue WEGOVY in patients at least 2 months before they plan to become pregnant to account for the long half-life of semaglutide".
- Medication Guide: "You should stop using WEGOVY 2 months before you plan to become pregnant."; pregnancy registry 1-877-390-2760 / wegovypregnancyregistry.com; "Breastfeeding is not recommended during treatment with WEGOVY tablets." (oral formulation, SNAC excipient in milk).

**EMA — Mounjaro SmPC (EU product information PDF, current version downloaded 2026-10-07; revision date not printed in Annex I)** — https://www.ema.europa.eu/en/documents/product-information/mounjaro-epar-product-information_en.pdf
- 4.5: same PK numbers as FDA, then: "This reduction in exposure after a single dose of tirzepatide is not considered clinically relevant. No dose adjustment of oral contraceptives is required." (**No barrier/non-oral advice in the EU SmPC.**)
- 4.6: "Women of childbearing potential are recommended to use contraception when treated with tirzepatide." "...Tirzepatide should be discontinued at least 1 month before a planned pregnancy due to the long half-life". Breast-feeding: "Overall, tirzepatide could be considered for use during breast-feeding." Fertility: "The effect of tirzepatide on fertility in humans is unknown."

**AEMPS CIMA — Mounjaro ficha técnica (Spanish text of the EU SmPC), nregistro 1221685011** — https://cima.aemps.es/cima/dochtml/ft/1221685011/FT_1221685011.html (sections read via CIMA REST API)
- 4.5 (es): "Esta reducción de la exposición tras una dosis única de tirzepatida no se considera clínicamente relevante. No es necesario un ajuste de dosis de anticonceptivos orales."
- 4.6 (es): "Se recomienda a las mujeres en edad fértil que usen anticonceptivos cuando estén en tratamiento con tirzepatida." "Se debe interrumpir el tratamiento con tirzepatida al menos 1 mes antes de un embarazo planificado debido a su larga semivida". "En general, se podría considerar el uso de tirzepatida durante la lactancia."

**UK — Mounjaro KwikPen SmPC (emc), Date of revision of the text 29 August 2026 (PLGB)** — https://www.medicines.org.uk/emc/product/15481/smpc
- 4.5: "No dose adjustment of oral contraceptives is required in women with normal BMI. There is limited information about the effect of tirzepatide on the pharmacokinetics and efficacy of oral contraceptives in women with obesity or overweight. Since reduced efficacy of oral contraceptives cannot be excluded, it is advised switching to a non-oral contraceptive method, or add a barrier method of contraception upon initiating tirzepatide therapy (for 4 weeks), or after each dose escalation (for 4 weeks)."
- 4.6: "Tirzepatide should not be used during pregnancy and is not recommended in women of childbearing potential not using contraception."

**MHRA / GOV.UK — "GLP-1 medicines for weight loss and diabetes: what you need to know" (first published 5 June 2025; last updated 5 February 2026)** — https://www.gov.uk/government/publications/glp-1-medicines-for-weight-loss-and-diabetes-what-you-need-to-know/glp-1-medicines-for-weight-loss-and-diabetes-what-you-need-to-know
- "GLP-1 medicines should not be taken during pregnancy or just before trying to get pregnant." Washout table: semaglutide "At least 2 months"; tirzepatide "At least 1 month"; liraglutide 0 months. Mounjaro + pill: "add a non-oral, barrier form of contraception (e.g. condom) for four weeks after starting GLP-1 medicines, and for four weeks after any increase in dose." "GLP-1 medicines should not be taken by people who are breastfeeding."

**FSRH (now CoSRH) CEU interim member response "Guidance on oral contraceptive use with GLP-1 agonists tirzepatide and semaglutide"** (undated in extracted text) — https://www.cosrh.org/Common/Uploaded%20files/documents/Guidance%20on%20oral%20contraceptive%20use%20with%20GLP-1%20agonists%20tirzepatide%20and%20semaglutide.pdf
- Single PK trial in 40 women underpins the tirzepatide interaction; "The impact of semaglutide on oral contraceptive absorption does not appear to be clinically significant." Notes vomiting/diarrhoea (very common in escalation) as an additional absorption concern.

**EMA — Wegovy and Ozempic SmPCs** — https://www.ema.europa.eu/en/documents/product-information/wegovy-epar-product-information_en.pdf ; https://www.ema.europa.eu/en/documents/product-information/ozempic-epar-product-information_en.pdf
- 4.5: "Semaglutide is not anticipated to decrease the effectiveness of oral contraceptives" (Wegovy) / "...the effect of oral contraceptives" (Ozempic).
- 4.6: "Women of childbearing potential are recommended to use contraception when treated with semaglutide." "Semaglutide should be discontinued at least 2 months before a planned pregnancy due to the long half-life". Breast-feeding: "Semaglutide should not be used during breast-feeding." Fertility (animals): "In female rats, an increase in oestrous length and a small reduction in number of ovulations were observed at doses associated with maternal body weight loss."
- AEMPS CIMA Wegovy (nregistro 1211608006) 4.6 (es): "Debido a la larga semivida de semaglutida, el tratamiento se debe interrumpir al menos 2 meses antes de un embarazo planeado"; "Semaglutida no se debe utilizar durante la lactancia." — https://cima.aemps.es/cima/dochtml/ft/1211608006/FT_1211608006.html

**EMA — Saxenda (liraglutide) SmPC** — https://www.ema.europa.eu/en/documents/product-information/saxenda-epar-product-information_en.pdf
- 4.5: liraglutide lowered EE/LNG Cmax 12%/13%; "The contraceptive effect is therefore anticipated to be unaffected". 4.6: "Liraglutide should not be used during pregnancy. If a patient wishes to become pregnant or pregnancy occurs, treatment with liraglutide should be discontinued." "Saxenda should not be used during breast-feeding."

**Review** — Skelley JW, Swearengin K, York AL, Glover LH. The impact of tirzepatide and glucagon-like peptide 1 receptor agonists on oral hormonal contraception. J Am Pharm Assoc (2003). 2024;64(1):204-211.e4. doi:10.1016/j.japh.2023.10.037. PMID 37940101 — https://europepmc.org/article/MED/37940101
- 6 trials; only tirzepatide showed significant reductions in AUC/Cmax/tmax; 5 GLP-1 RA studies showed no significant impact.

**Brazil (ANVISA bula) — PARTIALLY UNVERIFIED**
- ANVISA bulário (consultas.anvisa.gov.br) blocked automated access (Cloudflare); Lilly Brasil page only links to it — https://medical.lilly.com/br/products/respostas/bula-profissional-de-sa-de-271557. Primary bula text **not opened**.
- Secondary quote of the Brazilian bula: "Como existe a possibilidade da redução da eficácia desses anticoncepcionais, recomenda-se o uso de outro método que não seja oral ou acrescentar um método de barreira" — CNN Brasil, Silvestre Y, Palhares F, 12 Sep 2026 — https://www.cnnbrasil.com.br/saude/tomei-mounjaro-e-engravidei-entenda-relacao-da-tirzepatida-com-os-anticoncepcionais/ (same article uses the colloquial term "bebê Mounjaro").
- Febrasgo statement of 3 July 2025 (recommending non-oral methods or barrier for ≥4 weeks after start/each dose increase with tirzepatide; OC can be maintained with semaglutide) — reported by Afya portal https://portal.afya.com.br/endocrinologia/tirzepatida-e-anticoncepcionais-orais-novas-recomendacoes (search-result summary only; **Febrasgo primary not opened — UNVERIFIED**).

### Inferences
- Jurisdictional divergence is real and material: US (all OC users), UK (overweight/obese OC users), EU-EMA/Spain (no advice; "not clinically relevant"), Brazil (reported advice similar to US). A single multilingual guide must not state one rule; safest wording: "Some product labels include specific guidance about oral contraceptives in the first weeks and after each dose increase. Ask your prescriber or pharmacist what applies to you."
- The software angle that is legitimately supported: the app already logs application dates and doses, so a user can see "when did I start / when did my dose last go up" — the exact time anchors that labels refer to. The guide can say the log helps answer the clinician's questions, without telling users what to do with contraception.
- Statements to AVOID: "Mounjaro cuts the pill's effect" (overgeneralises; EU label disagrees); "use condoms for 4 weeks" (direct contraceptive advice); "semaglutide doesn't affect the pill, so you're safe" (advice; also vomiting/diarrhoea caveat in FSRH); "stop X weeks before trying to conceive" as an instruction (pregnancy planning advice — at most say "labels contain pregnancy-planning guidance; discuss with your clinician"); quoting washout numbers without jurisdiction; any claim on breastfeeding safety (labels conflict: EU tirzepatide "could be considered", FDA "no data", MHRA "should not be taken").

### Gaps
- Brazilian bula (ANVISA) for Mounjaro/Wegovy/Ozempic not opened (blocked); version/date unknown. Febrasgo primary statement not opened.
- FDA Ozempic label and Mounjaro FDA 8.1/8.2 sections not separately extracted (Zepbound and Wegovy were).
- EMA SmPC PDFs do not print a revision date in Annex I; the EMA EPAR page "last updated" date was not captured.

## Q2 — Evidence: GLP-1 RAs and menstrual irregularity / PCOS (now PMOS), fertility changes ("GLP-1/Ozempic babies"), pregnancy exposure

### Takeaway
In PCOS/PMOS, GLP-1 RAs improve weight and insulin resistance with some RCT evidence of improved bleeding pattern (liraglutide), and reviews describe improved menstrual regularity/ovulation; "Ozempic/Mounjaro babies" is a media/social term without robust incidence data. Early-pregnancy exposure cohorts (Cesta 2024; Dao 2024; 2026 meta-analysis) have not shown a large increase in major malformations, but authors stress imprecision and that this is not proof of safety; stopping GLP-1 RA around conception was associated with more gestational weight gain (Maya 2025, JAMA). Pharmacovigilance on menstrual adverse events is mixed and hypothesis-only.

### Cited Findings
- **Nylander M et al.** Effects of liraglutide on ovarian dysfunction in polycystic ovary syndrome: a randomized clinical trial. Reprod Biomed Online. 2017;35(1):121-127. doi:10.1016/j.rbmo.2017.03.023. PMID 28479118 — https://europepmc.org/article/MED/28479118 — 72 women, liraglutide 1.8 mg vs placebo 26 wk; 5.2 kg greater weight loss; "Bleeding ratio improved with liraglutide: 0.28 ... placebo: 0.14 ... between-group difference: 0.14 (95% CI 0.03 to 0.24, P < 0.05)". Supports: "changes in bleeding pattern can occur during treatment, which is why logging dates is useful" (do NOT use as promise).
- **Buragohain S et al.** Effectiveness of GLP-1 RAs in Patients With PCOS: SR and MA of RCTs. Cureus. 2026;18:e106751. doi:10.7759/cureus.106751. PMID 42116999 — https://europepmc.org/article/MED/42116999 — 18 RCTs; BMI MD −1.09 kg/m²; HOMA-IR SMD −0.38; no significant testosterone effect; menstrual outcomes not pooled in abstract. (Cureus — lower-tier journal; use cautiously.)
- **Becker AS et al.** GLP-1 Receptor Agonists and Fertility: What Is Known So Far? JBRA Assist Reprod. 2026;30:649-657. doi:10.5935/1518-0557.20260028. PMID 42441883 — https://europepmc.org/article/MED/42441883 — narrative review (Brazilian journal): "clinical trials reporting increased menstrual regularity, ovulation, and pregnancy rates" in PCOS; GLP-1RAs "should be avoided during pregnancy and lactation, and individualized counseling is essential".
- **Abedi MM et al.** GLP-1 RAs, Fertility Restoration, and Reproductive Safety in Women of Reproductive Age: A Narrative Review. J Clin Med. 2026;15:3204. doi:10.3390/jcm15093204. PMID 42122936 — https://europepmc.org/article/MED/42122936 — "GLP-1RAs may improve ovulatory function and menstrual regularity, particularly in women with obesity or polycystic ovary syndrome"; "Concerns persist regarding unintended pregnancies due to improved fertility".
- **Almaradweh S, Mousa E.** GLP-1 RAs and Reproductive Health: A Narrative Review for Obstetrician-Gynecologists. Cureus. 2026;18:e111915. doi:10.7759/cureus.111915. PMID 42544159 — https://europepmc.org/article/MED/42544159 — counseling "should be individualized, agent-specific, and centered on pregnancy intention, contraceptive reliability..."
- **PCOS renamed PMOS:** Teede HJ et al.; Global Name Change Consortium. Polyendocrine metabolic ovarian syndrome, the new name for polycystic ovary syndrome: a multistep global consensus process. Lancet. 2026. doi:10.1016/S0140-6736(26)00717-8. PMID 42119588 — https://europepmc.org/article/MED/42119588 — 14,360 survey respondents; consensus new name PMOS; transition period. Healio news 13 May 2026: https://www.healio.com/news/womens-health-ob-gyn/20260513/pcos-has-a-new-name-polyendocrine-metabolic-ovarian-syndrome (search result; transition to 2028 guideline per search snippets — not opened). Forslund M et al. J Intern Med 2026 doi:10.1111/joim.70156 (PMID 42669621) uses "PMOS, previously known as PCOS", 10–13% prevalence.
- **Pharmacovigilance (hypothesis-generating only):** Lee N, Kim Y. Diabetes Metab Res Rev. 2026;42:e70163. doi:10.1002/dmrr.70163. PMID 41886296 — FAERS: semaglutide disproportionate reporting for "polycystic ovary syndrome (aROR 6.59)" and "menstrual abnormalities"; tirzepatide/dulaglutide negative associations. Makkena HB. Cureus. 2026;18:e101738. doi:10.7759/cureus.101738. PMID 41704984 — gynecological haemorrhage reports 0.60% tirzepatide vs 0.62% semaglutide (ROR 0.97, 0.82–1.14); 94.6% of tirzepatide reports from consumers. Both — https://europepmc.org/article/MED/41886296 ; https://europepmc.org/article/MED/41704984.
- **Cesta CE et al.** Safety of GLP-1 Receptor Agonists and Other Second-Line Antidiabetics in Early Pregnancy. JAMA Intern Med. 2024;184(2):144-152. doi:10.1001/jamainternmed.2023.6663. PMID 38079178; PMC10714281 — https://europepmc.org/article/MED/38079178 — women with T2D, Nordic/US/Israel; MCM in GLP-1 RA–exposed 8.3% (n=938); adjusted RR vs insulin 0.95 (0.72–1.26); "results did not indicate a large increased risk of MCMs above the risk conferred by maternal T2D... confirmation from other studies is needed".
- **Dao K et al.** Use of GLP1 receptor agonists in early pregnancy and reproductive safety: multicentre prospective cohort (six Teratology Information Services). BMJ Open. 2024;14:e083550. doi:10.1136/bmjopen-2023-083550. PMID 38663923; PMC11043712 — https://europepmc.org/article/MED/38663923 — 168 exposed pregnancies; major birth defects 2.6% vs 2.3% (diabetes ref) and 3.9% (overweight/obese ref); "Due to the limited sample size, larger studies are required".
- **Liu X et al.** Periconceptional use of GLP-1 RAs and risk of major congenital malformations: SR and MA. Endocr Connect. 2026;15:e260280. doi:10.1530/EC-26-0280. PMID 42447044 — https://europepmc.org/article/MED/42447044 — 6 studies; MCM RR 1.02 (0.96–1.08); "these findings should not be interpreted as proof of safety".
- **Hviid KVR et al.** Periconceptional GLP-1 RA exposure and obstetric outcomes: Danish nationwide cohort. Hum Reprod Open. 2026;hoag015. doi:10.1093/hropen/hoag015. PMID 41852577 — https://europepmc.org/article/MED/41852577 — 529 exposed pregnancies; preterm birth elevated only in diabetes users (semaglutide aOR 1.84), not weight-management users (aOR 0.71, 0.30–1.70). Observational.
- **Maya J et al.** Gestational Weight Gain and Pregnancy Outcomes After GLP-1 Receptor Agonist Discontinuation. JAMA. 2025;334:2186-2196. doi:10.1001/jama.2025.20951. PMID 41284263; PMC12645404 — https://europepmc.org/article/MED/41284263 — 448 exposed vs 1344 matched; GWG 13.7 vs 10.5 kg (+3.3 kg); higher risk of preterm delivery, GDM and hypertensive disorders.
- **"Ozempic babies"** — media term from TikTok reports; no incidence data — e.g., 6abc/ABC News "'Ozempic babies': What the science says..." https://6abc.com/post/ozempic-babies-glp-1-drugs-weight-loss/14783519/ (search result, not opened; journalism, not evidence). pt-BR media equivalent "bebê Mounjaro" (CNN Brasil, above).

### Inferences
- Supportable guide statement: "Some people notice changes in their cycle during treatment and weight change; logging period start/end dates gives your clinician concrete dates instead of recollection." This rests on PCOS/PMOS trial and review evidence plus the general principle (ACOG, Q4) — not on a proven drug effect in all users.
- Statements to AVOID: "GLP-1s make you more fertile" / "regulate your period" / "treat PCOS" (efficacy claims; off-label); "GLP-1 in early pregnancy is safe" (authors explicitly deny proof of safety); any mention of "Ozempic babies" as fact; any use of cycle data to suggest pregnancy likelihood; "a late period means pregnancy — take a test" (pregnancy advice). A neutral line is acceptable: "If your cycle changes or a period is late, talk to a health professional" — still borderline; keep generic.
- Terminology: from 2026 PCOS → PMOS; the guide could write "PCOS (now also called PMOS)" in en; pt-BR/es official translations not yet established (see Gaps).

### Gaps
- No large controlled study found quantifying menstrual-pattern change with GLP-1 RAs in women **without** PCOS/PMOS.
- No peer-reviewed incidence data on unintended pregnancies attributable to GLP-1 RA–related fertility changes ("GLP-1 babies").
- No FDA or EMA public statement specifically about menstrual changes was found.
- Official pt-BR / es renderings of "polyendocrine metabolic ovarian syndrome" not verified.

## Q3 — Cycle-related weight/fluid fluctuation and symptoms (interpreting weight logs)

### Takeaway
Measured cycle-related weight changes are small — on the order of ~0.3–0.5 kg on average — and studies disagree on timing (around menstruation vs early follicular vs no detectable change). Self-reported fluid retention ("bloating") peaks on the first day of flow. The guide can say small short-term ups and downs around the period are common and that comparing like-for-like cycle days helps interpretation; it must not cite "1–2 kg luteal gain" (the app's code comment) as fact.

### Cited Findings
- **White CP, Hitchcock CL, Vigna YM, Prior JC.** Fluid Retention over the Menstrual Cycle: 1-Year Data from the Prospective Ovulation Cohort. Obstet Gynecol Int. 2011;2011:138451. doi:10.1155/2011/138451. PMID 21845193; PMC3154522 — https://europepmc.org/article/MED/21845193 — 765 cycles, 62 women, daily diary 0–4 scale; "Fluid retention scores ... peaked on the first day of menstrual flow", lowest mid-follicular; rose over 11 days around ovulation; not associated with estradiol/progesterone levels. (Pre-2014 — outside the requested date window but the most cited prospective diary data; flag as older.)
- **Kanellakis S et al.** Changes in body weight and body composition during the menstrual cycle. Am J Hum Biol. 2023;35:e23951. doi:10.1002/ajhb.23951. PMID 37395124 — https://europepmc.org/article/MED/37395124 — 42 women, measured twice weekly; "Body weight was found to be statistically significantly higher during menstruation compared to the first week of the menstrual cycle by 0.450 kg, which could be attributed to ... 0.474 kg ... extracellular water"; "An increase of approximately 0.5 kg ... mostly due to extracellular fluid retention at menstruation days."
- **Wagner M et al.** Menstrual Cycle Phase Is Associated With Changes in Body Weight, Bioimpedance, and Carbohydrate Intake, but Not in Resting Metabolic Rate in Physically Active Females. Int J Sport Nutr Exerc Metab. 2026 (online). doi:10.1123/ijsnem.2026-0015. PMID 42722363 — https://europepmc.org/article/MED/42722363 — 21 active women; weight 65.2 kg early follicular → 64.9 kg mid-luteal (p=.029); "fluctuations in body weight and bioimpedance metrics likely reflect hydration shifts rather than changes in tissue composition."
- **Stein-Brüggemann D et al.** Are Body Composition Estimates Affected by the Menstrual Cycle in Females With or Without Hormonal Contraception? Eur J Sport Sci. 2025;25:e12283. doi:10.1002/ejsc.12283. PMID 40254779; PMC12009753 — https://europepmc.org/article/MED/40254779 — 54 participants, 4 cycle days; "only small intraindividual BC variations" and no significant time effects; water retention "if any ... too small to be identified".
- App symptom list (cramp, bloating, mood, tiredness, headache, breast tenderness) matches the usual premenstrual/menstrual symptom domains; bloating/"fluid retention" is "one element of the clinical assessment and diagnosis of premenstrual symptoms" — White 2011 (above).

### Inferences
- Guide wording supported: "Weight can shift a little around your period, mostly from water. In studies the average change is small (around half a kilo). Comparing weights on similar days of your cycle, or looking at the trend over several weeks, gives a clearer picture than a single weigh-in." This also fits GLP-1 users who track weekly weight trajectories.
- Supports the "Weight by cycle phase" card as a descriptive tool, not as an explanation of any specific weigh-in.
- Statements to AVOID: "the luteal phase causes 1–2 kg fluid retention" (not supported; timing and magnitude disagree across studies); "weight gain before your period is not real fat" stated as certainty for an individual; "your GLP-1 stopped working — it's just your period" (clinical interpretation); diagnosing PMS/PMDD from symptom logs.
- Recommend product team review the code comment in `classifyWeightByPhase.ts` (internal only, but it may leak into copy).

### Gaps
- No systematic review/meta-analysis of body-weight change across the cycle was found (2014–2026); evidence is small single studies with heterogeneous phase definitions.
- No data found on cycle-related weight fluctuation specifically in people on GLP-1 RAs, or on users of hormonal contraception beyond Stein-Brüggemann 2025.

## Q4 — Accuracy of cycle-app predictions; ACOG "menstrual cycle as a vital sign"

### Takeaway
Real-world app data show cycle length and follicular-phase length vary widely between and within people; calendar/app methods based on cycle length alone cannot accurately predict ovulation (≤21% accuracy for apps in Johnson 2018). This directly supports framing Bymax Bio's phase bar and "next period" as rough calendar estimates and repeating "not a fertility tracker". ACOG CO 651 supports the concept that the cycle is a health signal worth tracking and discussing.

### Cited Findings
- **Bull JR, Rowland SP, Scherwitzl EB, Scherwitzl R, Danielsson KG, Harper J.** Real-world menstrual cycle characteristics of more than 600,000 menstrual cycles. NPJ Digit Med. 2019;2:83. doi:10.1038/s41746-019-0152-7. PMID 31482137; PMC6710244 — https://europepmc.org/article/MED/31482137 — 612,613 ovulatory cycles, 124,648 users; mean cycle 29.3 days; follicular 16.9 days (95% CI 10–30); luteal 12.4 days (7–17); cycle variation 14% higher with BMI >35 vs 18.5–25; "it is important to track physiological parameters such as basal body temperature and not just cycle length." (Authors affiliated with Natural Cycles — COI.)
- **Johnson S, Marriott L, Zinaman M.** Can apps and calendar methods predict ovulation with accuracy? Curr Med Res Opin. 2018;34(9):1587-1594. doi:10.1080/03007995.2018.1475348. PMID 29749274 — https://europepmc.org/article/MED/29749274 — 949 women; "34% of women believed they had a 28-day cycle, but only 15% did"; "Accuracy of ovulation prediction was no better than 21% by the apps"; "it is not possible for calendar/app methods that use cycle-length information alone to accurately predict the day of ovulation." (Funded by SPD/Clearblue — COI.)
- **Grieger JA, Norman RJ.** Menstrual Cycle Length and Patterns in a Global Cohort of Women Using a Mobile Phone App. J Med Internet Res. 2020;22(6):e17109. doi:10.2196/17109. PMID 32442161; PMC7381001 — https://europepmc.org/article/MED/32442161 — 1,579,819 Flo users; only 16.32% had a 28-day median cycle.
- **ACOG Committee Opinion No. 651:** Menstruation in Girls and Adolescents: Using the Menstrual Cycle as a Vital Sign. Obstet Gynecol. 2015;126(6):e143-e146. doi:10.1097/AOG.0000000000001215. PMID 26595586 — metadata verified on Europe PMC https://europepmc.org/article/MED/26595586 (no abstract). ACOG page https://www.acog.org/clinical/clinical-guidance/committee-opinion/articles/2015/12/menstruation-in-girls-and-adolescents-using-the-menstrual-cycle-as-a-vital-sign returned HTTP 403 — **full text, recommendations, normal-range table and reaffirmation status UNVERIFIED** (search snippets claim reaffirmations, unconfirmed). Note the opinion is about **adolescents**; replaces CO 349 (2006).

### Inferences
- App phase bar (fixed D13–15 "ovulatory") is exactly the "cycle-length-only calendar method" Johnson 2018 shows cannot locate ovulation; the guide must label phases as "estimated from logged dates" and never as fertile/safe days. The "~" in "Next period in ~N days" is appropriate; the guide should say the estimate improves with more logged cycles but remains an estimate (code: average of logged intervals).
- ACOG CO 651 can be cited only for the general idea "the menstrual cycle is a useful health signal to discuss with a clinician", with the caveat it addresses adolescents; avoid quoting its numeric normal ranges until verified.
- Statements to AVOID: "Bymax Bio predicts your ovulation/fertile window"; "safe days"; "use the calendar to avoid or plan pregnancy"; "a cycle outside X–Y days is abnormal" (diagnostic + unverified numbers); "28 days is normal".

### Gaps
- ACOG CO 651 text and reaffirmation date not verified (403). Could not find a 2020s ACOG/FIGO statement on consumer cycle apps.
- No published accuracy evaluation of simple average-interval period-start prediction (the Bymax method) found within budget.

## Q5 — Privacy of period-tracking data (post-Dobbs, FTC Flo, 2020–2026 studies)

### Takeaway
Period and fertility apps have a documented record of weak privacy policies and third-party sharing (Shipp & Blasco 2020; Alfawzan 2022; White 2026 audit), the FTC acted against Flo for sharing health data with Facebook/Google analytics (2021), and a US jury found Meta liable under California's wiretapping law over the Flo SDK (Aug 2025). This supports the guide's "your cycle data stays on this device" message as a design choice, but no source supports promising legal protection.

### Cited Findings
- **FTC press release, 22 June 2021:** "FTC Finalizes Order with Flo Health, a Fertility-Tracking App that Shared Sensitive Health Data with Facebook, Google" — https://www.ftc.gov/news-events/news/press-releases/2021/06/ftc-finalizes-order-flo-health-fertility-tracking-app-shared-sensitive-health-data-facebook-google — Flo shared "sensitive health data from millions of users" with marketing/analytics firms incl. Facebook and Google despite privacy promises; order requires affirmative consent before sharing, user notification, instructing third parties to destroy data, independent privacy review; vote 4-0-1.
- **Frasco v. Flo Health (N.D. Cal.)** — 1 Aug 2025 unanimous jury found Meta liable under CIPA (Penal Code §632) for capturing Flo users' reproductive data via its SDK without consent; Flo settled mid-trial; damages pending — Lawdragon, 25 Aug 2025 https://www.lawdragon.com/news-features/2025-08-25-big-tech-on-trial-jury-finds-meta-liable-for-misusing-women-health-data (legal journalism; court docket not opened).
- **Shipp L, Blasco J.** How private is your period?: A systematic analysis of menstrual app privacy policies. Proc Priv Enhancing Technol (PoPETs). 2020;2020(4):491-510. doi:10.2478/popets-2020-0083 — https://petsymposium.org/popets/2020/popets-2020-0083.php — 30 Android apps (~200 million downloads); "reproductive-related data is not covered by the privacy policies and in most cases, completely disregarded".
- **Alfawzan N, Christen M, Spitale G, Biller-Andorno N.** Privacy, Data Sharing, and Data Security Policies of Women's mHealth Apps: Scoping Review and Content Analysis. JMIR Mhealth Uhealth. 2022;10(5):e33735. doi:10.2196/33735. PMID 35522465; PMC9123546 — https://europepmc.org/article/MED/35522465 — 23 apps; 87% shared data with third parties; 61% allowed location tracking; 30% had no visible privacy policy; 13% collected data before consent.
- **White PM, Fuller N, Holmes AM, Franqueira V.** Experiential case study audit of three popular period trackers using GDPR and intimate privacy assessment criteria. Contraception. 2026;157:111235. doi:10.1016/j.contraception.2025.111235. PMID 41005602 — https://europepmc.org/article/MED/41005602 — Flo, Clue, Eve (UK 2023 pilot): lack of dynamic consent, few user-determined retention/deletion processes, UK users' data processed in the US; privacy policies required college-level reading.
- **Mohan S, Jenkins J.** Flowing data: women's views and experiences on privacy and data security when using menstrual cycle tracking apps. Oxf Open Digit Health. 2025;3:oqaf011. doi:10.1093/oodh/oqaf011. PMID 40463855; PMC12131320 — https://europepmc.org/article/MED/40463855 — 25 interviews; users want data ownership/control and clearer privacy statements.
- **Kelly BG, Habib M.** Missed period? The significance of period-tracking applications in a post-Roe America. Sex Reprod Health Matters. 2023;31(1):2238940. doi:10.1080/26410397.2023.2238940. PMID 37681963; PMC10494721 — https://europepmc.org/article/MED/37681963 — commentary (abstract not available; content not read).
- **Saini S, Saxena N.** Privacy and Security of Women's Reproductive Health Apps in a Changing Legal Landscape. arXiv:2404.05876 (2024, preprint, not peer-reviewed) — https://arxiv.org/abs/2404.05876 — "61%" of identified code vulnerabilities in OWASP top-ten categories.
- **Alfawzan N, Christen M.** The future of FemTech ethics & privacy – a global perspective. BMC Med Ethics. 2023;24:88. doi:10.1186/s12910-023-00976-z. PMID 37891591 — metadata verified only.

### Inferences
- Supported guide copy: "Cycle data is sensitive. In Bymax Bio, cycle tracking is off until you turn it on, the records stay on your device, and you can delete them all in Settings." (matches in-app strings). Optionally: "Investigations of period apps have found data shared with advertisers and analytics companies (e.g., the FTC's 2021 Flo order)."
- Statements to AVOID: "Your data is legally protected / can't be subpoenaed / is HIPAA-/LGPD-proof"; "100% private/anonymous"; "never leaves your phone" if OS backups or user-initiated sharing could move it (unverified, Q0); naming competitors pejoratively beyond documented regulatory facts; implying Bymax is "certified" by any regulator.
- Brazil: LGPD treats health data as "dado pessoal sensível" (Lei 13.709/2018, art. 5º, II) — **UNVERIFIED this session** (planalto.gov.br fetch failed: ECONNRESET); the app's privacy policy string already cites LGPD.

### Gaps
- Court docket / final damages in Frasco v. Flo Health not verified; Google/other defendant outcomes not verified.
- No peer-reviewed study found that measures actual legal/law-enforcement access to period-app data post-Dobbs (commentaries only).

## Q6 — Terminology pt-BR / en / es (aligned to app strings and labels)

### Takeaway
Use the app's own UI strings first, then regulator wording. Key regional choices: pt-BR "anticoncepcional oral (pílula)"; es (Spain/CIMA) "anticonceptivos orales", "mujeres en edad fértil", "lactancia"; "cólico" is the app's es term (Latin American usage).

### Cited Findings
| Concept | en | pt-BR | es | Source |
|---|---|---|---|---|
| Menstrual cycle | Menstrual cycle | Ciclo menstrual | Ciclo menstrual | app i18n `menstrual.calendar.title` |
| Cycle tracking (feature) | Menstrual cycle tracking | Rastreio de ciclo menstrual | (es string present; same pattern) | app i18n `settings.femaleHealth.cycleTracking.label` |
| Period start / end | Period start / Period end | Início do período / Fim do período | Inicio del período / Fin del período | app i18n |
| Menstruation | menstruation, period | menstruação | menstruación (also "regla") | general usage; app uses "período" |
| Menstrual flow | menstrual flow | fluxo menstrual | flujo menstrual | general; **not a field in the app** |
| Phases | Menstrual / Follicular / Ovulatory / Luteal | Menstrual / Folicular / Ovulatória / Lútea | Menstrual / Folicular / Ovulatoria / Lútea | app i18n `menstrual.phase.*` |
| Predicted | Predicted | Previsão | Previsión | app i18n |
| Symptoms | Cramp, Bloating, Mood changes, Tiredness, Headache, Breast tenderness | Cólica, Inchaço, Alteração de humor, Cansaço, Dor de cabeça, Sensibilidade mamária | Cólico, Hinchazón, Cambios de humor, Cansancio, Dolor de cabeza, Sensibilidad mamaria | app i18n |
| Fluid retention | fluid retention | retenção de líquidos | retención de líquidos | general |
| PMS | PMS | TPM (tensão pré-menstrual) | SPM (síndrome premenstrual) | general (app key `mood_pms`) |
| Oral contraceptive | oral (hormonal) contraceptive, "the pill" | anticoncepcional oral, pílula | anticonceptivo oral, píldora | FDA label; CIMA 4.5 "Anticonceptivos orales"; CNN Brasil bula quote "anticoncepcionais" |
| Barrier method | barrier method | método de barreira | método de barrera | FDA; bula quote; (es general) |
| Women of childbearing potential | females of reproductive potential (FDA) / women of childbearing potential (EMA) | mulheres com potencial para engravidar / em idade fértil | mujeres en edad fértil | FDA 8.3; EMA 4.6; CIMA 4.6 |
| Breastfeeding | lactation / breast-feeding | amamentação / lactação | lactancia | FDA 8.2; EMA 4.6; CIMA |
| Dose escalation | dose escalation | escalonamento / aumento de dose | escalada / aumento de dosis | FDA 2.1 |
| PCOS → PMOS | polycystic ovary syndrome → polyendocrine metabolic ovarian syndrome | síndrome dos ovários policísticos (SOP) | síndrome de ovario poliquístico (SOP) | Lancet 2026 (en); pt/es new-name translations unverified |

### Inferences
- In guide copy, say "registrar o início e o fim do período" (pt-BR) / "registrar el inicio y el fin del período" (es) to match buttons; avoid "fluxo/flujo" as something the user logs.
- "Período" in pt-BR UI means the menstrual period; in the export/progress screens "Período" also means date range — the guide should disambiguate ("menstruação" in prose).

### Gaps
- No official ANVISA bula Portuguese wording verified (only secondary quote). European-Portuguese EMA text ("contracetivos") is not appropriate for pt-BR.
- Official pt-BR/es translation of PMOS not yet confirmed.
