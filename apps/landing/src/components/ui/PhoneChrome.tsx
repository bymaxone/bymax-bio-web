/**
 * The iPhone 17 device frame the landing draws around every app screenshot.
 *
 * Layer: UI primitive. Position-agnostic and screen-agnostic: the caller
 * supplies placement through `className` and the screen content as children,
 * so one frame serves a single static image, a stack of cross-fading ones, or
 * anything else that belongs behind the glass.
 *
 * The chrome is CSS rather than a PNG overlay because the frame renders
 * anywhere from 160px to 300px wide across the page, where a raster bezel
 * would either blur or cost a second image request per phone. Every geometry
 * constant below is a share of the box for the same reason.
 */

import { type HTMLAttributes, type ReactNode } from 'react'

import { cn } from '@/lib/cn'

type PhoneChromeProps = Omit<HTMLAttributes<HTMLDivElement>, 'children'> & {
  /** Screen content — clipped to the rounded glass by the screen layer. */
  children: ReactNode
  /** Adds the lime center-glow shadow (the hero's front phone). */
  glow?: boolean
}

/**
 * Outer corner radius, as width/height shares of the frame box.
 *
 * Every geometry constant here is a share rather than a pixel value, so the
 * device stays correct at any rendered width — the hero draws it around 230px
 * and the carousel at 280px.
 *
 * The two numbers are not a typo and not an ellipse: a percentage radius is
 * resolved against the box's own width for the horizontal half and its own
 * height for the vertical half, so a *circular* corner on a 460:940 box needs
 * the second number to be the first divided by that 2.043 ratio. 13.8% is the
 * simulator's own corner, measured against the Dynamic Island as a ruler; 11.1%
 * draws a 30px corner on a 275px-wide phone, which reads as a rounded rectangle
 * rather than as a device.
 */
const RADIUS_BODY = 'rounded-[13.8%/6.56%]'

/** {@link RADIUS_BODY} minus the rim thickness, on the chrome layer's own box. */
const RADIUS_CHROME = 'rounded-[13.3%/6.27%]'

/** {@link RADIUS_BODY} minus the bezel, on the screen's own box. */
const RADIUS_SCREEN = 'rounded-[11.5%/5.28%]'

/**
 * The bright hairline that runs the whole perimeter — the lit outer edge of the
 * aluminium band, and the single detail that makes the frame read as a device
 * rather than as a dark rectangle on a dark page.
 *
 * It is a solid fill on the outermost layer, covered by the chrome layer inset
 * by {@link RIM}, rather than a `border`: a border is a fixed pixel width and
 * so would grow visually heavy as the frame scales down.
 */
const RIM_COLOR = 'bg-[#76767c]'

/**
 * Rim thickness. Two numbers because a CSS percentage offset is resolved
 * against the containing block's **width** for `left`/`right` but against its
 * **height** for `top`/`bottom` — so one shared value draws a band twice as
 * thick top and bottom as it is at the sides.
 */
const RIM_X = '0.7%'

/** {@link RIM_X} re-expressed against the frame height, for `top`/`bottom`. */
const RIM_Y = '0.33%'

/**
 * The Space Gray band between the rim and the glass. Near-black, with the sides
 * a shade lighter than the centre so the band still turns. A full conic
 * gradient here reads as polished silver instead — the narrow linear sweep is
 * what keeps it anodised.
 */
const CHROME = 'bg-[linear-gradient(90deg,#2b2b2f,#1a1a1c_6%,#151517_50%,#1a1a1c_94%,#2b2b2f)]'

/**
 * Bezel thickness at the sides, as a share of frame width.
 *
 * The frame's aspect is derived from this rather than the other way round: the
 * screen is 402:874, the iPhone 17's own points, so a screenshot taken on the
 * device fills the glass exactly with nothing cropped away.
 */
const SCREEN_INSET_X = '3%'

/**
 * {@link SCREEN_INSET_X} re-expressed against the frame height — see
 * {@link RIM_X} for why the two axes cannot share one number. Sharing one draws
 * 8.4px of bezel at the sides against 17.2px top and bottom.
 *
 * 3% is the simulator's bezel. The Dynamic Island is 31% of the screen, so its
 * pixel width in a simulator capture gives the screen width, and the body
 * width minus that is twice the bezel — a more reliable ruler than eyeballing
 * where black chrome ends and black app background begins.
 */
const SCREEN_INSET_Y = '1.43%'

/**
 * Side-button fill: lighter than the chrome and lighter than the page behind
 * it, so the part reads as a separate piece of metal from both sides. Darkest
 * at the outer edge, where the button's own curve turns away.
 */
const BUTTON_LEFT = 'bg-[linear-gradient(90deg,#2e2e32,#5f5f66)]'

