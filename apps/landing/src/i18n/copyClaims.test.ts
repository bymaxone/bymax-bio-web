/**
 * Catalog-content tests for the claims the site may not make about the app.
 *
 * Layer: i18n (test).
 * Goal: keep the copy from promising what the app does not do. Each phrase
 * below is false against the app: health data that "never leaves" the device,
 * while exports, crash reports, RevenueCat (when the build has a purchases
 * key) and the update check use the network; an estimated activity curve
 * presented as a measurement or a timing aid; a catalog count, export options
 * and a gauge label the app does not have; an unconditional "free"; a local
 * identifier said to exist only on the device, while RevenueCat, when active,
 * receives it in its original form; and a promise to announce policy changes
 * in the app before they take effect, which the app has no way to do. The
 * key-parity gate cannot see any of this, because the keys stay the same while
 * the words change.
 * Mocks: `@/i18n/routing`, whose next-intl navigation cannot load outside Next
 * (needed to build the llms.txt body, which carries hard-coded prose).
 */

import { readFileSync } from 'node:fs'
import { join } from 'node:path'

import { describe, expect, it, vi } from 'vitest'

vi.mock('@/i18n/routing', () => ({
  routing: {
    locales: ['pt-BR', 'en', 'es'],
    defaultLocale: 'pt-BR',
    localePrefix: 'as-needed'
  }
}))

import { LOCALES } from '@/i18n/locales'
import type { Locale } from '@/i18n/locales'
import { buildLlmsTxt } from '@/lib/llmsTxt'
import { LOCALE_META } from '@/lib/seo'

const MESSAGES_DIR = join(import.meta.dirname, '..', '..', 'messages')

/** A phrase the copy may not contain, with the app fact it contradicts. */
interface ForbiddenClaim {
  pattern: RegExp
  rule: string
}

const PRIVACY =
  'privacy: records are stored on the device, but exports, crash reports, RevenueCat when active and the update check leave it'
const ESTIMATE =
  'estimated activity is a relative drawing of your own pattern, not a measurement, a timing aid or an appetite read'
const OUTCOME = 'the app records; it does not prevent, resolve or measure health outcomes'
const EXPORT = 'export: no "all" period, up to 8 CSVs, sections chosen by the user'
const CATALOG = 'the app catalog has 26 medications'
const GAUGE = 'the app gauge reads High / Alta, not "at peak"'
const PRICE =
  'price: free during launch, early-adopter access stays on that device, no promise that export never sits behind a paywall'
const REMINDERS = 'reminders are local notifications; connectivity does not affect them'
const IDENTIFIER =
  'the local identifier also reaches RevenueCat, when active, in its original form; uninstalling erases only the copy the privacy-request code is computed from'
const CHANGES =
  'policy changes are announced in the app or the store listing, not ahead of time; the date shows the version in force'

