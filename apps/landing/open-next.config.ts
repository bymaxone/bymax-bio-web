/**
 * @file OpenNext adapter configuration for Cloudflare Workers.
 *
 * The site is fully prerendered at build time — every locale's home and legal
 * pages come out of `generateStaticParams`, and nothing declares `revalidate`
 * or ISR. The incremental cache is therefore the read-only, build-time store
 * that Workers Static Assets already provides: no R2 bucket, KV namespace,
 * queue or Durable Object is needed, which is what keeps the deployment inside
 * the Free plan.
 *
 * `enableCacheInterception` lets the Worker answer a cached route directly
 * from that store without booting the Next.js server, which is where a
 * static site spends nearly all of its requests.
 *
 * Layer: configuration.
 */
import { defineCloudflareConfig } from '@opennextjs/cloudflare'
import staticAssetsIncrementalCache from '@opennextjs/cloudflare/overrides/incremental-cache/static-assets-incremental-cache'

export default defineCloudflareConfig({
  incrementalCache: staticAssetsIncrementalCache,
  enableCacheInterception: true
})
