---
version: 1.0.0
name: Bymax Bio Landing
description: >-
  Design system for the bymax.bio landing site. A dark-canvas marketing surface
  built around three borrowed disciplines: VoltAgent's anti-AI restraint (no
  gradient mesh, no atmospheric backdrop, hairline cards only), Linear's
  four-step surface ladder and product-screenshot-as-protagonist pattern, and
  Sanity's editorial monumentalism (80–112px Instrument Serif display, mono
  uppercase eyebrows with wide tracking). The single chromatic event is
  bioluminescent lime #A3FF3C, reserved exclusively for primary CTAs, the
  brand DNA-helix glyph, focus rings, and a sparing scroll-divider band. Every
  other surface is a precise charcoal grey. The result is a page that feels
  engineered, authored, and clinical — pointedly NOT generic-AI-template.

colors:
  # Brand & accent
  primary: '#A3FF3C' # Bioluminescent lime — single brand accent
  primary-soft: '#C6F36B' # Hover / glow / notification tint
  primary-deep: '#6abf20' # Pressed / link in body copy
  primary-faint: 'rgba(163, 255, 60, 0.12)' # Lime tint border for featured
  on-primary: '#08070D' # Near-black text on lime fill (NOT white)

  # Text on dark
  ink: '#F2F2F2' # Default text — off-white reduces contrast strain
  ink-strong: '#FFFFFF' # Hero headlines, high-emphasis only
  body: '#BDBDBD' # Paragraph body, secondary copy
  mute: '#8B949E' # Captions, footer secondary
  subtle: '#62666D' # Disabled, fine print, tertiary

  # Surface ladder (Linear pattern)
  canvas: '#08070D' # Deepest dark — page background, anchor
  surface-1: '#131015' # Default cards, code blocks, inputs
  surface-2: '#1A1820' # Featured cards, hovered cards
  surface-3: '#221F28' # Overlays, dropdowns, sub-nav
  surface-4: '#2A2733' # Modal lift, focused overlays

  # Hairlines (1px borders)
  hairline: '#26252E' # Default card border, dividers
  hairline-strong: '#3D3A47' # Input focus, emphasis borders
  hairline-tertiary: '#48454F' # Tertiary borders

  # Semantic (sparingly)
  success: '#27A644' # Status pills, "live" indicators
  warning: '#FFB800' # Caution badges (rare)
  danger: '#F87171' # Error states (rare)
  overlay: 'rgba(8, 7, 13, 0.85)' # Modal scrim

typography:
  # Display — Instrument Serif (editorial monumentalism, anti-generic)
  display-xxl:
    fontFamily: "'Instrument Serif', 'New York', Georgia, serif"
    fontSize: 112px
    fontWeight: 400
    lineHeight: 1.02
    letterSpacing: -3.5px
  display-xl:
    fontFamily: "'Instrument Serif', 'New York', Georgia, serif"
    fontSize: 80px
    fontWeight: 400
    lineHeight: 1.05
    letterSpacing: -2.5px
  display-lg:
    fontFamily: "'Instrument Serif', 'New York', Georgia, serif"
    fontSize: 56px
    fontWeight: 400
    lineHeight: 1.10
    letterSpacing: -1.5px
  display-md:
    fontFamily: "'Instrument Serif', 'New York', Georgia, serif"
    fontSize: 40px
    fontWeight: 400
    lineHeight: 1.15
    letterSpacing: -1.0px

  # Headings — DM Sans (functional hierarchy)
  headline:
    fontFamily: "'DM Sans', -apple-system, BlinkMacSystemFont, sans-serif"
    fontSize: 28px
    fontWeight: 600
    lineHeight: 1.20
    letterSpacing: -0.4px
  card-title:
    fontFamily: "'DM Sans', -apple-system, sans-serif"
    fontSize: 22px
    fontWeight: 600
    lineHeight: 1.25
    letterSpacing: -0.3px
  subhead:
    fontFamily: "'DM Sans', -apple-system, sans-serif"
    fontSize: 20px
    fontWeight: 400
    lineHeight: 1.40
    letterSpacing: -0.1px

  # Body — DM Sans
  body-lg:
    fontFamily: "'DM Sans', -apple-system, sans-serif"
    fontSize: 18px
    fontWeight: 400
    lineHeight: 1.55
    letterSpacing: -0.05px
  body:
    fontFamily: "'DM Sans', -apple-system, sans-serif"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.55
    letterSpacing: 0
  body-sm:
    fontFamily: "'DM Sans', -apple-system, sans-serif"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 1.50
    letterSpacing: 0
  caption:
    fontFamily: "'DM Sans', -apple-system, sans-serif"
    fontSize: 12px
    fontWeight: 500
    lineHeight: 1.40
    letterSpacing: 0

  # Interactive
  button:
    fontFamily: "'DM Sans', -apple-system, sans-serif"
    fontSize: 14px
    fontWeight: 600
    lineHeight: 1.20
    letterSpacing: 0
  button-lg:
    fontFamily: "'DM Sans', -apple-system, sans-serif"
    fontSize: 16px
    fontWeight: 600
    lineHeight: 1.20
    letterSpacing: 0

  # Mono — JetBrains Mono (eyebrows, code, terminal, metric counters)
  eyebrow:
    fontFamily: "'JetBrains Mono', 'SF Mono', Menlo, monospace"
    fontSize: 13px
    fontWeight: 500
    lineHeight: 1.30
    letterSpacing: 2.5px # Tracked uppercase — signature voice
  mono:
    fontFamily: "'JetBrains Mono', 'SF Mono', Menlo, monospace"
    fontSize: 13px
    fontWeight: 400
    lineHeight: 1.50
    letterSpacing: 0
  mono-strong:
    fontFamily: "'JetBrains Mono', 'SF Mono', Menlo, monospace"
    fontSize: 13px
    fontWeight: 600
    lineHeight: 1.50
    letterSpacing: 0
  mono-counter:
    fontFamily: "'JetBrains Mono', 'SF Mono', Menlo, monospace"
    fontSize: 48px
    fontWeight: 500
    lineHeight: 1.0
    letterSpacing: -1.0px # Big metric numbers in stats sections

rounded:
  none: 0
  xs: 4px
  sm: 6px # Buttons, inputs — square-ish, technical
  md: 8px # Inline pills, small chips
  lg: 12px # Pricing cards, feature cards
  xl: 16px # Product screenshot panels (Linear pattern)
  xxl: 24px # Oversized CTA banners (rare)
  pill: 9999px # Status tags, scroll-tab toggles
  full: 9999px # Avatar circles, icon containers

spacing:
  xxs: 2px
  xs: 4px
  sm: 8px
  md: 12px
  lg: 16px
  xl: 24px
  2xl: 32px
  3xl: 48px
  4xl: 64px
  5xl: 96px # Section padding (between major bands)
  6xl: 128px # Hero band padding on desktop

