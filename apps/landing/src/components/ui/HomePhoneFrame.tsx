'use client'

/**
 * The hero's home-screen phone, showing the greeting that matches the
 * visitor's clock.
 *
 * Layer: UI adapter (client). The only client-side piece of the hero stage: it
 * joins `useDaypart` to `PhoneFrame` so the rest of the stage stays a Server
 * Component, since which of the three home screenshots is right is knowable
 * only in the browser.
 */

import { type ComponentProps } from 'react'

import { PhoneFrame } from '@/components/ui/PhoneFrame'
import { useDaypart } from '@/hooks/useDaypart'
import { type Locale } from '@/i18n/locales'
import { APP_SCREEN_SIZE, screenAsset } from '@/lib/screens'

type HomePhoneFrameProps = Omit<ComponentProps<typeof PhoneFrame>, 'src' | 'width' | 'height'> & {
  /** The page's locale, which picks the language of the screenshot. */
  locale: Locale
}

/**
 * A {@link PhoneFrame} showing the app's home screen in the greeting that
 * matches the visitor's clock.
 *
 * The only client-side piece of the hero: everything else on the stage is
 * static, but the home screenshot has three variants and which one is right
 * is only known in the browser.
 *
 * @param props - {@link HomePhoneFrameProps}: the locale plus the frame props.
 * @returns the device frame holding the time-appropriate home screenshot.
 */
export function HomePhoneFrame({ locale, ...rest }: HomePhoneFrameProps) {
  const daypart = useDaypart()
  return (
    <PhoneFrame
      src={screenAsset(locale, 'home', daypart)}
      width={APP_SCREEN_SIZE.width}
      height={APP_SCREEN_SIZE.height}
      {...rest}
    />
  )
}
