/**
 * The app's locale-aware `<Link>`, with prefetching disabled.
 *
 * Layer: UI primitive.
 *
 * Next.js 16 puts this app's router into an infinite prefetch loop: a `<Link>`
 * re-issues the same `?_rsc=` request several times a second for as long as it
 * is on screen, and never settles. Measured against the deployed site — 354
 * requests in ten seconds from the legal nav, 215 in nine from the home footer
 * once scrolled into view — which is enough to trip the zone's rate limit and
 * answer real visitors with a Cloudflare 1015 page. Upstream:
 * https://github.com/vercel/next.js/issues/97329.
 *
 * `prefetch` is not part of this component's props rather than merely defaulted
 * to `false`: a per-call-site opt-in would re-open the loop wherever someone
 * added it, and the choice is not a local one to make. Every navigable route
 * here is a prerendered page on a static marketing site, so what is lost is a
 * warm cache entry, not a working link.
 *
 * Remove this wrapper — and the check in `linkPrefetch.test.ts` — once the
 * upstream fix ships and the loop can be shown to be gone on a preview build.
 */
import { type ComponentProps } from 'react'

import { Link as RoutingLink } from '@/i18n/routing'

/** Everything the locale-aware Link accepts, minus the prefetch decision. */
type AppLinkProps = Omit<ComponentProps<typeof RoutingLink>, 'prefetch'>

/**
 * A locale-aware link that never prefetches.
 *
 * @param props - the underlying Link's props, except `prefetch`.
 * @returns the link element.
 */
export function Link(props: AppLinkProps) {
  return <RoutingLink {...props} prefetch={false} />
}
