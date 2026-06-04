# Bymax Bio — Web — Repository Instructions

Bymax Bio — Web is the **marketing landing page** for Bymax Bio, a privacy-first tracker for injectable protocols (GLP-1, peptides, TRT). Stack: **Next.js 16** (App Router) · **React 19** · **TypeScript 5.9 strict** · **Tailwind v4** (`@theme` tokens, no `tailwind.config.js`) · **next-intl** (pt-BR/en/es) · **pnpm workspaces + Turborepo**. Node 24+. **Native CSS only — no animation libraries.** SSG / Server Components by default.

Authoritative specs: [`docs/plans/landing-page-plan.md`](../docs/plans/landing-page-plan.md) (roadmap + Global Conventions + Decisions), [`docs/tasks/`](../docs/tasks/) (per-phase tasks), and [`docs/landing/`](../docs/landing/) — `preview/` is the **pixel-and-effect source of truth**, plus `DESIGN.md`. When in doubt, defer to those.

## Commands

```bash
pnpm install          # install workspace deps (pnpm 10.x, Node 24)
pnpm dev              # turbo run dev — apps/landing
pnpm build            # turbo run build
pnpm type-check       # turbo run type-check — tsc --noEmit, 0 errors
pnpm lint             # turbo run lint — eslint, 0 errors, no suppressions
pnpm format:check     # prettier --check (pnpm format to --write)
```

Green gate before finishing: `pnpm type-check && pnpm lint && pnpm format:check && pnpm build`. No test runner yet — Vitest is the runner; see `instructions/tests.instructions.md`.

## Source layout

```
apps/landing/         Next 16 App Router app (not yet scaffolded)
  src/app/            routes, layouts, globals.css (@theme tokens, @keyframes)
  src/components/     landing-scoped; ui/ holds primitives
  src/lib/            cn() (clsx + tailwind-merge), hooks, utils
  messages/           next-intl catalogs: pt-BR (default), en, es
packages/*            shared packages — none planned (components are landing-scoped)
docs/                 roadmap, phase tasks, design inputs (preview = source of truth)
```

## Non-negotiable rules

1. **Pixel/effect parity with `docs/landing/preview/`** is the #1 acceptance criterion — every section, token, and effect must match the preview.
2. **TypeScript strict, zero `any`.** `strict` + `noUncheckedIndexedAccess` on. Never `any`/`as any`/`@ts-ignore`/`@ts-expect-error`/`eslint-disable` — fix the root cause; guard every indexed access.
3. **Server Components / SSG by default** — add `'use client'` only for genuine interactive islands (cursor spotlight, scroll-driven sections, counters, carousel, language switcher).
4. **Tailwind v4 tokens, never a hex literal.** Colors/spacing/radii live in the `@theme` block of `globals.css` (no `tailwind.config.js` in v4); components use token-backed utilities. Mirror `DESIGN.md`/preview 1:1.
5. **No animation library.** Native CSS `@keyframes` + `IntersectionObserver` + `requestAnimationFrame` + `position: sticky` only. No `motion`, `lenis`, or GSAP. Keep `clsx` + `tailwind-merge`; icons are inline SVG.
6. **Components are landing-scoped** — co-located in `apps/landing/src/components` (`ui/` for primitives). No `packages/ui`; no deep cross-component reach-ins.
7. **i18n via next-intl** — all user-facing copy through `useTranslations`/`getTranslations`; keys in pt-BR (default), en, es, kept in parity. No hardcoded strings.
8. **Accessibility WCAG AA & performance** — `prefers-reduced-motion` parity, focus rings, `aria-label` on icon-only controls, meaningful `alt`; total page < 500 KB, LCP < 1.8s, CLS < 0.1 (STACK.md targets).
9. **English comments only;** JSDoc on every export; every test `it` carries a Scenario/Rule block comment. Files < 500 lines (components ideally < 200). Minimize deps — pinned, ≥ 7 days old, `pnpm audit` clean.
10. **No product analytics on the site** (at most Vercel Analytics); privacy copy refers to the mobile app, not the site. **Conventional Commits.**

Next.js / Tailwind / i18n code-level patterns: [`instructions/code.instructions.md`](instructions/code.instructions.md).