/** The claims each locale may not make, written in that locale's words. */
const FORBIDDEN: Record<Locale, ForbiddenClaim[]> = {
  'pt-BR': [
    { pattern: /nunca saem/i, rule: PRIVACY },
    { pattern: /100% local/i, rule: PRIVACY },
    { pattern: /exclusivamente no seu dispositivo/i, rule: PRIVACY },
    { pattern: /não são enviados (à|para)/i, rule: PRIVACY },
    { pattern: /recebe apenas o identificador/i, rule: PRIVACY },
    { pattern: /a bordo/i, rule: ESTIMATE },
    {
      pattern:
        /melhor momento|efeito cai|exatamente onde|(prev\w+|indic\w+|mostr\w+|med\w+|l[eê]|leitura d\w+) (o )?apetite/i,
      rule: ESTIMATE
    },
    { pattern: /antes de virar problema|resolve cada/i, rule: OUTCOME },
    { pattern: /exporte tudo|\btudo ou (um período )?personalizado|\(até 6\)/i, rule: EXPORT },
    { pattern: /\b25 medicamentos/i, rule: CATALOG },
    { pattern: /\bno pico\b/i, rule: GAUGE },
    { pattern: /sem paywall|baixar grátis|enquanto usar o app/i, rule: PRICE },
    { pattern: /ausência de conexão/i, rule: REMINDERS },
    {
      pattern: /(só|apenas) existe no seu aparelho|existe (só|apenas) no seu aparelho/i,
      rule: IDENTIFIER
    },
    { pattern: /antes de entrarem em vigor/i, rule: CHANGES }
  ],
  en: [
    { pattern: /never leaves?|every health record stays/i, rule: PRIVACY },
    { pattern: /100% local/i, rule: PRIVACY },
    { pattern: /exclusively on your device/i, rule: PRIVACY },
    { pattern: /not sent to (telemetry|our servers)/i, rule: PRIVACY },
    { pattern: /only the local identifier/i, rule: PRIVACY },
    { pattern: /on board/i, rule: ESTIMATE },
    {
      pattern:
        /best moment|effect drops|exactly where|(predict\w*|indicat\w*|show\w*|measur\w*|reads?) (your |the )?appetite/i,
      rule: ESTIMATE
    },
    { pattern: /before it becomes a problem|solves each/i, rule: OUTCOME },
    { pattern: /export everything|\b(all|everything) or (a )?custom|\bup to 6\b/i, rule: EXPORT },
    { pattern: /\b25 (curated )?medications/i, rule: CATALOG },
    { pattern: /\bat peak\b/i, rule: GAUGE },
    { pattern: /no paywall|download free|for as long as they use the app/i, rule: PRICE },
    { pattern: /lack of connectivity/i, rule: REMINDERS },
    {
      pattern: /exists only on (your|the) device|only exists on (your|the) device/i,
      rule: IDENTIFIER
    },
    { pattern: /before (they|it) takes? effect/i, rule: CHANGES }
  ],
  es: [
    { pattern: /nunca salen/i, rule: PRIVACY },
    { pattern: /100% local/i, rule: PRIVACY },
    { pattern: /exclusivamente en tu dispositivo/i, rule: PRIVACY },
    { pattern: /no se envían a (la telemetría|nuestros servidores)/i, rule: PRIVACY },
    { pattern: /recibe solo el identificador/i, rule: PRIVACY },
    { pattern: /a bordo/i, rule: ESTIMATE },
    {
      pattern:
        /mejor momento|cae el efecto|exactamente dónde|(predic\w+|indica\w*|muestra\w*|mide\w*|lee|lectura del) (el |tu )?apetito/i,
      rule: ESTIMATE
    },
    { pattern: /antes de que se vuelva problema|resuelve cada/i, rule: OUTCOME },
    { pattern: /exporta todo|\btodo o (un período )?personalizado|\(hasta 6\)/i, rule: EXPORT },
    { pattern: /\b25 medicamentos/i, rule: CATALOG },
    { pattern: /\ben el pico\b/i, rule: GAUGE },
    { pattern: /sin paywall|descargar gratis|mientras use la app/i, rule: PRICE },
    { pattern: /falta de conexión/i, rule: REMINDERS },
    {
      pattern:
        /(solo|únicamente) existe en tu dispositivo|existe (solo|únicamente) en tu dispositivo/i,
      rule: IDENTIFIER
    },
    { pattern: /antes de entrar en vigor/i, rule: CHANGES }
  ]
}

/**
 * Flattens a parsed catalog into `[path, text]` pairs, one per string leaf.
 *
 * @param node - the catalog subtree.
 * @param path - the dotted path of `node`.
 * @returns every string under `node`, with its path.
 */
function leaves(node: unknown, path = ''): [string, string][] {
  if (typeof node === 'string') return [[path, node]]
  if (Array.isArray(node)) return node.flatMap((child, i) => leaves(child, `${path}[${i}]`))
  if (node !== null && typeof node === 'object') {
    return Object.entries(node).flatMap(([key, child]) =>
      leaves(child, path ? `${path}.${key}` : key)
    )
  }
  return []
}

