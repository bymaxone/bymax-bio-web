/**
 * @file Typed registry of the guides section. Structure lives here (slugs,
 * order, hub group, section anchors and screens, cited sources, related
 * guides, review date, publication flag); every word a visitor reads lives in
 * the three message catalogs under `guides`. A guide is shown in navigation,
 * the hub, the sitemap and `llms.txt` only when `published` is true, so a
 * draft never leaks. Layer: lib (pure data and lookups).
 */

import { GUIDE_SOURCES, type GuideSourceId } from '@/lib/guideSources'
import type { Locale } from '@/lib/seo'

/** Hub groups, by the need a visitor arrives with, in display order. */
export const GUIDE_GROUPS = ['register', 'appointment', 'privacy'] as const

/** One hub group. */
export type GuideGroup = (typeof GUIDE_GROUPS)[number]

/** One section of a guide: its anchor, optional screen and the sources it rests on. */
export interface GuideSection {
  /** Stable kebab-case anchor, the same in every locale. */
  readonly anchor: string
  /** Screen id from `docs/guides/telas.md`, or null for a text-only section. */
  readonly screen: string | null
  /** Sources cited by this section. */
  readonly sources: readonly GuideSourceId[]
}

/** Registry entry of one guide. */
export interface Guide {
  /** URL segment, identical in every locale. */
  readonly slug: string
  /** Hub group the guide is listed under. */
  readonly group: GuideGroup
  /** Publication wave from the guides plan. */
  readonly wave: 1 | 2 | 3
  /** Sections in reading order; catalogs hold one entry per section, same order. */
  readonly sections: readonly GuideSection[]
  /** Slugs of related guides shown at the end of the article. */
  readonly related: readonly string[]
  /** True when the prose names a registered brand, which adds the trademark footnote. */
  readonly mentionsBrands: boolean
  /** ISO date the facts and sources were last checked, never the build date. */
  readonly reviewedOn: string
  /** ISO date the guide went live, null while it is a draft; never the build date. */
  readonly publishedOn: string | null
  /** True only when the three locales, the screens and the sources are ready. */
  readonly published: boolean
}

