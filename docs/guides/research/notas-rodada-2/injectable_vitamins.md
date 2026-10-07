# Injectable vitamins (B12, D3, MIC): evidence and regulatory base for a Bymax Bio software-use guide

Scope: a consumer guide (pt-BR / en / es) on how to **record** prescribed injectable vitamin applications in Bymax Bio (logging, reminders, history, export). It must not recommend vitamins, doses, "soroterapia"/IV drips, or claim benefits. All sources below were opened on **2026-10-07** (access date) unless marked otherwise. PMIDs/DOIs were checked through the Europe PMC REST API; labels were checked through the DailyMed v2 API and the AEMPS CIMA REST API / HTML SmPC (ficha técnica).

## Q0. What the Bymax Bio catalog actually contains (product scope check, read-only)

### Takeaway
The catalog has 4 entries in class `vitamin_injectable`: B12 methylcobalamin, B12 cyanocobalamin, vitamin D3 injectable (cholecalciferol) and "MIC Lipotrópicos". **Hydroxocobalamin is not in the catalog**, even though it is the labelled injectable form in the UK/NICE pathway, Spain, the US and Brazil (Rubranova). There are also three copy/data inconsistencies the guide should not repeat.

### Cited Findings
- The seed file declares "25 curated entries across 6 classes ... injectable vitamins" and the rule "never store dose, dose range, protocol, or schedule here ... Bymax Bio registers, it does not prescribe". Source: `https://github.com/bymaxone/bymax-bio-mobile/blob/c60d228b77694ef59f7db2708d043a8a372909ea/src/shared/db/seeds/medications.ts` (lines 1-40).
- `b12_methylcobalamin`: `typicalRoutes ['im']`, `typicalFrequency 'weekly'`, `doseUnit 'mcg'`, `parameterBasis 'label'`. `b12_cyanocobalamin`: `['im']`, weekly, mcg, `'label'`. `vitamin_d3_inj`: `['im']`, monthly, `iu`, `parameterBasis 'literature'`, with the inline note that "the injectable cholecalciferol products found are compounded, not approved. Calcitriol injection is FDA-approved and is a different molecule". `mic_lipotropic`: `['im']`, twice_weekly, `ml`, `'literature'`. Same file, lines 543-619.
- i18n descriptions: pt-BR "Vitamina B12 em forma de metilcobalamina, via **subcutânea**" / en "Vitamin B12 as methylcobalamin, **subcutaneous**" / es "... **subcutánea**", while the seed says `['im']`. MIC: "Combinação de metionina, inositol e colina **para metabolismo lipídico**" / "Methionine, inositol and choline blend **for lipid metabolism**" / "Mezcla ... **para metabolismo lipídico**". Source: `src/shared/i18n/bundles/{pt-BR,en,es}.json` lines 374/460.
- No standalone methylcobalamin injection was found as an approved product: DailyMed returns only oral combination products, homeopathics and one 2015 listing ("METHYLCOBALAMIN INJECTION [PERDIDO KEY HEALTH AND WELLNESS INC]", setid 24fd5ca6-b69e-3542-e054-00144ff88e88), and a DailyMed listing is not an FDA approval — [DailyMed SPL search API, drug_name=methylcobalamin](https://dailymed.nlm.nih.gov/dailymed/services/v2/spls.json?drug_name=methylcobalamin). AEMPS CIMA lists only cyanocobalamin and hydroxocobalamin as B12 active substances in injectable products — [CIMA API practiv1=cianocobalamina](https://cima.aemps.es/cima/rest/medicamentos?practiv1=cianocobalamina), [CIMA API practiv1=hidroxocobalamina](https://cima.aemps.es/cima/rest/medicamentos?practiv1=hidroxocobalamina).
- No standalone injectable cholecalciferol for human use was found: in DailyMed the only "cholecalciferol ... injection" listings are a paediatric parenteral multivitamin (Infuvite) and **veterinary** vitamin A+D injections (MWI Veterinary, Durvet, Vedco, Sparhawk etc.) — [DailyMed API drug_name=cholecalciferol](https://dailymed.nlm.nih.gov/dailymed/services/v2/spls.json?drug_name=cholecalciferol). In Spain, the only non-oral cholecalciferol products in CIMA are IV parenteral-nutrition multivitamins (Cernevit, Natrovit, Viant); the injectable calcitriol (Calcitriol Kern 1 mcg/mL) is a different molecule — [CIMA API practiv1=colecalciferol](https://cima.aemps.es/cima/rest/medicamentos?practiv1=colecalciferol).

### Inferences
- The `parameterBasis: 'label'` for methylcobalamin looks unsupported (no approved injectable label found in the US or Spain; Brazil not checkable, see Gaps). Methylcobalamin injections in the consumer market are typically compounded. The guide should not say or imply that it is an "approved" form.
- The methylcobalamin route mismatch (copy says subcutaneous, seed says IM) should be fixed in the app before a guide shows screenshots. The guide should tell users to record **the route their prescription states**, not a default.
- The MIC description "for lipid metabolism" is a functional/benefit claim, exactly the kind of statement the guide must avoid. Recommend neutral copy ("Methionine, inositol and choline blend"). I found no approved MIC/lipotropic injection label in DailyMed or CIMA (not exhaustively searched).
- Adding **hydroxocobalamin** as a catalog entry would match the UK, Spain, US and Brazil labelled products (see Q1). This is a product suggestion only.

### Gaps
- I did not check whether Brazil's ANVISA has a registered injectable methylcobalamin or cholecalciferol. The ANVISA Bulário/consultas API returned a Cloudflare block ("Sorry, you have been blocked") on 2026-10-07.

## Q1. Official labels: route, labelled indications, precautions

### Takeaway
Approved injectable B12 (cyanocobalamin, hydroxocobalamin) is labelled for **diagnosed** B12 deficiency, mostly from malabsorption such as pernicious anaemia or gastrectomy. Cyanocobalamin is given IM or deep SC. Hydroxocobalamin is labelled IM only, and the labels say to avoid IV. All labels warn about anaphylaxis, about masking folate deficiency through "indiscriminate administration", and about hypokalaemia when megaloblastic anaemia is corrected. Older Spanish and Brazilian labels still carry outdated indications (neuralgias, urticaria, etc.). The guide must not quote these as benefits.

### Cited Findings
**US: cyanocobalamin injection (Hikma, DailyMed setid a66eb3c4-3e1d-4d49-b963-4fa2334cc9b6, published 2026-05-11)** — [DailyMed SPL](https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=a66eb3c4-3e1d-4d49-b963-4fa2334cc9b6)
- Indication: "vitamin B12 deficiencies due to malabsorption which may be associated with ... Addisonian (pernicious) anemia; Gastrointestinal pathology, dysfunction, or surgery, including ... total or partial gastrectomy; Fish tapeworm ...; Malignancy of pancreas or bowel; Folic acid deficiency".
- Route: "should be administered by intramuscular or deep subcutaneous injection"; "Avoid using the intravenous route. Use of this product intravenously will result in almost all of the vitamin being lost in the urine."
- Contraindication: "Sensitivity to cobalt and/or vitamin B12". Warnings: Leber's disease ("severe and swift optic atrophy"), "Hypokalemia and sudden death may occur in severe megaloblastic anemia which is treated intensely", "Anaphylactic shock and death have been reported after parenteral vitamin B12 administration", benzyl alcohol and aluminium content.
- Precaution: "Indiscriminate administration may mask the true diagnosis."
- Information for patients: "Patients with pernicious anemia should be informed that they will require monthly injections of vitamin B12 for the remainder of their lives. Failure to do so will result in return of the anemia and in development of incapacitating and irreversible damage to the nerves of the spinal cord."
- Pharmacokinetics: "the plasma level of the compound reaches its peak within 1 hour after intramuscular injection"; "Within 48 hours after injection of 100 or 1000 mcg of vitamin B12, 50 to 98% of the injected dose may appear in the urine."

**US: hydroxocobalamin injection (Actavis, setid a3087a39-f218-4f16-a1e7-17c39bb2eb69, 2024-02-07)** — [DailyMed SPL](https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=a3087a39-f218-4f16-a1e7-17c39bb2eb69)
- 1000 mcg/mL, "for intramuscular administration"; "Hydroxocobalamin injection should be given only intramuscularly"; "WARNINGS: Avoid the intravenous route."
- Indications: pernicious anaemia, dietary deficiency in strict vegetarians, malabsorption (sprue, gastric lesions, etc.).
- "Vitamin B12 is not a substitute for folic acid ... indiscriminate use of vitamin B12 could mask the true diagnosis"; "Hypokalemia and thrombocytosis could occur ... serum potassium levels and the platelet count should be monitored carefully during therapy."
- Adverse reactions: "Mild transient diarrhea, itching, transitory exanthema, feeling of swelling of entire body, and anaphylaxis. A few patients may experience pain after injection."
- Note: Cyanokit (hydroxocobalamin 5 g IV) is a cyanide-poisoning antidote. It is a different product, not a vitamin-replacement presentation — [DailyMed setid d56fcc8d-bd64-46ab-b0c0-2124bd745a6b](https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=d56fcc8d-bd64-46ab-b0c0-2124bd745a6b).

**Spain: Hidroxocobalamina Basi 1 mg/mL solución inyectable (nº reg. 88743; SmPC revised January 2023)** — [CIMA ficha técnica](https://cima.aemps.es/cima/dochtml/ft/88743/FT_88743.html)
- 4.1: "indicado en adultos, recién nacidos y niños de 1 mes a 17 años para la profilaxis y el tratamiento de la anemia asociada al déficit de vitamina B12. Un ejemplo ... es la anemia perniciosa de Addison."
- 4.2: given "por vía intramuscular".
- 4.4: "puede enmascarar un déficit de folatos previamente no reconocido ... se recomiendan análisis de sangre periódicos ... La administración indiscriminada puede enmascarar el verdadero diagnóstico. El estado hematológico y neurológico debe controlarse periódicamente"; hypokalaemia-related arrhythmias.

**Spain: Optovite B12 1.000 microgramos solución inyectable (cyanocobalamin, nº reg. 48877; SmPC text dated December 2004)** — [CIMA ficha técnica](https://cima.aemps.es/cima/dochtml/ft/48877/FT_48877.html)
- 4.2: "La cianocobalamina puede administrarse por vía intramuscular o por vía subcutánea profunda en pacientes gastrectomizados."
- 4.4: "Debe ser confirmado el déficit de vitamina B12 antes de comenzar el tratamiento, por la posibilidad de ocultar los síntomas propios de la degeneración subaguda de la médula espinal"; gout flare risk; Leber's disease; hypokalaemia; anaphylaxis ("se recomienda la administración de una dosis de prueba por vía intradérmica").
- 4.1 still lists legacy indications ("polineuritis diabética y alcohólica, neuralgias del trigémino ... urticaria crónica ... dermatitis seborreica ... procesos artríticos"). The text dates from 2004.

**Brazil: Rubranova (hidroxocobalamina 5.000 / 15.000 mcg, ampola 2 mL)**: **secondary transcription only, not verified on ANVISA** — [bulas.med.br transcription](https://www.bulas.med.br/p/bula/4577/rubranova.htm) (search snippet only, page not opened)
- Per the transcription: "deve ser aplicado exclusivamente por via intramuscular"; indications centred on "neuropatias sensoriais suscetíveis a doses maciças de vitamina B12" and "prevenção e tratamento de ... deficiência desta vitamina"; neuralgia list; only contraindication "alergia à hidroxocobalamina"; "excepcionalmente ... reações anafiláticas".

### Inferences
- Safe, label-backed statements for the guide (as context, not advice): "Injectable B12 is a prescription medicine, used for a diagnosed deficiency"; "the label specifies the route (intramuscular; for cyanocobalamin also deep subcutaneous)"; "labels warn against IV use of these presentations"; "some causes need long-term injections, so a reliable record of each application matters". The last point supports the history/reminder features without claiming a benefit.
- "Avoid IV" in the B12 labels is a neutral fact the guide can use to explain why Bymax Bio has no "IV drip" logging feature. It also separates the product from soroterapia without commenting on any clinic.
- Hypokalaemia, anaphylaxis and masking of folate deficiency explain why the app records but does not advise. They are a reason to tell users to report reactions to their prescriber, which is safe copy.

### Gaps
- An ANVISA primary bula (Bulário Eletrônico) for any injectable B12 in Brazil could not be opened: Cloudflare block on consultas.anvisa.gov.br. The Rubranova details above are **unverified against ANVISA**.
- No EMA centralised product exists for B12 (national authorisations only), so the Spanish CIMA SmPCs stand in for "EMA/AEMPS".
- No approved injectable cholecalciferol label was found (US, Spain), so there is **no label** for the catalog's "Vitamina D3 injetável" entry.

## Q2. Clinical guidelines and evidence (NICE NG239, BSH 2014, Cochrane 2018, ADA, ASMBS/AACE)

### Takeaway
Guidelines agree on three points. B12 replacement follows a **diagnosis** and a cause. Injections are lifelong when the cause is irreversible (autoimmune gastritis, total gastrectomy, many bariatric operations). Oral B12 is a valid alternative in many cases. The guide can use these points to explain why a long, accurate injection history and reminders are useful, without saying anything about doses.

### Cited Findings
- **NICE NG239**, "Vitamin B12 deficiency in over 16s: diagnosis and management", published 6 March 2024 — [NICE recommendations](https://www.nice.org.uk/guidance/ng239/chapter/Recommendations) (HTML fetched with a browser user-agent; WebFetch got 403):
  - 1.5.3: "Offer lifelong intramuscular vitamin B12 replacement to people if: autoimmune gastritis is the cause, or suspected cause ... or they have had a total gastrectomy, or a complete terminal ileal resection."
  - 1.5.4: for other malabsorption (e.g., "coeliac disease, partial gastrectomy or some forms of bariatric surgery") "offer vitamin B12 replacement and consider intramuscular instead of oral".
  - 1.5.6: medicine-induced deficiency → "offer either intramuscular or oral vitamin B12 replacement, based on clinical judgement and the person's preference, while they are taking the medicine".
  - Risk list (1.2.x) includes metformin ("see the MHRA safety advice on metformin and reduced vitamin B12"), PPIs, H2 blockers and "many bariatric operations (for example, Roux-en-Y gastric bypass or sleeve gastrectomy)".
  - 1.5.1: explain "that their symptoms could start to improve within 2 weeks, but this may take up to 3 months".
  - 1.6.12: irreversible cause → "continue with lifelong intramuscular injections, even if their symptoms have improved or are no longer present".
  - 1.6.10: "Do not repeat the initial diagnostic test in people who are having intramuscular vitamin B12 replacement."
  - Self-administration: "NICE has made a recommendation for research about self-administration of intramuscular or subcutaneous vitamin B12 replacement". It is not a recommendation for or against.
  - The glossary defines "over-the-counter preparations" as including "injections ... that can be obtained without a prescription (for example ... online)".
- **BSH guideline**: Devalia V, Hamilton MS, Molloy AM; British Committee for Standards in Haematology. Guidelines for the diagnosis and treatment of cobalamin and folate disorders. *Br J Haematol.* 2014;166(4):496-513. doi:10.1111/bjh.12959. PMID 24942828 — [Europe PMC](https://europepmc.org/article/MED/24942828). The abstract says: "The clinical picture is the most important factor ... there is no 'gold standard' test"; "treatment should not be delayed to avoid neurological impairment" when tests and clinical features disagree; "Oral therapy may be suitable and acceptable provided appropriate doses are taken and compliance is not an issue."
- **Cochrane**: Wang H, Li L, Qin LL, Song Y, Vidal-Alaball J, Liu TH. Oral vitamin B12 versus intramuscular vitamin B12 for vitamin B12 deficiency. *Cochrane Database Syst Rev.* 2018;3:CD004655. doi:10.1002/14651858.CD004655.pub3. PMID 29543316; PMCID PMC6494183 — [Europe PMC](https://europepmc.org/article/MED/29543316). Three RCTs, n=153. Authors' conclusions: "Low quality evidence shows oral and IM vitamin B12 having similar effects in terms of normalising serum vitamin B12 levels, but oral treatment costs less. We found very low-quality evidence that oral vitamin B12 appears as safe as IM vitamin B12."
- **ADA Standards of Care in Diabetes-2026, Section 3** (Diabetes Care 2026;49(Suppl 1):S50-S60; doi:10.2337/dc26-S003; PMID 41358891; PMC12690170) — [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC12690170/): Recommendation **3.10**: "Consider periodic assessment of vitamin B12 levels in individuals receiving long-term metformin therapy, especially in those with anemia or peripheral neuropathy. B". The text adds "especially in those receiving a higher dose (e.g., ≥1,500 mg/day) ... with longer treatment duration (4–5 years)".
- **ADA Standards 2026, Section 9** (Diabetes Care 2026;49(Suppl 1):S183-S215; doi:10.2337/dc26-S009; PMID 41358900; PMC12690185) — [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC12690185/): metformin table, "Potential for vitamin B12 deficiency: monitor and replete as appropriate". It also flags concerns with **compounded incretin products** that incorporate "additional ingredients not clinically tested when mixed with incretin products (e.g., vitamin B12 and vitamin B6)".
- **DPPOS**: Aroda VR, Edelstein SL, Goldberg RB, et al. Long-term Metformin Use and Vitamin B12 Deficiency in the Diabetes Prevention Program Outcomes Study. *J Clin Endocrinol Metab.* 2016;101(4):1754-1761. doi:10.1210/jc.2015-3754. PMID 26900641 — [Europe PMC](https://europepmc.org/article/MED/26900641). Low B12 (≤203 pg/mL) was 4.3% vs 2.3% at 5 years (P=.02) and 7.4% vs 5.4% at 13 years (P=.12). Conclusion: "Routine testing of vitamin B12 levels in metformin-treated patients should be considered."
- **ASMBS micronutrients**: Parrott J, Frank L, Rabena R, Craggs-Dino L, Isom KA, Greiman L. ASMBS Integrated Health Nutritional Guidelines for the Surgical Weight Loss Patient 2016 Update: Micronutrients. *Surg Obes Relat Dis.* 2017;13(5):727-741. doi:10.1016/j.soard.2016.12.018. PMID 28392254 — [Europe PMC](https://europepmc.org/article/MED/28392254). 92 graded recommendations covering B1, B12, folate, iron, A/E/K, calcium, D, copper, zinc. "prevalence of micronutrient deficiencies is increasing, while monitoring of patients at follow-up is decreasing."
- **AACE/TOS/ASMBS/OMA/ASA 2019 update**: Mechanick JI, Apovian C, Brethauer S, et al. Clinical practice guidelines for the perioperative nutrition, metabolic, and nonsurgical support of patients undergoing bariatric procedures - 2019 update. *Surg Obes Relat Dis.* 2020;16(2):175-247. doi:10.1016/j.soard.2019.10.025. PMID 31917200 — [Europe PMC](https://europepmc.org/article/MED/31917200). The same guideline appears in *Obesity* 2020;28(4):O1-O58 (doi:10.1002/oby.22719, PMID 32202076) and as an executive summary in *Endocr Pract* 2019;25(12):1346-1359 (doi:10.4158/GL-2019-0406, PMID 31682518). The user's "ASMBS micronutrient guideline 2019/2020" is this joint guideline. The ASMBS-only micronutrient update is Parrott 2017.

### Inferences
- Guide statements these sources support:
  - "Some people need B12 injections for life, e.g., after certain stomach or bariatric surgeries (NICE NG239)". This explains why long-term history and export matter.
  - "Your clinician may schedule follow-up after starting treatment (NICE 1.6.1: initial follow-up at 3 months)". An exported log makes that visit easier.
  - "People on long-term metformin may have B12 checked periodically (ADA 2026 rec 3.10)". This is context only, not advice to test or inject.
- Cochrane and NICE show that oral replacement is often an option. The guide should therefore **not** imply that injections are superior or necessary.

### Gaps
- I did not open the full text of the ASMBS 2017 or AACE 2019 guidelines, so specific B12 recommendations (and their wording) from those documents were not verified. Only the abstracts and bibliographic data were checked. Cite them only for the general point that bariatric patients need lifelong micronutrient monitoring and supplementation.
- I did not open the MHRA metformin/B12 Drug Safety Update (2022) directly. It is cited only via the NICE link.

## Q3. Relevance to the GLP-1 / obesity population

### Takeaway
Observational data show that nutrient deficiencies, mostly vitamin D, are frequently **diagnosed** after GLP-1 RA initiation. Expert advisories call for nutritional screening. Causality is not established, and no source recommends routine B12 or vitamin D **injections** for GLP-1 users. B12 relevance in this population comes mainly from metformin co-therapy and prior bariatric surgery. Compounded GLP-1 products "with B12 added" are flagged as a concern by the ADA.

### Cited Findings
- Butsch WS, Sulo S, Chang AT, et al. Nutritional deficiencies and muscle loss in adults with type 2 diabetes using GLP-1 receptor agonists: A retrospective observational study. *Obes Pillars.* 2025;15:100186. doi:10.1016/j.obpill.2025.100186. PMID 40584822; PMC12205620 — [Europe PMC](https://europepmc.org/article/MED/40584822). Claims data, n=461,382: "Nutritional deficiencies were diagnosed in 12.7% ... within 6 months ... and in 22.4% within 12 months. Vitamin D deficiency was most common (7.5% and 13.6%)". This is diagnosis-code data with no causal claim. I did not check author affiliations or funding; check the full text for industry ties before citing.
- Urbina J, Salinas-Ruiz LE, Valenciano C, Clapp B. Micronutrient and Nutritional Deficiencies Associated With GLP-1 Receptor Agonist Therapy: A Narrative Review. *Clin Obes.* 2026;16(1):e70070. doi:10.1111/cob.70070. PMID 41549912 — [Europe PMC](https://europepmc.org/article/MED/41549912). Six studies, 480,825 adults; "thiamine and cobalamin deficits increased over time"; "causality between GLP-1RA therapy and nutritional deficiencies cannot be definitively established."
- Mozaffarian D, Agarwal M, Aggarwal M, et al. Nutritional priorities to support GLP-1 therapy for obesity: a joint Advisory from the ACLM, ASN, OMA and TOS. *Am J Clin Nutr.* 2025;122(1):344-367. doi:10.1016/j.ajcnut.2025.04.023. PMID 40450457; PMC12612741 — [Europe PMC](https://europepmc.org/article/MED/40450457). Co-published in *Obesity* 2025;33(8):1475-1503 (doi:10.1002/oby.24336, PMID 40445127) and *Obes Pillars* 2025;15:100181. Lists "nutritional deficiencies due to calorie reduction" among challenges and "preventing nutrient deficiencies" as a priority. **Corrigenda were published in 2026** (AJCN 2026;123(6):101303, doi:10.1016/j.ajcnut.2026.101303; Obesity 2026;34(7):1516, doi:10.1002/oby.70222; Obes Pillars 2026;18:100263/100269). I did not check what the corrigenda changed.
- ADA 2026 Section 9 (above) warns about compounded incretin products with added "vitamin B12 and vitamin B6" — [PMC12690185](https://pmc.ncbi.nlm.nih.gov/articles/PMC12690185/).
- NICE NG239 lists "many bariatric operations (for example, Roux-en-Y gastric bypass or sleeve gastrectomy)" as a cause, and as an irreversible cause in its glossary — [NICE NG239](https://www.nice.org.uk/guidance/ng239/chapter/Recommendations).

### Inferences
- The defensible link for the guide: many Bymax Bio users (GLP-1, metformin, post-bariatric) may also have a **separately prescribed** B12 or vitamin D regimen. Tracking it in the same app as the GLP-1 keeps one complete record for the clinician. That is a software benefit, not a health claim.
- The guide should not say "GLP-1 causes B12 deficiency" or "people on GLP-1 should take B12". The evidence is observational, mostly about vitamin D, and non-causal.
- The guide should support logging a compounded GLP-1+B12 product as one custom medication without endorsing it. It can neutrally note that the ADA flags such combinations as untested.

### Gaps
- I found no RCT or guideline that recommends injectable B12 or D specifically for GLP-1 RA users.
- I did not find a high-quality systematic review of B12 deficiency after bariatric surgery dated 2018-2026 with my query. One likely exists, but it was not verified here.

## Q4. Regulatory warnings: soroterapia / IV vitamins / compounding / hypervitaminosis D

### Takeaway
In Brazil, ANVISA (July 2026) says there is no scientific evidence for soroterapia benefits in healthy people. It lists infection, allergic reactions and hypervitaminosis as risks, and accepts IV nutrients only for clinically diagnosed deficiencies under professional guidance. A CRM-MS opinion (2024) repeats the CFM ban on "megadoses" of vitamins for prevention (Res. CFM 2.004/2012, art. 6). In the US, FDA documents compounding problems (a subpotent compounded hydroxocobalamin recall, compounded GLP-1 concerns). In Spain, AEMPS documents serious hypercalcaemia from vitamin D **frequency errors** (daily vs monthly). Published case series link injectable or megadose vitamin D to toxicity.

### Cited Findings
**Brazil**
- ANVISA. "Soroterapia: promessas na internet não substituem evidências científicas". Published 14 Jul 2026 — [gov.br/anvisa](https://www.gov.br/anvisa/pt-br/assuntos/noticias-anvisa/2026/soroterapia-promessas-na-internet-nao-substituem-evidencias-cientificas); mirrored at [Agência Gov](https://agenciagov.ebc.com.br/noticias/202607/soroterapia-promessas-na-internet-nao-substituem-evidencias-cientificas).
  - "nenhuma evidência científica comprova esses benefícios"; "não há comprovação científica de que a soroterapia seja segura e eficaz" for healthy people.
  - Risks: infections, "reações alérgicas"; hypervitaminosis "pode provocar sintomas como náuseas, vômitos, dor de cabeça, alterações no fígado, nos rins".
  - Legitimate use "em pessoas desidratadas, internadas ou que não conseguem receber nutrientes pela alimentação".
  - Consumer checks: product registered with Anvisa, a qualified professional, and the professional's council registration.
  - The article does not mention IM vitamin injections, B12, D or the CFM.
- CRM-MS. Parecer CRM/MS nº 24/2024 (Processo Consulta 27/2024; consulted by Vigilância Sanitária), approved in plenary on 18 Oct 2024 — [PDF](https://sistemas.cfm.org.br/normas/arquivos/pareceres/MS/2024/24_2024.pdf) (text extracted locally).
  - Ementa: "A Soroterapia utiliza soluções parenterais para tratamento de patologias ou em uso 'off label' para suposta prevenção de danos aos sistemas orgânicos devendo seguir as regras de segurança ... preconizadas pelo CFM e Vigilância Sanitária."
  - It quotes **Resolução CFM nº 2.004/2012, art. 6º**: procedures "destituídos de comprovação científica suficiente ... têm vedados o uso e divulgação no exercício da Medicina", including "I - para a prevenção primária e secundária, doses de vitaminas ... que não respeitem os limites de segurança (megadoses)" and "VII - quaisquer terapias antienvelhecimento ... exceto nas situações de deficiências diagnosticadas cuja reposição mostra evidências de benefícios cientificamente comprovados".
  - It also cites Res. CFM 2.333/2023 (hormonal/anabolic therapies for aesthetic or performance purposes).
  - Note: this is a **regional council (CRM-MS)** opinion, not a CFM federal resolution on soroterapia. The 2012 resolution predates the 2014 window but is still cited as in force.
- Oliveira DK, Orso B, Oshiro JY, Kreuz RL, Lehmann KR. Riscos da suplementação com doses excessivas de vitamina D: aspectos éticos. *Medicina (Ribeirão Preto).* 2021;54(3). doi:10.11606/issn.2176-7262.rmrp.2021.174463 — [USP journal](https://revistas.usp.br/rmrp/article/view/174463). A Brazilian case of vitamin D intoxication after "prescrição intencional de dose muito superior ao recomendado ... com a finalidade de prevenir doenças via 'modulação hormonal'". The authors say "modulação hormonal" is condemned by the CFM, the CFO and the SBEM. The abstract does not state the route.
- Marins TA, Galvão TF, Korkes F, et al. Vitamin D intoxication: case report. *Einstein (São Paulo).* 2014;12(2):242-244. doi:10.1590/S1679-45082014RC2860. PMID 25003934; PMC4891171 — [Europe PMC](https://europepmc.org/article/MED/25003934). A Brazilian patient with hypercalcaemia and worsening renal function "due to an error in compounding" (oral compounded capsules, 25(OH)D 226 ng/mL). The text says the scarcity of industrial products leads "to increased demand for compounded medications, which may lead to compounding errors". It is internally inconsistent about the overdose factor ("2,000-fold" in the introduction vs "40-fold" in the discussion), so do not quote a multiplier.
- Libório AB, Nasserala JC, Gondim AS, Daher EF. The case: renal failure in a bodybuilder athlete. Diagnosis: nephrocalcinosis secondary to exogenous vitamin D intoxication. *Kidney Int.* 2014;85(5):1247-1248. doi:10.1038/ki.2013.230. PMID 24786891 — [Europe PMC](https://europepmc.org/article/MED/24786891). Brazilian authors (Fortaleza). **Only the title and bibliographic data were verified**; there is no abstract, so the route/product was not confirmed.

**United States**
- FDA. "Olympia Pharmacy Issues Voluntary Nationwide Recall of Seven Compounded Products Due to Being Out-of-Specification", 10 Mar 2022 — [fda.gov](https://www.fda.gov/safety/recalls-market-withdrawals-safety-alerts/olympia-pharmacy-issues-voluntary-nationwide-recall-seven-compounded-products-due-being-out). It includes compounded hydroxocobalamin: "Administration of subpotent Hydroxocobalamin ... are at risk for vitamin B12 deficiency"; "incorrect drug potency ... may result in either insufficient or excessive medication dosing". No adverse events had been reported.
- FDA. "FDA's Concerns with Unapproved GLP-1 Drugs Used for Weight Loss", content current as of 01 Oct 2026 — [fda.gov](https://www.fda.gov/drugs/postmarket-drug-safety-information-patients-and-providers/fdas-concerns-unapproved-glp-1-drugs-used-weight-loss). "compounded drugs are not FDA approved"; multi-dose vials: "Discard the vial within 28 days after the first use"; "Always use a new, sterile needle and syringe for each dose." The page does not mention B12 specifically.
- Search snippets (not opened) mention a Sept 2026 recall of Centric Compounding IV "wellness" products (Glutathione, Myers' Cocktail, Tri-Immune Boost) for endotoxin, and FDA's December 2023 warning on fat-dissolving injections at med spas. **Unverified**: do not cite without opening the FDA pages.

**Spain**
- AEMPS. Nota de seguridad MUH (FV), 2/2019, "Vitamina D: casos graves de hipercalcemia por sobredosificación en pacientes adultos y en pediatría", 19 Mar 2019 — [aemps.gob.es](https://www.aemps.gob.es/informa/notasinformativas/medicamentosusohumano-3/seguridad-1/vitamina-d-casos-graves-de-hipercalcemia-por-sobredosificacion-en-pacientes-adultos-y-en-pediatria/). Cases "relacionados con errores que se pueden producir tanto en la prescripción, como en la dispensación o en la administración". In adults (calcifediol): "la utilización diaria de presentaciones que deben pautarse solamente una vez al mes". Patients should understand the exact frequency (daily vs weekly vs monthly). Oral products, not injectables.

**Injectable vitamin D toxicity (international case series)**
- Khan UH, Mantoo S, Dhar A, et al. Vitamin D Toxicity Presenting as Altered Mental Status in Elderly Patients. *Cureus.* 2022;14(12):e32654. doi:10.7759/cureus.32654. PMID 36654561; PMC9843490 — [Europe PMC](https://europepmc.org/article/MED/36654561). India, 2015-2020: n=19 patients aged ≥60. "All patients had received injectable vitamin D formulation"; mean 25(OH)D 196 ng/mL; mean cumulative dose about 2.6 million IU. (Cureus is a low-barrier journal, so treat it as case-series-level evidence.)
- Sheikh JA, Baigh Z, Dawar BMO. Etiological Spectrum of Hypercalcemia in a North Indian Tertiary Care Center: Emerging Role of Vitamin D Toxicity. *Cureus.* 2026;18(5):e108257. doi:10.7759/cureus.108257. PMID 42245902 — [Europe PMC](https://europepmc.org/article/MED/42245902). Among 40 hypercalcaemia admissions (Jan-Jun 2025), vitamin D toxicity accounted for 20%, linked to high-dose supplementation.

### Inferences
- The strongest Brazilian anchors for the guide's "what this app is not for" paragraph are ANVISA 2026 (soroterapia) and Res. CFM 2.004/2012 art. 6 (via the CRM-MS 2024 parecer).
- AEMPS 2019 is a direct, citable reason for a **software** feature: records with explicit frequency (weekly/monthly) and reminders help avoid frequency mix-ups. The guide must phrase this as "record the frequency exactly as prescribed". It must not say "the app prevents overdose".
- The vitamin D toxicity literature (compounding errors, injectable megadoses, veterinary A+D products) supports a neutral statement: "Vitamin D can accumulate; if you have questions about your regimen, talk to your prescriber". It also supports recording the **product, concentration and source (pharmacy/compounder)** in notes. The guide should not frighten users or name clinics.

### Gaps
- I found no **CFM federal** resolution specifically titled on soroterapia in 2014-2026. A search snippet mentions a CFM note of 14 Apr 2023 saying soroterapia is not permitted to biomedics. **Unverified** (the CFM page was not opened).
- No ANVISA document specific to IM vitamin injections or injectable vitamin D was found.
- I found no verified Brazilian case report that is specifically about **injectable** vitamin D. The Brazilian cases found are oral compounding (Marins), route not stated (Oliveira), and unknown (Libório).
- FTC actions against IV-therapy advertising claims were not researched.

## Q5. Terminology (pt-BR / en / es)

### Takeaway
Use label-grade terms that match the catalog and the official documents. Prefer "reposição/replacement/reposición" (NICE wording) or neutral "aplicação" over "suplementação". "Suplementação" connotes non-prescribed supplements and is the vocabulary of soroterapia marketing.

### Cited Findings
| Concept | pt-BR | en | es | Source of usage |
|---|---|---|---|---|
| Vitamin B12 | vitamina B12 | vitamin B12 | vitamina B12 | App i18n bundles; NICE; CIMA |
| Cyanocobalamin | cianocobalamina | cyanocobalamin | cianocobalamina | App seed; [DailyMed](https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=a66eb3c4-3e1d-4d49-b963-4fa2334cc9b6); [CIMA 48877](https://cima.aemps.es/cima/dochtml/ft/48877/FT_48877.html) |
| Hydroxocobalamin | hidroxocobalamina | hydroxocobalamin | hidroxocobalamina | [DailyMed](https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=a3087a39-f218-4f16-a1e7-17c39bb2eb69); [CIMA 88743](https://cima.aemps.es/cima/dochtml/ft/88743/FT_88743.html) |
| Methylcobalamin | metilcobalamina | methylcobalamin | metilcobalamina | App i18n; NICE 1.5.13 (oral supplements) |
| Cholecalciferol (D3) | colecalciferol (vitamina D3) | cholecalciferol (vitamin D3) | colecalciferol (vitamina D3) | App i18n; CIMA |
| Ampoule | ampola | ampoule / ampule (US) | ampolla | [CIMA 88743](https://cima.aemps.es/cima/dochtml/ft/88743/FT_88743.html) "Cada ampolla de 1 ml" |
| Intramuscular | intramuscular (IM) | intramuscular (IM) | intramuscular / "vía intramuscular" | Labels |
| Deep subcutaneous | subcutânea profunda | deep subcutaneous | subcutánea profunda | DailyMed cyanocobalamin; CIMA 48877 |
| Deficiency | deficiência (de vitamina B12) | deficiency | déficit / carencia | NICE; CIMA "déficit de vitamina B12", "estados carenciales" |
| Replacement (therapy) | reposição | replacement | reposición / tratamiento sustitutivo | NICE "vitamin B12 replacement" |
| Supplementation | suplementação | supplementation | suplementación | ANVISA/CFM context (megadoses) |
| Pernicious anaemia / autoimmune gastritis | anemia perniciosa / gastrite autoimune | pernicious anaemia (UK) / anemia (US); autoimmune gastritis | anemia perniciosa (de Addison) / gastritis autoinmune | NICE; CIMA |
| IV "drip" therapy | soroterapia ("soro da beleza/imunidade") | IV vitamin therapy / IV hydration / "IV drips" | sueroterapia / terapia intravenosa de vitaminas | ANVISA 2026; FDA |
| Compounded | manipulado (farmácia de manipulação) | compounded | fórmula magistral | Marins 2014; FDA; ADA 2026 |

### Inferences
- In es, "déficit de vitamina B12" is the term used in the Spanish label. "Deficiencia" is common in LatAm, and both are acceptable.
- The guide should use "aplicação/application/aplicación" for the logged event, matching the app's "registrar aplicação" framing, and avoid "dose recomendada".

### Gaps
- I did not verify ANVISA's preferred Portuguese term in a B12 bula (blocked). "Ampola" and "intramuscular" are standard Brazilian pharmaceutical Portuguese, but they were not checked against an ANVISA document here.

## Q6. Statements to avoid, source-to-statement map, and standalone-guide assessment

### Takeaway
There is enough verified material for a **short standalone guide on B12** (labels, NICE lifelong-injection logic, metformin/bariatric context, frequency-error lesson). Vitamin D3 injectable and MIC have **no approved labels** and weak or negative regulatory context. The recommended structure is a B12-led page titled for "injectable vitamins", with a compact D3/MIC/custom section. If the editorial calendar is tight, fold it into a broader "other injectables" guide.

### Cited Findings
**Statement → supporting source (safe to say, framed as context, not advice)**
1. "Injectable vitamin B12 is a prescription medicine labelled for diagnosed B12 deficiency" → [DailyMed cyanocobalamin](https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=a66eb3c4-3e1d-4d49-b963-4fa2334cc9b6); [CIMA 88743](https://cima.aemps.es/cima/dochtml/ft/88743/FT_88743.html).
2. "The label defines the route; record the route your prescription specifies (e.g., intramuscular)" → same labels (IM / deep SC; "avoid the intravenous route").
3. "Some causes require injections for life, so a long, reliable history matters" → [NICE NG239 1.5.3, 1.6.12](https://www.nice.org.uk/guidance/ng239/chapter/Recommendations); [DailyMed patient information](https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=a66eb3c4-3e1d-4d49-b963-4fa2334cc9b6).
4. "Your clinician may review you at follow-up; an exported record helps" → NICE 1.6.1-1.6.2.
5. "Record the frequency exactly as prescribed; mix-ups between daily and monthly presentations have caused serious harm" → [AEMPS MUH (FV) 2/2019](https://www.aemps.gob.es/informa/notasinformativas/medicamentosusohumano-3/seguridad-1/vitamina-d-casos-graves-de-hipercalcemia-por-sobredosificacion-en-pacientes-adultos-y-en-pediatria/).
6. "Note the product, concentration and pharmacy; compounded products are not approved and have had quality recalls" → [FDA Olympia recall 2022](https://www.fda.gov/safety/recalls-market-withdrawals-safety-alerts/olympia-pharmacy-issues-voluntary-nationwide-recall-seven-compounded-products-due-being-out); [FDA unapproved GLP-1 page](https://www.fda.gov/drugs/postmarket-drug-safety-information-patients-and-providers/fdas-concerns-unapproved-glp-1-drugs-used-weight-loss); [Marins 2014](https://europepmc.org/article/MED/25003934).
7. "Bymax Bio does not track IV drips / soroterapia; ANVISA says there is no evidence of benefit for healthy people" → [ANVISA 14 Jul 2026](https://www.gov.br/anvisa/pt-br/assuntos/noticias-anvisa/2026/soroterapia-promessas-na-internet-nao-substituem-evidencias-cientificas).
8. "If you take metformin or have had bariatric surgery, your clinician may monitor B12; logging any prescribed injections alongside your GLP-1 keeps one record" → [ADA 2026 Sec. 3 rec 3.10](https://pmc.ncbi.nlm.nih.gov/articles/PMC12690170/); NICE risk list.
9. "Report reactions (e.g., allergic reactions) to your prescriber; you can note them in the app" → label anaphylaxis/adverse-reaction sections.

**Statements to AVOID**
- Any benefit claim: "B12 gives energy / boosts metabolism / helps weight loss / improves immunity / is good for skin or hair". ANVISA 2026 says there is no evidence of such benefits for healthy people. MIC "for lipid metabolism" (current app copy) is in this category.
- "GLP-1 causes B12 (or vitamin D) deficiency" or "people on GLP-1 should take B12/D". The evidence is observational and non-causal ([Urbina 2026](https://europepmc.org/article/MED/41549912)).
- "Injections work better than tablets". Contradicted by [Cochrane 2018](https://europepmc.org/article/MED/29543316) and NICE.
- Any dose, interval, or "typical protocol" (e.g., "1000 mcg weekly", "600,000 IU monthly"), even if a label states one. This also applies to the catalog's `typicalFrequency` defaults: do not present them as recommendations.
- Quoting legacy label indications as benefits (neuralgia, urticaria, arthritis in Optovite 2004 / Rubranova).
- "Methylcobalamin is the active/better form" or that injectable methylcobalamin / injectable D3 are "approved". No approved label was found.
- "Bymax Bio prevents overdose / ensures safety / monitors your levels". The app records; it does not monitor physiology.
- Any reference to soroterapia, IV drips, "soro da imunidade/beleza", "detox", "modulação hormonal", or megadoses as something the app supports.
- Self-injection instructions (technique, site, needle depth). NICE has only a *research* recommendation on self-administration of B12.
- Brand/clinic names in a negative context, or quoting recall details beyond what the FDA page states.

### Inferences
- **Assessment: is a standalone guide justified?**
  - *For a standalone B12 page:* B12 has distinct, verifiable, consumer-relevant material that GLP-1/peptide guides lack. That includes lifelong IM regimens (NICE), monthly frequency (DailyMed patient information), metformin and bariatric context that overlaps the Bymax Bio audience, and a search-intent niche in pt-BR ("aplicação de vitamina B12", "B12 injetável"). Labels and guidelines are strong (NICE 2024, ADA 2026, Cochrane, labels in 3 jurisdictions).
  - *Against a fully separate "vitamins" guide:* two of the four catalog entries (D3 injectable, MIC) have no approved label, and their main literature is about **harm** (toxicity, compounding errors). The software content (log, reminder, history, export) is identical to other injectables, so a long page would mostly repeat generic how-to material. The regulatory climate in Brazil (ANVISA 2026 soroterapia alert, CFM megadose ban) also raises the YMYL risk of a vitamin-focused page that could look like it promotes the practice.
  - *Recommendation:* publish one moderate-length guide, "Como registrar aplicações de vitaminas injetáveis (B12 e outras)" / "How to log injectable vitamin applications" / "Cómo registrar aplicaciones de vitaminas inyectables". Lead with B12 (labels, NICE, frequency), add a short "D3, MIC and custom entries" section with neutral, no-benefit copy and an explicit "not for IV drips/soroterapia" box, and link to the general "other injectables" guide for the shared how-to steps. If the team prefers fewer pages, a B12 section inside an "other injectables" guide loses little.
- **Pre-publication fixes in the app** (they affect guide screenshots and credibility): (a) methylcobalamin route copy (SC) vs seed (IM); (b) MIC description benefit claim; (c) review `parameterBasis: 'label'` for methylcobalamin; (d) consider adding hydroxocobalamin.

### Gaps
- No user-search-volume data was gathered for pt-BR/es B12 or vitamin-injection queries, so the SEO value of a standalone page is an assumption.
- The ANVISA bula and any Brazil-specific registration status for injectable methylcobalamin and cholecalciferol remain unverified (site blocked). Check manually in the Bulário Eletrônico before publishing pt-BR claims about what is "registered".