/**
 * Lists every forbidden claim found in a set of texts.
 *
 * @param texts - `[where, text]` pairs to scan.
 * @param locale - which locale's forbidden list applies.
 * @returns one `where: "match" — rule` line per hit.
 */
function violations(texts: [string, string][], locale: Locale): string[] {
  return texts.flatMap(([where, text]) =>
    FORBIDDEN[locale]
      .map(({ pattern, rule }) => ({ match: pattern.exec(text), rule }))
      .filter(hit => hit.match !== null)
      .map(hit => `${where}: "${hit.match?.[0]}" — ${hit.rule}`)
  )
}

describe('site copy claims', () => {
  it.each(LOCALES)('makes no claim the app does not keep in %s', locale => {
    /*
     * Scenario: every string in one locale's catalog, legal pages included —
     * the FAQ also feeds the FAQPage JSON-LD and /llms.txt.
     * Rule: no string makes a claim the app contradicts, whether it arrives
     * through an edit or a re-translation.
     */
    // Arrange
    const catalog: unknown = JSON.parse(readFileSync(join(MESSAGES_DIR, `${locale}.json`), 'utf8'))

    // Act
    const found = violations(leaves(catalog), locale)

    // Assert
    expect(found).toEqual([])
  })

  it('keeps the same rules in the prose /llms.txt and the JSON-LD hard-code', () => {
    /*
     * Scenario: the llms.txt body around the catalog content, and the
     * per-locale definitions in LOCALE_META that feed it and the JSON-LD.
     * Rule: text written in code obeys the same claims as the catalogs.
     */
    // Arrange
    const body = buildLlmsTxt({
      definition: LOCALE_META.en.definition,
      features: [],
      faq: [],
      localeNames: { 'pt-BR': 'Português', en: 'English', es: 'Español' },
      legalTitles: {
        privacy: 'Privacy',
        terms: 'Terms',
        disclaimer: 'Disclaimer',
        support: 'Support'
      }
    })
    const meta = LOCALES.flatMap(locale =>
      violations(
        [
          [`LOCALE_META.${locale}.definition`, LOCALE_META[locale].definition],
          [`LOCALE_META.${locale}.description`, LOCALE_META[locale].description]
        ],
        locale
      )
    )

    // Act
    const found = [...violations([['llms.txt', body]], 'en'), ...meta]

    // Assert
    expect(found).toEqual([])
  })
})

/**
 * The phrasings, per locale, that say something starts on, returns to on after
 * a wipe, or is on unless the reader turns it off. Each alternative is a shape
 * found in the catalogs, pt-BR and es inflections included ("ligados por
 * padrão", "vuelven a estar activados"); a new phrasing needs its own entry.
 */
const DEFAULT_ON: Record<Locale, RegExp> = {
  'pt-BR':
    /começam ligad|vêm ligad|vem ligad|ligad[ao]s? por padrão|ativ[ao]s? por padrão|estado inicial, ligad|instalação nova — ligad|voltam? ligad|voltam? a (ficar )?ligad|se você não (os )?desligar|a menos que você (os )?deslig/i,
  en: /\bstarts? on\b|enabled by default|on by default|initial state, on\b|new install — on\b|come back on|go(es)? back on|returns? to on\b|unless you (switch|turn) (them |both |it )?off/i,
  es: /empiezan activad|vienen? activad|activad[ao]s? por defecto|activ[ao]s? por defecto|estado inicial, activad|instalación nueva — activad|vuelven? a (estar )?activad|vuelven? a activarse|si no (los )?desactivas|a menos que (los )?desactiv/i
}