components:
  # ─── Buttons ───────────────────────────────────────────────────────
  button-primary:
    backgroundColor: '{colors.primary}'
    textColor: '{colors.on-primary}'
    typography: '{typography.button}'
    rounded: '{rounded.sm}'
    padding: '10px 18px'
    hover:
      backgroundColor: '{colors.primary-soft}'
    focus:
      outline: '2px solid {colors.primary}'
      outlineOffset: '2px'

  button-primary-lg:
    backgroundColor: '{colors.primary}'
    textColor: '{colors.on-primary}'
    typography: '{typography.button-lg}'
    rounded: '{rounded.sm}'
    padding: '14px 24px'

  button-secondary:
    backgroundColor: '{colors.canvas}'
    textColor: '{colors.ink}'
    borderColor: '{colors.hairline}'
    borderWidth: '1px'
    typography: '{typography.button}'
    rounded: '{rounded.sm}'
    padding: '10px 18px'
    hover:
      backgroundColor: '{colors.surface-1}'
      borderColor: '{colors.hairline-strong}'

  button-ghost:
    backgroundColor: 'transparent'
    textColor: '{colors.primary-soft}'
    typography: '{typography.button}'
    rounded: '{rounded.sm}'
    padding: '10px 18px'
    hover:
      backgroundColor: '{colors.surface-1}'

  button-pill-tag:
    backgroundColor: '{colors.canvas}'
    textColor: '{colors.body}'
    borderColor: '{colors.hairline}'
    borderWidth: '1px'
    typography: '{typography.caption}'
    rounded: '{rounded.pill}'
    padding: '4px 12px'

  # ─── Cards ────────────────────────────────────────────────────────
  card-feature:
    backgroundColor: '{colors.surface-1}'
    textColor: '{colors.ink}'
    borderColor: '{colors.hairline}'
    borderWidth: '1px'
    typography: '{typography.body}'
    rounded: '{rounded.lg}'
    padding: '{spacing.xl}'

  card-feature-emphasized:
    backgroundColor: '{colors.surface-2}'
    textColor: '{colors.ink}'
    borderColor: '{colors.primary-faint}'
    borderWidth: '2px'
    typography: '{typography.body}'
    rounded: '{rounded.lg}'
    padding: '{spacing.xl}'

  card-product-screenshot:
    backgroundColor: '{colors.surface-1}'
    borderColor: '{colors.hairline}'
    borderWidth: '1px'
    rounded: '{rounded.xl}'
    padding: '{spacing.xl}'
    boxShadow: '0 24px 64px rgba(0, 0, 0, 0.6)' # subtle floating depth

  card-pricing:
    backgroundColor: '{colors.surface-1}'
    textColor: '{colors.ink}'
    borderColor: '{colors.hairline}'
    borderWidth: '1px'
    typography: '{typography.body}'
    rounded: '{rounded.lg}'
    padding: '{spacing.2xl}'

  card-pricing-featured:
    backgroundColor: '{colors.surface-2}'
    textColor: '{colors.ink}'
    borderColor: '{colors.primary}'
    borderWidth: '2px'
    typography: '{typography.body}'
    rounded: '{rounded.lg}'
    padding: '{spacing.2xl}'

  card-testimonial:
    backgroundColor: '{colors.surface-1}'
    textColor: '{colors.ink}'
    borderColor: '{colors.hairline}'
    borderWidth: '1px'
    typography: '{typography.body-lg}'
    rounded: '{rounded.lg}'
    padding: '{spacing.2xl}'

  # ─── Code / terminal ──────────────────────────────────────────────
  code-mockup:
    backgroundColor: '{colors.surface-1}'
    textColor: '{colors.ink}'
    borderColor: '{colors.hairline}'
    borderWidth: '1px'
    typography: '{typography.mono}'
    rounded: '{rounded.md}'
    padding: '{spacing.xl}'

  code-inline-chip:
    backgroundColor: '{colors.surface-2}'
    textColor: '{colors.primary-soft}'
    typography: '{typography.mono}'
    rounded: '{rounded.sm}'
    padding: '2px 8px'

  # ─── Inputs ────────────────────────────────────────────────────────
  text-input:
    backgroundColor: '{colors.surface-1}'
    textColor: '{colors.ink}'
    borderColor: '{colors.hairline}'
    borderWidth: '1px'
    typography: '{typography.body}'
    rounded: '{rounded.sm}'
    padding: '10px 14px'
    focus:
      borderColor: '{colors.primary}'
      outline: '2px solid {colors.primary-faint}'

  # ─── Navigation ────────────────────────────────────────────────────
  nav-bar:
    backgroundColor: 'rgba(8, 7, 13, 0.80)' # translucent canvas with blur
    backdropFilter: 'blur(12px)'
    textColor: '{colors.ink}'
    borderColor: '{colors.hairline}'
    borderWidth: '0 0 1px 0'
    typography: '{typography.body-sm}'
    padding: '{spacing.md} {spacing.3xl}'
    height: '64px'
    position: 'sticky'

  nav-link:
    textColor: '{colors.body}'
    typography: '{typography.body-sm}'
    hover:
      textColor: '{colors.ink}'

  footer:
    backgroundColor: '{colors.canvas}'
    textColor: '{colors.body}'
    borderColor: '{colors.hairline}'
    borderWidth: '1px 0 0 0'
    typography: '{typography.body-sm}'
    padding: '{spacing.4xl} {spacing.3xl}'

  # ─── Signature sections ────────────────────────────────────────────
  hero-band:
    backgroundColor: '{colors.canvas}'
    textColor: '{colors.ink}'
    typography: '{typography.display-xxl}'
    padding: '{spacing.6xl} {spacing.3xl}'
    minHeight: '100vh'

  section-band:
    backgroundColor: '{colors.canvas}'
    textColor: '{colors.ink}'
    typography: '{typography.display-lg}'
    padding: '{spacing.5xl} {spacing.3xl}'

  lime-divider-band:
    backgroundColor: '{colors.canvas}'
    borderColor: '{colors.primary}'
    borderWidth: '1px 0'
    height: '1px'

  cta-banner:
    backgroundColor: '{colors.surface-1}'
    textColor: '{colors.ink}'
    borderColor: '{colors.hairline}'
    borderWidth: '1px'
    typography: '{typography.display-md}'
    rounded: '{rounded.xl}'
    padding: '{spacing.4xl}'

  # ─── Status / badges ──────────────────────────────────────────────
  pill-success:
    backgroundColor: 'rgba(39, 166, 68, 0.15)'
    textColor: '{colors.success}'
    borderColor: '{colors.success}'
    borderWidth: '1px'
    typography: '{typography.caption}'
    rounded: '{rounded.pill}'
    padding: '2px 10px'

  pill-eyebrow:
    backgroundColor: '{colors.surface-1}'
    textColor: '{colors.primary-soft}'
    borderColor: '{colors.hairline}'
    borderWidth: '1px'
    typography: '{typography.eyebrow}'
    rounded: '{rounded.pill}'
    padding: '4px 12px'

  # ─── Data / metrics ────────────────────────────────────────────────
  metric-counter:
    backgroundColor: 'transparent'
    textColor: '{colors.ink-strong}'
    typography: '{typography.mono-counter}'

  # ─── Advanced & interactive components ────────────────────────────
  accordion-faq:
    backgroundColor: '{colors.surface-1}'
    textColor: '{colors.ink}'
    borderColor: '{colors.hairline}'
    borderWidth: '1px'
    typography: '{typography.body}'
    rounded: '{rounded.md}'
    padding: '{spacing.xl}'

  carousel-screens:
    backgroundColor: 'transparent'
    tabBackground: '{colors.surface-1}'
    tabActiveBackground: '{colors.surface-2}'
    tabActiveBorderColor: '{colors.primary}'
    tabTypography: '{typography.body-sm}'
    screenFrameBackground: '{colors.surface-1}'
    screenFrameBorderColor: '{colors.hairline}'
    screenFrameRounded: '{rounded.xl}'
    screenFramePadding: '{spacing.xl}'

  comparison-slider:
    backgroundColor: '{colors.surface-1}'
    handleColor: '{colors.primary}'
    handleSize: '44px'
    handleBorderColor: '{colors.canvas}'
    handleBorderWidth: '3px'
    dividerColor: '{colors.primary}'
    dividerWidth: '2px'
    rounded: '{rounded.xl}'

  waitlist-form:
    backgroundColor: '{colors.surface-1}'
    inputBackground: '{colors.canvas}'
    inputBorderColor: '{colors.hairline}'
    submitBackground: '{colors.primary}'
    submitTextColor: '{colors.on-primary}'
    typography: '{typography.body}'
    rounded: '{rounded.md}'
    padding: '{spacing.lg}'

  video-player:
    backgroundColor: '{colors.canvas}'
    controlBarBackground: 'rgba(8, 7, 13, 0.85)'
    progressFilledColor: '{colors.primary}'
    progressTrackColor: '{colors.hairline-strong}'
    playButtonBackground: '{colors.primary}'
    playButtonTextColor: '{colors.on-primary}'
    rounded: '{rounded.xl}'

  live-data-card:
    backgroundColor: '{colors.surface-2}'
    borderColor: '{colors.hairline}'
    borderWidth: '1px'
    pulseColor: '{colors.primary}'
    textColor: '{colors.ink}'
    typography: '{typography.body-sm}'
    rounded: '{rounded.pill}'
    padding: '8px 14px'

  noise-overlay:
    blendMode: 'overlay'
    opacity: '0.025'
    zIndex: 1
    pointerEvents: 'none'
    position: 'fixed'
    description: 'Filmic SVG noise grain — applied at body level to break the digital perfect feel'

  spotlight-cursor:
    radius: '400px'
    gradientFrom: 'rgba(163, 255, 60, 0.06)'
    gradientTo: 'transparent'
    blendMode: 'screen'
    zIndex: 0
    pointerEvents: 'none'
    description: 'Radial gradient following the mouse on hero + key sections. Disabled on touch and on prefers-reduced-motion.'

  # ─── Advanced animation primitives ────────────────────────────────
  helix-svg-draw:
    description: 'Animated SVG path draw of the DNA helix. stroke-dasharray + stroke-dashoffset animated via native CSS @keyframes + IntersectionObserver / rAF.'
    strokeColor: '{colors.primary}'
    strokeWidth: '2px'
    drawDuration: '2.4s'
    drawEasing: 'cubic-bezier(0.65, 0, 0.35, 1)'

  sticky-pin-frame:
    description: 'Container for sticky pin sections — image/illustration stays sticky while narrative text scrolls past on the right.'
    height: '300vh'
    pinnedHeight: '100vh'
    pinnedBackground: '{colors.surface-1}'
    rounded: '{rounded.xl}'
---

## Overview

Bymax Bio's landing surface is **one continuous dark canvas** (`{colors.canvas}` — `#08070D`) broken only by hairline-bordered cards, a single bioluminescent lime accent (`{colors.primary}` — `#A3FF3C`), and product UI mockups composited as the page's protagonist. There is no light-mode counterpart, no atmospheric gradient backdrop, no soft drop shadow, no illustration suite. The brand reads as **clinical-grade engineering**: every card has a 1 px hairline, every command snippet sits inside a `code-mockup` card, every metric is rendered in JetBrains Mono.

The decorative system is restrained on purpose — the goal is to **not look like a generic AI landing**, which means avoiding all the AI-template tells: gradient mesh, pastel blobs, glassmorphism overuse, AI-generated 3D illustrations, soft material shadows. Instead the brand uses three signature moments to mark its identity:

1. **Instrument Serif at 80–112 px** for hero and section openers — editorial monumentalism that signals "human-authored, not template-generated".
2. **JetBrains Mono uppercase eyebrows with 2.5 px positive tracking** above section headlines — taxonomic, curated, technical.
3. **A 1 px lime divider band** between major sections — the only chromatic horizontal cue.

Type pairing is three-faced and intentional:

- **Instrument Serif** for every display tier ≥28 px. The serif is the brand's editorial voice — it's what tells a reader "this isn't a SaaS-template page". Tracked aggressively negative (`-3.5 px` at 112 px, scaling proportionally down).
- **DM Sans** for headings ≤22 px, body, button labels, and captions. Geometric humanist sans, neutral enough to disappear, premium enough to feel curated.
- **JetBrains Mono** for eyebrows (uppercase, tracked positive), inline code chips, terminal mockups, and metric counters. The mono is the brand's technical voice — every time a number or command appears, it's mono.

Cards live as **Surface-1 panels** (`#131015`) one step above canvas, with 1 px `{colors.hairline}` borders (`#26252E`). For featured cards, surface lifts to `{colors.surface-2}` (`#1A1820`) and the border becomes the lime tint (`{colors.primary-faint}`). The brand resists shadows almost entirely — depth comes from the four-step surface ladder (canvas → surface-1 → surface-2 → surface-3 → surface-4), not from material shadow.

**Key Characteristics:**

- Dark-canvas-only marketing system. There is no light theme.
- A single chromatic accent — bioluminescent lime `{colors.primary}` (`#A3FF3C`) — reserved for primary CTAs, the DNA-helix glyph, focus rings, and the lime divider band.
- Hairline-bordered cards (1 px solid `{colors.hairline}`) are the brand's primary chrome. No drop shadows on default cards.
- Instrument Serif at 80–112 px carries every hero / section opener — the editorial monumentalism that makes the page feel authored, not templated.
- JetBrains Mono uppercase eyebrows with 2.5 px tracking sit above every section headline.
- Product UI screenshots (dashboard, app, charts) are the page's protagonist — composited inside Surface-1 panels with `{rounded.xl}` 16 px corners.
- Buttons are tight `{rounded.sm}` 6 px rectangles — never pill-shaped (pills reserved for status tags + eyebrows).

## Colors

### Brand & Accent

- **Bioluminescent Lime** (`{colors.primary}` — `#A3FF3C`): The single brand accent. Every primary CTA fill, the DNA-helix logo glyph color, focus rings, the lime divider band. Reserved — never decorative.
- **Lime Soft** (`{colors.primary-soft}` — `#C6F36B`): Hover state of `button-primary`, the inline `code-inline-chip` text color, eyebrow pill text. Slightly softer for non-CTA surfaces.
- **Lime Deep** (`{colors.primary-deep}` — `#6abf20`): Pressed state of `button-primary`, inline link color in body copy.
- **Lime Faint** (`{colors.primary-faint}` — `rgba(163,255,60,0.12)`): The semi-transparent lime used as the border on featured cards (`card-feature-emphasized`, `card-pricing-featured`) and the outline ring on focused inputs.
- **On Primary** (`{colors.on-primary}` — `#08070D`): Near-black text rendered on top of the lime CTA fill. The button reads as a lit surface with dark type — NEVER white-on-lime (that's the generic SaaS template pattern).

### Surface Ladder

The four-step surface ladder is the brand's elevation system. Skipping levels breaks the rhythm.

- **Canvas** (`{colors.canvas}` — `#08070D`): The default page background. The single surface mode in the brand's marketing — runs edge-to-edge with no light-mode counterpart.
- **Surface-1** (`{colors.surface-1}` — `#131015`): One step above canvas. Default for feature cards, pricing cards, code mockups, form inputs.
- **Surface-2** (`{colors.surface-2}` — `#1A1820`): Two steps above. Featured / recommended / hovered cards.
- **Surface-3** (`{colors.surface-3}` — `#221F28`): Three steps above. Overlays, dropdown menus, sub-navigation panels.
- **Surface-4** (`{colors.surface-4}` — `#2A2733`): Four steps above. Modal dialogs, focused overlays.

### Hairlines

The brand's universal "edge" colors — 1 px solid borders are the brand's primary elevation device.

- **Hairline** (`{colors.hairline}` — `#26252E`): Default border on every card.
- **Hairline Strong** (`{colors.hairline-strong}` — `#3D3A47`): Input focus, emphasis borders.
- **Hairline Tertiary** (`{colors.hairline-tertiary}` — `#48454F`): Tertiary borders on nested surfaces (rare).

### Text

- **Ink** (`{colors.ink}` — `#F2F2F2`): Default text on dark — off-white reduces high-contrast strain.
- **Ink Strong** (`{colors.ink-strong}` — `#FFFFFF`): Pure white reserved for hero headlines and the rare high-emphasis line.
- **Body** (`{colors.body}` — `#BDBDBD`): Secondary text — supporting copy, paragraphs in long-form sections.
- **Mute** (`{colors.mute}` — `#8B949E`): Lowest-priority on-dark text — captions, fine print, footer secondary lines.
- **Subtle** (`{colors.subtle}` — `#62666D`): Disabled state, footnote tertiary text.

### Semantic

The brand reserves semantic colors for **status pills only** — never for body or layout cues.

- **Success** (`{colors.success}` — `#27A644`): "Live" indicators, status pills (e.g., "Disponível agora").
- **Warning** (`{colors.warning}` — `#FFB800`): Caution badges (rare — used for "Beta" or "Experimental" markers).
- **Danger** (`{colors.danger}` — `#F87171`): Error states (rare on marketing — typically only in forms).

## Typography

### Font Family

Three faces carry the system. The pairing is intentional — replacing any one breaks the brand voice.

1. **Instrument Serif** — Google Fonts (`@expo-google-fonts/instrument-serif`). 400 Regular only. Used for **every display tier ≥28 px**. The serif is the brand's editorial voice and the single strongest anti-generic-AI signal. Fallback chain: `'New York', Georgia, serif`.

2. **DM Sans** — Google Fonts (`@expo-google-fonts/dm-sans`). Weights 400 / 500 / 600 / 700. Used for headings ≤22 px, body, button labels, captions. Geometric humanist sans, neutral enough to disappear, premium enough to feel curated. Fallback chain: `-apple-system, BlinkMacSystemFont, sans-serif`.

3. **JetBrains Mono** — Google Fonts. Weights 400 / 500 / 600. Used for **uppercase eyebrows, inline code, terminal mockups, and metric counters**. The mono is the brand's technical voice. Fallback chain: `'SF Mono', Menlo, Monaco, Consolas, monospace`.

### Hierarchy

| Token                       | Family           | Size   | Weight | Line Height | Tracking    | Use                                       |
| --------------------------- | ---------------- | ------ | ------ | ----------- | ----------- | ----------------------------------------- |
| `{typography.display-xxl}`  | Instrument Serif | 112 px | 400    | 1.02        | -3.5 px     | Mega-hero / standalone showcase headline  |
| `{typography.display-xl}`   | Instrument Serif | 80 px  | 400    | 1.05        | -2.5 px     | Hero headline (default)                   |
| `{typography.display-lg}`   | Instrument Serif | 56 px  | 400    | 1.10        | -1.5 px     | Section opener headlines                  |
| `{typography.display-md}`   | Instrument Serif | 40 px  | 400    | 1.15        | -1.0 px     | Sub-section / CTA banner headline         |
| `{typography.headline}`     | DM Sans          | 28 px  | 600    | 1.20        | -0.4 px     | Card group title, pricing tier name       |
| `{typography.card-title}`   | DM Sans          | 22 px  | 600    | 1.25        | -0.3 px     | Feature card title                        |
| `{typography.subhead}`      | DM Sans          | 20 px  | 400    | 1.40        | -0.1 px     | Hero subhead, lead paragraph intro        |
| `{typography.body-lg}`      | DM Sans          | 18 px  | 400    | 1.55        | -0.05 px    | Lead body paragraph                       |
| `{typography.body}`         | DM Sans          | 16 px  | 400    | 1.55        | 0           | Default body paragraph                    |
| `{typography.body-sm}`      | DM Sans          | 14 px  | 400    | 1.50        | 0           | Card body, secondary copy, nav links      |
| `{typography.caption}`      | DM Sans          | 12 px  | 500    | 1.40        | 0           | Fine print, badges, footer secondary      |
| `{typography.button}`       | DM Sans          | 14 px  | 600    | 1.20        | 0           | Default button label                      |
| `{typography.button-lg}`    | DM Sans          | 16 px  | 600    | 1.20        | 0           | Hero CTA button label                     |
| `{typography.eyebrow}`      | JetBrains Mono   | 13 px  | 500    | 1.30        | **+2.5 px** | UPPERCASE eyebrow above section headlines |
| `{typography.mono}`         | JetBrains Mono   | 13 px  | 400    | 1.50        | 0           | Code blocks, inline command snippets      |
| `{typography.mono-strong}`  | JetBrains Mono   | 13 px  | 600    | 1.50        | 0           | Emphasized inline code                    |
| `{typography.mono-counter}` | JetBrains Mono   | 48 px  | 500    | 1.0         | -1.0 px     | Big numeric metrics in stats sections     |

### Principles

- **Instrument Serif at 400 weight, not bold.** Heavy serifs read as decorative; regular weight at 80–112 px reads as authored editorial. This is the calming counter to AI marketing's tendency to shout in fat sans.
- **Aggressive negative tracking on display.** -3.5 px at 112 px is ~3% of size — pulls the serif's natural width into editorial density.
- **Eyebrows are mono, uppercased, tracked positive (+2.5 px).** The contrast against the negative-tracked serif display is the brand's signature label-vs-headline rhythm.
- **Sentence-case body and headings.** No ALL-CAPS body. No title-case-everything. Sentence-case is more humane and matches the brand's clinical-honest voice (the app's "Bymax Bio registra, não prescreve" disclaimer is the same tone).
- **Three-face contrast carries the technical voice.** Serif for narrative, sans for utility, mono for anything that could be typed at a terminal or shown as data.

