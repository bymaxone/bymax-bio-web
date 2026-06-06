/**
 * @file robots.txt route handler. Serves the public crawl policy:
 * - A wildcard `*` rule allows the root and disallows internal paths.
 * - Named allow rules for every AI crawler in the product brief so that
 *   ChatGPT, Claude, Perplexity, Google AI, and CCBot can index the landing.
 * - The sitemap URL is derived from the env-driven {@link SITE_URL}.
 */

import type { MetadataRoute } from 'next'

import { SITE_URL } from '@/lib/seo'

/**
 * AI crawler user-agents that must be explicitly allowed. Adding a new bot
 * here is the only change needed to extend the allow-list.
 */
const AI_BOTS = [
  'GPTBot',
  'OAI-SearchBot',
  'ChatGPT-User',
  'ClaudeBot',
  'anthropic-ai',
  'Claude-Web',
  'PerplexityBot',
  'Google-Extended',
  'CCBot'
] as const

/**
 * Next.js robots route handler. Returns the `robots.txt` crawl policy.
 * Internal Next.js paths (`/api/`, `/_next/`) are disallowed for all agents;
 * every AI crawler listed above receives an explicit `Allow: /` rule so they
 * are not blocked by a future restrictive `*` override.
 *
 * @returns the {@link MetadataRoute.Robots} crawl-policy object.
 */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      // Public default: allow everything except internal Next.js paths.
      { userAgent: '*', allow: '/', disallow: ['/api/', '/_next/'] },
      // Named allow rules for AI crawlers — explicit opt-in for each bot.
      ...AI_BOTS.map(userAgent => ({ userAgent, allow: '/' as const }))
    ],
    sitemap: `${SITE_URL}/sitemap.xml`
  }
}
