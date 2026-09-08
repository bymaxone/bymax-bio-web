'use client'

/**
 * The footer copyright notice, with the year read from the visitor's clock.
 *
 * Layer: UI primitive (client). The pages are prerendered, so a year computed
 * on the server is the year of the build; this component exists to keep the
 * notice current on a site that has not been redeployed since December.
 */

import { useSyncExternalStore } from 'react'

import { useTranslations } from 'next-intl'

type CopyrightLineProps = {
  /** Message namespace holding a `copyright` string with a `{year}` slot. */
  namespace: 'footer' | 'legal.footer'
  /**
   * The year the server rendered with. Must come from a Server Component, so
   * that it is baked into the prerendered HTML — see the note on hydration.
   */
  serverYear: number
  /** Extra classes for the wrapping `<span>`. */
  className?: string
}

/** No subscription: the value only needs to be right once the page is up. */
function subscribe(): () => void {
  return () => {}
}

function getYear(): number {
  return new Date().getFullYear()
}

/**
 * The copyright line with the year taken from the visitor's clock.
 *
 * A Client Component on purpose. The pages are prerendered, so a year computed
 * in a Server Component is the year of the *build*, and a site last deployed in
 * December would greet January with a stale notice. `useSyncExternalStore`
 * renders the build's year on the server and swaps in the browser's year after
 * hydration.
 *
 * The server snapshot is the `serverYear` prop rather than the clock, and that
 * is the whole trick: React calls the server snapshot again on the client while
 * hydrating, so reading the live clock there would produce the visitor's year
 * against markup carrying the build's — a hydration mismatch on exactly the New
 * Year's Day this component exists to handle. Anchoring it to the value the
 * server actually rendered makes the hydration pass agree, and the swap happens
 * in the effect that follows it.
 *
 * @param props - {@link CopyrightLineProps}.
 * @returns the `<span>` with the translated notice.
 */
export function CopyrightLine({ namespace, serverYear, className }: CopyrightLineProps) {
  const t = useTranslations(namespace)
  const year = useSyncExternalStore(subscribe, getYear, () => serverYear)
  return <span className={className}>{t('copyright', { year })}</span>
}
