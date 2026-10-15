/**
 * @file The support page's question index, linking each question to its
 * answer further down the page.
 * Layer: UI (Server Component).
 */

import { useTranslations } from 'next-intl'

import { DownArrowIcon } from '@/components/ui/icons'

import { SUPPORT_TOPICS } from './supportTopics'

/**
 * The question index at the top of the support page — self-service first, so
 * the answers are one tap away before the contact panel is. Ruled rows rather
 * than cards: each entry is a question the visitor already has, and the arrow
 * says it jumps down the page, not away from it.
 *
 * @returns the index navigation.
 */
export function SupportIndex() {
  const t = useTranslations('legal.support')

  return (
    <nav aria-labelledby="support-index-title" className="mb-14">
      <h2
        id="support-index-title"
        className="mb-2 font-mono text-[11px] font-medium uppercase tracking-[2px] text-mute"
      >
        {t('indexTitle')}
      </h2>
      <ol className="grid grid-cols-2 gap-x-10 max-[680px]:grid-cols-1">
        {SUPPORT_TOPICS.map(topic => (
          <li key={topic} className="border-b border-hairline">
            <a
              href={`#${topic}`}
              className="group flex items-center justify-between gap-4 py-4 text-[15px] leading-[1.4] text-ink transition-colors duration-150 hover:text-primary-soft"
            >
              {t(`topics.${topic}.question`)}
              <DownArrowIcon className="size-4 shrink-0 text-mute transition-[color,transform] duration-200 ease-out group-hover:translate-y-0.5 group-hover:text-primary motion-reduce:transition-none" />
            </a>
          </li>
        ))}
      </ol>
    </nav>
  )
}
