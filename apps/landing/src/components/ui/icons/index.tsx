import { type ReactNode, type SVGProps } from 'react'

import { cn } from '@/lib/cn'

/**
 * Shared icon props. Extends the native `<svg>` props so callers can pass
 * `className` (size/color via `currentColor`), `strokeWidth`, handlers, etc. A
 * `title` opts the icon into being meaningful (adds `<title>` + `role="img"`);
 * without it the icon is decorative (`aria-hidden`).
 */
export type IconProps = Omit<SVGProps<SVGSVGElement>, 'children'> & { title?: string }

/**
 * Internal `<svg>` shell shared by every icon: 24×24 viewBox, no fill, stroke
 * inherits `currentColor`, the SVG-default sharp caps/joins (butt/miter) to
 * match the preview's icon glyphs — the preview only rounds the chart line and
 * the hero helix, which set `stroke-linecap` themselves — 16px default size,
 * decorative by default. Every attribute is overridable via `...rest` (e.g.
 * per-icon `strokeWidth`, or a caller's `className`).
 */
function IconBase({ title, className, children, ...rest }: IconProps & { children: ReactNode }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      aria-hidden={title ? undefined : true}
      role={title ? 'img' : undefined}
      aria-label={title}
      focusable={false}
      className={cn('size-4', className)}
      {...rest}
    >
      {title ? <title>{title}</title> : null}
      {children}
    </svg>
  )
}

/**
 * Check / tick — trust strip + feature lists + comparison "yes" (stroke 2; 2.4 in lists).
 *
 * @param props - {@link IconProps}; pass `title` to make it meaningful (adds `<title>` + `role="img"`), else decorative (`aria-hidden`).
 * @returns the `<svg>` glyph.
 */
export function CheckIcon(props: IconProps) {
  return (
    <IconBase {...props}>
      <path d="M20 6L9 17l-5-5" />
    </IconBase>
  )
}

/**
 * Close / cross — comparison "no" (stroke 2; 2.4 in the table).
 *
 * @param props - {@link IconProps}; pass `title` to make it meaningful (adds `<title>` + `role="img"`), else decorative (`aria-hidden`).
 * @returns the `<svg>` glyph.
 */
export function CloseIcon(props: IconProps) {
  return (
    <IconBase {...props}>
      <path d="M18 6L6 18M6 6l12 12" />
    </IconBase>
  )
}

/**
 * Padlock — the no-login trust item (stroke 2).
 *
 * @param props - {@link IconProps}; pass `title` to make it meaningful (adds `<title>` + `role="img"`), else decorative (`aria-hidden`).
 * @returns the `<svg>` glyph.
 */
export function LockIcon(props: IconProps) {
  return (
    <IconBase {...props}>
      <rect x="5" y="11" width="14" height="10" rx="2" />
      <path d="M8 11V7a4 4 0 018 0v4" />
    </IconBase>
  )
}

/**
 * Down arrow — the view-the-app CTA glyph (stroke 2).
 *
 * @param props - {@link IconProps}; pass `title` to make it meaningful (adds `<title>` + `role="img"`), else decorative (`aria-hidden`).
 * @returns the `<svg>` glyph.
 */
export function DownArrowIcon(props: IconProps) {
  return (
    <IconBase {...props}>
      <path d="M12 5v14M19 12l-7 7-7-7" />
    </IconBase>
  )
}

/**
 * Globe — the language badge (stroke 1.6).
 *
 * @param props - {@link IconProps}; pass `title` to make it meaningful (adds `<title>` + `role="img"`), else decorative (`aria-hidden`).
 * @returns the `<svg>` glyph.
 */
export function GlobeIcon(props: IconProps) {
  return (
    <IconBase strokeWidth={1.6} {...props}>
      <circle cx="12" cy="12" r="9" />
      <path d="M3 12h18M12 3c2.5 2.5 2.5 16 0 18M12 3c-2.5 2.5-2.5 16 0 18" />
    </IconBase>
  )
}

/**
 * Shield with check — the privacy card glyph (stroke 1.8).
 *
 * @param props - {@link IconProps}; pass `title` to make it meaningful (adds `<title>` + `role="img"`), else decorative (`aria-hidden`).
 * @returns the `<svg>` glyph.
 */
