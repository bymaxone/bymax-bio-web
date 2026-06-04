import { type HTMLAttributes } from 'react'

import { cn } from '@/lib/cn'

/**
 * Vertical page band reproducing `.section`: 96px block padding (64px at
 * ≤900px), `position: relative` so absolutely-positioned decoration can anchor
 * to it. Renders a semantic `<section>` and forwards `id` / `aria-*` / native
 * props via `...rest`. It does not add its own `Container` — sections nest one,
 * mirroring the preview's `<section class="section"><div class="container">`.
 *
 * @param props.className - extra classes merged last via {@link cn}.
 * @param props.children - section content.
 * @returns the `<section>` band element.
 */
export function Section({ className, children, ...rest }: HTMLAttributes<HTMLElement>) {
  return (
    <section className={cn('relative py-24 max-[900px]:py-16', className)} {...rest}>
      {children}
    </section>
  )
}
