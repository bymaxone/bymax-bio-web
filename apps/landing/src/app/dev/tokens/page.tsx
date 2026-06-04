import { notFound } from 'next/navigation'

import type { Metadata } from 'next'

import { cn } from '@/lib/cn'

/**
 * Internal token-proof page (not linked from the site, not indexed). Renders
 * the design tokens as swatches, a type scale, and radius chips so a human can
 * confirm the Tailwind v4 `@theme` resolves to real utilities and CSS vars.
 * Development-only: it returns 404 outside `next dev` and must be deleted before
 * a production launch.
 */
export const metadata: Metadata = {
  title: 'Tokens — dev',
  robots: { index: false, follow: false }
}

/** Color tokens to render as swatches (name → CSS var). */
const COLORS = [
  'primary',
  'primary-soft',
  'primary-deep',
  'primary-faint',
  'ink',
  'ink-strong',
  'body',
  'mute',
  'subtle',
  'canvas',
  'surface-1',
  'surface-2',
  'surface-3',
  'surface-4',
  'hairline',
  'hairline-strong',
  'hairline-tertiary',
  'success',
  'warning',
  'danger'
] as const

/** Radius tokens to render as chips (name → CSS var). */
const RADII = ['xs', 'sm', 'md', 'lg', 'xl', 'xxl', 'pill'] as const

/** Named spacing tokens to render as bars. */
const SPACES = ['xxs', 'xs', 'sm', 'md', 'lg', 'xl', '2xl', '3xl', '4xl', '5xl', '6xl'] as const

/**
 * Dev token gallery.
 *
 * @returns the token-proof page tree.
 */
export default function TokensPage() {
  // Dev-only route: 404 in any non-development build so it never ships to production.
  if (process.env.NODE_ENV !== 'development') notFound()

  return (
    <main className={cn('bg-canvas text-ink min-h-screen p-8 font-body')}>
      <h1 className="font-display text-ink-strong mb-8 text-5xl">Design tokens</h1>

      <section className="mb-12">
        <h2 className="text-mute mb-4 font-mono text-sm uppercase">Colors</h2>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-5">
          {COLORS.map(name => (
            <div key={name} className="border-hairline rounded-lg border p-3">
              <div
                className="border-hairline mb-2 h-12 rounded-md border"
                style={{ background: `var(--color-${name})` }}
              />
              <code className="text-body text-xs">{name}</code>
            </div>
          ))}
        </div>
      </section>

      <section className="mb-12">
        <h2 className="text-mute mb-4 font-mono text-sm uppercase">Typography</h2>
        <p className="font-display text-ink-strong text-6xl">Display — Instrument Serif</p>
        <p className="font-body text-body mt-2 text-lg">Body — DM Sans, the quiet workhorse.</p>
        <p className="font-mono text-mute mt-2">Mono — JetBrains Mono · 0123456789</p>
      </section>

      <section className="mb-12">
        <h2 className="text-mute mb-4 font-mono text-sm uppercase">Radii</h2>
        <div className="flex flex-wrap gap-4">
          {RADII.map(name => (
            <div key={name} className="text-center">
              <div
                className="bg-surface-2 border-hairline-strong h-16 w-16 border"
                style={{ borderRadius: `var(--radius-${name})` }}
              />
              <code className="text-body mt-1 block text-xs">{name}</code>
            </div>
          ))}
        </div>
      </section>

      <section>
        <h2 className="text-mute mb-4 font-mono text-sm uppercase">Spacing</h2>
        <div className="flex flex-col gap-2">
          {SPACES.map(name => (
            <div key={name} className="flex items-center gap-3">
              <code className="text-body w-12 text-xs">{name}</code>
              <div className="bg-primary h-3" style={{ width: `var(--space-${name})` }} />
            </div>
          ))}
        </div>
      </section>
    </main>
  )
}
