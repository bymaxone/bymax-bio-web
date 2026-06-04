import type { ReactNode } from 'react'

import type { Metadata } from 'next'

import { fontBody, fontDisplay, fontMono } from './fonts'

import './globals.css'

export const metadata: Metadata = {
  title: 'Bymax Bio',
  description: 'Privacy-first tracker for injectable protocols — GLP-1, peptides, TRT, vitamins.'
}

/**
 * Root layout — the document shell shared by every route. Imports the global
 * stylesheet (Tailwind v4 `@theme` tokens + the effects layer) and sets the
 * default locale on `<html>`.
 *
 * @param props.children - the active route's rendered tree.
 * @returns the `<html>`/`<body>` document scaffold.
 */
export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="pt-BR"
      className={`${fontDisplay.variable} ${fontBody.variable} ${fontMono.variable}`}
    >
      <body>
        {/* Fixed fractal-noise film over the whole canvas (see `.noise-overlay`
            in globals.css) — decorative, sits above content but ignores input. */}
        <div className="noise-overlay" aria-hidden="true" />
        {children}
      </body>
    </html>
  )
}