export function ShieldCheckIcon(props: IconProps) {
  return (
    <IconBase strokeWidth={1.8} {...props}>
      <path d="M12 2l8 4v6c0 5-3.5 8-8 10-4.5-2-8-5-8-10V6z" />
      <path d="M9 12l2 2 4-4" />
    </IconBase>
  )
}

/**
 * Document — the local-only privacy glyph (stroke 1.8).
 *
 * @param props - {@link IconProps}; pass `title` to make it meaningful (adds `<title>` + `role="img"`), else decorative (`aria-hidden`).
 * @returns the `<svg>` glyph.
 */
export function DocIcon(props: IconProps) {
  return (
    <IconBase strokeWidth={1.8} {...props}>
      <rect x="4" y="4" width="16" height="16" rx="2" />
      <path d="M8 10h8M8 14h5" />
    </IconBase>
  )
}

/**
 * Trash can — the wipe-everything privacy glyph (stroke 1.8).
 *
 * @param props - {@link IconProps}; pass `title` to make it meaningful (adds `<title>` + `role="img"`), else decorative (`aria-hidden`).
 * @returns the `<svg>` glyph.
 */
export function TrashIcon(props: IconProps) {
  return (
    <IconBase strokeWidth={1.8} {...props}>
      <path d="M3 6h18M8 6V4h8v2M6 6l1 14h10l1-14" />
      <path d="M10 11v5M14 11v5" />
    </IconBase>
  )
}

/**
 * Five-point star — the free-premium early-access glyph (stroke 1.8).
 *
 * @param props - {@link IconProps}; pass `title` to make it meaningful (adds `<title>` + `role="img"`), else decorative (`aria-hidden`).
 * @returns the `<svg>` glyph.
 */
export function StarIcon(props: IconProps) {
  return (
    <IconBase strokeWidth={1.8} {...props}>
      <path d="M12 2l2.4 7.4H22l-6 4.4 2.3 7.2-6.3-4.6L5.7 21 8 14.8 2 10.4h7.6z" />
    </IconBase>
  )
}

/**
 * Speech bubble — the voice-on-the-roadmap early-access glyph (stroke 1.8).
 *
 * @param props - {@link IconProps}; pass `title` to make it meaningful (adds `<title>` + `role="img"`), else decorative (`aria-hidden`).
 * @returns the `<svg>` glyph.
 */
export function ChatIcon(props: IconProps) {
  return (
    <IconBase strokeWidth={1.8} {...props}>
      <path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z" />
    </IconBase>
  )
}

/**
 * Message card — the support early-access glyph (stroke 1.8).
 *
 * @param props - {@link IconProps}; pass `title` to make it meaningful (adds `<title>` + `role="img"`), else decorative (`aria-hidden`).
 * @returns the `<svg>` glyph.
 */
export function MessageIcon(props: IconProps) {
  return (
    <IconBase strokeWidth={1.8} {...props}>
      <path d="M4 4h16v12H7l-3 3z" />
      <path d="M8 9h8M8 12h5" />
    </IconBase>
  )
}

/**
 * Downward trend triangle — the heatmap card's "▼ 1%" delta marker, pointing the
 * way the app's own Daily-adherence card points. Unlike the stroked line-icons it
 * is a **filled** glyph, so it has its own shell with `fill="currentColor"` (and
 * no stroke). Decorative by default; pass `title` to make it meaningful.
 *
 * @param props.title - optional accessible name (adds `<title>` + `role="img"`); omit for decorative.
 * @param props.className - size/color classes merged after the default `size-4` via {@link cn}.
 * @param props - remaining {@link IconProps} forwarded to the `<svg>`.
 * @returns the filled down-triangle `<svg>` glyph.
 */
export function TrendDownIcon({ title, className, ...rest }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden={title ? undefined : true}
      role={title ? 'img' : undefined}
      aria-label={title}
      focusable={false}
      className={cn('size-4', className)}
      {...rest}
    >
      {title ? <title>{title}</title> : null}
      <path d="M12 19L5 7h14z" />
    </svg>
  )
}

/**
 * Comparison "yes" — the lime check at stroke 2.4 (used in the compare table).
 *
 * @param props.className - extra classes merged after the lime `text-primary` color via {@link cn}.
 * @param props - remaining {@link IconProps} forwarded to {@link CheckIcon} (e.g. `title` to make it meaningful).
 * @returns the lime check `<svg>` glyph.
 */
