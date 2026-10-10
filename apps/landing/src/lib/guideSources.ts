/**
 * @file Typed bibliography of the guides. One entry per source a guide cites:
 * the citation text, the URL a reader can open and the locales whose version
 * of a guide cites it (a guide cites a different regulator or label per
 * language). Guides reference entries by id in `guides.ts`; the reference list
 * under each article and the JSON-LD `citation` are rendered from here, so a
 * source is written once. Layer: lib (pure data).
 */

import type { Locale } from '@/lib/seo'

/** One bibliographic source. */
export interface GuideSource {
  /** Full citation as printed in the reference list. */
  readonly citation: string
  /** Absolute https URL of the source. */
  readonly url: string
  /** Locales whose version of a guide cites this source. */
  readonly locales: readonly Locale[]
}

/** Every source the guides cite, keyed by a stable id. */
export const GUIDE_SOURCES = {
  '988-lifeline': {
    citation:
      '988 Suicide & Crisis Lifeline. Call or text 988; chat on the Lifeline website; text and chat also available in Spanish.',
    url: 'https://988lifeline.org/',
    locales: ['en', 'es']
  },
  'ada-standards-2026-s3': {
    citation:
      'American Diabetes Association Professional Practice Committee. 3. Prevention or Delay of Diabetes and Associated Comorbidities: Standards of Care in Diabetes—2026. Diabetes Care. 2026;49(Suppl 1):S50-S60. doi:10.2337/dc26-S003. PMID 41358891.',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC12690170/',
    locales: ['pt-BR', 'en', 'es']
  },
  'ada-standards-2026-s9': {
    citation:
      'American Diabetes Association Professional Practice Committee. Standards of Care in Diabetes—2026, Section 9. Diabetes Care. 2026;49(Suppl 1):S183-S215. doi:10.2337/dc26-S009. PMID 41358900.',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC12690185/',
    locales: ['pt-BR', 'en', 'es']
  },
  'aemps-cima-hidroxocobalamina-basi': {
    citation:
      'AEMPS CIMA. Ficha técnica Hidroxocobalamina Basi 1 mg/mL solución inyectable (nº reg. 88743).',
    url: 'https://cima.aemps.es/cima/dochtml/ft/88743/FT_88743.html',
    locales: ['es']
  },
  'aemps-cima-mounjaro-ficha-tecnica': {
    citation:
      'Agencia Española de Medicamentos y Productos Sanitarios (AEMPS), CIMA. Ficha técnica Mounjaro 10 mg solución inyectable en pluma precargada.',
    url: 'https://cima.aemps.es/cima/dochtml/ft/1221685011/FT_1221685011.html',
    locales: ['es']
  },
  'aemps-cima-ozempic-ficha-tecnica': {
    citation:
      'Agencia Española de Medicamentos y Productos Sanitarios (AEMPS), CIMA. Ficha técnica Ozempic 1 mg solución inyectable en pluma precargada.',
    url: 'https://cima.aemps.es/cima/dochtml/ft/1171251005/FT_1171251005.html',
    locales: ['es']
  },
  'aemps-cima-reandron': {
    citation: 'AEMPS CIMA. Ficha técnica Reandron (FT 66470).',
    url: 'https://cima.aemps.es/cima/dochtml/ft/66470/FT_66470.html',
    locales: ['es']
  },
  'aemps-cima-testex-prolongatum': {
    citation: 'AEMPS CIMA. Ficha técnica Testex Prolongatum (FT 61865).',
    url: 'https://cima.aemps.es/cima/dochtml/ft/61865/FT_61865.html',
    locales: ['es']
  },
  'aemps-ema-hma-glp1-ilegales-2025': {
    citation:
      'Agencia Española de Medicamentos y Productos Sanitarios. La EMA y HMA advierten del aumento de medicamentos ilegales comercializados como análogos de GLP-1. Ref. AEMPS 26/2025, 03/09/2025.',
    url: 'https://www.aemps.gob.es/informa/la-ema-y-hma-advierten-del-aumento-de-medicamentos-ilegales-comercializados-como-analogos-de-glp1/',
    locales: ['pt-BR', 'en', 'es']
  },
  'aemps-notificacion-ram': {
    citation:
      'AEMPS. Notificación de sospechas de reacciones adversas a medicamentos (RAM) de uso humano.',
    url: 'https://www.aemps.gob.es/medicamentos-de-uso-humano/farmacovigilancia-de-medicamentos-de-uso-humano/notificacion-de-sospechas-de-reacciones-adversas-a-medicamentos-ram-de-uso-humano/',
    locales: ['es']
  },
  'aemps-vitamina-d-hipercalcemia-2019': {
    citation:
      'Agencia Española de Medicamentos y Productos Sanitarios. Vitamina D: casos graves de hipercalcemia por sobredosificación en pacientes adultos y en pediatría. Nota MUH (FV) 2/2019, 19/03/2019.',
    url: 'https://www.aemps.gob.es/informa/notasinformativas/medicamentosusohumano-3/seguridad-1/vitamina-d-casos-graves-de-hipercalcemia-por-sobredosificacion-en-pacientes-adultos-y-en-pediatria/',
    locales: ['pt-BR', 'en', 'es']
  },
  'aepd-apps-guidelines-2019': {
    citation:
      'Agencia Española de Protección de Datos. La AEPD publica unas directrices orientadas a aplicaciones (nota de prensa, 17 sep 2019).',
    url: 'https://www.aepd.es/prensa-y-comunicacion/notas-de-prensa/la-aepd-publica-unas-directrices-orientadas-aplicaciones',
    locales: ['es']
  },
  'ahrq-questions-are-the-answer': {
    citation:
      'Agency for Healthcare Research and Quality. Questions Are the Answer: Be More Engaged in Your Healthcare.',
    url: 'https://www.ahrq.gov/questions/be-engaged/index.html',
    locales: ['pt-BR', 'en', 'es']
  },
  'alfawzan-2022-womens-mhealth-privacy': {
    citation:
      "Alfawzan N, Christen M, Spitale G, Biller-Andorno N. Privacy, Data Sharing, and Data Security Policies of Women's mHealth Apps: Scoping Review and Content Analysis. JMIR Mhealth Uhealth. 2022;10(5):e33735. doi:10.2196/33735. PMID 35522465.",
    url: 'https://europepmc.org/article/MED/35522465',
    locales: ['pt-BR', 'en', 'es']
  },
  'ali-popets-2024-privacy-labels': {
    citation:
      "Ali MM, Balash DG, Kodwani M, Kanich C, Aviv AJ. Honesty is the Best Policy: On the Accuracy of Apple Privacy Labels Compared to Apps' Privacy Policies. Proc Priv Enhancing Technol. 2024;(4). doi:10.56553/popets-2024-0111.",
    url: 'https://petsymposium.org/popets/2024/popets-2024-0111.php',
    locales: ['pt-BR', 'en', 'es']
  },
  'android-12-behavior-changes': {
    citation: 'Android Developers. Behavior changes: Android 12.',
    url: 'https://developer.android.com/about/versions/12/behavior-changes-12',
    locales: ['pt-BR', 'en', 'es']
  },
  'android-auto-backup': {
    citation: 'Android Developers. Back up user data with Auto Backup.',
    url: 'https://developer.android.com/identity/data/autobackup',
    locales: ['pt-BR', 'en', 'es']
  },
  'android-data-storage-overview': {
    citation: 'Android Developers. Data and file storage overview.',
    url: 'https://developer.android.com/training/data-storage',
    locales: ['pt-BR', 'en', 'es']
  },
  'android-doze-app-standby': {
    citation: 'Android Developers. Optimize for Doze and App Standby.',
    url: 'https://developer.android.com/training/monitoring-device-state/doze-standby',
    locales: ['pt-BR', 'en', 'es']
  },
  'android-notification-permission': {
    citation: 'Android Developers. Notification runtime permission.',
    url: 'https://developer.android.com/develop/ui/views/notifications/notification-permission',
    locales: ['pt-BR', 'en', 'es']
  },
  'android-notification-runtime-permission': {
    citation: 'Android Developers. Notification runtime permission.',
    url: 'https://developer.android.com/develop/ui/views/notifications/notification-permission',
    locales: ['pt-BR', 'en', 'es']
  },
  'anvisa-mounjaro-falsified-lots-2026': {
    citation:
      'Agência Nacional de Vigilância Sanitária. Anvisa determina apreensão de lotes falsificados de Mounjaro. 10/07/2026.',
    url: 'https://www.gov.br/anvisa/pt-br/assuntos/noticias-anvisa/2026/anvisa-determina-apreensao-de-lotes-falsificados-de-mounjaro-1',
    locales: ['pt-BR']
  },
  'anvisa-peptideos-nao-registrados-2026': {
    citation:
      'Agência Nacional de Vigilância Sanitária. Checamos: peptídeos que prometem milagres NÃO estão registrados na Anvisa. 02/07/2026.',
    url: 'https://www.gov.br/anvisa/pt-br/assuntos/noticias-anvisa/2026/checamos-peptideos-que-prometem-milagres-nao-estao-registrados-na-anvisa',
    locales: ['pt-BR', 'en', 'es']
  },
  'anvisa-rdc-657-2022-qa': {
    citation:
      'Agência Nacional de Vigilância Sanitária. Perguntas & Respostas – RDC nº 657/2022 (v1, 01/09/2022), perguntas 11, 16 e 66.',
    url: 'https://www.gov.br/anvisa/pt-br/assuntos/noticias-anvisa/2022/software-como-dispositivo-medico-perguntas-e-respostas/perguntas-respostas-rdc-657-de-2022-v1-01-09-2022.pdf/@@download/file',
    locales: ['pt-BR']
  },
  'anvisa-rdc-970-2025': {
    citation:
      'Agência Nacional de Vigilância Sanitária. Resolução RDC nº 970, de 19/03/2025 (atualização do Anexo I da Portaria SVS/MS nº 344/1998, Lista C5). Reprodução em Normas Brasil (fonte secundária); conferir o texto no DOU e a RDC mais recente.',
    url: 'https://www.normasbrasil.com.br/norma/resolucao-970-2025_475506.html',
    locales: ['pt-BR']
  },
  'anvisa-soroterapia-2026': {
    citation:
      'Agência Nacional de Vigilância Sanitária. Soroterapia: promessas na internet não substituem evidências científicas. 14/07/2026.',
    url: 'https://www.gov.br/anvisa/pt-br/assuntos/noticias-anvisa/2026/soroterapia-promessas-na-internet-nao-substituem-evidencias-cientificas',
    locales: ['pt-BR']
  },
  'anvisa-tirzepatida-manipulacao-caseira-2026': {
    citation:
      'Agência Nacional de Vigilância Sanitária. Manipulação caseira de tirzepatida NÃO é segura. 23/09/2026.',
    url: 'https://www.gov.br/anvisa/pt-br/assuntos/noticias-anvisa/manipulacao-caseira-de-tirzepatida-nao-e-segura',
    locales: ['pt-BR']
  },
  'anvisa-vigimed': {
    citation:
      'Agência Nacional de Vigilância Sanitária. Notificar eventos adversos de medicamentos e vacinas no VigiMed.',
    url: 'https://www.gov.br/pt-br/servicos/notificar-eventos-adversos-de-medicamentos-e-vacinas-no-vigimed',
    locales: ['pt-BR']
  },
  'aosp-file-based-encryption': {
    citation: 'Android Open Source Project. File-based encryption.',
    url: 'https://source.android.com/docs/security/features/encryption/file-based',
    locales: ['pt-BR', 'en', 'es']
  },
  'apple-app-privacy-details': {
    citation: 'Apple Developer. App Privacy Details on the App Store.',
    url: 'https://developer.apple.com/app-store/app-privacy-details/',
    locales: ['pt-BR', 'en', 'es']
  },
  'apple-data-protection-classes': {
    citation: 'Apple Platform Security. Data protection classes.',
    url: 'https://support.apple.com/guide/security/data-protection-classes-secb010e978a/web',
    locales: ['pt-BR', 'en', 'es']
  },
  'apple-icloud-backup-108770-en': {
    citation: 'Apple. iCloud Backup: what it includes (support article 108770).',
    url: 'https://support.apple.com/en-us/108770',
    locales: ['en']
  },
  'apple-icloud-backup-108770-es': {
    citation:
      'Apple. iCloud Backup: what it includes (support article 108770), versión en español.',
    url: 'https://support.apple.com/es-es/108770',
    locales: ['es']
  },
  'apple-icloud-backup-108770-pt-br': {
    citation:
      'Apple. iCloud Backup: what it includes (support article 108770), versão em português do Brasil.',
    url: 'https://support.apple.com/pt-br/108770',
    locales: ['pt-BR']
  },
  'apple-icloud-backup-optimizing': {
    citation: "Apple Developer. Optimizing your app's data for iCloud backup.",
    url: 'https://developer.apple.com/documentation/foundation/optimizing-your-app-s-data-for-icloud-backup',
    locales: ['pt-BR', 'en', 'es']
  },
  'apple-notification-permission': {
    citation: 'Apple Developer. Asking permission to use notifications.',
    url: 'https://developer.apple.com/documentation/usernotifications/asking-permission-to-use-notifications',
    locales: ['pt-BR', 'en', 'es']
  },
  'apple-time-sensitive-interruption-level': {
    citation: 'Apple Developer. UNNotificationInterruptionLevel.timeSensitive.',
    url: 'https://developer.apple.com/documentation/usernotifications/unnotificationinterruptionlevel/timesensitive',
    locales: ['pt-BR', 'en', 'es']
  },
  'arkalakis-usenix-2024-data-safety': {
    citation:
      "Arkalakis I, Diamantaris M, Moustakas S, Ioannidis S, Polakis J, Ilia P. Abandon All Hope Ye Who Enter Here: A Dynamic, Longitudinal Investigation of Android's Data Safety Section. USENIX Security Symposium 2024.",
    url: 'https://www.usenix.org/conference/usenixsecurity24/presentation/arkalakis',
    locales: ['pt-BR', 'en', 'es']
  },
  'armitage-2020-adherence-apps': {
    citation:
      'Armitage LC, Kassavou A, Sutton S. Do mobile device apps designed to support medication adherence demonstrate efficacy? A systematic review of randomised controlled trials, with meta-analysis. BMJ Open. 2020;10(1):e032045. doi:10.1136/bmjopen-2019-032045. PMID 32005778.',
    url: 'https://pubmed.ncbi.nlm.nih.gov/32005778/',
    locales: ['pt-BR', 'en', 'es']
  },
  'astill-wright-2025-mood-monitoring-adverse-events': {
    citation:
      'Astill Wright L, Monk-Cunliffe J, Guo B, Morriss R. Adverse Events of Mood Monitoring and Ambulatory Assessment in Depression and Bipolar Disorder: Systematic Review and Meta-Analysis. JMIR Ment Health. 2025. doi:10.2196/79500. PMID 41129719.',
    url: 'https://europepmc.org/article/MED/41129719',
    locales: ['pt-BR', 'en', 'es']
  },
  'astill-wright-2026-ambulatory-recommendations': {
    citation:
      'Astill Wright L, Rawsthorne M, Nixon N, Guo B, Morriss R. Recommendations for Research and Clinical Implementation of Ambulatory Assessment, Mood Monitoring, Digital Phenotyping, and Remote Measurement Technology in Mood Disorders. JMIR Ment Health. 2026. doi:10.2196/79501. PMID 42228842.',
    url: 'https://europepmc.org/article/MED/42228842',
    locales: ['pt-BR', 'en', 'es']
  },
  'astill-wright-2026-mood-monitoring-rcts': {
    citation:
      'Astill Wright L, Shajan G, Purewal D, et al. Mood Monitoring, Mood Tracking, and Ambulatory Assessment Interventions in Depression and Bipolar Disorder: Systematic Review and Meta-Analysis of RCTs. JMIR Ment Health. 2026. doi:10.2196/84020. PMID 41499681.',
    url: 'https://europepmc.org/article/MED/41499681',
    locales: ['pt-BR', 'en', 'es']
  },
  'bhasin-2018-endocrine-society-testosterone': {
    citation:
      'Bhasin S, Brito JP, Cunningham GR, et al. Testosterone Therapy in Men With Hypogonadism: An Endocrine Society Clinical Practice Guideline. J Clin Endocrinol Metab. 2018;103(5):1715-1744. doi:10.1210/jc.2018-00229. PMID 29562364.',
    url: 'https://europepmc.org/article/MED/29562364',
    locales: ['pt-BR', 'en', 'es']
  },
  'bi-2026-glp1-depression-meta': {
    citation:
      'Bi Z, Jiao Z, Li J, Fang Z. Glucagon-like peptide-1 receptor agonists and risk of depression: a systematic review and meta-analysis. BMC Psychiatry. 2026;26(1):379. doi:10.1186/s12888-026-08016-x. PMID 41904417.',
    url: 'https://europepmc.org/article/MED/41904417',
    locales: ['pt-BR', 'en', 'es']
  },
  'blanco-2013-lipohypertrophy': {
    citation:
      'Blanco M, Hernández MT, Strauss KW, Amaya M. Prevalence and risk factors of lipohypertrophy in insulin-injecting patients with diabetes. Diabetes Metab. 2013;39(5):445-453. doi:10.1016/j.diabet.2013.05.006. PMID 23886784.',
    url: 'https://pubmed.ncbi.nlm.nih.gov/23886784/',
    locales: ['pt-BR', 'en', 'es']
  },
  'boe-codigo-penal-362-quinquies': {
    citation: 'España. Código Penal (texto consolidado, BOE-A-1995-25444), art. 362 quinquies.',
    url: 'https://www.boe.es/buscar/act.php?id=BOE-A-1995-25444',
    locales: ['es']
  },
  'brandes-2015-question-prompt-lists': {
    citation:
      'Brandes K, Linn AJ, Butow PN, van Weert JCM. The characteristics and effectiveness of Question Prompt List interventions in oncology: a systematic review of the literature. Psychooncology. 2015;24(3):245-252. doi:10.1002/pon.3637. PMID 25082386.',
    url: 'https://pubmed.ncbi.nlm.nih.gov/25082386/',
    locales: ['pt-BR', 'en', 'es']
  },
  'bull-2019-600k-cycles': {
    citation:
      'Bull JR, Rowland SP, Scherwitzl EB, Scherwitzl R, Danielsson KG, Harper J. Real-world menstrual cycle characteristics of more than 600,000 menstrual cycles. NPJ Digit Med. 2019;2:83. doi:10.1038/s41746-019-0152-7. PMID 31482137.',
    url: 'https://europepmc.org/article/MED/31482137',
    locales: ['pt-BR', 'en', 'es']
  },
  'burke-2011-self-monitoring-review': {
    citation:
      'Burke LE, Wang J, Sevick MA. Self-monitoring in weight loss: a systematic review of the literature. J Am Diet Assoc. 2011;111(1):92-102. doi:10.1016/j.jada.2010.10.008. PMID 21185970.',
    url: 'https://pubmed.ncbi.nlm.nih.gov/21185970/',
    locales: ['pt-BR', 'en', 'es']
  },
  'carlsson-petri-2018-semaglutide-popPK': {
    citation:
      'Carlsson Petri KC, Ingwersen SH, Flint A, Zacho J, Overgaard RV. Semaglutide s.c. once-weekly in type 2 diabetes: a population pharmacokinetic analysis. Diabetes Ther. 2018;9(4):1533-1547. doi:10.1007/s13300-018-0458-5. PMID 29907893.',
    url: 'https://pubmed.ncbi.nlm.nih.gov/29907893/',
    locales: ['pt-BR', 'en', 'es']
  },
  'cfm-resolucao-2333-2023': {
    citation: 'Conselho Federal de Medicina. Resolução CFM nº 2.333/2023 (DOU 11/04/2023).',
    url: 'https://sistemas.cfm.org.br/normas/arquivos/resolucoes/BR/2023/2333_2023.pdf',
    locales: ['pt-BR']
  },
  'cochrane-b12-oral-vs-im-2018': {
    citation:
      'Wang H, Li L, Qin LL, Song Y, Vidal-Alaball J, Liu TH. Oral vitamin B12 versus intramuscular vitamin B12 for vitamin B12 deficiency. Cochrane Database Syst Rev. 2018;3:CD004655. doi:10.1002/14651858.CD004655.pub3. PMID 29543316.',
    url: 'https://europepmc.org/article/MED/29543316',
    locales: ['pt-BR', 'en', 'es']
  },
  'cohen-2016-project-healthdesign': {
    citation:
      'Cohen DJ, Keller SR, Hayes GR, Dorr DA, Ash JS, Sittig DF. Integrating Patient-Generated Health Data Into Clinical Care Settings or Clinical Decision-Making: Lessons Learned From Project HealthDesign. JMIR Hum Factors. 2016;3(2):e26. doi:10.2196/humanfactors.5919. PMID 27760726.',
    url: 'https://pubmed.ncbi.nlm.nih.gov/27760726/',
    locales: ['pt-BR', 'en', 'es']
  },
  'conitec-2026-relatorio-1101-testosterona-injetavel': {
    citation:
      'Conitec. Relatório de Recomendação Nº 1.101 – Uso da testosterona injetável em homens e em adolescentes do sexo masculino com hipogonadismo hipogonadotrófico orgânico (maio de 2026).',
    url: 'https://www.gov.br/conitec/pt-br/midias/relatorios/2026/relatorio-de-recomendacao-no-2-001-uso-da-testosterona-injetavel-homens-e-adolescentes/@@display-file/file',
    locales: ['pt-BR']
  },
  'crm-ms-parecer-24-2024': {
    citation:
      'Conselho Regional de Medicina de Mato Grosso do Sul. Parecer CRM/MS nº 24/2024 (cita a Res. CFM nº 2.004/2012, art. 6º). Parecer regional, não resolução federal.',
    url: 'https://sistemas.cfm.org.br/normas/arquivos/pareceres/MS/2024/24_2024.pdf',
    locales: ['pt-BR']
  },
  'cvv-brasil': {
    citation:
      'Centro de Valorização da Vida (CVV). Apoio emocional e prevenção do suicídio: telefone 188, gratuito, 24 h; chat no site.',
    url: 'https://www.cvv.org.br/',
    locales: ['pt-BR']
  },
  'demiris-2019-pghd-clinical-practice': {
    citation:
      'Demiris G, Iribarren SJ, Sward K, Lee S, Yang R. Patient generated health data use in clinical practice: a systematic review. Nurs Outlook. 2019;67(4):311-330. doi:10.1016/j.outlook.2019.04.005. PMID 31277895.',
    url: 'https://pubmed.ncbi.nlm.nih.gov/31277895/',
    locales: ['pt-BR', 'en', 'es']
  },
  'eau-2026-male-hypogonadism': {
    citation:
      'European Association of Urology. EAU Guidelines on Sexual and Reproductive Health, 2026 edition – Male hypogonadism.',
    url: 'https://uroweb.org/guidelines/sexual-and-reproductive-health/chapter/male-hypogonadism',
    locales: ['pt-BR', 'en', 'es']
  },
  'ema-mounjaro-epar-product-information': {
    citation:
      'European Medicines Agency. Mounjaro: EPAR – Product Information (sections 4.5, 4.6).',
    url: 'https://www.ema.europa.eu/en/documents/product-information/mounjaro-epar-product-information_en.pdf',
    locales: ['pt-BR', 'en']
  },
  'ema-mounjaro-epar-product-information-es': {
    citation: 'European Medicines Agency. Mounjaro: EPAR – información del producto.',
    url: 'https://www.ema.europa.eu/es/documents/product-information/mounjaro-epar-product-information_es.pdf',
    locales: ['es']
  },
  'ema-ozempic-epar-product-information': {
    citation:
      'European Medicines Agency. Ozempic: EPAR – Product Information (SmPC sections 4.2 and 4.4).',
    url: 'https://www.ema.europa.eu/en/documents/product-information/ozempic-epar-product-information_en.pdf',
    locales: ['pt-BR', 'en']
  },
  'ema-ozempic-epar-product-information-es': {
    citation:
      'European Medicines Agency. Ozempic: EPAR – Información sobre el producto (ficha técnica, secciones 4.2 y 4.4).',
    url: 'https://www.ema.europa.eu/es/documents/product-information/ozempic-epar-product-information_es.pdf',
    locales: ['es']
  },
  'ema-prac-2024-04': {
    citation:
      'European Medicines Agency. Meeting highlights from the Pharmacovigilance Risk Assessment Committee (PRAC) 8-11 April 2024.',
    url: 'https://www.ema.europa.eu/en/news/meeting-highlights-pharmacovigilance-risk-assessment-committee-prac-8-11-april-2024',
    locales: ['pt-BR', 'en', 'es']
  },
  'fda-aveed-label': {
    citation:
      'U.S. Food and Drug Administration. AVEED (testosterone undecanoate) prescribing information (boxed warning; REMS). DailyMed, setid f80f025b-17d8-40af-8739-20ce07902045.',
    url: 'https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=f80f025b-17d8-40af-8739-20ce07902045',
    locales: ['pt-BR', 'en']
  },
  'fda-besaferx': {
    citation:
      'U.S. Food and Drug Administration. BeSafeRx: Your Source for Online Pharmacy Information.',
    url: 'https://www.fda.gov/drugs/buying-using-medicine-safely/besaferx-your-source-online-pharmacy-information',
    locales: ['en']
  },
  'fda-category-2-bulk-substances-2026': {
    citation:
      'U.S. Food and Drug Administration. Certain Bulk Drug Substances for Use in Compounding that May Present Significant Safety Risks (content current as of 04/22/2026).',
    url: 'https://www.fda.gov/drugs/human-drug-compounding/certain-bulk-drug-substances-use-compounding-may-present-significant-safety-risks',
    locales: ['pt-BR', 'en', 'es']
  },
  'fda-compounded-semaglutide-dosing-errors-2024': {
    citation:
      'U.S. Food and Drug Administration. FDA alerts health care providers, compounders and patients of dosing errors associated with compounded injectable semaglutide products. 26 Jul 2024.',
    url: 'https://www.fda.gov/drugs/human-drug-compounding/fda-alerts-health-care-providers-compounders-and-patients-dosing-errors-associated-compounded',
    locales: ['pt-BR', 'en', 'es']
  },
  'fda-counterfeit-ozempic-alert': {
    citation:
      'U.S. Food and Drug Administration. FDA warns consumers not to use counterfeit Ozempic (semaglutide) found in U.S. drug supply chain.',
    url: 'https://www.fda.gov/drugs/drug-alerts-and-statements/fda-warns-consumers-not-use-counterfeit-ozempic-semaglutide-found-us-drug-supply-chain',
    locales: ['en']
  },
  'fda-cyanocobalamin-hikma-dailymed': {
    citation:
      'U.S. Food and Drug Administration. Cyanocobalamin injection (Hikma) prescribing information. DailyMed, setid a66eb3c4-3e1d-4d49-b963-4fa2334cc9b6 (published 11 May 2026).',
    url: 'https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=a66eb3c4-3e1d-4d49-b963-4fa2334cc9b6',
    locales: ['pt-BR', 'en', 'es']
  },
  'fda-depo-testosterone-label-2025': {
    citation:
      'U.S. Food and Drug Administration. DEPO-TESTOSTERONE (testosterone cypionate) prescribing information (revised September 2025). DailyMed, setid cfbb53d4-b868-4a28-8436-f9112eb01c39.',
    url: 'https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=cfbb53d4-b868-4a28-8436-f9112eb01c39',
    locales: ['pt-BR', 'en', 'es']
  },
  'fda-device-software-policy-2022': {
    citation:
      'U.S. Food and Drug Administration. Policy for Device Software Functions and Mobile Medical Applications. 2022.',
    url: 'https://www.fda.gov/media/80958/download',
    locales: ['pt-BR', 'en', 'es']
  },
  'fda-dsc-glp1-suicidal-2026': {
    citation:
      'U.S. Food and Drug Administration. FDA requests removal of suicidal behavior and ideation warning from glucagon-like peptide-1 receptor agonist (GLP-1 RA) medications. Drug Safety Communication, 13 Jan 2026.',
    url: 'https://www.fda.gov/drugs/drug-safety-communications/fda-requests-removal-suicidal-behavior-and-ideation-warning-glucagon-peptide-1-receptor-agonist-glp',
    locales: ['pt-BR', 'en', 'es']
  },
  'fda-hydroxocobalamin-actavis-dailymed': {
    citation:
      'U.S. Food and Drug Administration. Hydroxocobalamin injection (Actavis) prescribing information. DailyMed, setid a3087a39-f218-4f16-a1e7-17c39bb2eb69.',
    url: 'https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=a3087a39-f218-4f16-a1e7-17c39bb2eb69',
    locales: ['pt-BR', 'en']
  },
  'fda-medwatch': {
    citation:
      'U.S. Food and Drug Administration. Reporting Serious Problems to FDA (MedWatch, Form FDA 3500B).',
    url: 'https://www.fda.gov/safety/medwatch-fda-safety-information-and-adverse-event-reporting-program/reporting-serious-problems-fda',
    locales: ['en']
  },
  'fda-mounjaro-ifu': {
    citation:
      'U.S. Food and Drug Administration. MOUNJARO (tirzepatide) prescribing information and Instructions for Use. DailyMed, setid 0818426a-53eb-4db7-9609-bbae1e7a3964.',
    url: 'https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=0818426a-53eb-4db7-9609-bbae1e7a3964',
    locales: ['pt-BR', 'en', 'es']
  },
  'fda-mounjaro-label': {
    citation:
      'U.S. Food and Drug Administration. MOUNJARO (tirzepatide) prescribing information. DailyMed, setid d2d7da5d-ad07-4228-955f-cf7e355c8cc0.',
    url: 'https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=d2d7da5d-ad07-4228-955f-cf7e355c8cc0',
    locales: ['pt-BR', 'en', 'es']
  },
  'fda-olympia-compounded-recall-2022': {
    citation:
      'U.S. Food and Drug Administration. Olympia Pharmacy Issues Voluntary Nationwide Recall of Seven Compounded Products Due to Being Out-of-Specification. 10 Mar 2022.',
    url: 'https://www.fda.gov/safety/recalls-market-withdrawals-safety-alerts/olympia-pharmacy-issues-voluntary-nationwide-recall-seven-compounded-products-due-being-out',
    locales: ['pt-BR', 'en', 'es']
  },
  'fda-ozempic-label': {
    citation:
      'U.S. Food and Drug Administration. OZEMPIC (semaglutide) prescribing information, section 12.3. DailyMed, setid adec4fd2-6858-4c99-91d4-531f5f2a2d79.',
    url: 'https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=adec4fd2-6858-4c99-91d4-531f5f2a2d79',
    locales: ['pt-BR', 'en', 'es']
  },
  'fda-saxenda-label': {
    citation:
      'U.S. Food and Drug Administration. SAXENDA (liraglutide) prescribing information. DailyMed, setid 3946d389-0926-4f77-a708-0acb8153b143.',
    url: 'https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=3946d389-0926-4f77-a708-0acb8153b143',
    locales: ['pt-BR', 'en', 'es']
  },
  'fda-sharps-disposal': {
    citation:
      'U.S. Food and Drug Administration. Best Way to Get Rid of Used Needles and Other Sharps.',
    url: 'https://www.fda.gov/medical-devices/safely-using-sharps-needles-and-syringes-home-work-and-travel/best-way-get-rid-used-needles-and-other-sharps',
    locales: ['en']
  },
  'fda-testosterone-class-labeling-2025': {
    citation:
      'U.S. Food and Drug Administration. FDA issues class-wide labeling changes for testosterone products. 28 Feb 2025.',
    url: 'https://www.fda.gov/drugs/drug-alerts-and-statements/fda-issues-class-wide-labeling-changes-testosterone-products',
    locales: ['pt-BR', 'en', 'es']
  },
  'fda-unapproved-glp1-concerns-2026': {
    citation:
      "U.S. Food and Drug Administration. FDA's Concerns with Unapproved GLP-1 Drugs Used for Weight Loss (content current as of 10/01/2026).",
    url: 'https://www.fda.gov/drugs/drug-alerts-and-statements/fdas-concerns-unapproved-glp-1-drugs-used-weight-loss',
    locales: ['en']
  },
  'fda-victoza-label': {
    citation:
      'U.S. Food and Drug Administration. VICTOZA (liraglutide) prescribing information. DailyMed, setid 5a9ef4ea-c76a-4d34-a604-27c5b505f5a4.',
    url: 'https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=5a9ef4ea-c76a-4d34-a604-27c5b505f5a4',
    locales: ['pt-BR', 'en', 'es']
  },
  'fda-wegovy-label': {
    citation:
      'U.S. Food and Drug Administration. WEGOVY (semaglutide) prescribing information and Medication Guide. DailyMed, setid ee06186f-2aa3-4990-a760-757579d8f77b.',
    url: 'https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=ee06186f-2aa3-4990-a760-757579d8f77b',
    locales: ['pt-BR', 'en', 'es']
  },
  'fda-xyosted-label': {
    citation:
      'U.S. Food and Drug Administration. XYOSTED (testosterone enanthate) prescribing information. DailyMed, setid 8a3d204c-be26-49e0-8599-0ac12a272e81.',
    url: 'https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=8a3d204c-be26-49e0-8599-0ac12a272e81',
    locales: ['pt-BR', 'en', 'es']
  },
  'fda-zepbound-label': {
    citation:
      'U.S. Food and Drug Administration. ZEPBOUND (tirzepatide) prescribing information. DailyMed, setid 487cd7e7-434c-4925-99fa-aa80b1cc776b.',
    url: 'https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=487cd7e7-434c-4925-99fa-aa80b1cc776b',
    locales: ['pt-BR', 'en']
  },
  'fda-zepbound-prescribing-information-2026': {
    citation:
      'U.S. Food and Drug Administration. ZEPBOUND (tirzepatide) Prescribing Information, revised 02/2026 (sections 7.2, 8.3, 12.3).',
    url: 'https://www.accessdata.fda.gov/drugsatfda_docs/label/2026/217806s042lbl.pdf',
    locales: ['pt-BR', 'en', 'es']
  },
  'frid-2016-fitter-insulin-delivery': {
    citation:
      'Frid AH, Kreugel G, Grassi G, et al. New Insulin Delivery Recommendations. Mayo Clin Proc. 2016;91(9):1231-1255. doi:10.1016/j.mayocp.2016.06.010. PMID 27594187.',
    url: 'https://pubmed.ncbi.nlm.nih.gov/27594187/',
    locales: ['pt-BR', 'en', 'es']
  },
  'frid-2016-insulin-delivery-fitter': {
    citation:
      'Frid AH, Kreugel G, Grassi G, et al. New Insulin Delivery Recommendations. Mayo Clin Proc. 2016;91(9):1231-1255. doi:10.1016/j.mayocp.2016.06.010. PMID 27594187.',
    url: 'https://pubmed.ncbi.nlm.nih.gov/27594187/',
    locales: ['pt-BR', 'en', 'es']
  },
  'ftc-flo-health-2021': {
    citation:
      "Federal Trade Commission. Developer of Popular Women's Fertility-Tracking App Settles FTC Allegations that It Misled Consumers About the Disclosure of their Health Data. 13 Jan 2021.",
    url: 'https://www.ftc.gov/news-events/news/press-releases/2021/01/developer-popular-womens-fertility-tracking-app-settles-ftc-allegations-it-misled-consumers-about',
    locales: ['pt-BR', 'en', 'es']
  },
  'ftc-flo-health-2021-final-order': {
    citation:
      'Federal Trade Commission. FTC Finalizes Order with Flo Health, a Fertility-Tracking App that Shared Sensitive Health Data with Facebook, Google. 22 Jun 2021.',
    url: 'https://www.ftc.gov/news-events/news/press-releases/2021/06/ftc-finalizes-order-flo-health-fertility-tracking-app-shared-sensitive-health-data-facebook-google',
    locales: ['pt-BR', 'en', 'es']
  },
  'ftc-goodrx-2023': {
    citation:
      "Federal Trade Commission. FTC Enforcement Action to Bar GoodRx from Sharing Consumers' Sensitive Health Info for Advertising. 1 Feb 2023.",
    url: 'https://www.ftc.gov/news-events/news/press-releases/2023/02/ftc-enforcement-action-bar-goodrx-sharing-consumers-sensitive-health-info-advertising',
    locales: ['pt-BR', 'en', 'es']
  },
  'garrett-1994-bateman-function': {
    citation:
      'Garrett ER. The Bateman function revisited: a critical reevaluation of the quantitative expressions to characterize concentrations in the one compartment body model as a function of time with first-order invasion and first-order elimination. J Pharmacokinet Biopharm. 1994;22(2):103-128. doi:10.1007/BF02353538. PMID 7815308.',
    url: 'https://pubmed.ncbi.nlm.nih.gov/7815308/',
    locales: ['pt-BR', 'en', 'es']
  },
  'gdpr-regulation-2016-679-en': {
    citation:
      'Regulation (EU) 2016/679 (General Data Protection Regulation), arts. 4, 9, 17 and Recital 26.',
    url: 'https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX:32016R0679',
    locales: ['pt-BR', 'en']
  },
  'gdpr-regulation-2016-679-es': {
    citation:
      'Reglamento (UE) 2016/679 (Reglamento General de Protección de Datos), arts. 4, 9, 17 y considerando 26.',
    url: 'https://eur-lex.europa.eu/legal-content/ES/TXT/HTML/?uri=CELEX:32016R0679',
    locales: ['es']
  },
  'gibbons-2021-cochrane-prom-feedback': {
    citation:
      'Gibbons C, Porter I, Gonçalves-Bradley DC, et al. Routine provision of feedback from patient-reported outcome measurements to healthcare providers and patients in clinical practice. Cochrane Database Syst Rev. 2021;10(10):CD011589. doi:10.1002/14651858.CD011589.pub2. PMID 34637526.',
    url: 'https://pubmed.ncbi.nlm.nih.gov/34637526/',
    locales: ['pt-BR', 'en', 'es']
  },
  'greenhalgh-2018-proms-communication': {
    citation:
      'Greenhalgh J, Gooding K, Gibbons E, et al. How do patient reported outcome measures (PROMs) support clinician-patient communication and patient care? A realist synthesis. J Patient Rep Outcomes. 2018;2:42. doi:10.1186/s41687-018-0061-6. PMID 30294712.',
    url: 'https://pubmed.ncbi.nlm.nih.gov/30294712/',
    locales: ['pt-BR', 'en', 'es']
  },
  'grieger-2020-cycle-length-app': {
    citation:
      'Grieger JA, Norman RJ. Menstrual Cycle Length and Patterns in a Global Cohort of Women Using a Mobile Phone App. J Med Internet Res. 2020;22(6):e17109. doi:10.2196/17109. PMID 32442161.',
    url: 'https://europepmc.org/article/MED/32442161',
    locales: ['pt-BR', 'en', 'es']
  },
  'grundy-bmj-2019-medicines-apps': {
    citation:
      'Grundy Q, Chiu K, Held F, Continella A, Bero L, Holz R. Data sharing practices of medicines related apps and the mobile ecosystem: traffic, content, and network analysis. BMJ. 2019;364:l920. doi:10.1136/bmj.l920. PMID 30894349.',
    url: 'https://pubmed.ncbi.nlm.nih.gov/30894349/',
    locales: ['pt-BR', 'en', 'es']
  },
  'han-2026-glp1-psychiatric-rct-meta': {
    citation:
      'Han S, Yang Y, Liu Z, et al. Association of GLP-1 Receptor Agonist Use With Risk of Psychiatric Disorders: A Systematic Review and Meta-Analysis of Randomised Controlled Trials. Diabetes Obes Metab. 2026;28(6):5011-5019. doi:10.1111/dom.70692. PMID 41852258.',
    url: 'https://europepmc.org/article/MED/41852258',
    locales: ['pt-BR', 'en', 'es']
  },
  'hhs-access-right-health-apps': {
    citation:
      'U.S. Department of Health and Human Services, Office for Civil Rights. The access right, health apps, & APIs.',
    url: 'https://web.archive.org/web/20251122092709/https://www.hhs.gov/hipaa/for-professionals/privacy/guidance/access-right-health-apps-apis/index.html',
    locales: ['pt-BR', 'en', 'es']
  },
  'hhs-hipaa-personal-cell-phone': {
    citation:
      'U.S. Department of Health and Human Services, Office for Civil Rights. Protecting the Privacy and Security of Your Health Information When Using Your Personal Cell Phone or Tablet.',
    url: 'https://www.hhs.gov/hipaa/for-professionals/privacy/guidance/cell-phone-hipaa/index.html',
    locales: ['pt-BR', 'en', 'es']
  },
  'hohl-2026-sbem-sbu-abemss-hypogonadism': {
    citation:
      'Hohl A, Lopes L, Ronsoni MF, et al. Care of Patients with Male Hypogonadism: A Joint Position Statement from the Brazilian Society of Endocrinology and Metabolism (SBEM), the Brazilian Society of Urology (SBU), and the Brazilian Association for Sexual Medicine and Health (ABEMSS). Int Braz J Urol. 2026;52(3):e20250610. doi:10.1590/s1677-5538.ibju.2025.0610. PMID 41678706.',
    url: 'https://europepmc.org/article/MED/41678706',
    locales: ['pt-BR']
  },
  'huckvale-jama-netw-open-2019-depression-smoking-apps': {
    citation:
      'Huckvale K, Torous J, Larsen ME. Assessment of the Data Sharing and Privacy Practices of Smartphone Apps for Depression and Smoking Cessation. JAMA Netw Open. 2019;2(4):e192542. doi:10.1001/jamanetworkopen.2019.2542. PMID 31002321.',
    url: 'https://pubmed.ncbi.nlm.nih.gov/31002321/',
    locales: ['pt-BR', 'en', 'es']
  },
  'ichikawa-2022-injection-education-lipohypertrophy': {
    citation:
      'Ichikawa M, et al. Efficacy of education on injection technique for patients diagnosed with diabetes with lipohypertrophy: systematic review and meta-analysis. BMJ Open. 2022;12(3):e055529. doi:10.1136/bmjopen-2021-055529. PMID 35256444.',
    url: 'https://pubmed.ncbi.nlm.nih.gov/35256444/',
    locales: ['pt-BR', 'en', 'es']
  },
  'inacio-2017-patient-reporting-pharmacovigilance': {
    citation:
      'Inácio P, Cavaco A, Airaksinen M. The value of patient reporting to the pharmacovigilance system: a systematic review. Br J Clin Pharmacol. 2017;83(2):227-246. doi:10.1111/bcp.13098. PMID 27558545.',
    url: 'https://pubmed.ncbi.nlm.nih.gov/27558545/',
    locales: ['pt-BR', 'en', 'es']
  },
  'ismp-error-prone-abbreviations-2024': {
    citation:
      'Institute for Safe Medication Practices. ISMP List of Error-Prone Abbreviations, Symbols, and Dose Designations. 2024.',
    url: 'https://online.ecri.org/hubfs/ISMP/Resources/ISMP_ErrorProneAbbreviation_List.pdf',
    locales: ['pt-BR', 'en', 'es']
  },
  'jastreboff-2022-surmount1': {
    citation:
      'Jastreboff AM, Aronne LJ, Ahmad NN, et al. Tirzepatide Once Weekly for the Treatment of Obesity. N Engl J Med. 2022;387(3):205-216. doi:10.1056/NEJMoa2206038. PMID 35658024.',
    url: 'https://pubmed.ncbi.nlm.nih.gov/35658024/',
    locales: ['pt-BR', 'en', 'es']
  },
  'johnson-2018-apps-calendar-ovulation': {
    citation:
      'Johnson S, Marriott L, Zinaman M. Can apps and calendar methods predict ovulation with accuracy? Curr Med Res Opin. 2018;34(9):1587-1594. doi:10.1080/03007995.2018.1475348. PMID 29749274.',
    url: 'https://europepmc.org/article/MED/29749274',
    locales: ['pt-BR', 'en', 'es']
  },
  'kanellakis-2023-menstrual-weight': {
    citation:
      'Kanellakis S, et al. Changes in body weight and body composition during the menstrual cycle. Am J Hum Biol. 2023;35:e23951. doi:10.1002/ajhb.23951. PMID 37395124.',
    url: 'https://europepmc.org/article/MED/37395124',
    locales: ['pt-BR', 'en', 'es']
  },
  'kim-2025-mhealth-adherence': {
    citation:
      'Kim SK, Park SY, Hwang HR, Moon SH, Park JW. Effectiveness of Mobile Health Intervention in Medication Adherence: a Systematic Review and Meta-Analysis. J Med Syst. 2025;49:13. doi:10.1007/s10916-024-02135-2. PMID 39821698.',
    url: 'https://pubmed.ncbi.nlm.nih.gov/39821698/',
    locales: ['pt-BR', 'en', 'es']
  },
  'klonoff-2025-fitter-forward': {
    citation:
      'Klonoff DC, Berard L, Franco DR, Gentile S, et al. Advance Insulin Injection Technique and Education With FITTER Forward Expert Recommendations. Mayo Clin Proc. 2025;100(4):682-699. doi:10.1016/j.mayocp.2025.01.004. PMID 40180487.',
    url: 'https://pubmed.ncbi.nlm.nih.gov/40180487/',
    locales: ['pt-BR', 'en', 'es']
  },
  'lambson-2023-compounded-semaglutide-errors': {
    citation:
      'Lambson JE, Flegal SC, Johnson AR. Administration errors of compounded semaglutide reported to a poison control center—Case series. J Am Pharm Assoc (2003). 2023;63(5):1643-1645. doi:10.1016/j.japh.2023.06.017. PMID 37392810.',
    url: 'https://pubmed.ncbi.nlm.nih.gov/37392810/',
    locales: ['pt-BR', 'en', 'es']
  },
  'lancaster-2018-ehealth-self-monitoring': {
    citation:
      'Lancaster K, Abuzour A, Khaira M, et al. The Use and Effects of Electronic Health Tools for Patient Self-Monitoring and Reporting of Outcomes Following Medication Use: Systematic Review. J Med Internet Res. 2018;20(12):e294. doi:10.2196/jmir.9284. PMID 30563822.',
    url: 'https://pubmed.ncbi.nlm.nih.gov/30563822/',
    locales: ['pt-BR', 'en', 'es']
  },
  'lecube-2024-giro-2': {
    citation: 'Lecube A, et al. Guía Española GIRO, versión 2.0 (noviembre de 2024).',
    url: 'https://www.fesemi.org/sites/default/files/documentos/publicaciones/guia_giro_2a_edicion_26nov2024.pdf',
    locales: ['es']
  },
  'lei-9965-2000': {
    citation: 'Brasil. Lei nº 9.965, de 27 de abril de 2000.',
    url: 'https://www.planalto.gov.br/ccivil_03/leis/l9965.htm',
    locales: ['pt-BR']
  },
  'lgpd-lei-13709-2018': {
    citation:
      'Brasil. Lei nº 13.709, de 14 de agosto de 2018 (Lei Geral de Proteção de Dados Pessoais), arts. 5º, 11, 12, 13 e 18.',
    url: 'https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709.htm',
    locales: ['pt-BR', 'en', 'es']
  },
  'look-2025-surmount1-body-composition': {
    citation:
      'Look M, Dunn JP, Kushner RF, et al. Body composition changes during weight reduction with tirzepatide in the SURMOUNT-1 study of adults with obesity or overweight. Diabetes Obes Metab. 2025;27(5):2720-2729. doi:10.1111/dom.16275. PMID 39996356.',
    url: 'https://europepmc.org/article/MED/39996356',
    locales: ['pt-BR', 'en', 'es']
  },
  'lordon-2020-pghd-patient-clinician': {
    citation:
      'Lordon RJ, Mikles SP, Kneale L, et al. How patient-generated health data and patient-reported outcomes affect patient-clinician relationships: a systematic review. Health Informatics J. 2020;26(4):2689-2706. doi:10.1177/1460458220928184. PMID 32567460.',
    url: 'https://pubmed.ncbi.nlm.nih.gov/32567460/',
    locales: ['pt-BR', 'en', 'es']
  },
  'mader-2026-lipohypertrophy-risk-factors': {
    citation:
      'Mader JK, Fornengo R, Hassoun A, et al. Risk factors for Lipohypertrophy in People With Insulin-Treated Diabetes: A Systematic Meta-Analysis. J Diabetes Sci Technol. 2026;20(4):1342-1352. doi:10.1177/19322968251325569. PMID 40109173.',
    url: 'https://pubmed.ncbi.nlm.nih.gov/40109173/',
    locales: ['pt-BR', 'en', 'es']
  },
  'mdcg-2019-11-software': {
    citation:
      'Medical Device Coordination Group. MDCG 2019-11 rev.1: Qualification and classification of software (rev. June 2025).',
    url: 'https://health.ec.europa.eu/document/download/b45335c5-1679-4c71-a91c-fc7a4d37f12b_en?filename=mdcg_2019_11_en.pdf',
    locales: ['en', 'es']
  },
  'mhra-glp1-medicines-2026': {
    citation:
      'Medicines and Healthcare products Regulatory Agency. GLP-1 medicines for weight loss and diabetes: what you need to know (last updated 5 Feb 2026).',
    url: 'https://www.gov.uk/government/publications/glp-1-medicines-for-weight-loss-and-diabetes-what-you-need-to-know/glp-1-medicines-for-weight-loss-and-diabetes-what-you-need-to-know',
    locales: ['pt-BR', 'en', 'es']
  },
  'microsoft-csv-utf8-excel': {
    citation: 'Microsoft Support. Opening CSV UTF-8 files correctly in Excel.',
    url: 'https://support.microsoft.com/en-us/office/open-csv-utf-8-files-correctly-in-excel-8a935af5-3416-4edd-ba7e-3dfd2bc4a032',
    locales: ['pt-BR', 'en', 'es']
  },
  'microsoft-import-export-text-csv': {
    citation: 'Microsoft Support. Import or export text (.txt or .csv) files.',
    url: 'https://support.microsoft.com/en-us/office/import-or-export-text-txt-or-csv-files-5250ac4c-663c-47ce-937b-339e391393ba',
    locales: ['pt-BR', 'en', 'es']
  },
  'mozaffarian-2025-glp1-nutrition-advisory': {
    citation:
      'Mozaffarian D, Agarwal M, Aggarwal M, et al. Nutritional priorities to support GLP-1 therapy for obesity: a joint Advisory from the American College of Lifestyle Medicine, the American Society for Nutrition, the Obesity Medicine Association, and The Obesity Society. Obesity (Silver Spring). 2025;33(8):1475-1503. doi:10.1002/oby.24336. PMID 40445127.',
    url: 'https://europepmc.org/article/PMC/PMC12304835',
    locales: ['pt-BR', 'en', 'es']
  },
  'mulhall-2018-aua-testosterone-deficiency': {
    citation:
      'Mulhall JP, Trost LW, Brannigan RE, et al. Evaluation and Management of Testosterone Deficiency: AUA Guideline. J Urol. 2018;200(2):423-432. doi:10.1016/j.juro.2018.03.115. PMID 29601923.',
    url: 'https://www.auanet.org/guidelines-and-quality/guidelines/testosterone-deficiency-guideline',
    locales: ['pt-BR', 'en', 'es']
  },
  'muttenthaler-2021-peptide-drug-discovery': {
    citation:
      'Muttenthaler M, King GF, Adams DJ, Alewood PF. Trends in peptide drug discovery. Nat Rev Drug Discov. 2021;20(4):309-325. doi:10.1038/s41573-020-00135-8. PMID 33536635.',
    url: 'https://pubmed.ncbi.nlm.nih.gov/33536635/',
    locales: ['pt-BR', 'en', 'es']
  },
  'myin-germeys-2018-experience-sampling': {
    citation:
      'Myin-Germeys I, Kasanova Z, Vaessen T, et al. Experience sampling methodology in mental health research: new insights and technical developments. World Psychiatry. 2018;17(2):123-132. doi:10.1002/wps.20513. PMID 29856567.',
    url: 'https://europepmc.org/article/MED/29856567',
    locales: ['pt-BR', 'en', 'es']
  },
  'nauck-2011-glp1-tachyphylaxis': {
    citation:
      'Nauck MA, Kemmeries G, Holst JJ, Meier JJ. Rapid tachyphylaxis of the glucagon-like peptide 1-induced deceleration of gastric emptying in humans. Diabetes. 2011;60(5):1561-1565. doi:10.2337/db10-0474. PMID 21430088.',
    url: 'https://europepmc.org/article/PMC/PMC3292331',
    locales: ['pt-BR', 'en', 'es']
  },
  'neeland-2024-lean-mass-glp1': {
    citation:
      'Neeland IJ, Linge J, Birkenfeld AL. Changes in lean body mass with glucagon-like peptide-1-based therapies and mitigation strategies. Diabetes Obes Metab. 2024;26(Suppl 4):16-27. doi:10.1111/dom.15728. PMID 38937282.',
    url: 'https://europepmc.org/article/MED/38937282',
    locales: ['pt-BR', 'en', 'es']
  },
  'nhlbi-healthy-weight': {
    citation:
      'National Heart, Lung, and Blood Institute. Healthy Weight (how to measure waist circumference).',
    url: 'https://www.nhlbi.nih.gov/health/heart-healthy-living/healthy-weight',
    locales: ['pt-BR', 'en', 'es']
  },
  'nice-ng239-b12-2024': {
    citation:
      'National Institute for Health and Care Excellence. Vitamin B12 deficiency in over 16s: diagnosis and management (NG239). 6 Mar 2024.',
    url: 'https://www.nice.org.uk/guidance/ng239/chapter/Recommendations',
    locales: ['pt-BR', 'en', 'es']
  },
  'nieuwlaat-2014-cochrane-adherence': {
    citation:
      'Nieuwlaat R, Wilczynski N, Navarro T, et al. Interventions for enhancing medication adherence. Cochrane Database Syst Rev. 2014;(11):CD000011. doi:10.1002/14651858.CD000011.pub4. PMID 25412402.',
    url: 'https://pubmed.ncbi.nlm.nih.gov/25412402/',
    locales: ['pt-BR', 'en', 'es']
  },
  notificaram: {
    citation:
      'AEMPS. notificaRAM: notificación de sospechas de reacciones adversas a medicamentos por la ciudadanía.',
    url: 'https://www.notificaram.es/',
    locales: ['es']
  },
  'novo-nordisk-br-ozempic-bula-hcp': {
    citation:
      'Novo Nordisk Brasil. Ozempic® – Bula Profissional de Saúde (aprovada pela Anvisa em 17/04/2026).',
    url: 'https://www.novonordisk.com.br/content/dam/nncorp/br/pt/pdfs/bulas/hcp/Ozempic_3mL_1mg_Bula_Profissional.pdf',
    locales: ['pt-BR']
  },
  'onc-pghd-white-paper-2018': {
    citation:
      'Accenture Federal Services for the Office of the National Coordinator for Health IT. Conceptualizing a Data Infrastructure for the Capture, Use, and Sharing of Patient-Generated Health Data in Care Delivery and Research through 2024 (White Paper). January 2018.',
    url: 'https://web.archive.org/web/20231227022146/https://www.healthit.gov/sites/default/files/onc_pghd_final_white_paper.pdf',
    locales: ['pt-BR', 'en', 'es']
  },
  'patel-2021-digital-self-monitoring': {
    citation:
      'Patel ML, Wakayama LN, Bennett GG. Self-Monitoring via Digital Health in Weight Loss Interventions: A Systematic Review Among Adults with Overweight or Obesity. Obesity (Silver Spring). 2021;29(3):478-499. doi:10.1002/oby.23088. PMID 33624440.',
    url: 'https://pubmed.ncbi.nlm.nih.gov/33624440/',
    locales: ['pt-BR', 'en', 'es']
  },
  'petri-2018-semaglutide-exposure-response': {
    citation:
      'Petri KCC, Ingwersen SH, Flint A, Zacho J, Overgaard RV. Exposure-response analysis for evaluation of semaglutide dose levels in type 2 diabetes. Diabetes Obes Metab. 2018;20(9):2238-2245. doi:10.1111/dom.13358. PMID 29748996.',
    url: 'https://europepmc.org/article/PMC/PMC6099226',
    locales: ['pt-BR', 'en', 'es']
  },
  'rfc-4180': {
    citation:
      'Shafranovich Y. Common Format and MIME Type for Comma-Separated Values (CSV) Files. RFC 4180. IETF; October 2005.',
    url: 'https://www.rfc-editor.org/rfc/rfc4180',
    locales: ['pt-BR', 'en', 'es']
  },
  'rodriguez-2025-glp1-discontinuation': {
    citation:
      'Rodriguez PJ, Zhang V, Gratzl S, et al. Discontinuation and Reinitiation of Dual-Labeled GLP-1 Receptor Agonists Among US Adults With Overweight or Obesity. JAMA Netw Open. 2025;8(1):e2457349. doi:10.1001/jamanetworkopen.2024.57349. PMID 39888616.',
    url: 'https://pubmed.ncbi.nlm.nih.gov/39888616/',
    locales: ['pt-BR', 'en', 'es']
  },
  'rubino-2020-obesity-stigma-consensus': {
    citation:
      'Rubino F, Puhl RM, Cummings DE, et al. Joint international consensus statement for ending stigma of obesity. Nat Med. 2020;26(4):485-497. doi:10.1038/s41591-020-0803-x. PMID 32127716.',
    url: 'https://europepmc.org/article/MED/32127716',
    locales: ['pt-BR', 'en', 'es']
  },
  'samu-192': {
    citation: 'Ministério da Saúde (Brasil). Serviço de Atendimento Móvel de Urgência (SAMU 192).',
    url: 'https://www.gov.br/saude/pt-br/composicao/saes/samu-192',
    locales: ['pt-BR']
  },
  'sanidad-linea-024': {
    citation:
      'Ministerio de Sanidad (España). Línea 024 (gratuita, confidencial, 24 h); 112 ante una emergencia vital inminente.',
    url: 'https://www.sanidad.gob.es/linea024/home.htm',
    locales: ['es']
  },
  'sbd-diretriz-tecnicas-insulina': {
    citation:
      'Sociedade Brasileira de Diabetes. Técnicas de aplicação de insulina (Diretriz SBD). doi:10.29327/557753.2022-4.',
    url: 'https://diretriz.diabetes.org.br/tecnicas-de-aplicacao-de-insulina/',
    locales: ['pt-BR']
  },
  'schneck-urva-2024-tirzepatide-popPK': {
    citation:
      'Schneck K, Urva S. Population pharmacokinetics of the GIP/GLP receptor agonist tirzepatide. CPT Pharmacometrics Syst Pharmacol. 2024;13(3):494-503. doi:10.1002/psp4.13099. PMID 38356317.',
    url: 'https://pubmed.ncbi.nlm.nih.gov/38356317/',
    locales: ['pt-BR', 'en', 'es']
  },
  'shipp-2020-period-app-privacy': {
    citation:
      'Shipp L, Blasco J. How private is your period?: A systematic analysis of menstrual app privacy policies. Proc Priv Enhancing Technol. 2020;2020(4):491-510. doi:10.2478/popets-2020-0083.',
    url: 'https://petsymposium.org/popets/2020/popets-2020-0083.php',
    locales: ['pt-BR', 'en', 'es']
  },
  'sievenpiper-2026-glp1-delphi-consensus': {
    citation:
      'Sievenpiper JL, Ard J, Blüher M, et al. Nutritional and lifestyle supportive care recommendations for management of obesity with GLP-1-based therapies: an expert consensus statement using a modified Delphi approach. Obes Pillars. 2026;17:100228. doi:10.1016/j.obpill.2025.100228. PMID 41502845.',
    url: 'https://europepmc.org/article/MED/41502845',
    locales: ['pt-BR', 'en', 'es']
  },
  'sigre-faq': {
    citation: 'SIGRE. Preguntas frecuentes.',
    url: 'https://sigre.es/preguntas-frecuentes/',
    locales: ['es']
  },
  'skelley-2024-tirzepatide-oral-contraception': {
    citation:
      'Skelley JW, Swearengin K, York AL, Glover LH. The impact of tirzepatide and glucagon-like peptide 1 receptor agonists on oral hormonal contraception. J Am Pharm Assoc (2003). 2024;64(1):204-211.e4. doi:10.1016/j.japh.2023.10.037. PMID 37940101.',
    url: 'https://europepmc.org/article/MED/37940101',
    locales: ['pt-BR', 'en', 'es']
  },
  'stein-bruggemann-2025-cycle-body-composition': {
    citation:
      'Stein-Brüggemann D, et al. Are Body Composition Estimates Affected by the Menstrual Cycle in Females With or Without Hormonal Contraception? Eur J Sport Sci. 2025;25:e12283. doi:10.1002/ejsc.12283. PMID 40254779.',
    url: 'https://europepmc.org/article/MED/40254779',
    locales: ['pt-BR', 'en', 'es']
  },
  'tangari-bmj-2021-mobile-health-privacy': {
    citation:
      'Tangari G, Ikram M, Ijaz K, Kaafar MA, Berkovsky S. Mobile health and privacy: cross sectional study. BMJ. 2021;373:n1248. doi:10.1136/bmj.n1248. PMID 34135009.',
    url: 'https://pubmed.ncbi.nlm.nih.gov/34135009/',
    locales: ['pt-BR', 'en', 'es']
  },
  'taylor-2023-precision-dosing-tutorial': {
    citation:
      'Taylor ZL, Poweleit EA, Paice K, et al. Tutorial on model selection and validation of model input into precision dosing software for model-informed precision dosing. CPT Pharmacometrics Syst Pharmacol. 2023;12(12):1827-1845. doi:10.1002/psp4.13056. PMID 37771190.',
    url: 'https://pubmed.ncbi.nlm.nih.gov/37771190/',
    locales: ['pt-BR', 'en', 'es']
  },
  'thakkar-2016-text-messaging-adherence': {
    citation:
      'Thakkar J, Kurup R, Laba TL, et al. Mobile Telephone Text Messaging for Medication Adherence in Chronic Disease: A Meta-analysis. JAMA Intern Med. 2016;176(3):340-349. doi:10.1001/jamainternmed.2015.7667. PMID 26831740.',
    url: 'https://pubmed.ncbi.nlm.nih.gov/26831740/',
    locales: ['pt-BR', 'en', 'es']
  },
  'tiase-2020-pghd-ehr-integration': {
    citation:
      'Tiase VL, Hull W, McFarland MM, et al. Patient-generated health data and electronic health record integration: a scoping review. JAMIA Open. 2020;3(4):619-627. doi:10.1093/jamiaopen/ooaa052. PMID 33758798.',
    url: 'https://pubmed.ncbi.nlm.nih.gov/33758798/',
    locales: ['pt-BR', 'en', 'es']
  },
  'urbina-glp1-micronutrients-2026': {
    citation:
      'Urbina J, Salinas-Ruiz LE, Valenciano C, Clapp B. Micronutrient and Nutritional Deficiencies Associated With GLP-1 Receptor Agonist Therapy: A Narrative Review. Clin Obes. 2026;16(1):e70070. doi:10.1111/cob.70070. PMID 41549912.',
    url: 'https://europepmc.org/article/MED/41549912',
    locales: ['pt-BR', 'en', 'es']
  },
  'usada-2026-wada-list-changes': {
    citation: "U.S. Anti-Doping Agency. What's new on the 2026 WADA Prohibited List.",
    url: 'https://www.usada.org/spirit-of-sport/2026-wada-prohibited-list/',
    locales: ['pt-BR', 'en', 'es']
  },
  'valerio-2025-brazilian-obesity-guideline': {
    citation:
      'Valerio CM, et al. 2025 Brazilian evidence-based guideline on the management of obesity (ABESO, SBD, SBEM, SBC, ABS). Diabetol Metab Syndr. 2025;17:432. doi:10.1186/s13098-025-01954-8.',
    url: 'https://abeso.org.br/wp-content/uploads/2025/12/13098_2025_Article_1954-1.pdf',
    locales: ['pt-BR']
  },
  'wada-prohibited-list-2026': {
    citation: 'World Anti-Doping Agency. The 2026 Prohibited List (in force 1 January 2026).',
    url: 'https://www.wada-ama.org/en/prohibited-list',
    locales: ['pt-BR', 'en', 'es']
  },
  'wadden-2024-step-psychiatric-safety': {
    citation:
      'Wadden TA, Brown GK, Egebjerg C, et al. Psychiatric Safety of Semaglutide for Weight Management in People Without Known Major Psychopathology: Post Hoc Analysis of the STEP 1, 2, 3, and 5 Trials. JAMA Intern Med. 2024;184(11):1290-1300. doi:10.1001/jamainternmed.2024.4346. PMID 39226070.',
    url: 'https://europepmc.org/article/MED/39226070',
    locales: ['pt-BR', 'en', 'es']
  },
  'wadden-2026-surmount-psychiatric-safety': {
    citation:
      'Wadden TA, Oquendo MA, Kushner RF, et al. Psychiatric Safety of Tirzepatide in People With Obesity and No Known Major Psychopathology: A Post Hoc Analysis of SURMOUNT. Obesity (Silver Spring). 2026;34(3):565-578. doi:10.1002/oby.70122. PMID 41537305.',
    url: 'https://europepmc.org/article/MED/41537305',
    locales: ['pt-BR', 'en', 'es']
  },
  'west-2018-chi-pghd-barriers': {
    citation:
      "West P, Van Kleek M, Giordano R, Weal M, Shadbolt N. Common Barriers to the Use of Patient-Generated Data Across Clinical Settings. In: Proceedings of the 2018 CHI Conference on Human Factors in Computing Systems (CHI '18). ACM; 2018. Paper 484. doi:10.1145/3173574.3174058",
    url: 'https://doi.org/10.1145/3173574.3174058',
    locales: ['pt-BR', 'en', 'es']
  },
  'who-2011-waist-circumference': {
    citation:
      'World Health Organization. Waist Circumference and Waist–Hip Ratio: Report of a WHO Expert Consultation, Geneva, 8–11 December 2008. Geneva: WHO; 2011. ISBN 9789241501491.',
    url: 'https://www.who.int/publications/i/item/9789241501491',
    locales: ['pt-BR', 'en', 'es']
  },
  'who-5-index-2024': {
    citation:
      'World Health Organization. The World Health Organization-Five Well-Being Index (WHO-5). Geneva: WHO; 2 October 2024. WHO/UCN/MSD/MHE/2024.01.',
    url: 'https://www.who.int/publications/m/item/WHO-UCN-MSD-MHE-2024.01',
    locales: ['pt-BR', 'en', 'es']
  },
  'who-medication-safety-transitions-2019': {
    citation:
      'World Health Organization. Medication safety in transitions of care: technical report. WHO/UHC/SDS/2019.9. Geneva: WHO; 2019.',
    url: 'https://www.who.int/publications/i/item/WHO-UHC-SDS-2019.9',
    locales: ['pt-BR', 'en', 'es']
  },
  'who-medication-without-harm': {
    citation:
      'World Health Organization. Medication Without Harm: WHO Global Patient Safety Challenge.',
    url: 'https://www.who.int/initiatives/medication-without-harm',
    locales: ['pt-BR', 'en', 'es']
  },
  'wilding-2021-step1': {
    citation:
      'Wilding JPH, Batterham RL, Calanna S, et al. Once-Weekly Semaglutide in Adults with Overweight or Obesity. N Engl J Med. 2021;384(11):989-1002. doi:10.1056/NEJMoa2032183. PMID 33567185.',
    url: 'https://pubmed.ncbi.nlm.nih.gov/33567185/',
    locales: ['pt-BR', 'en', 'es']
  },
  'zheng-2015-self-weighing-review': {
    citation:
      'Zheng Y, Klem ML, Sereika SM, Danford CA, Ewing LJ, Burke LE. Self-weighing in weight management: a systematic literature review. Obesity (Silver Spring). 2015;23(2):256-265. doi:10.1002/oby.20946. PMID 25521523.',
    url: 'https://pubmed.ncbi.nlm.nih.gov/25521523/',
    locales: ['pt-BR', 'en', 'es']
  }
} as const satisfies Record<string, GuideSource>

/** A source id that exists in {@link GUIDE_SOURCES}. */
export type GuideSourceId = keyof typeof GUIDE_SOURCES
