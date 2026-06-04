import { DM_Sans, Instrument_Serif, JetBrains_Mono } from 'next/font/google'

/**
 * Self-hosted brand fonts via `next/font/google`, exposed as CSS variables that
 * the `@theme` tokens in `globals.css` consume (`--font-display` / `--font-body`
 * / `--font-mono`). This replaces the design preview's Google-Fonts `<link>`:
 * the fonts are downloaded at build time and served from our own origin, so no
 * request reaches fonts.googleapis.com at runtime.
 *
 * `display: 'swap'` keeps text visible during load, and each fallback chain
 * mirrors DESIGN.md so the pre-swap layout matches the final metrics (zero CLS).
 * Instrument Serif is a single-weight (400) family with an italic; DM Sans and
 * JetBrains Mono are variable, so their full weight axis is loaded as one file.
 */

/** Display serif (headlines) — Instrument Serif 400, roman + italic. */
export const fontDisplay = Instrument_Serif({
  subsets: ['latin'],
  weight: '400',
  style: ['normal', 'italic'],
  display: 'swap',
  variable: '--font-display',
  fallback: ['New York', 'Georgia', 'serif']
})

/** Body sans — DM Sans (variable, covers 400–700). */
export const fontBody = DM_Sans({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-body',
  fallback: ['-apple-system', 'BlinkMacSystemFont', 'sans-serif']
})

/** Monospace (counters, labels) — JetBrains Mono (variable, covers 400–600). */
export const fontMono = JetBrains_Mono({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-mono',
  fallback: ['SF Mono', 'Menlo', 'Monaco', 'Consolas', 'monospace']
})
