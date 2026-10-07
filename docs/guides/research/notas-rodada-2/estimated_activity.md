# Estimated activity (atividade estimada / actividad estimada): evidence for a consumer guide

Access date for every source: 2026-10-07, unless a different date is stated. Verification tags:
- [V-code]: read directly in the bymax-bio-mobile repo (read-only).
- [V-label]: label text opened and quoted. US labels came from the official DailyMed SPL XML (`/dailymed/services/v2/spls/{setid}.xml`). EU and Spanish texts came from the EMA PDF and from AEMPS CIMA. The Brazilian text came from the Novo Nordisk BR PDF.
- [V-fulltext] / [V-abstract]: journal record and abstract (or open-access full text) from the Europe PMC REST API, which mirrors MEDLINE. PubMed and NCBI Bookshelf returned a reCAPTCHA wall, so PubMed URLs below are canonical links built from verified PMIDs.
- [V-doc]: official regulatory PDF or web page, downloaded and its text extracted.
- [Bib-only]: bibliographic data confirmed, content not opened.
- [UNVERIFIED]: not confirmed. Do not cite as fact.

---

## Q0. What the Bymax Bio model actually computes (repo: `bymax-bio-mobile/src/features/medication-level`)

### Takeaway
The model works like this. It sums one Bateman curve per logged application, with each curve scaled by that application's logged dose. It then divides the sum by a simulated steady-state peak built from the user's own mean dose and mean interval, and caps the result at 1. So 100% means "at the peak of your own logged pattern". It is not a concentration, not a maximum effect, and not comparable between medications. Several details differ from the brief and the guide must follow the code:
- The gauge words are **High / Medium / Low** (Alta/Média/Baixa; Alta/Media/Baja), not "Peak/Trough".
- The **next trough is deliberately not shown**. Only "Next peak" is shown.

### Cited Findings
- File header: "Uses a one-compartment SC absorption model (Bateman function) to superpose contributions of all recorded applications… This is an EDUCATIONAL estimate based on population-average pharmacokinetic parameters. Individual variation, food, renal function, and other factors are not accounted for. Never present output as clinical guidance." (`services/estimatePlasmaLevel.ts`, lines 1–12) [V-code]
- The per-dose contribution is `dose·(e^(−ke·t) − e^(−ka·t))/(ka − ke)`, with `ke = ln2/halfLifeHours` and `ka = ln2/absorptionHours`. When ka ≈ ke, ka is nudged by 0.1%. (`batemanContribution`) [V-code]
- `absorptionHours` is the **SC/IM absorption half-time, not Tmax**. The peak time is derived as `ln(ka/ke)/(ka−ke)` (`timeToPeakHours`). An earlier misreading of the column as Tmax had put tirzepatide's peak at 105.8 h against a label range of 8–72 h, semaglutide's at 78.6 h against 24–72 h, and liraglutide's at 17.2 h against 8–12 h. This was fixed and is now pinned by tests. (`tests/unit/features/medication-level/catalogPharmacokinetics.test.ts`) [V-code]
- Normalization: `estimateSteadyStatePeak` simulates N doses at the user's **mean** logged dose and **mean** logged interval until convergence (10 half-lives + 5 cycles). Without an interval, the fallback is 2 × t½. It takes the peak of that simulation. The displayed level is `min(1, raw/peak)`, in the range [0, 1]. [V-code]
- The in-app methodology text (pt-BR) says: "Ele não mede nada no seu sangue e não é um resultado de exame… 100% quer dizer 'no pico do seu padrão', não concentração máxima nem efeito máximo. O percentual de dois medicamentos diferentes não é comparável entre si." (`src/shared/i18n/bundles/pt-BR.json`, key `medicationLevel.methodology.body`) [V-code]
- The same text says the model ignores "seu peso, função renal ou hepática, alimentação, local de aplicação nem rodízio". It also says: "Não indica o melhor momento para aplicar, não avalia eficácia, apetite ou segurança… Decisões sobre dose e horário são do seu médico." [V-code]
- Display gate: at least **3 applications** (`MIN_APPLICATIONS_FOR_ESTIMATE = 3`). The mean interval must also be ≥ t½/100, because logs tapped seconds apart describe no pattern. The same single predicate gates the dashboard and the PDF/CSV exports. [V-code]
- Qualification (`services/qualifyEstimate.ts`) withholds the estimate in these cases:
  - no catalog entry (a custom medication);
  - a null or zero parameter;
  - any route other than **sc/im** (oral and transdermal are excluded, e.g. orforglipron, oral estradiol, progesterone, metformin, the estradiol patch);
  - a `parameterBasis` of null (hexarelin, epithalon);
  - absorption half-time equal to half-life (degenerate). [V-code]
- `parameterBasis: 'label'` means "an approved label exists to check against". It does not mean each number came from the label. `'literature'` means there is no marketing authorisation, and the card then says: "Este composto não tem bula aprovada… A incerteza é bem maior." [V-code]
- Gauge bands (`gaugeGeometry.ts`):
  - High: > 0.7
  - Medium: 0.4–0.7
  - Low: < 0.4

  The internal keys are peak/active/trough, but the UI words are bands "because a trough reads as when the next dose is due". [V-code]
- `MedicationLevelCard.tsx`: "The next trough is not shown: a time when the level bottoms out reads as when to take the next dose, which the estimator must never suggest." `nextTroughAt` is computed in the hook but no component renders it. [V-code]
- Chart: a 14-day hourly curve from −7 d to +7 d (`useMedicationLevel.ts`), plus a ±3-day inline sparkline (`chartData.ts`). Future doses contribute nothing, so the part of the curve after "now" is a decay that assumes no new application. [V-code]
- The feature is OFF by default: `medicationLevelEnabled: storage.getBoolean(...) ?? false` (`src/features/settings/store.ts`, line 96). Settings copy: "Estimativa visual do nível de ação do medicamento. Modelo educacional." [V-code]
- Effective model Tmax, which I computed from the seeded pairs with the code's formula:

  | Catalog entry | Model Tmax | Published Tmax |
  |---|---|---|
  | Semaglutide (t½ 168 h, t_abs 12 h) | 49.2 h | label 24–72 h |
  | Tirzepatide (120 h, 10 h) | 39.1 h | 8–72 h |
  | Liraglutide (13 h, 4 h) | 9.8 h | 8–12 h |
  | Testosterone cypionate (192 h, 20 h) | 72.8 h | label median 71.7 h |
  | Nandrolone decanoate (216 h, 18 h) | 70.4 h | study 30–72 h |

  [V-code + arithmetic]
