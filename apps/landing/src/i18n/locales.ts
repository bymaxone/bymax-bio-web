/**
 * @file Locale constants — the dependency-free half of the i18n routing contract.
 *
 * {@link ./routing.ts} stays the canonical routing module, but it pulls in
 * `next-intl/navigation`, which cannot be evaluated from `next.config.ts`: the
 * config is loaded outside the bundler, with neither tsconfig path aliases nor
 * React available. The locale set itself is needed on both sides of that line —
 * by `routing.ts` at request time, and by the legal-slug redirect table at
 * config-eval time — so it lives here, in a module that imports nothing, and
 * both sides derive it from this one declaration.
 *
 * Layer: i18n (configuration).
 */

/**
 * Every locale the landing serves, in menu order. This array is the single
 * source of truth: no other module may hard-code `['pt-BR', 'en', 'es']`.
 * `as const` keeps the literal types so `routing.locales` still narrows to the
 * union that `Locale` is derived from.
 */
export const LOCALES = ['pt-BR', 'en', 'es'] as const

/**
 * The locale served without a URL prefix under `localePrefix: 'as-needed'`.
 * Everything else is prefixed (`/en`, `/es`).
 */
export const DEFAULT_LOCALE = 'pt-BR' satisfies (typeof LOCALES)[number]

/** One of the supported locales. */
export type Locale = (typeof LOCALES)[number]