/**
 * Words that make a default-on phrase about telemetry. Other switches start on
 * too — the weekly check-in reminder, the report's sections, the injection-site
 * map — and the regional exception does not apply to them, so a string counts
 * only when it also names usage data, crash reports, telemetry or their switches.
 */
const TELEMETRY_CONTEXT: Record<Locale, RegExp> = {
  'pt-BR': /dados de uso|eventos de uso|relatórios? de erro|telemetria|interruptores/i,
  en: /usage (data|events?)|crash.reports?|error reports?|telemetry|switches/i,
  es: /datos de uso|eventos de uso|informes? de errore?s?|reportes? de error|telemetría|interruptores/i
}

/** The five regions where both start off instead, as each locale names them. */
const CONSENT_REGION_NAMES: Record<Locale, readonly string[]> = {
  'pt-BR': ['União Europeia', 'Noruega', 'Islândia', 'Liechtenstein', 'Reino Unido'],
  en: ['European Union', 'Norway', 'Iceland', 'Liechtenstein', 'United Kingdom'],
  es: ['Unión Europea', 'Noruega', 'Islandia', 'Liechtenstein', 'Reino Unido']
}

/** How a string points at the list in the legal-basis section instead. */
const LEGAL_BASIS_REFERENCE: Record<Locale, RegExp> = {
  'pt-BR': /regiões indicadas em Base legal/i,
  en: /regions listed under Legal basis/i,
  es: /regiones indicadas en Base legal/i
}

/**
 * Whether a string names all five consent regions.
 *
 * @param text - the string to check.
 * @param locale - which locale's names apply.
 * @returns true when every region name appears in `text`.
 */
function namesEveryRegion(text: string, locale: Locale): boolean {
  return CONSENT_REGION_NAMES[locale].every(name => text.includes(name))
}

/**
 * Whether a string states the regional exception: all five regions by name, or
 * a pointer to the legal-basis list, which is itself held to all five.
 *
 * @param text - the string to check.
 * @param locale - which locale's phrasing applies.
 * @returns true when the exception is stated in full.
 */
function statesRegionalException(text: string, locale: Locale): boolean {
  return namesEveryRegion(text, locale) || LEGAL_BASIS_REFERENCE[locale].test(text)
}

/**
 * Lists every string that says telemetry starts on without naming the regions
 * where it starts off.
 *
 * @param texts - `[where, text]` pairs to scan.
 * @param locale - which locale's phrasing applies.
 * @returns one `where` per unqualified claim.
 */
function unqualifiedDefaults(texts: [string, string][], locale: Locale): string[] {
  return texts
    .filter(
      ([, text]) =>
        DEFAULT_ON[locale].test(text) &&
        TELEMETRY_CONTEXT[locale].test(text) &&
        !statesRegionalException(text, locale)
    )
    .map(([where]) => where)
}

describe('the telemetry default stated with its regional exception', () => {
  it.each(LOCALES)('names the consent regions wherever %s says telemetry starts on', locale => {
    /*
     * Scenario: any string in one locale's catalog — the policy, its retention
     * section, the home page summary and the FAQ, which also feeds the FAQPage
     * JSON-LD and /llms.txt.
     * Rule: in the EU, the EEA and the UK the app starts usage data and crash
     * reports off, and a wipe returns them to off there. A string that says
     * they start on, or return to on, without naming that exception is false
     * for the readers the exception exists for.
     */
    // Arrange
    const catalog: unknown = JSON.parse(readFileSync(join(MESSAGES_DIR, `${locale}.json`), 'utf8'))

    // Act
    const found = unqualifiedDefaults(leaves(catalog), locale)

    // Assert
    expect(found).toEqual([])
  })

  it('names the consent regions in the prose /llms.txt', () => {
    /*
     * Scenario: the hard-coded summary paragraph of /llms.txt.
     * Rule: the same exception holds for text written in code, which the
     * catalog scan cannot see.
     */
    // Arrange
    const body = buildLlmsTxt({
      definition: LOCALE_META.en.definition,
      features: [],
      faq: [],
      localeNames: { 'pt-BR': 'Português', en: 'English', es: 'Español' },
      legalTitles: {
        privacy: 'Privacy',
        terms: 'Terms',
        disclaimer: 'Disclaimer',
        support: 'Support'
      }
    })

    // Act
    const found = unqualifiedDefaults(
      body.split('\n').map((line, i): [string, string] => [`llms.txt:${i + 1}`, line]),
      'en'
    )

    // Assert
    expect(found).toEqual([])
  })
})

