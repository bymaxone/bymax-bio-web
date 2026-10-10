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
    related: ['doctor-report', 'on-device-privacy', 'peptide-tracking'],
    mentionsBrands: true,
    reviewedOn: '2026-10-09',
    publishedOn: null,
    published: false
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
    related: ['glp-1-tracking', 'doctor-report', 'on-device-privacy'],
    mentionsBrands: false,
    reviewedOn: '2026-10-09',
    publishedOn: null,
    published: false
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
    related: ['glp-1-tracking', 'peptide-tracking', 'on-device-privacy'],
    mentionsBrands: false,
    reviewedOn: '2026-10-09',
    publishedOn: null,
    published: false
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
    related: ['doctor-report', 'glp-1-tracking', 'peptide-tracking'],
    mentionsBrands: false,
    reviewedOn: '2026-10-09',
    publishedOn: null,
    published: false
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