/** Mirror of {@link BUTTON_LEFT} for the right rail. */
const BUTTON_RIGHT = 'bg-[linear-gradient(270deg,#2e2e32,#5f5f66)]'

/**
 * Button width and outward offset, as shares of the frame width.
 *
 * Roughly two thirds of the width sits proud of the body — the simulator shows
 * the buttons standing about 10px off a 610px body. A third of these values is
 * correct in proportion but leaves 2px of protrusion, which is invisible on
 * screen.
 */
const BUTTON_WIDTH = '1.9%'

/** Outward offset pairing with {@link BUTTON_WIDTH}. */
const BUTTON_OFFSET = '-1.3%'

/**
 * The four side buttons, as measured shares of the body: the action button and
 * the two volume keys on the left, the side button on the right.
 */
const BUTTONS = [
  { side: 'left', top: '17.9%', height: '3.1%' },
  { side: 'left', top: '24.8%', height: '5.4%' },
  { side: 'left', top: '32.1%', height: '5.8%' },
  { side: 'right', top: '28.7%', height: '9.2%' }
] as const

/**
 * Renders the four side buttons as absolutely positioned slivers.
 *
 * Split out of {@link PhoneChrome} only to keep that component readable; it has
 * no props because every button position is a fixed measurement.
 *
 * @returns the button fragment, entirely decorative.
 */
function SideButtons() {
  return (
    <>
      {BUTTONS.map(button => (
        <div
          key={`${button.side}-${button.top}`}
          aria-hidden="true"
          className={cn(
            'absolute',
            button.side === 'left'
              ? cn('rounded-l-[3px]', BUTTON_LEFT)
              : cn('rounded-r-[3px]', BUTTON_RIGHT)
          )}
          style={{
            top: button.top,
            height: button.height,
            width: BUTTON_WIDTH,
            [button.side]: BUTTON_OFFSET
          }}
        />
      ))}
    </>
  )
}

/**
 * An iPhone 17 device frame wrapping arbitrary screen content.
 *
 * The screen is exactly 402:874 — the device's own point size — so a capture
 * taken on the simulator sits in the glass at 1:1 with a bezel of the same
 * thickness on all four sides, which is the whole point of a device frame.
 *
 * The chrome is drawn in CSS rather than shipped as a PNG overlay: the frame
 * renders anywhere from 160px to 300px wide across the hero and the carousel,
 * and a raster bezel would either blur or cost a second image request per
 * phone. Four layers, outside in: the rim, the Space Gray chrome, the screen,
 * and the Dynamic Island painted over whatever the screen holds.
 *
 * Corner radii are nested rather than repeated — an inner radius equal to the
 * outer one leaves a visible gap at the corners, so each layer's radius is the
 * one outside it minus that layer's inset.
 *
 * Deliberately **position-agnostic**: the caller supplies position, rotation
 * and width via `className`. `children` is the screen, so a caller may pass one
 * image ({@link PhoneFrame}) or a stack of cross-fading ones (the carousel).
 *
 * @param props - {@link PhoneChromeProps} (screen content + optional `glow`).
 * @returns the device frame.
 */
export function PhoneChrome({ children, glow = false, className, ...rest }: PhoneChromeProps) {
  return (
    <div
      className={cn(
        'relative aspect-[428/900] shadow-[0_30px_70px_rgba(0,0,0,0.7)]',
        RADIUS_BODY,
        glow && 'shadow-[0_40px_90px_rgba(0,0,0,0.75),0_0_70px_var(--color-lime-a08)]',
        className
      )}
      {...rest}
    >
      {/* Rim. Decorative: the screen content below carries the meaning. */}
      <div aria-hidden="true" className={cn('absolute inset-0', RADIUS_BODY, RIM_COLOR)} />

      {/* Space Gray chrome, covering the rim everywhere but the outer hairline. */}
      <div
        aria-hidden="true"
        className={cn('absolute', RADIUS_CHROME, CHROME)}
        style={{ top: RIM_Y, right: RIM_X, bottom: RIM_Y, left: RIM_X }}
      />

      {/* Screen. `overflow-hidden` clips the content to the rounded glass. */}
      <div
        className={cn('absolute overflow-hidden bg-canvas', RADIUS_SCREEN)}
        style={{
          top: SCREEN_INSET_Y,
          right: SCREEN_INSET_X,
          bottom: SCREEN_INSET_Y,
          left: SCREEN_INSET_X
        }}
      >
        {children}

        {/* Dynamic Island — drawn over the screen so a capture taken with a
            plain status bar still reads as a current iPhone. */}
        <div
          aria-hidden="true"
          className="absolute left-1/2 top-[1.9%] h-[4.1%] w-[31%] -translate-x-1/2 rounded-pill bg-black"
        />
      </div>

      <SideButtons />
    </div>
  )
}