/** The legitimate-interest sentence per locale, and how it must open. */
const LEGITIMATE_INTEREST: Record<Locale, { notConsent: RegExp; scoped: RegExp }> = {
  'pt-BR': { notConsent: /não no seu consentimento/i, scoped: /^(<p>)?Fora d/ },
  en: { notConsent: /not on your consent/i, scoped: /^(<p>)?Outside / },
  es: { notConsent: /no en tu consentimiento/i, scoped: /^(<p>)?Fuera d/ }
}

describe('the legitimate-interest basis scoped to where it applies', () => {
  it.each(LOCALES)(
    'opens the %s "not on your consent" paragraph with the regions it covers',
    locale => {
      /*
       * Scenario: a reader in the EU reads the legal basis of the policy.
       * Rule: the paragraph saying telemetry rests on legitimate interest, not
       * consent, names the regions it covers. Unscoped, it contradicts the
       * consent paragraph after it for exactly the readers that paragraph is
       * about.
       */
      // Arrange
      const catalog: unknown = JSON.parse(
        readFileSync(join(MESSAGES_DIR, `${locale}.json`), 'utf8')
      )
      const { notConsent, scoped } = LEGITIMATE_INTEREST[locale]

      // Act
      const paragraphs = leaves(catalog).filter(([, text]) => notConsent.test(text))

      // Assert
      expect(paragraphs.length).toBeGreaterThan(0)
      expect(
        paragraphs
          .filter(([, text]) => !scoped.test(text) || !namesEveryRegion(text, locale))
          .map(([where]) => where)
      ).toEqual([])
    }
  )
})

/** How each locale cites consent as the basis in the consent regions. */
const CONSENT_BASIS: Record<Locale, RegExp> = {
  'pt-BR': /Art\. 6\(1\)\(a\)/,
  en: /Art\. 6\(1\)\(a\)/,
  es: /Art\. 6\(1\)\(a\)/
}

describe('the legal-basis list every reference points to', () => {
  it.each(LOCALES)('names all five consent regions where %s states the consent basis', locale => {
    /*
     * Scenario: the policy's other sections say "the regions listed under
     * Legal basis" instead of naming them, so this paragraph is the list.
     * Rule: every paragraph citing consent as the basis there names all five
     * regions. Dropping one leaves every reference pointing at a shorter list
     * than the app applies.
     */
    // Arrange
    const catalog: unknown = JSON.parse(readFileSync(join(MESSAGES_DIR, `${locale}.json`), 'utf8'))

    // Act
    const paragraphs = leaves(catalog).filter(([, text]) => CONSENT_BASIS[locale].test(text))

    // Assert
    expect(paragraphs.length).toBeGreaterThan(0)
    expect(
      paragraphs.filter(([, text]) => !namesEveryRegion(text, locale)).map(([where]) => where)
    ).toEqual([])
  })
})

/** Says a service receives no health data at all, in any locale. */
const NO_HEALTH_DATA =
  /no health data|sem dados de saúde|nenhum dado de saúde|sin datos de salud|ningún dato de salud|no lleva datos de salud/i
/** Names the user's health records, in any locale. */
const HEALTH_RECORDS = /registros de saúde|health records|registros de salud/i
/** Names the crash-report filter, in any locale and either Spanish term for the reports. */
const CRASH_FILTER =
  /filtro dos relatórios de erro|crash-report filter|filtro de los (?:reportes|informes) de error/i

