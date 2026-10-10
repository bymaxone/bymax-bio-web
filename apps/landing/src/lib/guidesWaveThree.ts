/**
 * @file Registry entries of the third wave: wellbeing, testosterone, injectable vitamins, the menstrual cycle and judging a health app's privacy. The prose of each guide
 * lives in the catalogs; this file holds structure only. Layer: lib (pure data).
 */

import type { Guide } from '@/lib/guideTypes'

/** Guides of the third wave: wellbeing, testosterone, injectable vitamins, the menstrual cycle and judging a health app's privacy. */
export const WAVE_THREE_GUIDES: readonly Guide[] = [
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