- Entries the tests list as having **no published Tmax to check against**: retatrutide, BPC-157, TB-500, CJC-1295, ipamorelin, GHK-Cu, hexarelin, somatropin, B12 (both), MIC, orforglipron, testosterone enanthate (IM; rate borrowed from cypionate), testosterone propionate, injectable vitamin D3. (`NO_PUBLISHED_TMAX`) [V-code]
- **Dulaglutide is not in the catalog** (25 seeded entries). [V-code]

### Inferences
- In the guide, describe the gauge as a relative band (High/Medium/Low). Do not call it "Active/Peak/Trough", and do not promise a "next trough" time.
- The forward part of the 14-day chart is a no-further-dose projection. The guide should say it does not show when to dose.
- Because the denominator is the user's own average pattern, a logging error (a wrong dose or a missing entry) changes both the numerator and the denominator. Accurate logging matters more than the model.
- Linear dose weighting assumes dose-proportional exposure. Labels confirm this only within the studied ranges (see Q1).

### Gaps
- I did not read UI components beyond headers and greps, so the exact on-screen layout and any copy outside the i18n keys I quoted are unconfirmed.

---

## Q1. Labelled pharmacokinetic parameters (half-life, Tmax, steady state)

### Takeaway
Current labels confirm the half-life and Tmax figures in the brief, with one correction: tirzepatide reaches steady state after **4** weeks, not 4–5. Steady state is reached after about 4–5 weeks of weekly dosing for semaglutide, 4 weeks for tirzepatide, and 2–4 weeks for dulaglutide. Labels also say exposure is similar across abdomen, thigh and upper arm. The one exception is liraglutide's thigh AUC, which was 22% lower and still judged "comparable".

### Cited Findings
- **Semaglutide SC (OZEMPIC, Novo Nordisk; DailyMed set ID adec4fd2-6858-4c99-91d4-531f5f2a2d79, SPL v20, effective 2026-06-01):**
  - "Maximum concentration of semaglutide is reached 1 to 3 days post dose."
  - "Similar exposure is achieved with subcutaneous administration of semaglutide in the abdomen, thigh, or upper arm."
  - "Steady-state exposure is achieved following 4 to 5 weeks of once-weekly administration."
  - "With an elimination half-life of approximately 1 week, semaglutide will be present in the circulation for about 5 weeks after the last dose."
  - "The exposure of semaglutide decreases with an increase in body weight."
  - "Population PK model also included maintenance dose and injection site as covariates."

  — [DailyMed Ozempic](https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=adec4fd2-6858-4c99-91d4-531f5f2a2d79) [V-label]
- **Semaglutide (WEGOVY; set ID ee06186f-2aa3-4990-a760-757579d8f77b, v19, effective 2026-06-18):** Tmax is 1–3 days for the injection. Half-life is ~1 week, and semaglutide is "present in the circulation for about 5 to 7 weeks after the last injectable dose of 2.4 mg or 7.2 mg". The label now also covers tablets (Tmax 1 h, oral bioavailability ~1–2%). It reports higher variability for the tablet: 90% of patients had average concentrations of 27–186 nmol/L on 25 mg oral, versus 51–110 nmol/L on 2.4 mg injection. — [DailyMed Wegovy](https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=ee06186f-2aa3-4990-a760-757579d8f77b) [V-label]
- **Tirzepatide (MOUNJARO, Eli Lilly; set ID d2d7da5d-ad07-4228-955f-cf7e355c8cc0, v40, effective 2026-08-27):**
  - "Steady-state plasma tirzepatide concentrations were achieved following 4 weeks of once weekly administration. Tirzepatide exposure increases in a dose-proportional manner."
  - "the time to maximum plasma concentration of tirzepatide ranges from 8 to 72 hours."
  - "Similar exposure was achieved with subcutaneous administration of tirzepatide in the abdomen, thigh, or upper arm."
  - "elimination half-life of approximately 5 days."
  - "The intrinsic factors of age, gender, race, ethnicity, or body weight do not have a clinically relevant effect on the PK of tirzepatide."

  — [DailyMed Mounjaro](https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=d2d7da5d-ad07-4228-955f-cf7e355c8cc0) [V-label]
- **Tirzepatide (ZEPBOUND; set ID 487cd7e7-434c-4925-99fa-aa80b1cc776b, v40, effective 2026-08-28):** "The elimination half-life is approximately 5-6 days in patients with overweight or obesity, and in patients with OSA and obesity." — [DailyMed Zepbound](https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=487cd7e7-434c-4925-99fa-aa80b1cc776b) [V-label]
- **Liraglutide (VICTOZA; set ID 5a9ef4ea-c76a-4d34-a604-27c5b505f5a4, v31, effective 2025-10-14):**
  - "maximum concentrations of liraglutide are achieved at 8 to 12 hours post dosing."
  - "AUC0-∞ from thigh was 22% lower than that from abdomen. However, liraglutide exposures were considered comparable among these three subcutaneous injection sites."
  - "elimination half-life of approximately 13 hours."

  — [DailyMed Victoza](https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=5a9ef4ea-c76a-4d34-a604-27c5b505f5a4) [V-label]
