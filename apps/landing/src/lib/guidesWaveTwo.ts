/**
 * @file Registry entries of the second wave: doses, estimated activity, side effects, injection sites, reminders and measurements. The prose of each guide
 * lives in the catalogs; this file holds structure only. Layer: lib (pure data).
 */

import type { Guide } from '@/lib/guideTypes'

/** Guides of the second wave: doses, estimated activity, side effects, injection sites, reminders and measurements. */
export const WAVE_TWO_GUIDES: readonly Guide[] = [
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
  }
]
