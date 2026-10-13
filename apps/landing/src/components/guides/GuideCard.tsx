/**
 * @file Card linking to one guide, used by the hub and the related list.
 * Layer: component (Server Component).
 */

import { Link } from '@/components/ui/AppLink'

type GuideCardProps = {
  /** Guide URL segment. */
  slug: string
  /** Guide title, from the catalog. */
  title: string
  /** One-sentence description, from the catalog's meta description. */
  description: string
  /** Label of the action, from the catalog. */
  action: string
}

/**
 * One guide as a card: used by the hub and by the related-guides list, so the
 * link treatment is written once.
 *
 * @param props - {@link GuideCardProps}.
 * @returns the card, one link to the guide.
 */
export function GuideCard({ slug, title, description, action }: GuideCardProps) {
  return (
    <Link
      href={`/guides/${slug}`}
      className="group flex h-full flex-col gap-2 rounded-md border border-hairline bg-surface-1 p-5 transition-colors duration-150 hover:border-primary-soft"
    >
      <h3 className="font-display text-xl leading-snug text-ink-strong">{title}</h3>
      <p className="text-[15px] leading-normal text-body">{description}</p>
      <span className="mt-auto pt-2 text-sm font-semibold text-primary-soft group-hover:text-primary">
        {action}
      </span>
    </Link>
  )
}