export function IcoYes({ className, ...props }: IconProps) {
  return <CheckIcon strokeWidth={2.4} className={cn('text-primary', className)} {...props} />
}

/**
 * Comparison "no" — the subtle cross at stroke 2.4 (used in the compare table).
 *
 * @param props.className - extra classes merged after the subtle `text-subtle` color via {@link cn}.
 * @param props - remaining {@link IconProps} forwarded to {@link CloseIcon} (e.g. `title` to make it meaningful).
 * @returns the subtle cross `<svg>` glyph.
 */
export function IcoNo({ className, ...props }: IconProps) {
  return <CloseIcon strokeWidth={2.4} className={cn('text-subtle', className)} {...props} />
}

/**
 * Left arrow — the legal pages' back-to-site link glyph (stroke 2, 16px).
 *
 * @param props - {@link IconProps}; pass `title` to make it meaningful (adds `<title>` + `role="img"`), else decorative (`aria-hidden`).
 * @returns the `<svg>` glyph.
 */
export function ArrowLeftIcon(props: IconProps) {
  return (
    <IconBase {...props}>
      <path d="M19 12H5M12 19l-7-7 7-7" />
    </IconBase>
  )
}

/**
 * Plain shield — the privacy-policy `LegalCard` glyph (stroke 1.7). Distinct from
 * {@link ShieldCheckIcon}: no inner tick, matching the preview's legal `.shield`.
 *
 * @param props - {@link IconProps}; pass `title` to make it meaningful (adds `<title>` + `role="img"`), else decorative (`aria-hidden`).
 * @returns the `<svg>` glyph.
 */
export function ShieldIcon(props: IconProps) {
  return (
    <IconBase strokeWidth={1.7} {...props}>
      <path d="M12 2l8 3v6c0 5-3.4 7.7-8 9-4.6-1.3-8-4-8-9V5z" />
    </IconBase>
  )
}

/**
 * Dog-eared document — the terms-of-use `LegalCard` glyph (stroke 1.7). Distinct
 * from {@link DocIcon} (a lined rectangle): this is the document path the preview
 * renders in the terms page's lime card-head icon slot.
 *
 * @param props - {@link IconProps}; pass `title` to make it meaningful (adds `<title>` + `role="img"`), else decorative (`aria-hidden`).
 * @returns the `<svg>` glyph.
 */
export function FileTextIcon(props: IconProps) {
  return (
    <IconBase strokeWidth={1.7} {...props}>
      <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z" />
      <path d="M14 2v6h6" />
    </IconBase>
  )
}

/**
 * Alert info-circle — the medical-disclaimer `LegalCard` glyph (stroke 1.7): a
 * ring with a vertical bar and a filled dot below it. The bar uses a round cap
 * and the dot is a filled sub-circle, so both override the shell's defaults.
 *
 * @param props - {@link IconProps}; pass `title` to make it meaningful (adds `<title>` + `role="img"`), else decorative (`aria-hidden`).
 * @returns the `<svg>` glyph.
 */
export function InfoCircleIcon(props: IconProps) {
  return (
    <IconBase strokeWidth={1.7} {...props}>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7.5v6" strokeLinecap="round" />
      <circle cx="12" cy="16.6" r="0.4" fill="currentColor" stroke="none" />
    </IconBase>
  )
}

/**
 * Envelope — the write-to-support action on the support page (stroke 1.8).
 *
 * @param props - {@link IconProps}; pass `title` to make it meaningful (adds `<title>` + `role="img"`), else decorative (`aria-hidden`).
 * @returns the `<svg>` glyph.
 */
export function MailIcon(props: IconProps) {
  return (
    <IconBase strokeWidth={1.8} {...props}>
      <path d="M3 5h18v14H3z" />
      <path d="M3 6l9 7 9-7" />
    </IconBase>
  )
}

/**
 * Two stacked sheets — the copy-the-address action on the support page (stroke 1.8).
 *
 * @param props - {@link IconProps}; pass `title` to make it meaningful (adds `<title>` + `role="img"`), else decorative (`aria-hidden`).
 * @returns the `<svg>` glyph.
 */
export function CopyIcon(props: IconProps) {
  return (
    <IconBase strokeWidth={1.8} {...props}>
      <path d="M9 9h11v11H9z" />
      <path d="M5 15H4V4h11v1" />
    </IconBase>
  )
}