- **Dulaglutide (TRULICITY; set ID 463050bd-2b1c-40f5-b3c3-0a04bb433309, v62, effective 2026-06-16):** This entry is not in the Bymax catalog.
  - "time to maximum plasma concentration of dulaglutide at steady state ranges from 24 to 72 hours, with a median of 48 hours."
  - "accumulation ratio was approximately 1.56."
  - "Steady-state plasma dulaglutide concentrations were achieved between 2 and 4 weeks."
  - Injection site "had no statistically significant effect on the exposure."
  - "elimination half-life of dulaglutide was approximately 5 days."
  - The popPK has central (3.09 L) and peripheral (5.98 L) volumes, so it is a two-compartment model.

  — [DailyMed Trulicity](https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=463050bd-2b1c-40f5-b3c3-0a04bb433309) [V-label]
- **Testosterone cypionate IM (AZMIRO; set ID 235b5625-570d-3fba-e063-6394a90aa2d1, v3, effective 2025-07-25):** For a single 200 mg IM dose in 26 hypogonadal men, "T max (hr) 71.7 (24.0, 191.0)", reported as median (min, max). "The half-life of AZMIRO when injected intramuscularly is approximately eight days." The label states its intervals as "two to four weeks". — [DailyMed Azmiro](https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=235b5625-570d-3fba-e063-6394a90aa2d1) [V-label]
- **Depo-Testosterone (Pfizer; set ID cfbb53d4-b868-4a28-8436-f9112eb01c39, v26, effective 2026-08-21):** "The half-life of testosterone cypionate when injected intramuscularly is approximately eight days." It adds that "the free testosterone concentration will determine its half-life" (via SHBG binding). — [DailyMed Depo-Testosterone](https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=cfbb53d4-b868-4a28-8436-f9112eb01c39) [V-label]
- **Testosterone enanthate SC (XYOSTED; set ID 8a3d204c-be26-49e0-8599-0ac12a272e81, v16, effective 2025-07-01):** This is an SC autoinjector. The catalog's enanthate entry is IM, so it is not the same product. Peak was at "a median of 11.9 hours post-dose (range: 5.8-168.7 hours)", and "Steady state serum testosterone concentration was achieved by Week 6". The dose "was adjusted based upon total testosterone trough concentrations obtained following 6 weeks", which is a **measured** blood level. — [DailyMed Xyosted](https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=8a3d204c-be26-49e0-8599-0ac12a272e81) [V-label]
- **Nandrolone decanoate (study, not a label):** Bagchus WM, Smeets JM, Verheul HA, et al. Pharmacokinetic evaluation of three different intramuscular doses of nandrolone decanoate: analysis of serum and urine samples in healthy men. *J Clin Endocrinol Metab.* 2005;90(5):2624-2630. doi:10.1210/jc.2004-1526. PMID 15713722. Results: "peak serum concentration was reached after 30 h (50 and 100 mg) and 72 h (150 mg), whereas the terminal half-life was 7-12 d." — [PubMed 15713722](https://pubmed.ncbi.nlm.nih.gov/15713722/) [V-abstract]. This study is from 2005, outside 2014–2026, and is kept only because the app's code cites it.
- **EU SmPC, semaglutide (Ozempic EPAR product information, EMA):** "Maximum concentration was reached 1 to 3 days post dose. Steady state exposure was achieved following 4–5 weeks of once weekly administration." "The injection site can be changed without dose adjustment." — [EMA Ozempic PI](https://www.ema.europa.eu/en/documents/product-information/ozempic-epar-product-information_en.pdf) [V-label]

### Inferences
- The brief's "steady state after 4–5 weeks" is accurate for semaglutide. Tirzepatide is 4 weeks and dulaglutide 2–4 weeks. In general terms: about 4–5 half-lives. With repeated dosing, the fraction of steady state reached after n half-lives is 1 − 0.5ⁿ, which gives ~94% at 4 and ~97% at 5 (arithmetic, not a citation).
- The app's peaks for semaglutide, tirzepatide, liraglutide, cypionate and nandrolone fall inside the published ranges. The guide can say "the peak time is checked against the label where one exists". It must not extend this claim to unlabelled peptides.
- The guide can use the Xyosted label as a contrast: when a dose really is individualized, labels rely on a **measured** trough. The app has no measurement.

### Gaps
- I did not open the EMA SmPCs for Mounjaro, Victoza or Trulicity (CIMA Spanish Mounjaro was opened; see Q6).
- I found no label Tmax for IM testosterone enanthate, testosterone propionate, or the unapproved peptides. This matches the app's own `NO_PUBLISHED_TMAX` list.

---

## Q2. Population PK: variability between individuals ("an estimate, not your level")

### Takeaway
The sponsors' own population-PK models show that real exposure varies between people. Body weight is the dominant covariate for semaglutide, and body weight, through allometry, drives tirzepatide exposure. Injection site had no clinically relevant effect in either. A model run on population-mean parameters therefore describes a typical person, not the user. The semaglutide popPK model is the same structure as Bymax's (one-compartment, first-order absorption and elimination). The tirzepatide model is two-compartment, so the app's model is a simplification for tirzepatide.

### Cited Findings
- **Carlsson Petri KC, Ingwersen SH, Flint A, Zacho J, Overgaard RV.** Semaglutide s.c. once-weekly in type 2 diabetes: a population pharmacokinetic analysis. *Diabetes Ther.* 2018;9(4):1533-1547. doi:10.1007/s13300-018-0458-5. PMID 29907893. PMCID PMC6064581. [V-fulltext]
  - Design: 1,612 patients from five SUSTAIN trials, with up to 7 PK samples each.
  - Structure: "The population pharmacokinetic model was a one-compartment model with first-order absorption and elimination."
  - Covariates: "only body weight had a relevant effect on the exposure… compared with the reference subject of 85 kg, a subject weighing 55 kg had on average a 40% increased semaglutide exposure and a 127 kg subject had a 27% lower semaglutide exposure."
  - Injection site: "No clinically relevant effects on the exposure were seen for… injection site used."
  - Model terms: between-subject variability was estimated for CL/F and V/F. Day-to-day variability was "~10%".

  — [PMC6064581](https://europepmc.org/article/PMC/PMC6064581); [PubMed](https://pubmed.ncbi.nlm.nih.gov/29907893/)
- The "Overgaard 2019 Clin Pharmacokinet" in the brief does not appear to exist as an SC semaglutide popPK paper. The Overgaard-led *Clin Pharmacokinet* paper is about **oral** semaglutide: Overgaard RV, Navarria A, Ingwersen SH, Bækdal TA, Kildemoes RJ. Clinical pharmacokinetics of oral semaglutide: analyses of data from clinical pharmacology trials. *Clin Pharmacokinet.* 2021;60(10):1335-1348. doi:10.1007/s40262-021-01025-x. PMID 33969456. [Bib-only] Use Carlsson Petri 2018, with Overgaard as senior author, for SC semaglutide.
- **Schneck K, Urva S.** Population pharmacokinetics of the GIP/GLP receptor agonist tirzepatide. *CPT Pharmacometrics Syst Pharmacol.* 2024;13(3):494-503. doi:10.1002/psp4.13099. PMID 38356317. PMCID PMC10962491. [V-fulltext]
  - Data: 19 pooled studies.
  - Structure: "a two‐compartment model with first order absorption and elimination", with "semimechanistic allometry" for body size.
  - Body weight: "Tirzepatide exposure changed by ~1.1% per kg over a body weight range of 70–120 kg"; "Differences in tirzepatide exposure between populations grouped by intrinsic factor were generally within 25% of the reference and were primarily associated with the body weight range."
  - Feedback loop: the paper notes a theoretical "feedback loop", because tirzepatide PK depends on body weight while treatment reduces body weight.

  — [PMC10962491](https://europepmc.org/article/PMC/PMC10962491); [PubMed](https://pubmed.ncbi.nlm.nih.gov/38356317/)
- Ozempic label: "Population PK model also included maintenance dose and injection site as covariates", with body-weight test categories of 55 and 127 kg (5th/95th percentiles). — [DailyMed Ozempic](https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=adec4fd2-6858-4c99-91d4-531f5f2a2d79) [V-label]
- Ozempic, Brazilian professional label: "O peso corporal maior resulta em menor exposição; uma diferença de 20% no peso corporal entre os indivíduos resulta em um valor aproximado de 16% de diferença na exposição." (Ozempic 1 mg – Bula Profissional, "EU-PI 20251203 + US-PI 03022025, v. 03") — [Novo Nordisk BR](https://www.novonordisk.com.br/content/dam/nncorp/br/pt/pdfs/bulas/hcp/Ozempic_3mL_1mg_Bula_Profissional.pdf) [V-label]
- Taylor ZL, Poweleit EA, Paice K, et al. Tutorial on model selection and validation of model input into precision dosing software for model-informed precision dosing. *CPT Pharmacometrics Syst Pharmacol.* 2023;12(12):1827-1845. doi:10.1002/psp4.13056. PMID 37771190. The methodology "utilizes population pharmacokinetic models, **measured drug concentrations from individual patients**, pharmacodynamic biomarkers, and Bayesian estimation to estimate pharmacokinetic parameters… the accuracy of the output… is highly dependent on the population pharmacokinetic model selected." — [PubMed 37771190](https://pubmed.ncbi.nlm.nih.gov/37771190/) [V-abstract]

### Inferences
- Both sponsors concluded that no dose adjustment is needed by body weight (Carlsson Petri; Schneck; Mounjaro label). The guide must not turn the variability finding into "your dose should change with your weight". The safe point is narrower: the curve uses averages, and your real exposure can sit noticeably above or below them.
- Semaglutide matches the app's model structure exactly, which is a fair and honest point for the guide. Tirzepatide is two-compartment, so for tirzepatide the shape is an approximation.

### Gaps
- I did not extract numeric between-subject variability (CV%) on absorption (ka) for either drug. The tables in the full text were not parsed.

---

## Q3. Bateman function / one-compartment model and the limits of models without measured concentrations

### Takeaway
The Bateman function is the textbook concentration–time curve for a one-compartment model with first-order absorption and first-order elimination. Its known edge case is equal absorption and elimination rates, which the app explicitly withholds. Turning model output into an individual's level or dose requires measured concentrations, through therapeutic drug monitoring or Bayesian MIPD. Bymax has none.

### Cited Findings
- Garrett ER. The Bateman function revisited: a critical reevaluation of the quantitative expressions to characterize concentrations in the one compartment body model as a function of time with first-order invasion and first-order elimination. *J Pharmacokinet Biopharm.* 1994;22(2):103-128. doi:10.1007/BF02353538. PMID 7815308. [V-abstract; classic, pre-2014]
  - "The Bateman function, A"(e^-ke·t − e^-ka·t), quantifies the time course of a first-order invasion… to, and a first-order elimination… from, a one-compartment body model."
  - "The Bateman function and 'feathering' fail when the rate constants are equal."
  - "'Flip-flop'… occurs when ke > 3ka."

  — [PubMed 7815308](https://pubmed.ncbi.nlm.nih.gov/7815308/)
- Rowland M, Tozer TN (with Derendorf H, Schmidt S, per retailer listings). *Rowland and Tozer's Clinical Pharmacokinetics and Pharmacodynamics: Concepts and Applications.* 5th ed. Wolters Kluwer; 2020 (retailer listings say 2019/2020). ISBN 9781496385048. [Bib-only: confirmed via retailer/library listings, e.g. [PWN](https://ksiegarnia.pwn.pl/Rowland-and-Tozer-s-Clinical-Pharmacokinetics-and-Pharmacodynamics-Concepts-and-Applications-Fifth-edition,917923926,p.html); chapter and page not verified]
- Hallare J, Gerriets V. Elimination half-life of drugs. In: *StatPearls*. StatPearls Publishing; 2025 (updated 2025-05-03). PMID 32119385 (Bookshelf NBK554498). Abstract: "Most clinically relevant drugs follow first-order pharmacokinetics…" and half-life is "essential for determining excretion rates and steady-state concentrations". [V-abstract via Europe PMC] The sentence "steady state after approximately 4 to 5 half-lives" appeared only in a search snippet. NCBI Bookshelf blocked access, so that sentence is [UNVERIFIED]. — [NBK554498](https://www.ncbi.nlm.nih.gov/books/NBK554498/)
- Darwich AS, Ogungbenro K, Vinks AA, et al. Why has model-informed precision dosing not yet become common clinical reality? Lessons from the past and a roadmap for the future. *Clin Pharmacol Ther.* 2017;101(5):646-656. doi:10.1002/cpt.659. PMID 28182269. The paper notes "relatively little published evidence of large-scale utility and impact of MIPD". — [PubMed 28182269](https://pubmed.ncbi.nlm.nih.gov/28182269/) [V-abstract]
- Alghamdi WA. Clinical use of Bayesian model-informed precision dosing in routine practice: a focused systematic review. *J Clin Med.* 2026;15(10):3838. doi:10.3390/jcm15103838. PMID 42194799. "MIPD was mainly applied with therapeutic drug monitoring, reflecting predominant a posteriori use in routine care." Of 15 studies, 11 were on vancomycin. — [PubMed 42194799](https://pubmed.ncbi.nlm.nih.gov/42194799/) [V-abstract]
- Taylor 2023 (see Q2): individual parameter estimates need measured concentrations. [V-abstract]
- The app's guard for equal rates (`degenerate_parameters`, `timeToPeakHours` returns null) mirrors Garrett's failure case. [V-code]

### Inferences
- Wording the guide can use: "a textbook curve (the Bateman function) fed with average parameters". It is not "your concentration", because nothing individual is measured. Clinical tools that individualize doses use blood levels plus a model, and even they are mostly used for narrow-therapeutic-index drugs such as vancomycin.
- Flip-flop is not an issue for the GLP-1 entries: absorption half-times of 4–12 h are much shorter than elimination half-lives of 13–168 h. The guide does not need to mention it.

### Gaps
- No open educational textbook chapter (LibreTexts and similar) was opened. The Rowland & Tozer content was not inspected.

---

## Q4. Exposure–response: "activity ≠ effect"

### Takeaway
Labels and the trials behind them show that GLP-1 effects do not track plasma level moment by moment. Gastric-emptying delay fades with continued dosing (tachyphylaxis or tolerance). HbA1c response saturates (an Emax curve). GI side effects rise with exposure, but tolerance develops. At the population level, higher average exposure does associate with more weight loss and HbA1c reduction. The guide should say "not one-to-one", not "unrelated".

### Cited Findings
- Nauck MA, Kemmeries G, Holst JJ, Meier JJ. Rapid tachyphylaxis of the glucagon-like peptide 1-induced deceleration of gastric emptying in humans. *Diabetes.* 2011;60(5):1561-1565. doi:10.2337/db10-0474. PMID 21430088. PMCID PMC3292331. [V-fulltext; pre-2014 classic]
  - "GLP-1 decelerated gastric emptying significantly more after the first meal compared with the second meal (P = 0.01)."
  - "The GLP-1-induced delay in gastric emptying is subject to rapid tachyphylaxis… postprandial glucose control by GLP-1 is attenuated after its chronic administration."
  - Design: an IV infusion of native GLP-1 in 9 healthy volunteers.

  — [PMC3292331](https://europepmc.org/article/PMC/PMC3292331)
- Mounjaro label: "The impact of tirzepatide on gastric emptying was greatest after a single dose of 5 mg and diminished after subsequent doses." — [DailyMed Mounjaro](https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=d2d7da5d-ad07-4228-955f-cf7e355c8cc0) [V-label]
- Mounjaro, Spanish SmPC (CIMA): after a single 5 mg dose, paracetamol Cmax fell 50% and tmax was delayed 1 h. "Tras cuatro dosis semanales consecutivas de tirzepatida (5/5/8/10 mg), no se observó ningún efecto sobre la C max y la t max de paracetamol." — [CIMA Mounjaro 10 mg FT](https://cima.aemps.es/cima/dochtml/ft/1221685011/FT_1221685011.html) [V-label]
- Ozempic EU SmPC: "No clinically relevant effect on the rate of gastric emptying was observed with semaglutide 2.4 mg, following 20 weeks of administration of semaglutide, probably due to a tolerance effect." — [EMA Ozempic PI](https://www.ema.europa.eu/en/documents/product-information/ozempic-epar-product-information_en.pdf) [V-label]. The Spanish wording is "probablemente debido a un efecto de tolerancia" — [CIMA Ozempic 1 mg FT](https://cima.aemps.es/cima/dochtml/ft/1171251005/FT_1171251005.html) [V-label]
- Friedrichsen M, Breitschaft A, Tadayon S, Wizert A, Skovgaard D. The effect of semaglutide 2.4 mg once weekly on energy intake, appetite, control of eating, and gastric emptying in adults with obesity. *Diabetes Obes Metab.* 2021;23(3):754-762. doi:10.1111/dom.14280. PMID 33269530. Ad libitum energy intake was 35% lower, yet "There was no evidence of delayed gastric emptying at week 20, assessed indirectly via paracetamol absorption." — [PubMed 33269530](https://pubmed.ncbi.nlm.nih.gov/33269530/) [V-abstract]
- Jalleh RJ, Plummer MP, Marathe CS, et al. (incl. Nauck MA). Clinical consequences of delayed gastric emptying with GLP-1 receptor agonists and tirzepatide. *J Clin Endocrinol Metab.* 2024;110(1):1-15. doi:10.1210/clinem/dgae719. PMID 39418085. PMCID PMC11651700. The review lists "tachyphylaxis observed with prolonged treatment" and "the capacity of GLP-1 receptor agonism to slow gastric emptying even at physiological GLP-1 concentrations". — [PubMed 39418085](https://pubmed.ncbi.nlm.nih.gov/39418085/) [V-abstract]
- Petri KCC, Ingwersen SH, Flint A, Zacho J, Overgaard RV. Exposure-response analysis for evaluation of semaglutide dose levels in type 2 diabetes. *Diabetes Obes Metab.* 2018;20(9):2238-2245. doi:10.1111/dom.13358. PMID 29748996. PMCID PMC6099226. [V-fulltext]
  - Design: 1,552 adults.
  - HbA1c was modelled with an **Emax** model (a saturating relation to Cavg).
  - For body weight, "an E max model was estimated… but the EC50 was estimated to be a very high value", which means a roughly linear relation within the studied range.
  - GI adverse events "increased with increasing exposure, but was counteracted by tolerance development."

  — [PMC6099226](https://europepmc.org/article/PMC/PMC6099226)
- Strathe A, Horn DB, Larsen MS, et al. A model-based approach to predict individual weight loss with semaglutide in people with overweight or obesity. *Diabetes Obes Metab.* 2023;25(11):3171-3180. doi:10.1111/dom.15211. PMID 37424165. "exposure levels over time consistently explained the weight-loss trajectories". This is a **counterpoint**: exposure matters over weeks, at the population level, inside a sponsor model that uses measured PK. — [PubMed 37424165](https://pubmed.ncbi.nlm.nih.gov/37424165/) [V-abstract]

### Inferences
- Safe claim for the guide: "A higher point on the curve does not mean you will feel more effect, more appetite suppression or more nausea that day. Some effects, such as slowed stomach emptying, fade over weeks even at steady state."
- Avoid: "the curve has nothing to do with how the drug works". Exposure–response exists over weeks and across populations (Petri 2018; Strathe 2023).

### Gaps
- I found no labelled or peer-reviewed exposure–response data for the unapproved peptides in the catalog (BPC-157, TB-500, CJC-1295 and others).

---

## Q5. Regulatory framing (why the feature is informative, not a dosing tool)

### Takeaway
Across Brazil, the US and the EU, the trigger for medical-device status is software whose intended use is to **calculate a dose or give patient-specific treatment recommendations**. Logging and medication tracking or reminders sit outside regulation or under enforcement discretion. EU and Brazilian rules judge intended purpose partly from the manufacturer's labels and promotional materials. The guide is therefore part of the evidence of intended use, and its wording matters.

### Cited Findings
- **ANVISA, "Perguntas & Respostas – RDC nº 657, de 24 de março de 2022" (GGTPS/GQUIP, Brasília, 2022-09-01, v1; PDF metadata 2022-10-19):**
  - **Q66**: "Softwares com indicação de uso para cálculos de dose constituem Softwares como Dispositivo Médico, SaMD, e devem ser regularizados… antes de disponibilizados ao público. A classificação de risco depende do uso e dos riscos envolvidos." (p. 27)
  - **Q68**: dose-blocking software is SaMD. (p. 28)
  - **Q25**: an app "indicado para auxiliar a realização de cálculo de dose reproduzindo as orientações que constam na bula do remédio" is class I under rule 12 of RDC 185/2001, by notification under RDC 40/2015. (pp. 13–14)
  - **Q16**: an app for "lembretes… incluindo agenda de medicação… para acompanhamento e histórico" falls outside RDC 185/2001 and RDC 657/2022. (pp. 11–12)
  - **Q7**: a contraceptive-pill reminder/diary app is not "bem-estar" but is also not a regularizable device. (pp. 8–9)
  - **Q11**: software that only records pain "para constituir um prontuário para avaliação futura por um profissional de saúde, não é considerado SaMD", while software that assesses it is. (p. 10)
  - **Q34**: "uma calculadora de Bólus é SaMD, pois envolve funções fisiológicas."

  — [ANVISA Q&A PDF](https://www.gov.br/anvisa/pt-br/assuntos/noticias-anvisa/2022/software-como-dispositivo-medico-perguntas-e-respostas/perguntas-respostas-rdc-657-de-2022-v1-01-09-2022.pdf/@@download/file) [V-doc]
- The Q&A cites rules of **RDC 185/2001**. Per law-firm summaries, that resolution was fully revoked by **RDC 751/2022**, in force from 2023-03-01. — [Mattos Filho](https://www.mattosfilho.com.br/unico/regras-regularizacao-dispositivos-medicos/) [secondary; RDC 751 text not opened]
- **FDA, "Policy for Device Software Functions and Mobile Medical Applications"**, issued 2022-09-28 (current PDF carries a 2026 QMSR cover note).
  - The examples FDA regulates include "software functions that use patient-specific parameters and calculate dosage or create a dosage plan for radiation therapy" (PDF p. 17 / doc p. 13). This applies to functions that "provide patient-specific diagnosis or treatment recommendations to patients, caregivers, or other users who are not health care professionals".
  - Enforcement discretion covers apps that "Help patients… self-manage their disease or conditions without providing specific treatment or treatment suggestions" and "Software functions that keep track of medications and provide user-configured reminders for improved medication adherence" (PDF p. 29 / doc p. 25).

  — [FDA guidance page](https://www.fda.gov/regulatory-information/search-fda-guidance-documents/policy-device-software-functions-and-mobile-medical-applications); [PDF](https://www.fda.gov/media/80958/download) [V-doc]
- **FDA, "Clinical Decision Support Software"**: the guidance was revised and issued 2026-01-06, re-issued 2026-01-29 (docket FDA-2017-D-6569), and presented as final in a 2026-03-11 town hall. It replaced the 2022 version cited in the brief. The non-device CDS criteria concern HCP-facing software. The page states that "FDA's existing digital health policies continue to apply to software functions that meet the definition of a device, including those that are intended for use by patients or caregivers." — [FDA CDS page](https://www.fda.gov/regulatory-information/search-fda-guidance-documents/clinical-decision-support-software); [town-hall transcript](https://www.fda.gov/media/191560/download) [V-doc]
- **MDCG 2019-11 rev.1** (Oct 2019, rev. June 2025), endorsed by the MDCG, not legally binding:
  - Intended purpose is "the use for which a device is intended according to the data supplied by the manufacturer on the label, in the instructions for use or in **promotional or sales materials or statements**" (PDF p. 5).
  - "software which is intended to process, analyse, interpret, **calculate**, create or modify medical information may be qualified as a MDSW if the creation or modification of that information is governed by a medical intended purpose" (p. 9).
  - **Rule 11**: "Software intended to provide information which is used to take decisions with diagnosis or therapeutic purposes is classified as class IIa…" rising to IIb or III by severity (p. 18).
  - Examples of medical device software: "MDSW app that calculates anticoagulant dosage…" (p. 22), "Drug planning systems… calculate the drug dosage… qualified as medical devices" (p. 26), and "MDSW that analyse patient-specific data to suggest dosage adjustments" (p. 27).

  — [MDCG 2019-11 rev.1 PDF](https://health.ec.europa.eu/document/download/b45335c5-1679-4c71-a91c-fc7a4d37f12b_en?filename=mdcg_2019_11_en.pdf) [V-doc]
- **Apple App Review Guidelines**:
  - **1.4.2**: "Drug dosage calculators must come from the drug manufacturer, a hospital, university, health insurance company, pharmacy or other approved entity, or receive approval by the FDA or one of its international counterparts."
  - **1.4.1**: "Apps must clearly disclose data and methodology to support accuracy claims relating to health measurements… Apps should remind users to check with a doctor."

  — [Apple guidelines](https://developer.apple.com/app-store/review/guidelines/) [V-doc; no "last updated" date shown]
- Internal record: on **2026-10-01** App Review rejected Bymax Bio 1.0 (14) under 1.4.2 because the app "calcula dosagens médicas". The only screenshot showed the **reconstitution calculator**, not the estimated-activity feature. The calculator was then removed from the app. (`bymax-bio-mobile/docs/operations/store-evidence/calculator-release-decision.md` §8) [V-code/doc]. Correction to the brief: the rejection concerned the calculator. The estimated activity feature was not the cited reason.

### Inferences
- The guide should frame the feature as a visual summary of the user's own log, using published averages, for education. It should say plainly that it does **not** calculate, recommend or adjust doses or timing. This matches the categories that stay outside device status (ANVISA Q16/Q11; FDA's tracking examples) and stays clear of Q66 and of FDA's and MDCG's dose-calculation examples.
- Because EU and Brazilian qualification depends on promotional statements, the guide itself could reclassify the feature if it implied therapeutic use. Phrases such as "optimize your dose timing" or "know when your level drops so you can re-dose" are risky. This is my inference from MDCG's intended-purpose definition and is not legal advice.
- No regulator has assessed Bymax Bio. The guide must not claim the feature is "exempt", "compliant" or "not a medical device" as a regulatory finding.

### Gaps
- I did not open the RDC 657/2022 or RDC 751/2022 texts in DOU/in.gov.br. I found no newer version of the ANVISA Q&A than v1 (2022-09-01), but did not search exhaustively.
- I did not open FDA's 2026 General Wellness guidance, if it was updated.

---

## Q6. Terminology (pt-BR / en / es), verified in official texts

### Takeaway
Use the regulator-label vocabulary for the pharmacokinetic concepts and the app's own UI strings for the feature names. One mismatch to note: labels use "concentração máxima / concentración máxima" rather than "pico", and the gauge does not use "vale/trough" at all.

### Cited Findings

| Concept | pt-BR | en | es | Source |
|---|---|---|---|---|
| Feature name | Atividade estimada | Estimated activity | Actividad estimada | app i18n `medicationLevel.card.title` [V-code] |
| Relative estimate, not a measurement | "Estimativa relativa. Não é uma medição." | "A relative estimate. Not a measurement." | "Estimación relativa. No es una medición." | i18n `medicationLevel.methodology.hint` [V-code] |
| Gauge bands | Alta / Média / Baixa | High / Medium / Low | Alta / Media / Baja | i18n `medicationLevel.gauge.*` [V-code] |
| Next peak | "Próximo pico" | "Next peak" | "Próximo pico" | i18n `medicationLevel.card.nextPeak` [V-code] |
| Half-life | meia-vida (de eliminação) | (elimination) half-life | semivida (de eliminación) | [Novo BR bula](https://www.novonordisk.com.br/content/dam/nncorp/br/pt/pdfs/bulas/hcp/Ozempic_3mL_1mg_Bula_Profissional.pdf); [DailyMed Ozempic](https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=adec4fd2-6858-4c99-91d4-531f5f2a2d79); [CIMA Mounjaro](https://cima.aemps.es/cima/dochtml/ft/1221685011/FT_1221685011.html) [V-label] |
| Steady state | estado de equilíbrio ("exposição no estado de equilíbrio") | steady state | estado estacionario | same sources [V-label] |
| Maximum concentration (peak) | concentração máxima | maximum concentration (Cmax), time to maximum concentration (Tmax) | concentración (plasmática) máxima | same sources [V-label] |
| Pharmacokinetics | farmacocinética ("Dados farmacocinéticos") | pharmacokinetics | farmacocinética ("Propiedades farmacocinéticas") | same sources [V-label] |
| Gastric emptying / tolerance | esvaziamento gástrico | gastric emptying; tolerance effect | vaciamiento gástrico; efecto de tolerancia | Novo BR bula; EMA; CIMA Ozempic [V-label] |
| Injection site | local de injeção/aplicação | injection site | lugar de inyección | CIMA Ozempic; DailyMed [V-label] |
| Estimate | estimativa | estimate | estimación | app i18n [V-code] |

### Inferences
- When the guide explains the chart, write "pico (concentração máxima)" or "peak (maximum concentration)" once, then use "pico/peak" on its own. Avoid "vale/trough" as a UI term, because the app hides it on purpose.

### Gaps
- "Vale"/"valle" as the pt-BR/es translation of a trough concentration was not found in the labels I opened. It is [UNVERIFIED] as label vocabulary, though it is common in pt-BR pharmacology.

---

## Q7. Honest assessment, source-to-statement map, and statements to avoid

### Takeaway
There is enough verified material for a **short standalone explainer** (about 800–1,200 words). Its subject is "how to read the estimated-activity screen, what it is, and what it is not". The guide should be anchored on the app's own methodology text, the labelled Tmax and half-life values, the popPK variability findings and the regulatory boundary. The GLP-1-specific science (tolerance, exposure–response) is thin outside semaglutide and tirzepatide, and the catalog spans peptides with no labels. So the GLP-1 guide should carry a 2–3 paragraph section that links to the standalone page rather than duplicating it. A standalone page also serves testosterone/IM users, who would not read a GLP-1 guide.

### Cited Findings (statement → source)
- "The curve is a textbook one-compartment model (Bateman function) using average half-life and absorption, and it is the same model structure Novo Nordisk used for semaglutide's population PK." → Garrett 1994; Carlsson Petri 2018; app code [V]
- "For tirzepatide, published models use two compartments, so the shape is a simplification." → Schneck & Urva 2024 [V]
- "Semaglutide peaks 1–3 days after the dose and has a ~1-week half-life. Tirzepatide peaks 8–72 h after the dose and has a ~5-day half-life. Liraglutide peaks 8–12 h after the dose and has a ~13-h half-life." → DailyMed labels [V]
- "With weekly dosing, the level builds up over about 4–5 weeks (semaglutide) or 4 weeks (tirzepatide)." → Ozempic/Mounjaro labels, EMA, ANVISA-era BR bula [V]
- "Your real exposure can differ from the average. With semaglutide, a 55 kg person averaged ~40% more exposure than an 85 kg reference, and a 127 kg person ~27% less." → Carlsson Petri 2018 [V]
- "Injection site (abdomen/thigh/arm) does not meaningfully change exposure for semaglutide, tirzepatide or dulaglutide." → labels; Carlsson Petri 2018 [V]
- "100% means the peak of your own logged pattern, not a blood level and not maximum effect. Percentages are not comparable across medications." → app methodology text [V-code]
- "A higher point does not mean more effect that day. Gastric-emptying slowing fades with continued use." → Nauck 2011; Mounjaro label; EMA Ozempic SmPC; Friedrichsen 2021 [V]
- "Tools that individualize doses use measured blood levels. This feature measures nothing." → Taylor 2023; Alghamdi 2026; Xyosted label (trough-based titration) [V]
- "Software that calculates doses is regulated as a medical device. Bymax Bio does not calculate or suggest doses or timing." → ANVISA Q66; FDA MMA guidance; MDCG 2019-11 rev.1; Apple 1.4.2 [V]
- "Off by default, needs ≥3 logged applications, and only shown for injectable (SC/IM) medications with a recorded parameter source." → app code [V-code]

### Statements to AVOID (with reason)
- "Your blood level", "your concentration", "how much drug is in your body", "nível sanguíneo/plasmático", "mg in your system". Nothing is measured. The app copy says "Ele não mede nada no seu sangue" [V-code], and labels individualize only with measured levels (Xyosted).
- "Measure", "monitor your levels", "track your concentration". These imply a measurement (Apple 1.4.1; methodology hint "Não é uma medição").
- "Use the curve to decide when to take your next dose", "re-dose when it gets low", "optimize timing", "avoid troughs", "adjust your dose". These are the dose/timing advice that ANVISA Q66, the FDA MMA guidance and MDCG treat as device functions. The app hides the trough for this reason.
- "Next trough" or "Peak/Trough gauge". These are not in the UI, which shows bands High/Medium/Low.
- "Higher % = stronger effect / more appetite suppression / more side effects". This contradicts tolerance and Emax findings (Nauck 2011; Petri 2018; labels).
- "The curve is unrelated to how the drug works". This is an overstatement in the other direction (Petri 2018; Strathe 2023).
- "Accurate for you", "personalized", "clinically validated", "based on your weight/kidneys". There are no individual covariates and no validation.
- "Compare your semaglutide % with your testosterone %". Normalization is per medication and per pattern.
- "Parameters come from the label" for every compound. `parameterBasis: 'label'` records only that a label exists. Several entries (retatrutide, BPC-157, TB-500 and others) have no published Tmax.
- "Approved by ANVISA/FDA", "exempt from regulation", "not a medical device". No regulator has assessed the feature.
- "Apple rejected the estimated-activity feature". The 2026-10-01 rejection cited the reconstitution calculator (internal record).
- "Semaglutide stays in the body 5 weeks so you're covered if you skip". This is dosing advice. Labels give missed-dose rules that the guide should leave to the label and the clinician.

### Inferences
- A safe framing line, in plain language: "Atividade estimada é um desenho, não um exame." ("Estimated activity is a drawing, not a lab test.")

### Gaps
- Unopened and unconfirmed:
  - the Rowland & Tozer content;
  - the StatPearls "4–5 half-lives" sentence;
  - the RDC 657 and 751 primary texts;
  - "vale/valle" in labels;
  - numeric between-subject variability on absorption;
  - any exposure–response data for unapproved peptides.
- The brief cited "Overgaard 2019 Clin Pharmacokinet" for SC semaglutide popPK. I could not match that reference. The SC popPK paper is Carlsson Petri 2018 (*Diabetes Ther*); Overgaard's *Clin Pharmacokinet* paper is from 2021 and covers oral semaglutide.
- The brief cited "Schneck 2023/2024". It is Schneck & Urva 2024, *CPT Pharmacometrics Syst Pharmacol*.