/** Every guide, in display order. */
export const GUIDES: readonly Guide[] = [
  {
    slug: 'glp-1-tracking',
    group: 'register',
    wave: 1,
    sections: [
      { anchor: 'what-the-diary-records', screen: '10-home-1', sources: [] },
      {
        anchor: 'catalog-or-custom',
        screen: null,
        sources: ['fda-ozempic-label', 'fda-mounjaro-label', 'fda-saxenda-label']
      },
      {
        anchor: 'log-an-application',
        screen: '71-application-form-1',
        sources: [
          'ema-ozempic-epar-product-information',
          'ema-ozempic-epar-product-information-es',
          'anvisa-mounjaro-falsified-lots-2026',
          'fda-counterfeit-ozempic-alert'
        ]
      },
      {
        anchor: 'injection-site',
        screen: '72-application-bodymap-front',
        sources: [
          'fda-wegovy-label',
          'novo-nordisk-br-ozempic-bula-hcp',
          'fda-zepbound-label',
          'aemps-cima-mounjaro-ficha-tecnica',
          'frid-2016-fitter-insulin-delivery'
        ]
      },
      {
        anchor: 'history',
        screen: '44-medication-detail-1',
        sources: ['rodriguez-2025-glp1-discontinuation']
      },
      {
        anchor: 'reminders',
        screen: null,
        sources: ['android-notification-runtime-permission', 'apple-notification-permission']
      },
      {
        anchor: 'weight-and-measurements',
        screen: '20-metrics-weight',
        sources: ['patel-2021-digital-self-monitoring', 'zheng-2015-self-weighing-review']
      },
      {
        anchor: 'side-effects',
        screen: '76-effect-log',
        sources: ['wilding-2021-step1', 'jastreboff-2022-surmount1', 'fda-wegovy-label']
      },
      {
        anchor: 'nutrition-and-hydration',
        screen: '23-metrics-nutrition',
        sources: [
          'fda-wegovy-label',
          'mozaffarian-2025-glp1-nutrition-advisory',
          'sievenpiper-2026-glp1-delphi-consensus',
          'valerio-2025-brazilian-obesity-guideline',
          'lecube-2024-giro-2'
        ]
      },
      {
        anchor: 'estimated-activity',
        screen: '31-progress-2',
        sources: [
          'fda-ozempic-label',
          'anvisa-rdc-657-2022-qa',
          'fda-device-software-policy-2022',
          'mdcg-2019-11-software'
        ]
      },
      {
        anchor: 'take-it-to-your-appointment',
        screen: '37-export-1',
        sources: ['gibbons-2021-cochrane-prom-feedback']
      },
      { anchor: 'privacy', screen: null, sources: [] }
    ],
    related: [
      'doctor-report',
      'on-device-privacy',
      'peptide-tracking',
      'dose-units-as-prescribed',
      'estimated-activity-explained',
      'log-and-report-side-effects',
      'injection-site-rotation'
    ],
    mentionsBrands: true,
    reviewedOn: '2026-10-09',
    publishedOn: '2026-10-10',
    published: true
  },
  {
    slug: 'peptide-tracking',
    group: 'register',
    wave: 1,
    sections: [
      {
        anchor: 'what-the-tracker-records',
        screen: '43-medication-new',
        sources: [
          'muttenthaler-2021-peptide-drug-discovery',
          'who-medication-safety-transitions-2019'
        ]
      },
      {
        anchor: 'peptides-and-glp-1',
        screen: null,
        sources: [
          'anvisa-peptideos-nao-registrados-2026',
          'fda-category-2-bulk-substances-2026',
          'wada-prohibited-list-2026',
          'aemps-ema-hma-glp1-ilegales-2025',
          'anvisa-tirzepatida-manipulacao-caseira-2026',
          'fda-unapproved-glp1-concerns-2026',
          'fda-besaferx'
        ]
      },
      { anchor: 'choose-from-the-catalog', screen: '45-medication-detail-2', sources: [] },
      {
        anchor: 'add-a-custom-medication',
        screen: '47-medication-custom-1',
        sources: ['ismp-error-prone-abbreviations-2024']
      },
      {
        anchor: 'log-an-application',
        screen: '71-application-form-1',
        sources: [
          'fda-compounded-semaglutide-dosing-errors-2024',
          'lambson-2023-compounded-semaglutide-errors',
          'ismp-error-prone-abbreviations-2024'
        ]
      },
      {
        anchor: 'sites-and-rotation',
        screen: '73-application-bodymap-back',
        sources: ['frid-2016-insulin-delivery-fitter']
      },
      {
        anchor: 'reminders',
        screen: '52-settings-notifications',
        sources: [
          'android-notification-permission',
          'apple-notification-permission',
          'thakkar-2016-text-messaging-adherence',
          'nieuwlaat-2014-cochrane-adherence'
        ]
      },
      { anchor: 'observations-and-export', screen: '76-effect-log', sources: [] },
      {
        anchor: 'several-medications',
        screen: null,
        sources: ['who-medication-safety-transitions-2019']
      },
      { anchor: 'offline-and-privacy', screen: null, sources: [] }
    ],
    related: [
      'glp-1-tracking',
      'doctor-report',
      'on-device-privacy',
      'dose-units-as-prescribed',
      'testosterone-trt-log',
      'injectable-vitamins-log'
    ],
    mentionsBrands: false,
    reviewedOn: '2026-10-09',
    publishedOn: '2026-10-10',
    published: true
  },
  {
    slug: 'doctor-report',
    group: 'appointment',
    wave: 1,
    sections: [
      {
        anchor: 'what-the-report-contains',
        screen: '30-progress-1',
        sources: [
          'onc-pghd-white-paper-2018',
          'cohen-2016-project-healthdesign',
          'demiris-2019-pghd-clinical-practice'
        ]
      },
      {
        anchor: 'before-you-export',
        screen: null,
        sources: [
          'ahrq-questions-are-the-answer',
          'brandes-2015-question-prompt-lists',
          'who-medication-safety-transitions-2019',
          'lancaster-2018-ehealth-self-monitoring',
          'lordon-2020-pghd-patient-clinician'
        ]
      },
      { anchor: 'export-step-by-step', screen: '37-export-1', sources: [] },
      {
        anchor: 'choose-the-period',
        screen: '39-export-custom-period',
        sources: ['cohen-2016-project-healthdesign']
      },
      {
        anchor: 'pdf-or-csv',
        screen: null,
        sources: [
          'west-2018-chi-pghd-barriers',
          'tiase-2020-pghd-ehr-integration',
          'rfc-4180',
          'microsoft-csv-utf8-excel',
          'microsoft-import-export-text-csv'
        ]
      },
      { anchor: 'fictional-sample', screen: null, sources: [] },
      { anchor: 'what-the-report-does-not-show', screen: null, sources: [] },
      { anchor: 'in-app-analyses', screen: '34-progress-advanced-1', sources: [] },
      {
        anchor: 'sharing',
        screen: null,
        sources: [
          'hhs-access-right-health-apps',
          'lgpd-lei-13709-2018',
          'gdpr-regulation-2016-679-es'
        ]
      },
      {
        anchor: 'logging-is-not-reporting',
        screen: null,
        sources: [
          'inacio-2017-patient-reporting-pharmacovigilance',
          'anvisa-vigimed',
          'fda-medwatch',
          'aemps-notificacion-ram',
          'notificaram'
        ]
      }
    ],
    related: [
      'glp-1-tracking',
      'peptide-tracking',
      'on-device-privacy',
      'consistent-weight-and-measurements',
      'log-and-report-side-effects'
    ],
    mentionsBrands: false,
    reviewedOn: '2026-10-09',
    publishedOn: '2026-10-10',
    published: true
  },
  {
    slug: 'on-device-privacy',
    group: 'privacy',
    wave: 1,
    sections: [
      { anchor: 'no-account-records-on-device', screen: 'onboarding-04-privacy', sources: [] },
      {
        anchor: 'why-local-storage-matters',
        screen: null,
        sources: [
          'grundy-bmj-2019-medicines-apps',
          'huckvale-jama-netw-open-2019-depression-smoking-apps',
          'tangari-bmj-2021-mobile-health-privacy',
          'ftc-flo-health-2021',
          'ftc-goodrx-2023'
        ]
      },
      { anchor: 'offline', screen: null, sources: [] },
      {
        anchor: 'records-vs-telemetry',
        screen: '55-settings-privacy-1',
        sources: [
          'lgpd-lei-13709-2018',
          'gdpr-regulation-2016-679-en',
          'gdpr-regulation-2016-679-es'
        ]
      },
      {
        anchor: 'encryption',
        screen: null,
        sources: ['apple-data-protection-classes', 'aosp-file-based-encryption']
      },
      {
        anchor: 'exporting-and-sharing',
        screen: '37-export-1',
        sources: ['android-data-storage-overview']
      },
      { anchor: 'delete-your-data', screen: '56-settings-privacy-2', sources: [] },
      {
        anchor: 'uninstall-and-device-loss',
        screen: null,
        sources: [
          'android-auto-backup',
          'android-12-behavior-changes',
          'apple-icloud-backup-108770-pt-br',
          'apple-icloud-backup-108770-en',
          'apple-icloud-backup-108770-es',
          'apple-icloud-backup-optimizing',
          'android-data-storage-overview'
        ]
      },
      {
        anchor: 'what-bymax-receives',
        screen: null,
        sources: [
          'lgpd-lei-13709-2018',
          'gdpr-regulation-2016-679-en',
          'gdpr-regulation-2016-679-es',
          'hhs-hipaa-personal-cell-phone'
        ]
      },
      {
        anchor: 'store-labels',
        screen: null,
        sources: [
          'apple-app-privacy-details',
          'ali-popets-2024-privacy-labels',
          'aepd-apps-guidelines-2019'
        ]
      }
    ],
    related: [
      'doctor-report',
      'glp-1-tracking',
      'peptide-tracking',
      'evaluate-health-app-privacy',
      'menstrual-cycle-alongside-treatment'
    ],
    mentionsBrands: false,
    reviewedOn: '2026-10-09',
    publishedOn: '2026-10-10',
    published: true
  },
  {
    slug: 'dose-units-as-prescribed',
    group: 'register',
    wave: 2,
    sections: [
      {
        anchor: 'why-units-matter',
        screen: null,
        sources: [
          'fda-compounded-semaglutide-dosing-errors-2024',
          'lambson-2023-compounded-semaglutide-errors',
          'ismp-error-prone-abbreviations-2024',
          'who-medication-without-harm'
        ]
      },
      {
        anchor: 'the-four-units',
        screen: '47-medication-custom-1',
        sources: ['ismp-error-prone-abbreviations-2024']
      },
      {
        anchor: 'log-as-prescribed',
        screen: '71-application-form-1',
        sources: ['who-medication-safety-transitions-2019']
      },
      { anchor: 'where-the-unit-comes-from', screen: '45-medication-detail-2', sources: [] },
      {
        anchor: 'frequency-is-part-of-it',
        screen: null,
        sources: ['aemps-vitamina-d-hipercalcemia-2019']
      },
      {
        anchor: 'why-no-autofill',
        screen: null,
        sources: [
          'anvisa-rdc-657-2022-qa',
          'fda-device-software-policy-2022',
          'mdcg-2019-11-software'
        ]
      }
    ],
    related: [
      'glp-1-tracking',
      'peptide-tracking',
      'doctor-report',
      'injectable-vitamins-log',
      'testosterone-trt-log'
    ],
    mentionsBrands: false,
    reviewedOn: '2026-10-10',
    publishedOn: '2026-10-10',
    published: true
  },
  {
    slug: 'estimated-activity-explained',
    group: 'register',
    wave: 2,
    sections: [
      { anchor: 'what-it-is', screen: '11-home-2', sources: [] },
      { anchor: 'turn-it-on', screen: '53-settings-tools', sources: [] },
      { anchor: 'reading-the-gauge', screen: '31-progress-2', sources: [] },
      {
        anchor: 'the-14-day-chart',
        screen: null,
        sources: ['fda-ozempic-label', 'fda-mounjaro-label']
      },
      {
        anchor: 'how-it-is-calculated',
        screen: '30m-activity-methodology-1',
        sources: [
          'carlsson-petri-2018-semaglutide-popPK',
          'schneck-urva-2024-tirzepatide-popPK',
          'garrett-1994-bateman-function',
          'fda-ozempic-label',
          'fda-mounjaro-label',
          'fda-victoza-label'
        ]
      },
      {
        anchor: 'where-it-is-fragile',
        screen: '30m-activity-methodology-2',
        sources: [
          'carlsson-petri-2018-semaglutide-popPK',
          'novo-nordisk-br-ozempic-bula-hcp',
          'taylor-2023-precision-dosing-tutorial',
          'fda-xyosted-label'
        ]
      },
      {
        anchor: 'what-it-does-not-say',
        screen: null,
        sources: [
          'nauck-2011-glp1-tachyphylaxis',
          'petri-2018-semaglutide-exposure-response',
          'ema-ozempic-epar-product-information',
          'aemps-cima-ozempic-ficha-tecnica',
          'anvisa-rdc-657-2022-qa',
          'fda-device-software-policy-2022',
          'mdcg-2019-11-software'
        ]
      },
      { anchor: 'in-your-report', screen: null, sources: [] }
    ],
    related: [
      'glp-1-tracking',
      'doctor-report',
      'dose-units-as-prescribed',
      'on-device-privacy',
      'testosterone-trt-log'
    ],
    mentionsBrands: false,
    reviewedOn: '2026-10-10',
    publishedOn: '2026-10-10',
    published: true
  },
  {
    slug: 'log-and-report-side-effects',
    group: 'register',
    wave: 2,
    sections: [
      {
        anchor: 'why-date-and-intensity',
        screen: null,
        sources: [
          'fda-wegovy-label',
          'wilding-2021-step1',
          'jastreboff-2022-surmount1',
          'fda-saxenda-label',
          'fda-zepbound-label',
          'aemps-cima-mounjaro-ficha-tecnica'
        ]
      },
      { anchor: 'effect-catalog', screen: '75-effect-catalog', sources: [] },
      { anchor: 'log-an-effect', screen: '76-effect-log', sources: [] },
      { anchor: 'intensity-scale', screen: null, sources: [] },
      { anchor: 'history-and-patterns', screen: '34-progress-advanced-1', sources: [] },
      {
        anchor: 'when-to-tell-your-clinician',
        screen: null,
        sources: ['fda-wegovy-label', 'aemps-cima-mounjaro-ficha-tecnica']
      },
      {
        anchor: 'report-a-suspected-reaction',
        screen: null,
        sources: [
          'inacio-2017-patient-reporting-pharmacovigilance',
          'anvisa-vigimed',
          'fda-medwatch',
          'aemps-notificacion-ram',
          'notificaram'
        ]
      },
      {
        anchor: 'take-it-to-your-appointment',
        screen: '37-export-1',
        sources: ['gibbons-2021-cochrane-prom-feedback', 'greenhalgh-2018-proms-communication']
      }
    ],
    related: [
      'glp-1-tracking',
      'doctor-report',
      'injection-site-rotation',
      'daily-wellbeing-check-in',
      'peptide-tracking',
      'on-device-privacy'
    ],
    mentionsBrands: true,
    reviewedOn: '2026-10-10',
    publishedOn: '2026-10-10',
    published: true
  },
  {
    slug: 'injection-site-rotation',
    group: 'register',
    wave: 2,
    sections: [
      {
        anchor: 'why-rotate',
        screen: null,
        sources: [
          'fda-mounjaro-ifu',
          'ema-mounjaro-epar-product-information-es',
          'fda-ozempic-label',
          'fda-saxenda-label',
          'frid-2016-fitter-insulin-delivery',
          'klonoff-2025-fitter-forward',
          'blanco-2013-lipohypertrophy',
          'mader-2026-lipohypertrophy-risk-factors',
          'ichikawa-2022-injection-education-lipohypertrophy'
        ]
      },
      {
        anchor: 'labelled-sites',
        screen: null,
        sources: [
          'novo-nordisk-br-ozempic-bula-hcp',
          'fda-ozempic-label',
          'fda-mounjaro-ifu',
          'ema-mounjaro-epar-product-information-es',
          'fda-victoza-label'
        ]
      },
      {
        anchor: 'body-map',
        screen: '73-application-bodymap-back',
        sources: ['fda-ozempic-label', 'fda-mounjaro-ifu']
      },
      { anchor: 'log-the-site', screen: '71-application-form-1', sources: [] },
      {
        anchor: 'suggested-next-site',
        screen: '72-application-bodymap-front',
        sources: ['fda-mounjaro-ifu']
      },
      { anchor: 'rotation-setting', screen: '45-medication-detail-2', sources: [] },
      { anchor: 'site-history', screen: '44-medication-detail-1', sources: ['fda-xyosted-label'] },
      { anchor: 'intramuscular', screen: null, sources: [] },
      { anchor: 'site-reactions', screen: null, sources: [] },
      {
        anchor: 'disposal',
        screen: null,
        sources: ['sbd-diretriz-tecnicas-insulina', 'fda-sharps-disposal', 'sigre-faq']
      }
    ],
    related: [
      'glp-1-tracking',
      'peptide-tracking',
      'log-and-report-side-effects',
      'doctor-report',
      'testosterone-trt-log'
    ],
    mentionsBrands: true,
    reviewedOn: '2026-10-10',
    publishedOn: '2026-10-10',
    published: true
  },
  {
    slug: 'medication-reminders',
    group: 'register',
    wave: 2,
    sections: [
      { anchor: 'how-reminders-work', screen: null, sources: [] },
      {
        anchor: 'per-medication-reminder',
        screen: '45-medication-detail-2',
        sources: ['fda-device-software-policy-2022', 'anvisa-rdc-657-2022-qa']
      },
      { anchor: 'general-settings', screen: '52-settings-notifications', sources: [] },
      { anchor: 'weekly-check-in', screen: '52-settings-notifications', sources: [] },
      { anchor: 'next-application', screen: '10-home-1', sources: [] },
      {
        anchor: 'permissions',
        screen: null,
        sources: ['android-notification-runtime-permission', 'apple-notification-permission']
      },
      {
        anchor: 'why-a-reminder-may-not-fire',
        screen: null,
        sources: [
          'android-notification-runtime-permission',
          'android-doze-app-standby',
          'apple-notification-permission',
          'apple-time-sensitive-interruption-level'
        ]
      },
      {
        anchor: 'what-reminders-do-not-do',
        screen: null,
        sources: [
          'thakkar-2016-text-messaging-adherence',
          'armitage-2020-adherence-apps',
          'kim-2025-mhealth-adherence',
          'nieuwlaat-2014-cochrane-adherence'
        ]
      }
    ],
    related: [
      'glp-1-tracking',
      'peptide-tracking',
      'consistent-weight-and-measurements',
      'on-device-privacy',
      'dose-units-as-prescribed'
    ],
    mentionsBrands: false,
    reviewedOn: '2026-10-10',
    publishedOn: '2026-10-10',
    published: true
  },
  {
    slug: 'consistent-weight-and-measurements',
    group: 'register',
    wave: 2,
    sections: [
      {
        anchor: 'why-the-same-way',
        screen: null,
        sources: [
          'who-2011-waist-circumference',
          'nhlbi-healthy-weight',
          'kanellakis-2023-menstrual-weight',
          'stein-bruggemann-2025-cycle-body-composition'
        ]
      },
      { anchor: 'log-weight', screen: '77-weight-log', sources: [] },
      { anchor: 'weight-chart', screen: '20-metrics-weight', sources: [] },
      { anchor: 'four-measurements', screen: '21-metrics-measures', sources: [] },
      {
        anchor: 'measuring-instructions',
        screen: null,
        sources: ['who-2011-waist-circumference', 'nhlbi-healthy-weight']
      },
      { anchor: 'measurement-history', screen: '79-measure-waist-log', sources: [] },
      { anchor: 'change-over-time', screen: '32-progress-3', sources: [] },
      {
        anchor: 'reading-the-trend',
        screen: null,
        sources: [
          'kanellakis-2023-menstrual-weight',
          'stein-bruggemann-2025-cycle-body-composition',
          'look-2025-surmount1-body-composition',
          'neeland-2024-lean-mass-glp1',
          'rubino-2020-obesity-stigma-consensus',
          'zheng-2015-self-weighing-review',
          'burke-2011-self-monitoring-review',
          'patel-2021-digital-self-monitoring'
        ]
      },
      { anchor: 'weekly-check-in', screen: '52-settings-notifications', sources: [] },
      {
        anchor: 'take-it-to-your-appointment',
        screen: '37-export-1',
        sources: ['cohen-2016-project-healthdesign']
      }
    ],
    related: [
      'glp-1-tracking',
      'medication-reminders',
      'doctor-report',
      'menstrual-cycle-alongside-treatment',
      'on-device-privacy'
    ],
    mentionsBrands: false,
    reviewedOn: '2026-10-10',
    publishedOn: '2026-10-10',
    published: true
  },
  {
    slug: 'daily-wellbeing-check-in',
    group: 'register',
    wave: 3,
    sections: [
      {
        anchor: 'if-you-need-help-now',
        screen: null,
        sources: ['cvv-brasil', 'samu-192', '988-lifeline', 'sanidad-linea-024']
      },
      { anchor: 'what-the-check-in-records', screen: '80-wellbeing-log', sources: [] },
      {
        anchor: 'log-your-day',
        screen: '11-home-2',
        sources: ['astill-wright-2025-mood-monitoring-adverse-events']
      },
      {
        anchor: 'read-the-pattern',
        screen: null,
        sources: ['myin-germeys-2018-experience-sampling']
      },
      {
        anchor: 'what-it-is-not',
        screen: null,
        sources: [
          'astill-wright-2026-mood-monitoring-rcts',
          'astill-wright-2025-mood-monitoring-adverse-events',
          'astill-wright-2026-ambulatory-recommendations',
          'who-5-index-2024',
          'rubino-2020-obesity-stigma-consensus'
        ]
      },
      {
        anchor: 'bring-it-to-your-appointment',
        screen: null,
        sources: [
          'fda-saxenda-label',
          'fda-wegovy-label',
          'astill-wright-2026-ambulatory-recommendations'
        ]
      },
      {
        anchor: 'what-regulators-say',
        screen: null,
        sources: [
          'fda-dsc-glp1-suicidal-2026',
          'ema-prac-2024-04',
          'wadden-2024-step-psychiatric-safety',
          'wadden-2026-surmount-psychiatric-safety',
          'han-2026-glp1-psychiatric-rct-meta',
          'bi-2026-glp1-depression-meta'
        ]
      },
      { anchor: 'where-it-is-stored', screen: null, sources: [] }
    ],
    related: [
      'log-and-report-side-effects',
      'doctor-report',
      'on-device-privacy',
      'glp-1-tracking',
      'menstrual-cycle-alongside-treatment'
    ],
    mentionsBrands: true,
    reviewedOn: '2026-10-10',
    publishedOn: null,
    published: false
  },
  {
    slug: 'testosterone-trt-log',
    group: 'register',
    wave: 3,
    sections: [
      { anchor: 'what-the-log-records', screen: null, sources: [] },
      {
        anchor: 'prescription-only',
        screen: null,
        sources: [
          'cfm-resolucao-2333-2023',
          'lei-9965-2000',
          'anvisa-rdc-970-2025',
          'fda-depo-testosterone-label-2025',
          'fda-xyosted-label',
          'eau-2026-male-hypogonadism',
          'hohl-2026-sbem-sbu-abemss-hypogonadism',
          'boe-codigo-penal-362-quinquies',
          'usada-2026-wada-list-changes'
        ]
      },
      {
        anchor: 'choose-from-catalog',
        screen: '43-medication-new',
        sources: [
          'fda-depo-testosterone-label-2025',
          'conitec-2026-relatorio-1101-testosterona-injetavel',
          'aemps-cima-testex-prolongatum'
        ]
      },
      {
        anchor: 'products-not-in-catalog',
        screen: '47-medication-custom-1',
        sources: [
          'fda-xyosted-label',
          'fda-aveed-label',
          'aemps-cima-reandron',
          'conitec-2026-relatorio-1101-testosterona-injetavel'
        ]
      },
      {
        anchor: 'log-an-application',
        screen: null,
        sources: [
          'fda-depo-testosterone-label-2025',
          'fda-xyosted-label',
          'conitec-2026-relatorio-1101-testosterona-injetavel',
          'aemps-cima-testex-prolongatum'
        ]
      },
      { anchor: 'schedule-and-reminders', screen: null, sources: [] },
      {
        anchor: 'appointments-and-monitoring',
        screen: '37-export-1',
        sources: [
          'bhasin-2018-endocrine-society-testosterone',
          'mulhall-2018-aua-testosterone-deficiency',
          'eau-2026-male-hypogonadism',
          'hohl-2026-sbem-sbu-abemss-hypogonadism',
          'fda-testosterone-class-labeling-2025'
        ]
      },
      { anchor: 'what-the-app-does-not-show', screen: null, sources: [] }
    ],
    related: [
      'doctor-report',
      'injection-site-rotation',
      'medication-reminders',
      'dose-units-as-prescribed',
      'estimated-activity-explained',
      'log-and-report-side-effects',
      'on-device-privacy'
    ],
    mentionsBrands: false,
    reviewedOn: '2026-10-10',
    publishedOn: null,
    published: false
  },
  {
    slug: 'injectable-vitamins-log',
    group: 'register',
    wave: 3,
    sections: [
      { anchor: 'what-you-can-log', screen: null, sources: [] },
      {
        anchor: 'b12-as-prescribed',
        screen: null,
        sources: [
          'fda-cyanocobalamin-hikma-dailymed',
          'fda-hydroxocobalamin-actavis-dailymed',
          'aemps-cima-hidroxocobalamina-basi'
        ]
      },
      {
        anchor: 'frequency-and-reminders',
        screen: null,
        sources: ['nice-ng239-b12-2024', 'aemps-vitamina-d-hipercalcemia-2019']
      },
      {
        anchor: 'note-product-and-source',
        screen: '74-application-form-end',
        sources: ['fda-olympia-compounded-recall-2022']
      },
      {
        anchor: 'alongside-other-treatments',
        screen: null,
        sources: [
          'nice-ng239-b12-2024',
          'cochrane-b12-oral-vs-im-2018',
          'ada-standards-2026-s3',
          'urbina-glp1-micronutrients-2026',
          'ada-standards-2026-s9'
        ]
      },
      { anchor: 'd3-mic-and-custom', screen: null, sources: [] },
      {
        anchor: 'not-iv-therapy',
        screen: null,
        sources: [
          'fda-cyanocobalamin-hikma-dailymed',
          'fda-hydroxocobalamin-actavis-dailymed',
          'aemps-cima-hidroxocobalamina-basi',
          'anvisa-soroterapia-2026',
          'crm-ms-parecer-24-2024'
        ]
      },
      { anchor: 'bring-it-to-follow-up', screen: '37-export-1', sources: [] }
    ],
    related: [
      'dose-units-as-prescribed',
      'medication-reminders',
      'doctor-report',
      'glp-1-tracking',
      'log-and-report-side-effects',
      'on-device-privacy'
    ],
    mentionsBrands: false,
    reviewedOn: '2026-10-10',
    publishedOn: '2026-10-10',
    published: true
  },
  {
    slug: 'menstrual-cycle-alongside-treatment',
    group: 'register',
    wave: 3,
    sections: [
      { anchor: 'turn-it-on', screen: '54-settings-health', sources: [] },
      { anchor: 'log-period-and-symptoms', screen: null, sources: [] },
      {
        anchor: 'calendar-and-estimates',
        screen: null,
        sources: [
          'johnson-2018-apps-calendar-ovulation',
          'bull-2019-600k-cycles',
          'grieger-2020-cycle-length-app'
        ]
      },
      {
        anchor: 'weight-and-wellbeing-by-phase',
        screen: null,
        sources: [
          'kanellakis-2023-menstrual-weight',
          'stein-bruggemann-2025-cycle-body-composition'
        ]
      },
      {
        anchor: 'dose-dates-in-your-history',
        screen: '44-medication-detail-1',
        sources: [
          'fda-zepbound-prescribing-information-2026',
          'ema-mounjaro-epar-product-information',
          'aemps-cima-mounjaro-ficha-tecnica',
          'mhra-glp1-medicines-2026',
          'skelley-2024-tirzepatide-oral-contraception'
        ]
      },
      { anchor: 'bring-it-to-your-appointment', screen: '37-export-1', sources: [] },
      {
        anchor: 'privacy-and-clearing',
        screen: null,
        sources: [
          'ftc-flo-health-2021-final-order',
          'alfawzan-2022-womens-mhealth-privacy',
          'shipp-2020-period-app-privacy',
          'lgpd-lei-13709-2018'
        ]
      }
    ],
    related: [
      'consistent-weight-and-measurements',
      'daily-wellbeing-check-in',
      'glp-1-tracking',
      'doctor-report',
      'on-device-privacy',
      'evaluate-health-app-privacy'
    ],
    mentionsBrands: false,
    reviewedOn: '2026-10-10',
    publishedOn: '2026-10-10',
    published: true
  },
  {
    slug: 'evaluate-health-app-privacy',
    group: 'privacy',
    wave: 3,
    sections: [
      {
        anchor: 'why-it-matters',
        screen: null,
        sources: [
          'grundy-bmj-2019-medicines-apps',
          'huckvale-jama-netw-open-2019-depression-smoking-apps',
          'tangari-bmj-2021-mobile-health-privacy',
          'ftc-flo-health-2021',
          'ftc-goodrx-2023'
        ]
      },
      { anchor: 'where-records-live', screen: null, sources: ['apple-app-privacy-details'] },
      {
        anchor: 'third-parties-and-events',
        screen: null,
        sources: [
          'grundy-bmj-2019-medicines-apps',
          'huckvale-jama-netw-open-2019-depression-smoking-apps',
          'ftc-flo-health-2021',
          'ftc-goodrx-2023'
        ]
      },
      {
        anchor: 'anonymous-or-pseudonymous',
        screen: null,
        sources: [
          'gdpr-regulation-2016-679-en',
          'gdpr-regulation-2016-679-es',
          'lgpd-lei-13709-2018'
        ]
      },
      {
        anchor: 'defaults-and-switches',
        screen: '55-settings-privacy-1',
        sources: [
          'lgpd-lei-13709-2018',
          'gdpr-regulation-2016-679-en',
          'gdpr-regulation-2016-679-es'
        ]
      },
      {
        anchor: 'backup-and-deletion',
        screen: null,
        sources: [
          'android-12-behavior-changes',
          'apple-icloud-backup-108770-pt-br',
          'apple-icloud-backup-108770-en',
          'apple-icloud-backup-108770-es'
        ]
      },
      {
        anchor: 'encryption',
        screen: null,
        sources: ['apple-data-protection-classes', 'aosp-file-based-encryption']
      },
      { anchor: 'exports', screen: null, sources: ['android-data-storage-overview'] },
      {
        anchor: 'store-labels',
        screen: null,
        sources: [
          'apple-app-privacy-details',
          'ali-popets-2024-privacy-labels',
          'arkalakis-usenix-2024-data-safety',
          'aepd-apps-guidelines-2019'
        ]
      },
      {
        anchor: 'what-the-law-says',
        screen: null,
        sources: [
          'lgpd-lei-13709-2018',
          'gdpr-regulation-2016-679-en',
          'gdpr-regulation-2016-679-es',
          'hhs-hipaa-personal-cell-phone'
        ]
      },
      {
        anchor: 'bymax-bio-answers',
        screen: '55-settings-privacy-1',
        sources: [
          'gdpr-regulation-2016-679-en',
          'gdpr-regulation-2016-679-es',
          'apple-data-protection-classes',
          'aosp-file-based-encryption'
        ]
      }
    ],
    related: ['on-device-privacy', 'doctor-report', 'menstrual-cycle-alongside-treatment'],
    mentionsBrands: false,
    reviewedOn: '2026-10-10',
    publishedOn: '2026-10-10',
    published: true
  }
]