/**
 * Splits a catalog string into the units a claim about one service sits in:
 * each list item, or the whole string when it has none. Splitting further, by
 * sentence, would part "Expo receives X." from "No health data goes with it."
 * and let the claim through.
 *
 * @param text - one catalog string.
 * @returns its list items, or the string itself.
 */
function serviceUnits(text: string): string[] {
  return text.split('</item>')
}

describe('what the Expo update check receives', () => {
  it.each(LOCALES)('never says the update check carries no health data in %s', locale => {
    /*
     * Scenario: every list item or paragraph that names Expo, in the policy,
     * the guides and the support page.
     * Rule: Expo also receives its own installation identifier and, after a
     * crashed launch, a description of the crash, so "no health data" is a
     * claim the policy dropped.
     */
    // Arrange
    const catalog: unknown = JSON.parse(readFileSync(join(MESSAGES_DIR, `${locale}.json`), 'utf8'))

    // Act
    const found = leaves(catalog).flatMap(([where, text]) =>
      serviceUnits(text)
        .filter(unit => unit.includes('Expo') && NO_HEALTH_DATA.test(unit))
        .map(unit => `${where}: ${unit.trim()}`)
    )

    // Assert
    expect(found).toEqual([])
  })

  it.each(LOCALES)(
    'never promises the update check keeps health records out unqualified in %s',
    locale => {
      /*
       * Scenario: every list item or paragraph that names Expo and the user's
       * health records, in the policy, the guides and the support page.
       * Rule: the crash description is the raw message of the error that
       * ended the previous launch, cut to 1024 characters by expo-updates, and
       * it skips the crash-report filter. The app adds no health records to the
       * check but cannot rule out an error message quoting one, so each such
       * unit also names the filter the description skips.
       */
      // Arrange
      const catalog: unknown = JSON.parse(
        readFileSync(join(MESSAGES_DIR, `${locale}.json`), 'utf8')
      )

      // Act
      const found = leaves(catalog).flatMap(([where, text]) =>
        serviceUnits(text)
          .filter(
            unit => unit.includes('Expo') && HEALTH_RECORDS.test(unit) && !CRASH_FILTER.test(unit)
          )
          .map(unit => `${where}: ${unit.trim()}`)
      )

      // Assert
      expect(found).toEqual([])
    }
  )
})

/**
 * Spells out what the crash-report filter strips, in any locale: either list
 * the policy and the guides use, identifiers or the medication fields.
 */
const FILTER_SCOPE =
  /e-mails e identificadores|email addresses and identifiers|correos e identificadores|nome de medicamento nem anotações|medication name or note|nombre de medicamento ni notas/i
/** Names a crash in the device's native code, in any locale. */
const NATIVE_CRASH = /código nativo|native code/i
/** Names the crash reports, in any locale and either Spanish term for them. */
const CRASH_REPORTS =
  /relatórios de erro|crash[- ]reports?|error reports|reportes de error|informes de errore?s?/i
/** Names a filter, in any locale. */
const FILTER = /filtro|filter/i

