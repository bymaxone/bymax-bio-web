import { type ComponentType } from 'react'

import {
  ChatIcon,
  CheckIcon,
  CloseIcon,
  DocIcon,
  DownArrowIcon,
  GlobeIcon,
  IcoNo,
  IcoYes,
  type IconProps,
  LockIcon,
  MessageIcon,
  ShieldCheckIcon,
  StarIcon,
  TrashIcon
} from '@/components/ui/icons'

/** Homogeneous button variants for the showcase matrix (anchor/disabled stay inline). */
export const BUTTON_MATRIX: {
  label: string
  variant: 'primary' | 'secondary' | 'ghost'
  size?: 'lg'
}[] = [
  { label: 'Primary', variant: 'primary' },
  { label: 'Secondary', variant: 'secondary' },
  { label: 'Ghost', variant: 'ghost' },
  { label: 'Primary LG', variant: 'primary', size: 'lg' },
  { label: 'Secondary LG', variant: 'secondary', size: 'lg' }
]

/** A named icon for the kitchen-sink icon grid. */
export type IconEntry = { name: string; Icon: ComponentType<IconProps> }

/** Every icon in the primitive set, rendered at 16/20px in the showcase. */
export const KITCHEN_SINK_ICONS: IconEntry[] = [
  { name: 'CheckIcon', Icon: CheckIcon },
  { name: 'CloseIcon', Icon: CloseIcon },
  { name: 'LockIcon', Icon: LockIcon },
  { name: 'DownArrowIcon', Icon: DownArrowIcon },
  { name: 'GlobeIcon', Icon: GlobeIcon },
  { name: 'ShieldCheckIcon', Icon: ShieldCheckIcon },
  { name: 'DocIcon', Icon: DocIcon },
  { name: 'TrashIcon', Icon: TrashIcon },
  { name: 'StarIcon', Icon: StarIcon },
  { name: 'ChatIcon', Icon: ChatIcon },
  { name: 'MessageIcon', Icon: MessageIcon },
  { name: 'IcoYes', Icon: IcoYes },
  { name: 'IcoNo', Icon: IcoNo }
]

/**
 * Inline-SVG data URL standing in for a phone screenshot in the `PhoneFrame`
 * demo. Kept as a data URL (not a binary asset) since this page is dev-only — a
 * dark canvas with a faint lime ring so the device frame and glow read clearly.
 */
export const PHONE_PLACEHOLDER =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='460' height='940'%3E%3Crect width='460' height='940' fill='%23131015'/%3E%3Crect x='40' y='80' width='380' height='56' rx='12' fill='%231a1820'/%3E%3Crect x='40' y='168' width='240' height='36' rx='8' fill='%23221f28'/%3E%3Ccircle cx='230' cy='540' r='96' fill='none' stroke='%23a3ff3c' stroke-width='3' opacity='0.45'/%3E%3Crect x='40' y='760' width='380' height='120' rx='16' fill='%231a1820'/%3E%3C/svg%3E"

/** The hero phone fan — position/rotation/width per frame (left −9°, right +9°, center glow). */
export const PHONE_FAN = [
  {
    key: 'left',
    glow: false,
    className: 'absolute left-[8%] w-[210px] -translate-x-[14%] rotate-[-9deg] opacity-[0.92]'
  },
  {
    key: 'right',
    glow: false,
    className: 'absolute right-[8%] w-[210px] translate-x-[14%] rotate-[9deg] opacity-[0.96]'
  },
  { key: 'center', glow: true, className: 'relative z-10 w-[252px]' }
] as const

/** The three floating HUD cards — `main` is the serif value, `unit` renders lime. */
export const HUD_DATA = [
  { label: 'Next dose', main: '11h', unit: '54min', className: 'absolute left-[2%] top-[6%]' },
  {
    label: 'Estimated level',
    main: '1.2',
    unit: 'mg',
    className: 'absolute right-[-2%] top-[40%]'
  },
  { label: 'Adherence', main: '86', unit: '%', className: 'absolute bottom-[9%] left-[4%]' }
] as const
