'use client'

/**
 * The copy-the-address control of the support page's contact panel.
 *
 * Layer: UI (client island). A `mailto:` link does nothing on a computer with
 * no mail app configured, and the site has no form to fall back on, so the
 * address can also be put on the clipboard and pasted into whatever webmail
 * the visitor uses. The outcome is announced through a polite live region,
 * since the label change alone is not read out.
 */

import { useEffect, useState } from 'react'

import { Button } from '@/components/ui/Button'
import { CheckIcon, CopyIcon } from '@/components/ui/icons'

/** Where the last copy attempt stands. */
type CopyState = 'idle' | 'copied' | 'failed'

/** How long the confirmation stays before the button returns to its resting label. */
const CONFIRMATION_MS = 2400

interface CopyAddressButtonProps {
  /** The address written to the clipboard. */
  address: string
  /** Resting label. */
  label: string
  /** Label shown, and announced, after a successful copy. */
  copiedLabel: string
  /** Announced when the clipboard refuses the write. */
  failedLabel: string
}

/**
 * Writes the support address to the clipboard and confirms it in place.
 *
 * @param props - {@link CopyAddressButtonProps}.
 * @returns the button and its live region.
 */
export function CopyAddressButton({
  address,
  label,
  copiedLabel,
  failedLabel
}: CopyAddressButtonProps) {
  const [state, setState] = useState<CopyState>('idle')

  useEffect(() => {
    if (state === 'idle') return
    const timer = setTimeout(() => setState('idle'), CONFIRMATION_MS)
    return () => clearTimeout(timer)
  }, [state])

  async function copy(): Promise<void> {
    // Absent outside a secure context; treated like a refused write.
    if (!navigator.clipboard) {
      setState('failed')
      return
    }
    try {
      await navigator.clipboard.writeText(address)
      setState('copied')
    } catch {
      setState('failed')
    }
  }

  const copied = state === 'copied'
  const failed = state === 'failed'

  return (
    <>
      <Button variant="secondary" size="lg" onClick={() => void copy()}>
        {copied ? <CheckIcon className="text-primary" /> : <CopyIcon />}
        {copied ? copiedLabel : label}
      </Button>
      {/* The failure is shown as well as announced: the button label cannot say it. */}
      <span
        role="status"
        aria-live="polite"
        className={failed ? 'basis-full text-[13px] text-body' : 'sr-only'}
      >
        {copied ? copiedLabel : failed ? failedLabel : ''}
      </span>
    </>
  )
}
