/**
 * @file Registry entries for Medications and applications: choosing a medication, GLP-1s and peptides, doses and units, injection sites, reminders and the hormone and vitamin protocols. The prose of each
 * guide lives in the catalogs; this file holds structure only.
 * Layer: lib (pure data).
 */

import type { Guide } from '@/lib/guideTypes'

/** Medications and applications: choosing a medication, GLP-1s and peptides, doses and units, injection sites, reminders and the hormone and vitamin protocols. */
export const MEDICATION_GUIDES: readonly Guide[] = [
  {
    slug: 'glp-1-tracking',
    group: 'register',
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
    reviewedOn: '2026-10-10',
    publishedOn: '2026-10-10',
    published: true
  },
  {
    slug: 'peptide-tracking',
    group: 'register',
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
    reviewedOn: '2026-10-10',
    publishedOn: '2026-10-10',
    published: true
  },
  {
    slug: 'dose-units-as-prescribed',
    group: 'register',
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
    slug: 'injection-site-rotation',
    group: 'register',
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
    slug: 'testosterone-trt-log',
    group: 'register',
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
  }
]