### Note on Font Substitutes

All three families are open-source Google Fonts — no proprietary licensing. Substitute order if unavailable:

- **Serif** — Instrument Serif → New York (Apple system) → Georgia.
- **Sans** — DM Sans → Geist Sans → Inter → -apple-system.
- **Mono** — JetBrains Mono → Geist Mono → SF Mono → Menlo.

## Layout

### Spacing System

- **Base unit**: 4 px.
- **Tokens**: `{spacing.xxs}` 2 px · `{spacing.xs}` 4 px · `{spacing.sm}` 8 px · `{spacing.md}` 12 px · `{spacing.lg}` 16 px · `{spacing.xl}` 24 px · `{spacing.2xl}` 32 px · `{spacing.3xl}` 48 px · `{spacing.4xl}` 64 px · `{spacing.5xl}` 96 px · `{spacing.6xl}` 128 px.
- **Section padding**: 96 px (`{spacing.5xl}`) vertical between major bands on desktop, scaling to 64 px on tablet, 48 px on mobile.
- **Hero band**: 128 px vertical padding minimum, ideally fills viewport (100 vh minimum on desktop).
- **Card interior**: 24 px (`{spacing.xl}`) on feature cards, 32 px (`{spacing.2xl}`) on pricing/testimonial cards, 48 px (`{spacing.3xl}`) on cta-banner.

### Grid & Container

- Marketing container centers at **max 1280 px** with `{spacing.3xl}` 48 px horizontal gutters on desktop. (note: the preview/source-of-truth uses **1200px** — authoritative)
- Feature card grids: **3-up at desktop ≥1024 px**, 2-up at tablet 768–1023 px, 1-up at mobile <768 px.
- Pricing grids: **3-up always, never 4-up** (avoids visual density that suggests "too many tiers — confused").
- Product screenshot panels: span full container width as the page's protagonist.

### Whitespace Philosophy

The dark canvas IS the whitespace. Sections separate by **lift onto Surface-1 panels** rather than by gaps in white. The brand commits to dark — there are no light-bg breather sections, no atmospheric gradients filling the space. Generous 96–128 px vertical section padding gives breathing room without color noise.

## Elevation & Depth

| Level               | Treatment                                                                           | Use                                                                  |
| ------------------- | ----------------------------------------------------------------------------------- | -------------------------------------------------------------------- |
| 0 (flat)            | No shadow, no border.                                                               | Full-bleed bands, hero text, footer body.                            |
| 1 (hairline)        | 1 px solid `{colors.hairline}` border on `{colors.surface-1}` background.           | Default `card-feature`, `card-pricing`, `text-input`, `code-mockup`. |
| 2 (surface-2 lift)  | `{colors.surface-2}` background, 1 px `{colors.hairline-strong}` border.            | Featured / recommended / hovered cards.                              |
| 3 (surface-3 lift)  | `{colors.surface-3}` background.                                                    | Sub-nav panels, dropdown menus.                                      |
| 4 (lime focus ring) | 2 px `{colors.primary-faint}` outline + 1 px `{colors.primary}` border.             | Focused inputs, focused buttons.                                     |
| 5 (modal drop)      | `0 24px 64px rgba(0,0,0,0.6)` only on `card-product-screenshot` and modal overlays. | Floating product mockup panels, modal dialogs.                       |

### Decorative Depth

- **Hairline cards on dark canvas** — the brand's only true elevation mode for content.
- **Subtle white edge highlight** (1 px `rgba(255,255,255,0.03)` inset top border) on lifted Surface-1 panels — gives the dark surface a faint "pixel-rendered" feel borrowed from Linear.
- **Lime divider band** (1 px solid `{colors.primary}` top + bottom border on a 1 px high band) between every 3rd–4th section — the brand's only chromatic horizontal divider. Use sparingly: 2–3 instances per page maximum.

## Shapes

### Border Radius Scale

