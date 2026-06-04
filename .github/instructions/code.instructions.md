---
applyTo: 'apps/**/*.ts,apps/**/*.tsx,packages/**/*.ts,packages/**/*.tsx'
---

# TypeScript / React (Next.js) source standards

## Compiler & type discipline

The root `tsconfig.base.json` (every package extends it) enables `strict`, `noUncheckedIndexedAccess`, `noImplicitOverride`, `noFallthroughCasesInSwitch`, `noUnusedLocals`, `noUnusedParameters` (`moduleResolution: bundler`, `jsx: react-jsx`, `@/*` → `src/*`). `exactOptionalPropertyTypes` is intentionally **off**.

- Every index access (`arr[0]`, `record[key]`, `match[1]`) is `T | undefined` — guard it (optional chaining, length/undefined check, or default). Flag unguarded accesses.
- Never `any`, `as any`, `// @ts-ignore`, `// @ts-expect-error`, or `// eslint-disable*`. Fix the root cause; for an unknown shape use `unknown` + narrow.
- `noUnusedLocals`/`noUnusedParameters`: remove dead bindings, or prefix an intentionally-unused one with `_`.

## ESLint rules enforced (errors unless noted)

- **`@typescript-eslint/no-explicit-any: error`** and **`ban-ts-comment: error`** (`ts-ignore`/`ts-nocheck` forbidden; `ts-expect-error` only with a description) — suppressions are banned.
- **`@typescript-eslint/no-unused-vars: error`** (`^_` to intentionally ignore).
- **`better-tailwindcss/no-unregistered-classes: error`** + **`no-duplicate-classes: error`** — every utility must resolve against the `@theme` tokens; class order/wrapping are warnings.
- **`react-hooks/rules-of-hooks: error`** + **`react-hooks/exhaustive-deps: error`** — list every dependency (or justify a stable-ref omission).
- **`jsx-a11y/anchor-is-valid: error`** (treats `Link`); icon-only controls need an `aria-label`.
- **`import/order: error`** — `node:*` → external (`react`, `next/**` first) → internal (`@/**`) → parent/sibling → index, alphabetized, blank line between groups.
- `prettier/prettier: error` (single quotes, no semicolons, no trailing comma, width 100, `arrowParens: avoid`); `no-console` warns (only `warn`/`error` allowed).

## Next.js 16 App Router patterns

- **Server Components by default.** Add `'use client'` only for an interactive island (cursor spotlight, scroll/IO/rAF effects, counters, carousel). Keep islands small — never make a whole section a client component to animate one child.
- **Routing & i18n** under `app/[locale]/…`; locales come from the next-intl `i18n/routing.ts` (single source); `generateStaticParams` for SSG; middleware lives in `proxy.ts` (Next 16). No hardcoded user-facing strings — `useTranslations`/`getTranslations`, keys in pt-BR/en/es parity.
- **Fonts** self-hosted via `next/font/google` mapped to `--font-*` (no Google `<link>`); **images** via `next/image` (AVIF/WebP, sized, lazy below the fold). **SEO** via the native Metadata API + route handlers — no SEO libs.

## Styling — Tailwind v4

- **No hex literals** in components (any `#rrggbb`) — colors/spacing/radii come from the `@theme` block in `globals.css` (Tailwind v4 has no `tailwind.config.js`). Mirror `DESIGN.md`/preview values exactly.
- Compose classes with `cn()` (clsx + tailwind-merge); never hand-concatenate conditional class strings.
- **No animation library** — native CSS `@keyframes` + `IntersectionObserver` + `requestAnimationFrame` + `position: sticky`. Reuse one shared IO/rAF hook across primitives; honor `prefers-reduced-motion` in every animated component.

## Boundaries, size, comments

- Components are landing-scoped under `apps/landing/src/components`; `ui/` primitives are domain-free (they take `className`, never import a section). No deep reach-ins across components — share via a small `lib/` util or a primitive.
- Files: components ideally < 200 lines, **hard cap 500** — extract a hook/subcomponent past that.
- Comments/JSDoc in **English only**: file-header JSDoc on non-trivial files; JSDoc (`@param`/`@returns`/`@throws`) on every export; inline comments explain the _why_. Never `console.*` in shipped code.
