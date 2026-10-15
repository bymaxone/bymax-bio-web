/**
 * @file One answered question on the support page, with the in-app path to
 * it, and the rich-text tags the support catalog may use.
 * Layer: UI (Server Component).
 */

import { Fragment, type ReactNode } from 'react'

import { useTranslations } from 'next-intl'

import { LEGAL_PROSE } from '@/components/legal/LegalCard'
import { Link } from '@/components/ui/AppLink'
import { cn } from '@/lib/cn'
import { SUPPORT_EMAIL } from '@/lib/seo'

import { CONTACT_ANCHOR, type SupportTopic } from './supportTopics'

/**
 * Tags the support catalog may use inside rich text: paragraphs, emphasis, the
 * support address, the privacy and disclaimer pages, and in-page jumps to the
 * privacy-request answer and to the contact panel.
 */
export const SUPPORT_RICH_TAGS = {
  p: (chunks: ReactNode) => <p>{chunks}</p>,
  strong: (chunks: ReactNode) => <strong>{chunks}</strong>,
  mail: (chunks: ReactNode) => <a href={`mailto:${SUPPORT_EMAIL}`}>{chunks}</a>,
  privacy: (chunks: ReactNode) => <Link href="/privacidade">{chunks}</Link>,
  disclaimer: (chunks: ReactNode) => <Link href="/aviso-medico">{chunks}</Link>,
  request: (chunks: ReactNode) => <a href="#privacy">{chunks}</a>,
  contact: (chunks: ReactNode) => <a href={`#${CONTACT_ANCHOR}`}>{chunks}</a>
}

/**
 * Where an answer lives in the app, written as the screens a visitor taps
 * through — the same labels the app shows, in the visitor's language.
 *
 * @param props.label - accessible name of the path (`No app` / `In the app`).
 * @param props.steps - the screen and row names, in tapping order.
 * @returns the path as an ordered list.
 */
function AppPath({ label, steps }: { label: string; steps: string[] }) {
  return (
    <ol
      aria-label={label}
      className="mb-5 inline-flex flex-wrap items-center gap-x-2 gap-y-1 rounded-md border border-hairline bg-surface-1 px-3 py-2 text-[13px] leading-[1.3] text-ink"
    >
      {steps.map((step, index) => (
        <li key={step} className="inline-flex items-center gap-2">
          {index > 0 ? (
            <span aria-hidden="true" className="text-primary">
              ›
            </span>
          ) : null}
          {step}
        </li>
      ))}
    </ol>
  )
}

/**
 * One answered question: the question as a serif heading on the left, and on
 * the right the in-app path (when the answer is a place in the app) above the
 * answer itself. Stacks into one column on narrow screens.
 *
 * @param props.topic - which question to render.
 * @returns the topic's `<section>`, anchored by its id.
 */
export function SupportTopicSection({ topic }: { topic: SupportTopic }) {
  const t = useTranslations('legal.support')
  const key = `topics.${topic}` as const
  const body = t.raw(`${key}.body`) as string[]
  const steps = t.has(`${key}.path`) ? (t.raw(`${key}.path`) as string[]) : null

  return (
    <section
      id={topic}
      aria-labelledby={`${topic}-title`}
      className="grid scroll-mt-24 grid-cols-[minmax(0,15rem)_minmax(0,1fr)] gap-x-10 gap-y-4 border-t border-hairline py-10 max-[680px]:grid-cols-1"
    >
      <h2
        id={`${topic}-title`}
        className="m-0 text-balance font-display text-[26px] font-normal leading-[1.15] tracking-[-0.01em] text-ink-strong"
      >
        {t(`${key}.question`)}
      </h2>
      <div>
        {steps ? <AppPath label={t('pathLabel')} steps={steps} /> : null}
        {/* LEGAL_PROSE zeroes paragraph margins, which outranks its own space-y; the gap restores the rhythm. */}
        <div className={cn(LEGAL_PROSE, 'flex flex-col gap-3')}>
          {body.map((_, index) => (
            <Fragment key={index}>{t.rich(`${key}.body.${index}`, SUPPORT_RICH_TAGS)}</Fragment>
          ))}
        </div>
      </div>
    </section>
  )
}
