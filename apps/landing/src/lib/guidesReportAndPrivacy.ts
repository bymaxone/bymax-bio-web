/**
 * @file Registry entries for Taking the history to an appointment and where the data lives: the appointment report, on-device privacy and how to judge a health app's privacy. The prose of each
 * guide lives in the catalogs; this file holds structure only.
 * Layer: lib (pure data).
 */

import type { Guide } from '@/lib/guideTypes'

/** Taking the history to an appointment and where the data lives: the appointment report, on-device privacy and how to judge a health app's privacy. */
export const REPORT_AND_PRIVACY_GUIDES: readonly Guide[] = [
  {
    slug: 'doctor-report',
    group: 'appointment',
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
    reviewedOn: '2026-10-10',
    publishedOn: '2026-10-10',
    published: true
  },
  {
    slug: 'on-device-privacy',
    group: 'privacy',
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
    reviewedOn: '2026-10-17',
    publishedOn: '2026-10-10',
    published: true
  },
  {
    slug: 'evaluate-health-app-privacy',
    group: 'privacy',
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
    reviewedOn: '2026-10-17',
    publishedOn: '2026-10-10',
    published: true
  }
]