/**
 * The guides a visitor may see: navigation, hub, sitemap and `llms.txt` all
 * read this list, never {@link GUIDES}, so an unpublished guide cannot leak.
 *
 * @param guides - the registry to filter; defaults to {@link GUIDES}.
 * @returns the published guides, in display order.
 */
export const publishedGuides = (guides: readonly Guide[] = GUIDES): readonly Guide[] =>
  guides.filter(guide => guide.published)

/**
 * Looks up a published guide by its URL segment. An unknown or unpublished
 * slug yields `undefined`, which the route turns into a real 404.
 *
 * @param slug - the `[slug]` route segment.
 * @param guides - the registry to search; defaults to {@link GUIDES}.
 * @returns the guide, or `undefined` when no published guide has that slug.
 */
export const findPublishedGuide = (
  slug: string,
  guides: readonly Guide[] = GUIDES
): Guide | undefined => publishedGuides(guides).find(guide => guide.slug === slug)

/**
 * Groups the published guides for the hub, in {@link GUIDE_GROUPS} order,
 * dropping groups that have nothing published yet.
 *
 * @param guides - the registry to group; defaults to {@link GUIDES}.
 * @returns each non-empty group with its published guides.
 */
export const publishedGuidesByGroup = (
  guides: readonly Guide[] = GUIDES
): { group: GuideGroup; guides: readonly Guide[] }[] =>
  GUIDE_GROUPS.map(group => ({
    group,
    guides: publishedGuides(guides).filter(guide => guide.group === group)
  })).filter(entry => entry.guides.length > 0)

