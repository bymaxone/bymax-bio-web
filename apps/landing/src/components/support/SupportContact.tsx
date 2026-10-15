/**
 * @file The support page's contact panel: the address, the pre-written
 * `mailto:`, the copy-address control and what to include in a message.
 * Layer: UI (Server Component, with one client island).
 */

import { useTranslations } from 'next-intl'

import { Button } from '@/components/ui/Button'
import { CheckIcon, MailIcon, ShieldCheckIcon } from '@/components/ui/icons'
import { SUPPORT_EMAIL } from '@/lib/seo'

import { CopyAddressButton } from './CopyAddressButton'
import { CONTACT_ANCHOR } from './supportTopics'
import { SUPPORT_RICH_TAGS } from './SupportTopicSection'

/**
 * Builds the `mailto:` link with a subject and a body template, so the email
 * opens already shaped like a useful report: room for what happened, then the
 * two facts support asks for first.
 *
 * @param subject - the localized subject line.
 * @param body - the localized body template.
 * @returns the `mailto:` URL.
 */
export function supportMailto(subject: string, body: string): string {
  return `mailto:${SUPPORT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
}

/**
 * What to include in a message, and the in-app shortcut that does part of it.
 *
 * @returns the two-column checklist under the address.
 */
function ContactChecklist() {
  const t = useTranslations('legal.support.contact')
  const items = t.raw('include') as string[]

  return (
    <div className="mt-10 grid grid-cols-2 gap-x-10 gap-y-6 border-t border-hairline pt-8 max-[680px]:grid-cols-1">
      <div>
        <h3 className="mb-3 font-mono text-[11px] font-medium uppercase tracking-[2px] text-mute">
          {t('includeTitle')}
        </h3>
        <ul className="flex flex-col gap-2.5">
          {items.map((_, index) => (
            <li
              key={index}
              className="flex gap-2.5 text-[15px] leading-normal text-body [&_strong]:font-semibold [&_strong]:text-ink"
            >
              <CheckIcon className="mt-1 size-3.5 shrink-0 text-primary" strokeWidth={2.4} />
              <span>{t.rich(`include.${index}`, SUPPORT_RICH_TAGS)}</span>
            </li>
          ))}
        </ul>
      </div>
      <div className="flex flex-col gap-4 text-[14px] leading-[1.6] text-body [&_strong]:font-semibold [&_strong]:text-ink">
        <p>{t.rich('shortcut', SUPPORT_RICH_TAGS)}</p>
        <p className="flex gap-2.5">
          <ShieldCheckIcon className="mt-0.5 size-4 shrink-0 text-primary" />
          <span>{t('noHealthData')}</span>
        </p>
      </div>
    </div>
  )
}

/**
 * The support page's close: the address set large enough to read and select,
 * a button that opens a pre-written email, a button that copies the address
 * for visitors whose computer has no mail app, and the checklist. There is no
 * form — the site sends no email — so the address itself is the interface.
 *
 * @returns the contact panel, anchored at `#contact`.
 */
export function SupportContact() {
  const t = useTranslations('legal.support')

  return (
    <section
      id={CONTACT_ANCHOR}
      aria-labelledby="contact-title"
      className="relative mt-6 scroll-mt-24 overflow-hidden rounded-xl border border-hairline bg-surface-1 p-12 max-[680px]:px-5 max-[680px]:py-8 after:pointer-events-none after:absolute after:-right-24 after:-top-24 after:size-90 after:rounded-full after:bg-[radial-gradient(circle,var(--color-lime-a08),transparent_70%)] after:content-['']"
    >
      <div className="relative z-1">
        <h2
          id="contact-title"
          className="mb-2 text-balance font-display text-[clamp(30px,4.5vw,40px)] font-normal leading-[1.1] tracking-[-0.02em] text-ink-strong"
        >
          {t('contact.title')}
        </h2>
        <p className="mb-6 text-[16px] text-body">{t('contact.lede')}</p>

        <a
          href={`mailto:${SUPPORT_EMAIL}`}
          className="mb-7 inline-block break-all font-display text-[clamp(30px,6vw,48px)] leading-[1.05] tracking-[-0.01em] text-primary-soft transition-colors duration-150 hover:text-primary"
        >
          {SUPPORT_EMAIL}
        </a>

        <div className="flex flex-wrap items-center gap-3">
          <Button href={supportMailto(t('mail.subject'), t('mail.body'))} size="lg">
            <MailIcon />
            {t('contact.emailCta')}
          </Button>
          <CopyAddressButton
            address={SUPPORT_EMAIL}
            label={t('contact.copyCta')}
            copiedLabel={t('contact.copied')}
            failedLabel={t('contact.copyFailed')}
          />
        </div>

        <ContactChecklist />
      </div>
    </section>
  )
}
