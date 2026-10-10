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
  'aemps-cima-mounjaro-ficha-tecnica': {
    citation:
      'Agencia Española de Medicamentos y Productos Sanitarios (AEMPS), CIMA. Ficha técnica Mounjaro 10 mg solución inyectable en pluma precargada.',
    url: 'https://cima.aemps.es/cima/dochtml/ft/1221685011/FT_1221685011.html',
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
  'brandes-2015-question-prompt-lists': {
    citation:
      'Brandes K, Linn AJ, Butow PN, van Weert JCM. The characteristics and effectiveness of Question Prompt List interventions in oncology: a systematic review of the literature. Psychooncology. 2015;24(3):245-252. doi:10.1002/pon.3637. PMID 25082386.',
    url: 'https://pubmed.ncbi.nlm.nih.gov/25082386/',
    locales: ['pt-BR', 'en', 'es']
  },
  'cohen-2016-project-healthdesign': {
    citation:
      'Cohen DJ, Keller SR, Hayes GR, Dorr DA, Ash JS, Sittig DF. Integrating Patient-Generated Health Data Into Clinical Care Settings or Clinical Decision-Making: Lessons Learned From Project HealthDesign. JMIR Hum Factors. 2016;3(2):e26. doi:10.2196/humanfactors.5919. PMID 27760726.',
    url: 'https://pubmed.ncbi.nlm.nih.gov/27760726/',
    locales: ['pt-BR', 'en', 'es']
  },
  'demiris-2019-pghd-clinical-practice': {
    citation:
      'Demiris G, Iribarren SJ, Sward K, Lee S, Yang R. Patient generated health data use in clinical practice: a systematic review. Nurs Outlook. 2019;67(4):311-330. doi:10.1016/j.outlook.2019.04.005. PMID 31277895.',
    url: 'https://pubmed.ncbi.nlm.nih.gov/31277895/',
    locales: ['pt-BR', 'en', 'es']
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
  'fda-device-software-policy-2022': {
    citation:
      'U.S. Food and Drug Administration. Policy for Device Software Functions and Mobile Medical Applications. 2022.',
    url: 'https://www.fda.gov/media/80958/download',
    locales: ['en']
  },
  'fda-medwatch': {
    citation:
      'U.S. Food and Drug Administration. Reporting Serious Problems to FDA (MedWatch, Form FDA 3500B).',
    url: 'https://www.fda.gov/safety/medwatch-fda-safety-information-and-adverse-event-reporting-program/reporting-serious-problems-fda',
    locales: ['en']
  },
  'fda-mounjaro-label': {
    citation:
      'U.S. Food and Drug Administration. MOUNJARO (tirzepatide) prescribing information. DailyMed, setid d2d7da5d-ad07-4228-955f-cf7e355c8cc0.',
    url: 'https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=d2d7da5d-ad07-4228-955f-cf7e355c8cc0',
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
  'fda-unapproved-glp1-concerns-2026': {
    citation:
      "U.S. Food and Drug Administration. FDA's Concerns with Unapproved GLP-1 Drugs Used for Weight Loss (content current as of 10/01/2026).",
    url: 'https://www.fda.gov/drugs/drug-alerts-and-statements/fdas-concerns-unapproved-glp-1-drugs-used-weight-loss',
    locales: ['en']
  },
  'fda-wegovy-label': {
    citation:
      'U.S. Food and Drug Administration. WEGOVY (semaglutide) prescribing information and Medication Guide. DailyMed, setid ee06186f-2aa3-4990-a760-757579d8f77b.',
    url: 'https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=ee06186f-2aa3-4990-a760-757579d8f77b',
    locales: ['pt-BR', 'en', 'es']
  },
  'fda-zepbound-label': {
    citation:
      'U.S. Food and Drug Administration. ZEPBOUND (tirzepatide) prescribing information. DailyMed, setid 487cd7e7-434c-4925-99fa-aa80b1cc776b.',
    url: 'https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=487cd7e7-434c-4925-99fa-aa80b1cc776b',
    locales: ['pt-BR', 'en']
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
  'ftc-goodrx-2023': {
    citation:
      "Federal Trade Commission. FTC Enforcement Action to Bar GoodRx from Sharing Consumers' Sensitive Health Info for Advertising. 1 Feb 2023.",
    url: 'https://www.ftc.gov/news-events/news/press-releases/2023/02/ftc-enforcement-action-bar-goodrx-sharing-consumers-sensitive-health-info-advertising',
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
  'grundy-bmj-2019-medicines-apps': {
    citation:
      'Grundy Q, Chiu K, Held F, Continella A, Bero L, Holz R. Data sharing practices of medicines related apps and the mobile ecosystem: traffic, content, and network analysis. BMJ. 2019;364:l920. doi:10.1136/bmj.l920. PMID 30894349.',
    url: 'https://pubmed.ncbi.nlm.nih.gov/30894349/',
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
    locales: ['en']
  },
  'huckvale-jama-netw-open-2019-depression-smoking-apps': {
    citation:
      'Huckvale K, Torous J, Larsen ME. Assessment of the Data Sharing and Privacy Practices of Smartphone Apps for Depression and Smoking Cessation. JAMA Netw Open. 2019;2(4):e192542. doi:10.1001/jamanetworkopen.2019.2542. PMID 31002321.',
    url: 'https://pubmed.ncbi.nlm.nih.gov/31002321/',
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
  'lgpd-lei-13709-2018': {
    citation:
      'Brasil. Lei nº 13.709, de 14 de agosto de 2018 (Lei Geral de Proteção de Dados Pessoais), arts. 5º, 11, 12, 13 e 18.',
    url: 'https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709.htm',
    locales: ['pt-BR', 'es']
  },
  'lordon-2020-pghd-patient-clinician': {
    citation:
      'Lordon RJ, Mikles SP, Kneale L, et al. How patient-generated health data and patient-reported outcomes affect patient-clinician relationships: a systematic review. Health Informatics J. 2020;26(4):2689-2706. doi:10.1177/1460458220928184. PMID 32567460.',
    url: 'https://pubmed.ncbi.nlm.nih.gov/32567460/',
    locales: ['pt-BR', 'en', 'es']
  },
  'mdcg-2019-11-software': {
    citation:
      'Medical Device Coordination Group. MDCG 2019-11 rev.1: Qualification and classification of software (rev. June 2025).',
    url: 'https://health.ec.europa.eu/document/download/b45335c5-1679-4c71-a91c-fc7a4d37f12b_en?filename=mdcg_2019_11_en.pdf',
    locales: ['es']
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
  'muttenthaler-2021-peptide-drug-discovery': {
    citation:
      'Muttenthaler M, King GF, Adams DJ, Alewood PF. Trends in peptide drug discovery. Nat Rev Drug Discov. 2021;20(4):309-325. doi:10.1038/s41573-020-00135-8. PMID 33536635.',
    url: 'https://pubmed.ncbi.nlm.nih.gov/33536635/',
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
  'sievenpiper-2026-glp1-delphi-consensus': {
    citation:
      'Sievenpiper JL, Ard J, Blüher M, et al. Nutritional and lifestyle supportive care recommendations for management of obesity with GLP-1-based therapies: an expert consensus statement using a modified Delphi approach. Obes Pillars. 2026;17:100228. doi:10.1016/j.obpill.2025.100228. PMID 41502845.',
    url: 'https://europepmc.org/article/MED/41502845',
    locales: ['pt-BR', 'en', 'es']
  },
  'tangari-bmj-2021-mobile-health-privacy': {
    citation:
      'Tangari G, Ikram M, Ijaz K, Kaafar MA, Berkovsky S. Mobile health and privacy: cross sectional study. BMJ. 2021;373:n1248. doi:10.1136/bmj.n1248. PMID 34135009.',
    url: 'https://pubmed.ncbi.nlm.nih.gov/34135009/',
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
  'west-2018-chi-pghd-barriers': {
    citation:
      "West P, Van Kleek M, Giordano R, Weal M, Shadbolt N. Common Barriers to the Use of Patient-Generated Data Across Clinical Settings. In: Proceedings of the 2018 CHI Conference on Human Factors in Computing Systems (CHI '18). ACM; 2018. Paper 484. doi:10.1145/3173574.3174058",
    url: 'https://doi.org/10.1145/3173574.3174058',
    locales: ['pt-BR', 'en', 'es']
  },
  'who-medication-safety-transitions-2019': {
    citation:
      'World Health Organization. Medication safety in transitions of care: technical report. WHO/UHC/SDS/2019.9. Geneva: WHO; 2019.',
    url: 'https://www.who.int/publications/i/item/WHO-UHC-SDS-2019.9',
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