/**
 * The related guides of one guide that are themselves published, so an article
 * never links to a guide that returns 404.
 *
 * @param guide - the guide whose related list is resolved.
 * @param guides - the registry to resolve against; defaults to {@link GUIDES}.
 * @returns the published related guides, in the guide's own order.
 */
export const relatedPublishedGuides = (
  guide: Guide,
  guides: readonly Guide[] = GUIDES
): readonly Guide[] =>
  guide.related.flatMap(slug => publishedGuides(guides).filter(other => other.slug === slug))

/**
 * The sources a guide cites for one locale, in first-cited order, without
 * repeats. A source whose locales exclude the page's is skipped: each language
 * cites its own regulator, label or guideline.
 *
 * @param guide - the registry entry.
 * @param locale - the page locale.
 * @returns the cited source ids.
 */
export const citedSources = (guide: Guide, locale: Locale): GuideSourceId[] =>
  [...new Set(guide.sections.flatMap(section => section.sources))].filter(id =>
    (GUIDE_SOURCES[id].locales as readonly string[]).includes(locale)
  )

/**
 * Formats an ISO calendar date the way the reader's language writes it. The
 * date is read as UTC so the day never shifts with the server's time zone.
 *
 * @param isoDate - a `YYYY-MM-DD` date, such as {@link Guide.reviewedOn}.
 * @param locale - the page locale.
 * @returns the long date, e.g. "10 de outubro de 2026" or "October 10, 2026".
 */
export const formatGuideDate = (isoDate: string, locale: Locale): string =>
  new Intl.DateTimeFormat(locale, { dateStyle: 'long', timeZone: 'UTC' }).format(
    new Date(`${isoDate}T00:00:00Z`)
  )
