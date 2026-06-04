import { type ReactNode } from 'react'

/**
 * Labeled showcase block separating each primitive group on the kitchen-sink
 * page. Internal to the dev showcase — not a shipped primitive.
 *
 * @param props.id - optional anchor id.
 * @param props.title - the mono section label.
 * @param props.children - the primitives demonstrated in this block.
 * @returns the labeled `<section>`.
 */
export function Block({
  id,
  title,
  children
}: {
  id?: string
  title: string
  children: ReactNode
}) {
  return (
    <section id={id} className="border-hairline border-t py-12">
      <h2 className="text-mute mb-6 font-mono text-xs uppercase tracking-[2px]">{title}</h2>
      {children}
    </section>
  )
}
