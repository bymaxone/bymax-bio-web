import { type ReactElement, type ReactNode } from 'react'

import { type IconProps, FileTextIcon, InfoCircleIcon, ShieldIcon } from '@/components/ui/icons'
import { cn } from '@/lib/cn'

/** Any inline-SVG glyph from the icon set — the shape the variant→icon map holds. */
type IconComponent = (props: IconProps) => ReactElement

/**
 * Which leading glyph a card shows. The preview gives each legal page a single
 * glyph across all its cards: privacy → shield, terms → document, disclaimer →
 * info-circle. The preview defines no separate `.alert` surface (only the icon
 * differs — every glyph is lime), so `alert` changes the glyph alone.
 */
type LegalCardVariant = 'shield' | 'document' | 'alert'

type LegalCardProps = {
  /** Uppercase card heading (rendered as the section's `<h2>`). */
  title: string
  /** Leading glyph — `shield` (default, privacy), `document` (terms), `alert` (disclaimer). */
  variant?: LegalCardVariant
  /** Verbatim prose body — `<p>` / `<strong>` / `<ul><li>` / `<a>` fragments. */
  children: ReactNode
}

/** The leading glyph component per variant (all rendered lime, 18px). */
const VARIANT_ICON: Record<LegalCardVariant, IconComponent> = {
  shield: ShieldIcon,
  document: FileTextIcon,
  alert: InfoCircleIcon
}

/**
 * Prose body styling ported 1:1 from `legal.css` `.legal-card` descendants, as
 * token-driven arbitrary variants so the legal feature stays self-contained (no
 * `globals.css` rule): paragraphs (15px/1.65 body), `<strong>` → ink/600, links
 * → soft-lime (lime on hover), bullet lists with a lime `•` marker, and the
 * optional inline `<code>` chip. `space-y-3` reproduces `.legal-card > * + *`.
 * Exported for the support page, whose answers are the same catalog prose
 * outside a card.
 */
export const LEGAL_PROSE = cn(
  'space-y-3',
  '[&_p]:m-0 [&_p]:text-[15px] [&_p]:leading-[1.65] [&_p]:text-body',
  '[&_strong]:font-semibold [&_strong]:text-ink',
  '[&_a]:text-primary-soft [&_a:hover]:text-primary',
  '[&_ul]:m-0 [&_ul]:flex [&_ul]:list-none [&_ul]:flex-col [&_ul]:gap-2 [&_ul]:p-0',
  '[&_li]:relative [&_li]:pl-4 [&_li]:text-[15px] [&_li]:leading-[1.6] [&_li]:text-body',
  "[&_li]:before:absolute [&_li]:before:left-[3px] [&_li]:before:text-primary [&_li]:before:content-['•']",
  '[&_li_strong]:text-ink',
  '[&_code]:rounded-xs [&_code]:bg-surface-2 [&_code]:px-1.5 [&_code]:py-px [&_code]:font-mono [&_code]:text-[13px] [&_code]:text-primary-soft'
)

/**
 * Card-format legal section reproducing the preview's `.legal-card`: a
 * surface-1 panel with a hairline border, a leading lime glyph + uppercase
 * `<h2>` head, and a verbatim prose body. Static Server Component — no JS.
 *
 * @param props.title - the uppercase card heading.
 * @param props.variant - leading glyph: `shield` (default) · `document` · `alert`.
 * @param props.children - the verbatim pt-BR prose body fragments.
 * @returns the `<section>` legal card.
 */
export function LegalCard({ title, variant = 'shield', children }: LegalCardProps) {
  const Icon = VARIANT_ICON[variant]
  return (
    <section className="rounded-lg border border-hairline bg-surface-1 p-6">
      <div className="mb-4 flex items-start gap-2">
        <Icon className="mt-px size-4.5 shrink-0 text-primary" />
        <h2 className="m-0 font-body text-sm font-semibold uppercase leading-[1.35] tracking-[1.2px] text-ink">
          {title}
        </h2>
      </div>
      <div className={LEGAL_PROSE}>{children}</div>
    </section>
  )
}