describe('what the crash-report filter covers', () => {
  it.each(LOCALES)('names the native-crash gap wherever %s spells out the filter', locale => {
    /*
     * Scenario: every list item or paragraph that lists what the keyword
     * filter strips, in the policy, the guides and the support page.
     * Rule: the filter runs in JavaScript, on error reports, performance
     * transactions and the breadcrumbs JavaScript records. A crash report from
     * native code never reaches it, so a unit that spells out the filter's
     * reach also names that gap.
     */
    // Arrange
    const catalog: unknown = JSON.parse(readFileSync(join(MESSAGES_DIR, `${locale}.json`), 'utf8'))

    // Act
    const found = leaves(catalog).flatMap(([where, text]) =>
      serviceUnits(text)
        .filter(unit => FILTER_SCOPE.test(unit) && !NATIVE_CRASH.test(unit))
        .map(unit => `${where}: ${unit.trim()}`)
    )

    // Assert
    expect(found).toEqual([])
  })

  it.each(LOCALES)(
    'names the native-crash gap wherever the %s site copy names the filter',
    locale => {
      /*
       * Scenario: every list item or paragraph outside the privacy policy that
       * names the crash reports and their filter: home, FAQ, guides and support.
       * Rule: "crash reports pass a keyword filter" reads as covering every
       * report, and a crash report from native code never reaches it. The policy
       * is the app's own text, mirrored verbatim, and its Telemetry section
       * states the gap. The Expo units name the crash description the update
       * check sends, which skips the filter; the Expo tests above hold those
       * that also name the user's health records.
       */
      // Arrange
      const catalog: unknown = JSON.parse(
        readFileSync(join(MESSAGES_DIR, `${locale}.json`), 'utf8')
      )

      // Act
      const found = leaves(catalog)
        .filter(([where]) => !where.startsWith('legal.privacy'))
        .flatMap(([where, text]) =>
          serviceUnits(text)
            .filter(
              unit =>
                CRASH_REPORTS.test(unit) &&
                FILTER.test(unit) &&
                !unit.includes('Expo') &&
                !NATIVE_CRASH.test(unit)
            )
            .map(unit => `${where}: ${unit.trim()}`)
        )

      // Assert
      expect(found).toEqual([])
    }
  )
})

/** Names RevenueCat or the purchase service, in any locale. */
const PURCHASES = /RevenueCat|serviço de compras|purchase service|servicio de compras/
/** Says a service receives or is sent data, or uses the network, in any locale. */
const SENDS =
  /recebe|receives?|recibe|\bgets\b|\bsen(?:d|ds|t)\b|envia|envía|enviad|a rede|the network|la red/i
/** Says when RevenueCat runs, or that the current version does not connect to it. */
const PURCHASES_CONDITION =
  /quando ativo|when active|cuando está activ|chave de compras|purchases key|clave de compras|não se conecta|does not connect|no se conecta/i

describe('what RevenueCat receives', () => {
  it.each(LOCALES)('never says RevenueCat receives data unconditionally in %s', locale => {
    /*
     * Scenario: every list item or paragraph that names RevenueCat or the
     * purchase service and says it receives data or uses the network.
     * Rule: the app configures RevenueCat only when the build carries a
     * purchases key, and the current version carries none, so each such unit
     * states that condition.
     */
    // Arrange
    const catalog: unknown = JSON.parse(readFileSync(join(MESSAGES_DIR, `${locale}.json`), 'utf8'))

    // Act
    const found = leaves(catalog).flatMap(([where, text]) =>
      serviceUnits(text)
        .filter(unit => PURCHASES.test(unit) && SENDS.test(unit) && !PURCHASES_CONDITION.test(unit))
        .map(unit => `${where}: ${unit.trim()}`)
    )

    // Assert
    expect(found).toEqual([])
  })

  it('never says RevenueCat receives data unconditionally in the prose /llms.txt', () => {
    /*
     * Scenario: the llms.txt body written in code, around the catalog content.
     * Rule: the same condition holds for prose that never passes through a
     * catalog.
     */
    // Arrange
    const body = buildLlmsTxt({
      definition: LOCALE_META.en.definition,
      features: [],
      faq: [],
      localeNames: { 'pt-BR': 'Português', en: 'English', es: 'Español' },
      legalTitles: {
        privacy: 'Privacy',
        terms: 'Terms',
        disclaimer: 'Disclaimer',
        support: 'Support'
      }
    })

    // Act
    const found = body
      .split('\n')
      .filter(line => PURCHASES.test(line) && SENDS.test(line) && !PURCHASES_CONDITION.test(line))

    // Assert
    expect(found).toEqual([])
  })
})
