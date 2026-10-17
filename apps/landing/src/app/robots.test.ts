/**
 * @file Unit tests for the robots.txt route.
 *
 * Layer: unit.
 * Goal: hold the served crawl policy — AI training crawlers off the whole site,
 * search and user-fetch bots admitted with the wildcard's rules, and no agent
 * named in two groups, which robots.txt would merge into contradicting rules.
 * Mocks: `@/i18n/routing`, whose next-intl navigation cannot load outside Next.
 */
import { describe, it, expect, vi } from 'vitest'

// seo.ts imports the next-intl routing, whose navigation helpers do not
// resolve in a plain Node Vitest environment; robots only needs SITE_URL.
vi.mock('@/i18n/routing', () => ({
  routing: {
    locales: ['pt-BR', 'en', 'es'],
    defaultLocale: 'pt-BR',
    localePrefix: 'as-needed'
  }
}))

import robots from './robots'

/** Search indexes, user-triggered fetchers and the general crawlers the owner admits. */
const ADMITTED = [
  'OAI-SearchBot',
  'Claude-SearchBot',
  'PerplexityBot',
  'MistralAI-Index',
  'meta-webindexer',
  'Applebot',
  'ChatGPT-User',
  'Claude-User',
  'Perplexity-User',
  'MistralAI-User',
  'DuckAssistBot',
  'Amazonbot',
  'PetalBot'
]

/** Training crawlers the policy keeps off the whole site. */
const TRAINING = [
  'GPTBot',
  'ClaudeBot',
  'CCBot',
  'Google-Extended',
  'Applebot-Extended',
  'Bytespider',
  'meta-externalagent',
  'cohere-ai',
  'MistralAI-Training'
]

/** Superseded tokens the vendors no longer document. */
const DEPRECATED = ['anthropic-ai', 'Claude-Web']

/** A rule's field as a list, whether Next.js got a string or an array. */
const asList = (value: string | string[] | undefined): string[] =>
  value === undefined ? [] : Array.isArray(value) ? value : [value]

/** The served rules, one entry per group, with every field as a list. */
const groups = () => {
  const { rules } = robots()
  return asRules(rules).map(rule => ({
    agents: asList(rule.userAgent),
    allow: asList(rule.allow),
    disallow: asList(rule.disallow)
  }))
}

/** Next.js accepts one rule object or an array of them. */
const asRules = <T>(rules: T | T[]): T[] => (Array.isArray(rules) ? rules : [rules])

/** The group that names `agent`; fails unless exactly one does. */
const groupOf = (agent: string) => {
  const found = groups().filter(group => group.agents.includes(agent))
  expect(found, `${agent} is named in exactly one group`).toHaveLength(1)
  const [group] = found
  if (group === undefined) throw new Error(`${agent} is not named`)
  return group
}

describe('robots', () => {
  it('names no user agent in two groups', () => {
    /**
     * Scenario: robots.txt groups that name the same agent merge (RFC 9309), so
     * an agent in both the admitted and the training group would get Allow and
     * Disallow for the same path.
     */
    const agents = groups().flatMap(group => group.agents)

    expect(agents.length).toBe(new Set(agents).size)
  })

  it('names exactly the agents this policy classifies', () => {
    /**
     * Scenario: an agent added to robots.ts without a row here would carry no
     * assertion, and one dropped from it would fall back to the wildcard's
     * allow while every case still passed.
     */
    const named = groups()
      .flatMap(group => group.agents)
      .filter(agent => agent !== '*')

    expect(new Set(named)).toEqual(new Set([...ADMITTED, ...TRAINING]))
  })

  it.each(TRAINING)('disallows the whole site to %s', agent => {
    /**
     * Scenario: the policy keeps AI training crawlers off the site, matching
     * the Cloudflare edge block.
     */
    const group = groupOf(agent)

    expect(group.disallow).toContain('/')
    expect(group.allow).toEqual([])
  })

  it.each(ADMITTED)('admits %s everywhere but the internal paths', agent => {
    /**
     * Scenario: these bots decide whether the site is found or cited in an
     * answer, so they keep the wildcard's access.
     */
    const group = groupOf(agent)

    expect(group.allow).toEqual(['/'])
    expect(group.disallow).toEqual(['/api/', '/_next/'])
  })

  it('keeps the wildcard default open except for internal paths', () => {
    /** Scenario: Googlebot, Bingbot and every unnamed crawler use this group. */
    const group = groupOf('*')

    expect(group.allow).toEqual(['/'])
    expect(group.disallow).toEqual(['/api/', '/_next/'])
  })

  it('does not name the deprecated Anthropic tokens', () => {
    /** Scenario: Anthropic no longer documents them, so naming them adds nothing. */
    const agents = groups().flatMap(group => group.agents)

    for (const token of DEPRECATED) expect(agents).not.toContain(token)
  })
})