| Token            | Value   | Use                                                                      |
| ---------------- | ------- | ------------------------------------------------------------------------ |
| `{rounded.none}` | 0       | Full-bleed bands, lime divider                                           |
| `{rounded.xs}`   | 4 px    | Smallest inline pills, badges                                            |
| `{rounded.sm}`   | 6 px    | Buttons, inputs, code inline chips (the brand's signature button radius) |
| `{rounded.md}`   | 8 px    | Code mockups, small dropdowns                                            |
| `{rounded.lg}`   | 12 px   | Feature cards, pricing cards, testimonial cards                          |
| `{rounded.xl}`   | 16 px   | Product screenshot panels (Linear pattern)                               |
| `{rounded.xxl}`  | 24 px   | Oversized CTA banners (rare — 1 per page max)                            |
| `{rounded.pill}` | 9999 px | Status tags, eyebrow pills, scroll-tab toggles                           |
| `{rounded.full}` | 9999 px | Avatar circles, icon containers                                          |

## Components

### Buttons

**`button-primary`** — the bioluminescent lime CTA.

- Background `{colors.primary}`, text `{colors.on-primary}` (near-black, NOT white), label `{typography.button}`, padding 10 × 18 px, shape `{rounded.sm}` 6 px.
- Hover: background shifts to `{colors.primary-soft}` `#C6F36B`.
- Focus: 2 px solid `{colors.primary}` outline with 2 px offset.
- **Subtle pulse animation** (optional, brand-flavored): 4 s ease-in-out box-shadow oscillating `0 0 0 0 rgba(163,255,60,0)` → `0 0 0 8px rgba(163,255,60,0.08)`. Disabled at `prefers-reduced-motion: reduce`.

**`button-primary-lg`** — the hero-size primary CTA.

- Same chrome as `button-primary` with `{typography.button-lg}` and padding 14 × 24 px.

**`button-secondary`** — hairline-on-dark secondary button.

- Background `{colors.canvas}`, text `{colors.ink}`, 1 px solid `{colors.hairline}` border, same typography / padding / shape as primary.
- Hover: background → `{colors.surface-1}`, border → `{colors.hairline-strong}`.

**`button-ghost`** — text-only with soft lime label, for tertiary actions ("View changelog", "Read docs").

- Background transparent, text `{colors.primary-soft}`, no border.
- Hover: background → `{colors.surface-1}`.

**`button-pill-tag`** — the inline pill for category tags / status labels (NOT CTAs).

- Background `{colors.canvas}`, text `{colors.body}`, 1 px solid `{colors.hairline}` border, `{typography.caption}`, padding 4 × 12 px, shape `{rounded.pill}` 9999 px.

### Cards & Containers

**`card-feature`** — the default feature card.

- Background `{colors.surface-1}`, text `{colors.ink}`, 1 px solid `{colors.hairline}` border, padding `{spacing.xl}` 24 px, shape `{rounded.lg}` 12 px. Title in `{typography.card-title}`, body in `{typography.body-sm}`.

**`card-feature-emphasized`** — same card with lime-tinted border for the featured / highlighted feature.

- Background `{colors.surface-2}`, 2 px solid `{colors.primary-faint}` border, otherwise identical.

**`card-product-screenshot`** — the floating product UI mockup panel (Linear pattern).

- Background `{colors.surface-1}`, 1 px solid `{colors.hairline}` border, `{rounded.xl}` 16 px corners, padding `{spacing.xl}` 24 px. The ONLY card type that uses a soft material shadow (`0 24px 64px rgba(0, 0, 0, 0.6)`) — because it needs to feel like it's floating on the dark canvas above the section.

**`card-pricing`** — each tier on `/pricing`.

- Background `{colors.surface-1}`, padding `{spacing.2xl}` 32 px, `{rounded.lg}` 12 px, 1 px `{colors.hairline}` border. Tier name in `{typography.headline}`, price in `{typography.display-md}` (Instrument Serif!), body in `{typography.body}`, CTA `button-primary` pinned at bottom.

**`card-pricing-featured`** — recommended tier lifted with lime border.

- Background `{colors.surface-2}`, 2 px solid `{colors.primary}` border, otherwise identical to `card-pricing`. The lime border is the only chromatic event in the pricing grid.

**`card-testimonial`** — customer quote card.

- Background `{colors.surface-1}`, text `{colors.ink}` in `{typography.body-lg}`, 1 px `{colors.hairline}` border, padding `{spacing.2xl}` 32 px, `{rounded.lg}` 12 px. Quote on top, attribution (name + role) at bottom in `{typography.caption}` with `{colors.mute}`.

### Code & Terminal

**`code-mockup`** — the dark code-editor card.

- Background `{colors.surface-1}`, text `{colors.ink}`, 1 px solid `{colors.hairline}` border, body in `{typography.mono}` (JetBrains Mono 13 px), padding `{spacing.xl}` 24 px, shape `{rounded.md}` 8 px. Includes a tiny copy-to-clipboard icon button top-right in `{colors.mute}` rendered in the same hairline chrome.

**`code-inline-chip`** — the inline command snippet pill.

- Background `{colors.surface-2}`, text `{colors.primary-soft}`, `{typography.mono}`, padding 2 × 8 px, shape `{rounded.sm}` 6 px.

### Inputs & Forms

**`text-input`** — the standard text input on dark.

- Background `{colors.surface-1}`, text `{colors.ink}`, 1 px solid `{colors.hairline}` border, `{typography.body}`, padding 10 × 14 px, shape `{rounded.sm}` 6 px.
- Focus: border → `{colors.primary}`, plus 2 px `{colors.primary-faint}` outline ring.

### Navigation

**`nav-bar`** — sticky top nav with backdrop blur.

- Background `rgba(8, 7, 13, 0.80)` translucent canvas with `backdrop-filter: blur(12px)` (premium glassmorphism only here, deliberate exception to the no-glassmorphism rule), text `{colors.ink}`, 1 px bottom `{colors.hairline}` border, padding 12 × 48 px, height 64 px, `position: sticky`.

**`nav-link`** — link items in nav.

- Text `{colors.body}` in `{typography.body-sm}`. Hover: text → `{colors.ink}` (no underline, no background).

**`footer`** — the dark footer band.

- Background `{colors.canvas}`, text `{colors.body}`, 1 px top `{colors.hairline}` border, padding 64 × 48 px. Body in `{typography.body-sm}`. Hosts 4–5 columns of link groups, social icons, legal row.

### Pills & Badges

**`pill-success`** — "Live", "Disponível agora", "Em produção" status pill.

- Background `rgba(39, 166, 68, 0.15)`, text `{colors.success}`, 1 px solid `{colors.success}` border, `{typography.caption}`, padding 2 × 10 px, shape `{rounded.pill}`.

**`pill-eyebrow`** — the optional pill wrapper around an eyebrow label (used as a hero "tag").

- Background `{colors.surface-1}`, text `{colors.primary-soft}`, 1 px solid `{colors.hairline}` border, `{typography.eyebrow}`, padding 4 × 12 px, shape `{rounded.pill}`.

### Data / Metrics

**`metric-counter`** — big numeric stat in stats sections.

- Text `{colors.ink-strong}` in `{typography.mono-counter}` (JetBrains Mono 48 px, 500, -1.0 px tracking). Label below in `{typography.caption}` with `{colors.mute}`. **Should animate count-up when scrolled into view** (see Animations section).

**`live-data-card`** — small floating pill showing a live fact ("12 pessoas começaram o protocolo nas últimas 24h"). Indicates the product is alive without using fake/manipulative stats.

- Background `{colors.surface-2}`, 1 px `{colors.hairline}` border, pill shape, padding 8 × 14 px.
- Includes a pulsing 6 px lime dot at the start (`pill-success` style but without the success color — lime instead). Animate the dot with a 2 s ease-in-out opacity oscillation.

### Advanced & Interactive Components

**`accordion-faq`** — collapsible Q/A list at bottom of page.

- Container: `{colors.surface-1}`, 1 px `{colors.hairline}` border, `{rounded.md}` 8 px, padding `{spacing.xl}` 24 px.
- Question row: `{typography.card-title}` left-aligned with a chevron icon right-aligned. Cursor pointer on the whole row.
- Open state: chevron rotates 180°, body slides down with `max-height` transition (400 ms ease-out). Body in `{typography.body}` with `{spacing.md}` 12 px top margin.
- Multiple items can be open simultaneously (no auto-collapse). Use one accordion per page section.

**`carousel-screens`** — tabbed gallery of app screen previews (Apple-style "Take a look around").

- Tabs row at top: `{typography.body-sm}` labels in `{colors.body}`; active tab gets `{colors.ink}` text and a 2 px `{colors.primary}` bottom border. Tab change is instant on click and via swipe on touch.
- Frame: `card-product-screenshot` reused — `{colors.surface-1}` background, `{rounded.xl}` 16 px, soft shadow from the original spec.
- Auto-advance: optional, 6 s per tab, pauses on hover. Disabled at `prefers-reduced-motion: reduce`.

**`comparison-slider`** — drag-to-reveal before/after image overlay (e.g., progress photo at week 0 vs week 12).

- Container: `{rounded.xl}` 16 px, full width.
- Divider: 2 px solid `{colors.primary}` vertical line.
- Handle: 44 × 44 px circle with `{colors.primary}` fill, 3 px `{colors.canvas}` border (so the lime circle reads as a button against either image). Centered on the divider with grab cursor.
- Labels: "Antes" / "Depois" in `{typography.eyebrow}` style, positioned top-left / top-right of the container.

**`waitlist-form`** — inline email capture for pre-launch / future features.

- Layout: horizontal row with `text-input` (flex: 1) + `button-primary` ("Avise-me") right-aligned.
- Validation: client-side email regex; on submit, swap form for a `pill-success` ("Adicionado! Avisamos no lançamento.") with a 300 ms cross-fade.
- Privacy note below: `{typography.caption}` "Email usado só pra avisar. Nada de spam." (matches Bymax voice).

**`video-player`** — custom-styled HTML5 video for product demos.

- Frame: `{rounded.xl}` 16 px, same chrome as `card-product-screenshot`.
- Control bar: hidden by default, fades in on hover. Background `rgba(8, 7, 13, 0.85)` with backdrop blur 12 px.
- Progress bar: `{colors.hairline-strong}` track, `{colors.primary}` fill. 4 px height.
- Play button overlay (initial): 80 × 80 px `{colors.primary}` circle with a black triangle. Pulses subtly when video is paused.
- Mute, fullscreen, time display in `{typography.mono}` (e.g., `00:42 / 02:18`).

### Ambient / Atmospheric

**`noise-overlay`** — filmic SVG noise grain at body level.

- A fixed full-viewport `<div>` with `pointer-events: none`, `z-index: 1`, `mix-blend-mode: overlay`, `opacity: 0.025`.
- Background is a tiled inline SVG noise pattern (`<feTurbulence>` filter). Breaks the "digital perfect" feel that screams template — gives the dark canvas a subtle filmic grain.
- Single instance per page; renders above content but below interactive elements via low z-index and pointer-events disabled.

**`spotlight-cursor`** — radial gradient following the mouse on hero and key sections.

- Implemented as a div absolutely positioned inside the parent section, with CSS variable `--cursor-x` and `--cursor-y` updated via JS `mousemove` handler.
- Style: `background: radial-gradient(400px circle at var(--cursor-x) var(--cursor-y), rgba(163, 255, 60, 0.06), transparent 80%); mix-blend-mode: screen; pointer-events: none;`
- Disabled on touch viewports (`(hover: none)`) and at `prefers-reduced-motion: reduce`.
- Subtle by design: 6 % alpha is the maximum — anything stronger feels generic-AI.

### Signature Sections

**`hero-band`** — the dark hero band with 80–112 px Instrument Serif headline.

- Background `{colors.canvas}`, text `{colors.ink}` (with headline at `{colors.ink-strong}` white), padding 128 × 48 px, min-height 100 vh on desktop. Structure (top → bottom): eyebrow pill → display headline → subhead → CTA pair → optional product screenshot peek below the fold.

**`section-band`** — the standard content band hosting feature grids.

- Background `{colors.canvas}`, text `{colors.ink}`, padding 96 × 48 px. Section structure: eyebrow → display-lg headline → body-lg subhead → content (cards / screenshot / metrics).

**`lime-divider-band`** — the brand's only chromatic divider, 1 px solid `{colors.primary}` top + bottom border on a 1 px high band. Use 2–3 times per page maximum between major sections.

**`cta-banner`** — closing CTA panel near page bottom.

- Background `{colors.surface-1}`, text `{colors.ink}`, 1 px `{colors.hairline}` border, `{typography.display-md}` (Instrument Serif 40 px), `{rounded.xl}` 16 px, padding 64 px. Headline left-aligned, primary CTA right-aligned (desktop) or stacked (mobile).

## Animations & Scroll Behavior

> **Implementation note (per landing-page-plan Decision #2, 2026-06-03):** all animations are built with **native CSS `@keyframes` + IntersectionObserver + requestAnimationFrame** — there is **no Motion/Framer and no Lenis**. Ignore any "use Motion / useScroll / useTransform / Lenis" hints below; they describe intent, not the chosen tooling. Smooth scroll = CSS `scroll-behavior: smooth` + a 66px-offset anchor handler (see `docs/landing/preview/landing.js`).

The brand uses motion as a **second tier of luxury** — every animation must serve as proof of craft, never as decoration. Excessive parallax, scroll-jacking, and entrance-animation walls are AI-template tells and are banned.

### Allowed Patterns — Tier 1 (baseline — every page)

| Pattern                   | When                         | Implementation                                                                                                      |
| ------------------------- | ---------------------------- | ------------------------------------------------------------------------------------------------------------------- |
| **Smooth scroll**         | Page-wide                    | Native CSS `scroll-behavior: smooth` + a 66px-offset anchor handler (no Lenis). Disabled at `prefers-reduced-motion: reduce`. |
| **Fade-in-up on scroll**  | Cards, headlines, metrics    | IntersectionObserver triggers `opacity 0 → 1`, `translateY 24px → 0`, 600 ms ease-out. Stagger children by 80 ms.   |
| **Lime CTA pulse**        | `button-primary` only        | 4 s ease-in-out box-shadow oscillation `0 → 0 0 8px rgba(163,255,60,0.08) → 0`. Disable at reduced-motion.          |
| **Counter animate**       | `metric-counter`             | When scrolled into view, animate count from 0 → final value over 1.5 s ease-out cubic.                              |
| **Card hover lift**       | All cards                    | Transform `translateY(-2px)` + border-color shift to `{colors.hairline-strong}` over 200 ms ease.                   |
| **Marquee**               | Customer logos / press logos | Continuous horizontal scroll at 40 px/s. Pauses on hover.                                                           |

### Allowed Patterns — Tier 2 (signature — hero + key sections)

These are the patterns that distinguish a premium SaaS landing from a generic template. Use sparingly: 2-3 instances per page, no more.

| Pattern                     | When                       | Implementation                                                                                                                                                                                                                                                                                                                                    |
| --------------------------- | -------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Helix SVG path draw**     | Hero only (first viewport) | DNA helix renders as `<svg>` with `<path stroke-dasharray={length} stroke-dashoffset={length} />`. On mount + IntersectionObserver, animate `stroke-dashoffset` to 0 over 2.4 s with `cubic-bezier(0.65, 0, 0.35, 1)`. Helix appears to "draw itself" in lime stroke before being filled. Most memorable brand moment of the page.                |
| **Sticky pin section**      | Major feature showcase     | Container 300vh tall. Inside: a `position: sticky; top: 0` 100vh frame. As user scrolls, an internal text block (3 frames) cross-fades while the pinned visual (app screenshot stack) morphs by swapping z-index and applying a 600 ms ease transition. Linear and Stripe use this pattern. Implement with native CSS `position: sticky` + an IntersectionObserver / rAF scroll-progress handler. |
| **Parallax helix**          | Hero, behind text          | Helix translates at 0.5× scroll speed via `transform: translateY(calc(var(--scroll) * 0.5px))`. Skip entirely on mobile (battery + motion sickness).                                                                                                                                                                                              |
| **Text reveal mask**        | Hero headline only         | Each line wrapped in `<span>` with `overflow: hidden`. Inner span starts at `transform: translateY(110%)`, animates to 0 over 800 ms ease-out with 120 ms stagger between lines. NOT letter-by-letter (that's a generic AI tell) — line-by-line preserves the editorial voice.                                                                    |
| **Scroll-linked transform** | Product screenshot section | App screenshot rotates Y axis by 8° based on scroll progress (0° at section start → 8° at center → 0° at section end). Subtle 3D feel without WebGL. Implement with a native rAF-throttled scroll handler mapping scroll progress → `transform: rotateY()` (no Motion `useScroll`/`useTransform`).                                              |
| **Spotlight cursor**        | Hero + pricing sections    | Radial gradient at 6 % lime alpha following mouse position. CSS variables `--cursor-x` and `--cursor-y` updated via `requestAnimationFrame` throttle. Disabled on touch + reduced-motion.                                                                                                                                                         |
| **Code typewriter**         | `code-mockup` only         | When scrolled into view, type characters at 30 ms each. Skip at reduced-motion.                                                                                                                                                                                                                                                                   |
| **Live data card pulse**    | `live-data-card` only      | Lime dot inside the pill opacity oscillates `0.5 → 1 → 0.5` over 2 s ease-in-out.                                                                                                                                                                                                                                                                 |

### Allowed Patterns — Tier 3 (page-level — optional, special-case)

| Pattern                     | When                        | Implementation                                                                                                                                                                                                                                                                          |
| --------------------------- | --------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **View Transitions API**    | Navigation between routes   | Next 16's `next/link` + browser View Transitions API. Hero element morphs cross-page (e.g., helix from landing scales down to fit nav-bar logo on inner pages). Native browser support in 95 %+ of users; falls back to instant navigation otherwise.                                   |
| **Cinematic hero scrub**    | Hero only — premium variant | Replace static hero with a 4 – 8 second video (silent loop) of the helix slowly rotating or the app being used. Video is scrubbed by scroll position (0 % scroll = frame 1, 25 % scroll = mid-frame). Heavy implementation cost — only worth it if hero must be the page's centerpiece. |
| **Sticky CTA bar (mobile)** | Mobile viewports only       | After hero scrolls off-screen, a compact lime CTA bar appears pinned at the bottom of the viewport. Mobile-specific UX from native apps.                                                                                                                                                |

### Banned Patterns (still — explicitly NOT allowed)

- ❌ Full-page parallax sections (scroll-jacking)
- ❌ Custom mouse cursor / cursor follower with a fake cursor element
- ❌ Magnetic buttons (cursor-following motion)
- ❌ Spinning rotating 3D blobs / floating geometry
- ❌ Animated background gradients (especially mesh)
- ❌ Particle systems / floating dots
- ❌ **Letter-by-letter** headline reveals (use **line-by-line** mask reveal instead — see Tier 2)
- ❌ Entrance animations longer than 800 ms (Tier 2 helix draw is the rare exception at 2.4 s — it's a brand moment, not an entrance)
- ❌ Animations triggered before user scrolls (immediate page-load reveals — except hero which is "above the fold")
- ❌ Glassmorphism overuse — only the nav-bar gets backdrop blur

### Banned Patterns

- ❌ Full-page parallax sections (scroll-jacking)
- ❌ Custom mouse cursor / cursor follower
- ❌ Magnetic buttons (cursor-following)
- ❌ Spinning rotating 3D blobs
- ❌ Animated background gradients (especially mesh)
- ❌ Particle systems / floating dots
- ❌ Letter-by-letter headline reveals (overused AI template pattern)
- ❌ Entrance animations longer than 800 ms
- ❌ Animations triggered before user scrolls (immediate page-load reveals)

### Tech Stack

> Per landing-page-plan Decision #2: **animations are native-only** — no Motion/Framer, no Lenis, no React Three Fiber, no Lottie. The only runtime utils are `clsx` + `tailwind-merge` (+ `next-intl`). Table below maps each need to its native API.

| Layer                    | Native approach                                  | Why                                                                                                   |
| ------------------------ | ------------------------------------------------ | ----------------------------------------------------------------------------------------------------- |
| Smooth scroll            | CSS `scroll-behavior: smooth` + 66px-offset anchor handler | Zero deps, replicates the preview 1:1.                                                       |
| Component animations     | CSS `@keyframes` + IntersectionObserver          | Reveal-on-scroll / staggered entrances via a single observer; no Motion/Framer.                       |
| Scroll-linked transforms | rAF-throttled scroll handler → `transform`       | Sticky-pin progress, parallax, 8° rotate — mapped manually; no `useScroll`/`useTransform`.            |
| 3D (hero helix)          | PNG + `gentle-float` CSS                          | Out of scope — no WebGL/R3F; the helix is a PNG with a CSS float.                                      |
| Number count-up          | Custom `requestAnimationFrame` hook              | Count 0 → value on IntersectionObserver enter; no `react-countup`.                                     |
| Logo SVG animation       | Raw SVG path draw (`stroke-dashoffset` via CSS/rAF) | Helix "draws itself"; no Lottie runtime.                                                            |

## Do's and Don'ts

### Do

- Reserve `{colors.primary}` lime `#A3FF3C` for every primary CTA, the DNA-helix logo glyph, focus rings, the lime divider band. The lime is the brand's centre of gravity.
- Use Instrument Serif at 400 weight for every display tier ≥28 px. The serif IS the brand voice; substituting sans-serif breaks identity.
- Build cards with 1 px `{colors.hairline}` borders on Surface-1, not material shadows. The surface ladder + hairlines IS the brand's depth system.
- Pair Instrument Serif (display) + DM Sans (body) + JetBrains Mono (eyebrows / code / counters). Every uppercase moment uses Mono with +2.5 px tracking.
- Use `{rounded.sm}` 6 px for buttons, `{rounded.lg}` 12 px for cards, `{rounded.xl}` 16 px for product screenshots, `{rounded.pill}` 9999 px ONLY for status tags + eyebrow pills.
- Use the four-step surface ladder for hierarchy (canvas → surface-1 → surface-2 → surface-3 → surface-4). Don't skip levels.
- Use product UI screenshots as the protagonist of every feature section. The product is the brand's argument.
- Apply scroll animations sparingly — fade-up reveals + counter animations only. Disable all motion at `prefers-reduced-motion: reduce`.

### Don't

- Don't introduce a light-mode counterpart. The brand is dark-canvas only.
- Don't use lime as body text fill or section background. CTA + focus + divider only.
- Don't bump Instrument Serif weight above 400 — the editorial calm at 400 IS the brand. Heavy serifs read as decorative.
- Don't replace any of the three families. Instrument Serif + DM Sans + JetBrains Mono is the locked pairing.
- Don't drop a soft material shadow on default cards. Only `card-product-screenshot` and modals get shadows.
- Don't introduce a second chromatic accent (orange, pink, blue). The single lime is non-negotiable.
- Don't add atmospheric gradients, gradient mesh, animated background blobs, particle systems, or glassmorphism overuse. These are the generic-AI-template tells the brand explicitly rejects.
- Don't use pill-shaped CTAs. Buttons are 6 px square radius.
- Don't use white text on lime CTA. The brand specifically uses near-black on lime.
- Don't use emoji in marketing copy. The brand voice is clinical, not casual.
- Don't ALL-CAPS body or heading copy. Only the JetBrains Mono eyebrow uses uppercase.
- Don't write more than two sentences in any subhead. Lead paragraphs cap at three short sentences.

## Responsive Behavior

### Breakpoints

| Name      | Width        | Key Changes                                                                      |
| --------- | ------------ | -------------------------------------------------------------------------------- |
| Wide      | ≥ 1440 px    | Default desktop layout, all card grids 3-up                                      |
| Desktop   | 1024–1439 px | Container max-width 1280 px, card grids 3-up maintained                          |
| Tablet    | 768–1023 px  | Card grids drop to 2-up; pricing 3-up maintained                                 |
| Mobile-Lg | 480–767 px   | Card grids 1-up; nav collapses to hamburger; display drops display-xl 80 → 44 px |
| Mobile    | < 480 px     | Single column; display-xxl 112 → 36 px; hero CTA stacks vertically               |

### Touch Targets

- Buttons render at ≥ 44 px tap height (10 px vertical padding + 24 px line-height) on touch viewports. Meet WCAG AAA at all breakpoints.
- Form inputs maintain ≥ 44 px on touch.
- Nav-link tap targets expand to 44 × 44 px minimum (use padding, not font-size).

### Collapsing Strategy

- **Nav**: links collapse to hamburger below 768 px. Mobile menu slides from right; keeps the primary `button-primary` CTA pinned at the bottom of the overlay.
- **Card grids**: 3-up → 2-up at 1024 px → 1-up below 768 px.
- **Hero**: display-xxl 112 px scales fluidly toward 36 px on smallest mobile. CTA pair stacks vertically below 480 px.
- **Pricing**: 3-up always; below 480 px stack vertically with the featured tier at top.
- **Product screenshots**: maintain aspect ratio; switch to mobile-cropped variants below 768 px (use `srcset`).
- **Lime divider band**: thickness shrinks from 1 px to 1 px (same), but horizontal padding reduces.

### Image Behavior

- Product UI screenshots use `srcset` with desktop / tablet / mobile crops; mobile crops focus on the most actionable inner panel.
- Customer logos in marquee: 6-up at desktop → 4-up at tablet → 3-up at mobile.

## Section Patterns (page composition recipes)

The landing should compose from these patterns. Avoid inventing new section types unless they map to one of the existing chromatic / typographic moments above.

| #   | Pattern                      | Use                        | Components                                                                                                                                         |
| --- | ---------------------------- | -------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1   | **Hero**                     | Page top — single instance | `hero-band` + helix image + `pill-eyebrow` + display-xl/xxl headline + subhead + 2 CTAs (`button-primary-lg` + `button-ghost`)                     |
| 2   | **Social proof marquee**     | Below hero                 | `nav-bar`-height strip + 6-up grayscale customer logos in `customer-logo-tile`                                                                     |
| 3   | **Three-up feature triplet** | After hero                 | `section-band` + eyebrow + display-lg headline + body-lg subhead + 3 `card-feature` grid                                                           |
| 4   | **Product showcase**         | Major feature highlight    | `section-band` + eyebrow + display-lg headline + side-by-side: body copy left + `card-product-screenshot` right                                    |
| 5   | **Lime divider**             | Between major sections     | `lime-divider-band` — use 2–3 times per page max                                                                                                   |
| 6   | **Metrics strip**            | Mid-page social proof      | `section-band` + 3–4 `metric-counter` horizontal, label below each                                                                                 |
| 7   | **Code example**             | Developer-leaning sections | `section-band` + side-by-side: explanation left + `code-mockup` right                                                                              |
| 8   | **Testimonials**             | Social proof deeper        | `section-band` + 3-up `card-testimonial` grid                                                                                                      |
| 9   | **Comparison table**         | Mid-page differentiation   | `section-band` + table with `pill-success` checkmarks                                                                                              |
| 10  | **Pricing grid**             | `/pricing` page            | `section-band` + 3-up `card-pricing` with one `card-pricing-featured` middle                                                                       |
| 11  | **FAQ accordion**            | Bottom of page             | `section-band` + collapsible Q/A items in Surface-1 panels                                                                                         |
| 12  | **Closing CTA banner**       | Above footer               | `cta-banner` — large display-md headline + single `button-primary-lg`                                                                              |
| 13  | **Footer**                   | Page bottom                | `footer` — 4-column links + social icons + legal row                                                                                               |
| 14  | **Sticky pin showcase**      | Mid-page feature deep-dive | `sticky-pin-frame` — pinned `card-product-screenshot` left + 3 morphing text frames right (each tied to scroll progress 0–33 %, 33–66 %, 66–100 %) |
| 15  | **App screen carousel**      | Showcase 5 app screens     | `carousel-screens` — 5 tabs (Dashboard, Aplicação, Progresso, Métricas, Export) + framed screenshot below                                          |
| 16  | **Comparison slider**        | Before/after weight loss   | `comparison-slider` — full-width 16:9 image with drag handle. Caption below in `body-sm`                                                           |
| 17  | **Inline waitlist**          | New-feature reveals        | `waitlist-form` — eyebrow + 1-line headline + form. Use for "Aviso quando bymax.fitness sair" or similar                                           |
| 18  | **FAQ accordion**            | Pre-footer Q&A             | `accordion-faq` — 5-8 questions covering price, privacy, data, medical disclaimer                                                                  |
| 19  | **Video demo**               | Product showcase variant   | `video-player` — 30 – 90 s silent loop demonstrating the app in use. Replace pattern 4 when ready.                                                 |
| 20  | **Live activity**            | Trust + social proof       | `live-data-card` — single floating pill near hero CTA showing "X pessoas baixaram nas últimas 24h"                                                 |

## Pages beyond the landing

The landing is the protagonist, but the site needs supporting pages. Each follows the same design system — surface ladder, lime accent, typography hierarchy — but adapts the section composition to its purpose.

### Legal pages — `/privacy`, `/terms`, `/disclaimer`, `/support`

> (English slugs, identical in every locale, since 2026-10-15; the original Portuguese slugs `/privacidade`, `/termos`, `/aviso-medico` and `/suporte` keep answering (see `apps/landing/src/lib/redirects.ts`). Translated to en/es in P7; `/support` added on 2026-10-15 with the same chrome.)

| Element                 | Spec                                                                                                                                                                                                                                 |
| ----------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Background              | `{colors.canvas}`                                                                                                                                                                                                                    |
| Layout                  | Single column, max-width 720 px, centered                                                                                                                                                                                            |
| Header                  | Minimal `nav-bar` only (no marketing CTA — replace with `button-ghost` "← Voltar")                                                                                                                                                   |
| Page title              | `{typography.display-md}` (40 px Instrument Serif) — pt-BR, en, or es per route                                                                                                                                                      |
| Body                    | `{typography.body-lg}` 18 px DM Sans, line-height 1.55                                                                                                                                                                               |
| Section headings within | `{typography.headline}` 28 px DM Sans 600                                                                                                                                                                                            |
| Footer                  | Full `footer` (consistency with landing)                                                                                                                                                                                             |
| Last updated            | `caption` in `{colors.mute}` at top of body                                                                                                                                                                                          |
| Source                  | Pull text from app's i18n bundles (`src/shared/i18n/bundles/<lang>.json` keys `settings.privacy.policy.body`, `settings.privacy.terms.body`, `settings.privacy.disclaimer.body`) — single source of truth shared between app and web |

### Error pages — `/404`, `/500`

| Element    | Spec                                                                                                                     |
| ---------- | ------------------------------------------------------------------------------------------------------------------------ |
| Background | `{colors.canvas}`                                                                                                        |
| Layout     | Centered, full viewport, no nav, no footer                                                                               |
| Visual     | Helix logo at 50 % opacity, optionally with a glitch animation (CSS keyframes shifting `hue-rotate` ±5 deg every 4 s)    |
| Eyebrow    | `eyebrow` "ERROR 404" or "ERROR 500" in `{colors.danger}`                                                                |
| Headline   | `display-lg` — pt-BR humorous voice: "Essa página foi pra outro protocolo." (404) or "Algo se desconfigurou aqui." (500) |
| CTA        | Single `button-primary` "Voltar pro início" → `/`                                                                        |

### Pricing — `/pricing`

Same as landing pattern 10 but standalone page. Add:

- Header `nav-bar` (sticky)
- Hero with eyebrow + `display-md` "Pague pelo que usar" + `subhead` "Sem trial-bait, sem dark patterns."
- Then pattern 10 (3 pricing tiers)
- Then pattern 18 (FAQ specifically about billing, cancellation, refunds)
- Then pattern 12 (CTA banner) + footer

### Changelog — `/changelog`

| Element         | Spec                                                                                                               |
| --------------- | ------------------------------------------------------------------------------------------------------------------ |
| Layout          | Single column, max-width 880 px                                                                                    |
| Each release    | `card-feature` with: version pill (mono caps), date `caption`, headline `card-title`, body `body-sm` bulleted list |
| Release entries | Stacked vertically with `spacing.xl` 24 px gap                                                                     |
| Filter          | Optional `pill-tag` row at top: "All / Features / Fixes / Performance"                                             |

### Press kit — `/press`

For journalists. Provides downloadable brand assets.

| Element              | Spec                                                                                                                      |
| -------------------- | ------------------------------------------------------------------------------------------------------------------------- |
| Brand assets section | Grid of `card-feature` each containing: asset preview (logo PNG, screenshot, etc.) + download link via `button-secondary` |
| Press quotes         | If any, in `card-testimonial` style                                                                                       |
| Contact for press    | `button-ghost` "support@bymax.one →"                                                                                      |

### About — `/about` (future)

| Element  | Spec                                                                                                                    |
| -------- | ----------------------------------------------------------------------------------------------------------------------- |
| Hero     | `display-xl` headline + founder story in `body-lg`                                                                      |
| Photo    | Single B&W founder portrait, treated to match dark palette (filter: grayscale + slight green tint via `mix-blend-mode`) |
| Values   | 3-up `card-feature` grid — values, not features                                                                         |
| Timeline | Vertical timeline with year-anchored events in `code` style                                                             |

### Blog — `/blog`, `/blog/[slug]` (future)

| Element       | Spec                                                                                                                                                                                             |
| ------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Index         | Grid of `card-feature` each linking to post; thumbnail (16:9 mockup) + eyebrow (category mono) + headline (`card-title`) + date (`caption`)                                                      |
| Post layout   | Max-width 720 px reading column. `display-md` headline. `body-lg` (18 px) body. Inline `code-mockup` for code blocks. `body-lg` italic for blockquotes with 2 px `{colors.primary}` left border. |
| Author byline | Compact `caption` row with avatar circle 32 px + name in `body-sm`                                                                                                                               |

## Agent Prompt Guide (quick reference for AI coding agents)

Use these prompts when working with Claude / Cursor / v0 to build pages from this design system:

### Setup

```
Read docs/marketing/landing/DESIGN.md and build a landing page using:
- Next.js 16 App Router + Tailwind CSS v4 + native CSS @keyframes + IntersectionObserver / rAF (no Framer/Motion, no Lenis)
- Three Google Fonts: Instrument Serif, DM Sans, JetBrains Mono
- Tailwind config maps every color/typography/spacing token from the DESIGN.md
- All component variants from the `components:` block become Tailwind utility classes
- Tokens are the source of truth — never inline hex codes
```

### Build a hero

```
Build a hero-band section per DESIGN.md section pattern 1:
- Eyebrow pill at top: "TRACKER DE PEPTÍDEOS"
- Display-xl Instrument Serif headline: "Seu protocolo, em tempo real."
- Subhead: "Registre peptídeos, hormônios e injetáveis. Privacidade radical. Pronto pra consulta médica."
- Two CTAs: button-primary-lg "Baixar grátis" + button-ghost "Ver demo"
- Helix logo (from src/assets/images/source/bymax-bio-logo-transparent.png) centered or right
- 100vh min-height; native CSS `@keyframes` fade-up reveal (IntersectionObserver-triggered) on mount
```

### Build a feature triplet

```
Build a section-band with three card-feature in a grid:
- Eyebrow: "POR QUE BYMAX BIO"
- Display-lg headline: "Tracker que vira ferramenta clínica"
- Subhead: 1 short line
- Three cards each with: icon (inline SVG — no lucide-react) + card-title + body-sm
- Cards fade-up on scroll with 80ms stagger
```

### Build a product screenshot section

```
Build a section-band per pattern 4:
- Left column: eyebrow + display-lg headline + body + button-ghost
- Right column: card-product-screenshot containing a real Bymax app dashboard PNG
- Parallax: right column translates at 0.85x scroll speed (subtle)
- Drop shadow on the card-product-screenshot only (the rare exception to no-shadow rule)
```

### Quick color reference

```
Primary lime: #A3FF3C (CTAs, focus, helix, dividers)
Soft lime:    #C6F36B (hover, code text, eyebrow pill text)
Canvas:       #08070D (default page bg)
Surface-1:    #131015 (default card)
Surface-2:    #1A1820 (featured card)
Ink:          #F2F2F2 (default text)
Body:         #BDBDBD (paragraph body)
Hairline:     #26252E (1px border default)
```

### Mandatory rules (do not violate)

1. **Three fonts only**: Instrument Serif (display), DM Sans (body), JetBrains Mono (eyebrow/code/counter).
2. **One accent only**: lime `#A3FF3C` reserved for CTAs, brand glyph, focus, divider.
3. **Dark mode only**: no light theme, no white sections.
4. **Hairlines, not shadows** on default cards. Shadows only on product screenshot panels.
5. **6 px button radius, 12 px card radius, 16 px screenshot radius.** Pills only for tags.
6. **Mono uppercase eyebrows with +2.5 px tracking** above every section headline.
7. **All motion disabled at `prefers-reduced-motion: reduce`.**
8. **No emoji, no glassmorphism (except nav-bar blur), no gradient mesh, no particles.**

---

## Source attribution (honest version)

This design system is a hand-crafted mix of patterns extracted from real reference systems, plus original additions for Bymax Bio. Below is the truthful provenance of every pattern in this doc — what was directly borrowed vs what was synthesized vs what was added.

### Directly borrowed from VoltAgent ([source DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/main/design-md/voltagent/DESIGN.md))

- "Anti-AI restraint" philosophy — `no gradient mesh, no atmospheric backdrop, no illustration suite`
- Single-accent discipline — primary lime is the only chromatic event
- Hairline-bordered cards (1 px on dark, no shadows)
- Mono uppercase eyebrows with wide positive tracking (+2.5 px)
- Code-mockup with copy-to-clipboard chip
- 6 px button radius (square-ish, technical)
- Ban on pill CTAs (deliberate deviation from Sanity)

### Directly borrowed from Linear ([source DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/main/design-md/linear.app/DESIGN.md))

- 4-step surface ladder: canvas → surface-1 → surface-2 → surface-3 → surface-4
- Aggressive negative tracking on display (-3.5 px at 112 px)
- Product UI screenshots as protagonist
- Sticky pin section pattern (Tier 2 animation)
- View Transitions API integration spec
- Subtle white edge highlight on lifted Surface-1 panels

### Directly borrowed from Sanity ([source DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/main/design-md/sanity/DESIGN.md))

- 112 px display tier with extreme negative tracking
- Mono uppercase technical labels (Sanity uses IBM Plex Mono; we use JetBrains Mono — same role)
- Achromatic pure gray discipline (no warm/cool tint in neutrals)
- Colorimetric depth (surface shifts, not shadows)
- Filmic noise overlay (`noise-overlay` component)

### Synthesized / cross-pollinated

- Lime divider band — fusion of VoltAgent's `green-divider-band` + the brand's lime primary
- Spotlight cursor — inspired by Vercel + Resend, executed with Bymax's lime at 6 % alpha
- Tier 2 animations table — restructured from scattered hints across all three sources

### Original additions (Bymax-specific, not in any source)

- Instrument Serif as the display tier (Bymax brand decision — Sanity uses Waldenburg, Linear uses custom Display, VoltAgent uses Inter)
- DM Sans + JetBrains Mono triplet pairing
- `live-data-card` component (small lime-dot pulsing pill for ambient social proof)
- `comparison-slider` component (drag-to-reveal — particularly relevant for GLP-1 weight progression imagery)
- `waitlist-form` component
- Helix SVG path-draw animation (Tier 2) — brand-identity moment using the Bymax DNA helix as protagonist
- Pages-beyond-landing section (privacy, terms, error pages, changelog, press, about, blog)
- All copy examples in pt-BR (Bymax voice)

### Deliberate deviations from sources

- **Sanity uses pill CTAs (99999 px)** — we use 6 px square. Bymax brand favors engineering precision over fashion-pill softness.
- **Sanity uses 3 accent colors** (red + blue + green) — we restrict to a single lime accent per VoltAgent's discipline. Health/clinical brand calls for restraint.
- **VoltAgent banned product screenshot shadows** — we permit shadow on `card-product-screenshot` only (one rule break, deliberate, to make the app screen feel like it's floating above the dark canvas).

### What was rejected from sources

- VoltAgent's dashed-border accent (`1 px dashed rgba(79, 93, 117, 0.4)`) — felt outdated
- Linear's lavender accent — would clash with Bymax lime
- Sanity's Electric Blue universal hover — would compete with lime for attention
- Sanity's coral-red CTA — wrong palette for health
- All three sources use Inter / SF Pro / Waldenburg for display — we kept Bymax's Instrument Serif (editorial differentiator)

_Repo source for all three reference DESIGN.md files: [github.com/VoltAgent/awesome-design-md](https://github.com/VoltAgent/awesome-design-md)_
