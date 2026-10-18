/**
 * @file robots.txt route handler. Serves the public crawl policy:
 * - A wildcard `*` rule allows the root and disallows internal paths.
 * - A named group for the AI search and user-fetch bots the site wants in
 *   answer engines, plus Amazonbot and PetalBot, which the owner allows for
 *   visibility (Alexa answers; Huawei Petal Search).
 * - A named group that disallows the AI training crawlers.
 * - The sitemap URL is derived from the env-driven {@link SITE_URL}.
 *
 * The search group carries the same rules as `*`, so by robots.txt semantics
 * (a bot without its own group falls back to `*`) it changes nothing on its
 * own. It exists to state the policy in the one file every crawler reads.
 *
 * Training crawlers are disallowed by policy. The Cloudflare zone serves this
 * file as the whole robots.txt, with nothing prepended, so it is the only place
 * crawlers read the policy. The zone also enforces it, blocking the training
 * crawlers at the edge while the admitted bots get through. Google-Extended and
 * Applebot-Extended are the exception: they are tokens that Googlebot and
 * Applebot honour, not crawlers of their own, so no edge rule can block them
 * and this file is their only control.
 */

import type { MetadataRoute } from 'next'

import { SITE_URL } from '@/lib/seo'

/**
 * AI bots that are admitted, grouped by what they feed. Token names are the
 * ones each vendor's crawler documentation lists; a vendor renaming a bot
 * means updating this list.
 */
const AI_SEARCH_BOTS = [
  // Search indexes behind ChatGPT search, Claude, Perplexity — these decide
  // whether the site can be cited in an answer.
  'OAI-SearchBot',
  'Claude-SearchBot',
  'PerplexityBot',
  'MistralAI-Index',
  'meta-webindexer',
  'Applebot',
  // User-triggered fetchers: someone pasted the URL or asked a live question.
  'ChatGPT-User',
  'Claude-User',
  'Perplexity-User',
  'MistralAI-User',
  'DuckAssistBot',
  // General crawlers the owner admits for visibility: Amazonbot feeds Alexa
  // answers, PetalBot feeds Huawei's Petal Search.
  'Amazonbot',
  'PetalBot'
] as const

/**
 * AI training crawlers, disallowed from the whole site. Each token is one
 * Cloudflare lists as a training crawler for its vendor.
 */
const AI_TRAINING_BOTS = [
  'GPTBot',
  'ClaudeBot',
  'CCBot',
  'Google-Extended',
  'Applebot-Extended',
  'Bytespider',
  'meta-externalagent',
  'cohere-ai',
  'MistralAI-Training'
] as const

/**
 * Next.js robots route handler. Returns the `robots.txt` crawl policy.
 * Internal Next.js paths (`/api/`, `/_next/`) are disallowed for all agents,
 * including the named AI search group. Named rules take precedence over the
 * wildcard `*` rule for matching bots, so the disallows must be repeated
 * there; omitting them would expose internal paths to AI crawlers.
 *
 * @returns the {@link MetadataRoute.Robots} crawl-policy object.
 */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      // Public default: allow everything except internal Next.js paths.
      { userAgent: '*', allow: '/', disallow: ['/api/', '/_next/'] },
      // AI search and user-fetch bots: explicit allow + same internal-path
      // disallows (named rules override the wildcard, so they are re-stated).
      {
        userAgent: [...AI_SEARCH_BOTS],
        allow: '/',
        disallow: ['/api/', '/_next/']
      },
      // AI training crawlers: nothing on the site.
      { userAgent: [...AI_TRAINING_BOTS], disallow: '/' }
    ],
    sitemap: `${SITE_URL}/sitemap.xml`
  }
}
