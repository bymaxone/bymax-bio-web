import { type AnchorHTMLAttributes, type ButtonHTMLAttributes, type ReactNode } from 'react'

import { cn } from '@/lib/cn'

type ButtonVariant = 'primary' | 'secondary' | 'ghost'
type ButtonSize = 'md' | 'lg'

type ButtonBaseProps = {
  /** Visual style — defaults to `primary`. */
  variant?: ButtonVariant
  /** Sizing — `lg` is the hero-CTA scale. Defaults to `md`. */
  size?: ButtonSize
  className?: string
  children?: ReactNode
}

/** Renders a real `<button>` when no `href` is given (default). */
type ButtonAsButton = ButtonBaseProps &
  Omit<ButtonHTMLAttributes<HTMLButtonElement>, keyof ButtonBaseProps> & {
    href?: undefined
  }

/** Renders an `<a>` when an `href` is present — the preview's CTAs are anchors. */
type ButtonAsAnchor = ButtonBaseProps &
  Omit<AnchorHTMLAttributes<HTMLAnchorElement>, keyof ButtonBaseProps> & {
    href: string
  }

/**
 * Discriminated union: the presence of `href` decides whether a `<button>` or an
 * `<a>` is rendered, and narrows the accepted DOM props to that element so e.g.
 * `disabled` (button-only) and `target` (anchor-only) cannot be mixed.
 */
export type ButtonProps = ButtonAsButton | ButtonAsAnchor

/** Always-on base — reproduces `.btn` (radius-sm, DM Sans 600 14px, 11×18 padding). */
const BUTTON_BASE =
  'inline-flex items-center gap-2 whitespace-nowrap rounded-sm border border-transparent px-[18px] py-[11px] font-body text-sm font-semibold leading-[1.2] transition-[background,border-color,box-shadow,transform] duration-200 ease-[ease] [&_svg]:size-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary disabled:cursor-not-allowed disabled:opacity-60'

/**
 * Per-variant classes. `primary` carries the CSS `pulse-glow` keyframe and uses
 * near-black `on-primary` text on lime (never white); the glow is disabled under
 * reduced motion via `motion-reduce`.
 */
const BUTTON_VARIANTS: Record<ButtonVariant, string> = {
  primary:
    'bg-primary text-on-primary animate-[pulse-glow_4s_ease-in-out_infinite] hover:-translate-y-px hover:bg-primary-soft active:bg-primary-deep motion-reduce:animate-none',
  secondary: 'border-hairline bg-canvas text-ink hover:border-hairline-strong hover:bg-surface-1',
  ghost: 'bg-transparent text-primary-soft hover:bg-surface-1 hover:text-primary'
}

/** Large modifier — hero CTAs (16px label, 15×26 padding). */
const BUTTON_LG = 'px-[26px] py-[15px] text-base'

/** Narrows the union to the anchor branch. */
function isAnchorProps(props: ButtonProps): props is ButtonAsAnchor {
  return 'href' in props && props.href != null
}

/**
 * Token-driven, polymorphic button reproducing the preview's `.btn` system
 * (primary/secondary/ghost × md/lg). Pixel-faithful: lime primary with the CSS
 * `pulse-glow`, near-black-on-lime text, hover lift + softening, active deepen.
 * Renders an `<a>` when `href` is set (the preview's CTAs are anchors) and a
 * `<button type="button">` otherwise. Icons are passed as `children`.
 *
 * @param props - {@link ButtonProps} (discriminated on `href`).
 * @returns the styled anchor or button element.
 */
export function Button(props: ButtonProps) {
  const { variant = 'primary', size = 'md', className } = props
  const classes = cn(BUTTON_BASE, BUTTON_VARIANTS[variant], size === 'lg' && BUTTON_LG, className)

  if (isAnchorProps(props)) {
    const {
      variant: _variant,
      size: _size,
      className: _className,
      children,
      ...anchorProps
    } = props
    return (
      <a className={classes} {...anchorProps}>
        {children}
      </a>
    )
  }

  // `_href` strips the union's `href?: undefined` discriminant so it never
  // spreads onto the `<button>` (which has no `href` attribute).
  const {
    variant: _variant,
    size: _size,
    className: _className,
    href: _href,
    children,
    type = 'button',
    ...buttonProps
  } = props
  return (
    <button className={classes} type={type} {...buttonProps}>
      {children}
    </button>
  )
}
