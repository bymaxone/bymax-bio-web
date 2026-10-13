/**
 * @file Registry entries for Tracking what happens between applications: estimated activity, side effects, weight and measurements, daily wellbeing and the menstrual cycle. The prose of each
 * guide lives in the catalogs; this file holds structure only.
 * Layer: lib (pure data).
 */

import type { Guide } from '@/lib/guideTypes'

/** Tracking what happens between applications: estimated activity, side effects, weight and measurements, daily wellbeing and the menstrual cycle. */
export const TRACKING_GUIDES: readonly Guide[] = [
  {
    slug: 'estimated-activity-explained',
    group: 'register',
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
    slug: 'consistent-weight-and-measurements',
    group: 'register',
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
    slug: 'menstrual-cycle-alongside-treatment',
    group: 'register',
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
  }
]
