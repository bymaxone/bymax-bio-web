/**
 * @file robots.txt route handler. Serves the public crawl policy:
 * - A wildcard `*` rule allows the root and disallows internal paths.
 * - A named group for the AI crawlers the site wants in answer engines.
 * - The sitemap URL is derived from the env-driven {@link SITE_URL}.
 *
 * The named group carries the same rules as `*`, so by robots.txt semantics
 * (a bot without its own group falls back to `*`) it changes nothing on its
 * own. It exists to state the policy in the one file every crawler reads, and
 * so a future decision to treat one bot differently has a place to land. What
 * actually admits or blocks these crawlers is the Cloudflare zone's AI bot
 * policy, which must stay open for the search and user-fetch bots below.
 */

import type { MetadataRoute } from 'next'

import { SITE_URL } from '@/lib/seo'

/**
 * AI crawler user-agents named in the policy, grouped by what they feed.
 * Token names are the ones each vendor's crawler documentation lists; a
 * vendor renaming a bot means updating this list.
 */
const AI_BOTS = [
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
  // Training crawlers — allowed as a policy choice; no visibility upside.
  'GPTBot',
  'ClaudeBot',
  'Google-Extended',
  'CCBot'
] as const

/**
 * Next.js robots route handler. Returns the `robots.txt` crawl policy.
 * Internal Next.js paths (`/api/`, `/_next/`) are disallowed for all agents,
 * including the named AI-crawler group. Named rules take precedence over the
 * wildcard `*` rule for matching bots, so the disallows must be repeated here;
 * omitting them would expose internal paths to AI crawlers.
 *
 * @returns the {@link MetadataRoute.Robots} crawl-policy object.
 */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      // Public default: allow everything except internal Next.js paths.
      { userAgent: '*', allow: '/', disallow: ['/api/', '/_next/'] },
      // AI crawlers: explicit allow + same internal-path disallows (named rules
      // override the wildcard, so the disallows must be re-stated here).
      {
        userAgent: [...AI_BOTS],
        allow: '/',
        disallow: ['/api/', '/_next/']
      }
    ],
    sitemap: `${SITE_URL}/sitemap.xml`
  }
}
