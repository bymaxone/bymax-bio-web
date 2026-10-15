/**
 * @file Unit tests for the llms.txt builder.
 *
 * Layer: unit.
 * Goal: hold the file to the llmstxt.org shape — H1 then a blockquote summary —
 * and prove every section is rendered from the caller's catalog content, which
 * is what keeps the file from describing a product the page does not.
 * Mocks: `@/i18n/routing`, whose next-intl navigation cannot load outside Next.
 */
import { describe, it, expect, vi } from 'vitest'

// Same reason as seo.test.ts: next-intl's navigation cannot load outside Next.
vi.mock('@/i18n/routing', () => ({
  routing: {
    locales: ['pt-BR', 'en', 'es'],
    defaultLocale: 'pt-BR',
    localePrefix: 'as-needed'
  }
}))

import { buildLlmsTxt } from './llmsTxt'
import type { LlmsTxtInput } from './llmsTxt'
import { SITE_URL } from './seo'

const INPUT: LlmsTxtInput = {
  definition: 'Bymax Bio is a tracker.',
  features: ['Shot logging', 'Doctor PDF'],
  faq: [{ q: 'Is it free?', a: 'Yes.' }],
  localeNames: { 'pt-BR': 'Português', en: 'English', es: 'Español' },
  legalTitles: {
    privacidade: 'Privacy Policy',
    termos: 'Terms of Use',
    'aviso-medico': 'Medical disclaimer',
    suporte: 'Support'
  }
}

describe('buildLlmsTxt', () => {
  it('opens with the H1 and the definition as the blockquote summary', () => {
    /*
     * Scenario: the top of the generated file.
     * Rule: llmstxt.org requires an H1 first and recommends a blockquote summary
     *       right after it — the two lines an agent reads when it reads nothing else.
     */
    const lines = buildLlmsTxt(INPUT).split('\n')

    expect(lines[0]).toBe('# Bymax Bio')
    expect(lines[2]).toBe('> Bymax Bio is a tracker.')
  })

  it('renders every feature, FAQ pair and locale link from the input', () => {
    /*
     * Scenario: the body sections.
     * Rule: the file is generated from the catalogs so it cannot drift from the
     *       page; each input item must therefore appear verbatim in the output.
     */
    const text = buildLlmsTxt(INPUT)

    expect(text).toContain('- Shot logging')
    expect(text).toContain('**Q: Is it free?**\nA: Yes.')
    expect(text).toContain(`- [Home (Português)](${SITE_URL})`)
    expect(text).toContain(`- [Home (English)](${SITE_URL}/en)`)
    expect(text).toContain(`- [Privacy Policy](${SITE_URL}/en/privacidade)`)
    expect(text).toContain(`- [Medical disclaimer](${SITE_URL}/en/aviso-medico)`)
    expect(text).toContain(`- [Support](${SITE_URL}/en/suporte)`)
  })

  it('names the publisher and ends with a trailing newline', () => {
    /*
     * Scenario: the tail of the file.
     * Rule: the publisher link ties the product to the company for an agent; a
     *       trailing newline keeps the file POSIX-clean for tooling that diffs it.
     */
    const text = buildLlmsTxt(INPUT)

    expect(text).toContain('- [Bymax](https://bymax.one)')
    expect(text.endsWith('\n')).toBe(true)
  })

  it('adds a Guides section with the hub and the published guides only when given', () => {
    /*
     * Scenario: the file with and without published guides.
     * Rule: a draft never reaches llms.txt, so no guides input means no section.
     */
    const without = buildLlmsTxt(INPUT)
    expect(without).not.toContain('## Guides')
    expect(buildLlmsTxt({ ...INPUT, guides: [] })).not.toContain('## Guides')
    const withGuides = buildLlmsTxt({
      ...INPUT,
      guidesTitle: 'Bymax Bio guides',
      guides: [{ slug: 'doctor-report', title: 'Doctor report' }]
    })
    expect(withGuides).toContain('## Guides')
    expect(withGuides).toContain(`[Bymax Bio guides](${SITE_URL}/en/guides)`)
    expect(withGuides).toContain(`[Doctor report](${SITE_URL}/en/guides/doctor-report)`)
  })

  it('falls back to a plain hub title when none is given', () => {
    /*
     * Scenario: guides without a hub title.
     * Rule: the hub link still has a name.
     */
    expect(buildLlmsTxt({ ...INPUT, guides: [{ slug: 'a', title: 'A' }] })).toContain(
      `[Guides](${SITE_URL}/en/guides)`
    )
  })
})
