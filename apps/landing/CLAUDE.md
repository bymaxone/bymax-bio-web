# bymax-bio-web — AI Agent Quick Reference

> **Type:** Next.js 16 marketing site (monorepo app in `apps/landing`) — NOT a library
> **Deploy:** Cloudflare Workers via `@opennextjs/cloudflare`, **Free plan** — no R2, KV or Durable Objects
> **Runtime:** Node 24 · pnpm 10 · Turborepo | Three locales: `pt-BR` (default), `en`, `es`

---

## Critical Rules

**1. English Only, No Attribution**

- Code, comments, JSDoc, commits, PRs, branch names in English. `docs/` is Portuguese by org convention.
- Never add `Co-Authored-By`, "Generated with", or any AI attribution to commits, PRs or code.

**2. TypeScript — Zero `any`, Strict**

- `unknown` + guards, generics, or the upstream type. No `@ts-ignore`, no `eslint-disable`.
- `interface` for props/rows, `type` for unions. Path aliases (`@/`), never `../../../`.

**3. Three Catalogs, One Truth**

- Every user-facing string lives in `messages/{pt-BR,en,es}.json`; `check:i18n` enforces parity.
- Units inside numbers are catalog text. After editing a catalog, **restart the dev server**.

**4. Screenshots Mirror the App**

- Assets are per locale under `public/assets/screens/<locale>/`; home is also per daypart.
- `screenAsset()` is the only path builder. Captures: simulator, 2× (804×1748), status bar 11:11.
- The `PhoneChrome` geometry is measured; its paired X/Y insets are deliberate (CSS % semantics).

**5. Download and Pricing**

- Every download CTA points at `#download` (footer badges). Store URLs live in `src/lib/appStores.ts`, shared with the `/app` short link.
- Never a button pointing at `#`. Pricing says free **during launch**, never "forever".

**6. Cloudflare Adapter**

- `pnpm preview` for the real runtime; bare `wrangler dev` skips cache population.
- `experimental.optimizeCss` stays off. Middleware stays Edge. Exact pins in `pnpm-workspace.yaml`.

**7. Code Style** — Prettier (single quotes, no semicolons), import groups enforced, files < 50-line functions, JSDoc on every export.

---

## Verification — Run Before Completing Any Task

```bash
pnpm turbo run type-check lint build test check:i18n
```

Before any `git push`: run `/bymax-quality:code-review`, resolve every finding, then push.

---

## Where Things Live

| Need                      | Path                                               |
| ------------------------- | -------------------------------------------------- |
| Page sections             | `src/components/sections/`                         |
| Device frame / primitives | `src/components/ui/`                               |
| Pure helpers + tests      | `src/lib/` — coverage gate holds this tree at 100% |
| React hooks               | `src/hooks/`, `src/i18n/` (never `src/lib/`)       |
| Locale list (config-safe) | `src/i18n/locales.ts`                              |
| Worker config             | `wrangler.jsonc`, `open-next.config.ts`            |
| Deploy notes              | `../../README.md` → "Deploy (Cloudflare Workers)"  |

For architecture, patterns and the shared review rules, see **[AGENTS.md](./AGENTS.md)** (load on demand — not every session).
