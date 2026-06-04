# Phase 00 — monorepo-bootstrap

> **Status**: ✅ Done &nbsp;·&nbsp; **Progress**: 8 / 8 tasks &nbsp;·&nbsp; **Last updated**: 2026-06-04
> **Source roadmap**: [`docs/plans/landing-page-plan.md`](../plans/landing-page-plan.md) § "P0 — monorepo-bootstrap"
> **Source spec**: this repo has no `docs/specs/`. The design inputs that act as the spec live in
> [`docs/landing/`](../landing/) — `preview/` (pixel/effect source of truth), `DESIGN.md`,
> `BENCHMARK-E-BLUEPRINT.md`, `STACK.md`. **P0 ships no app code**, so none of those are needed to execute this phase.
> **Task-file standard**: [`docs/tasks/README.md`](./README.md) (format · status legend · Specialist-Agents · self-update protocol · token economy).

---

## Context

> What state must the repo be in when this phase starts, and what is the deliverable when it ends?

**Start state**: the repo holds only `docs/` and `.git` — no `package.json`, no workspace, no tooling. Fresh start.

**Deliverable**: an **empty but fully-wired monorepo skeleton** — pnpm workspaces + Turborepo, root-level shared
configs (TypeScript, ESLint flat, Prettier, EditorConfig, VS Code, git hooks), and the supporting dotfiles
(`.npmrc`, `.nvmrc`, `.gitignore`, `.browserslistrc`) plus a `README.md` skeleton. No `apps/*` or `packages/*`
package exists yet (P1 creates `apps/landing`); the `apps/*` + `packages/*` globs are declared and ready. At the end,
`turbo run lint type-check build` runs green as a **no-op across the empty workspace** (Turbo finds zero packages and
exits 0), and a clean `pnpm install` succeeds. Everything any future app adds inherits the Bymax quality gates on day one.

This phase improves on the `bymax-fitness-ai` precedent in two ways: (1) **Turborepo** task pipeline + caching from
the start (fitness uses bare `pnpm --recursive`), and (2) **root-level shared configs** — packages `extends`/re-export
the single root config instead of duplicating ESLint/Prettier/tsconfig per package.

---

## Rules-of-phase

> Lifted from the roadmap "Global conventions" + resolved Decisions. Numbered, concrete, code-review-enforceable.

1. **Monorepo = pnpm workspaces + Turborepo.** `pnpm-workspace.yaml` declares exactly `apps/*` and `packages/*`.
   Root scripts orchestrate via `turbo run …` (never bare `pnpm --recursive` at the root for the pipelined tasks).
2. **Pin every tool version.** No `latest`, no unpinned ranges for newly-added tooling. Apply the **7-day rule**
   (only pin a version that is ≥ 7 days old — check `npm view <pkg> time.modified` / `npm view <pkg> time`) and run
   **`pnpm audit`** before every `pnpm add`. Record the resolved exact versions in `package.json`.
3. **Root-level shared configs — zero per-package duplication.** One root `tsconfig.base.json`, one root
   `eslint.config.mjs`, one root `.prettierrc`. Future packages `extends` / re-export these, never re-author them.
4. **Package manager + runtime are pinned.** Root `package.json` is `private: true`, sets
   `packageManager: "pnpm@10.x"` (use the exact Bymax-standard `pnpm@10.22.0`) and `engines.node: "24.x"` (Node 24 LTS).
   `.nvmrc` and `.npmrc` agree with this.
5. **Prettier follows the Bymax landing style** (matches `bymax.one/.prettierrc`): `singleQuote: true`, `semi: false`,
   `tabWidth: 2`, `trailingComma: "none"`, `printWidth: 100`, `arrowParens: "avoid"`. This **overrides** the universal
   Prettier template's defaults (which use `semi: true` / `trailingComma: "all"` / `arrowParens: "always"`) — the
   `bymax.one` file wins.
6. **ESLint flat config carries the full Bymax plugin set** (`@typescript-eslint`, `react`, `react-hooks`, `jsx-a11y`,
   `import` ordered + alphabetized, `prettier`, `eslint-plugin-better-tailwindcss`) and is **strict**: this project bans
   suppressions, so `@typescript-eslint/no-explicit-any` is `error` (tighter than `bymax.one`, which has it `off`).
7. **Zero lint / TS suppression anywhere.** No `eslint-disable*`, `@ts-ignore`, `@ts-expect-error`, `as any` in any
   config or skeleton. If a rule fires, fix the root cause. The config must not globally relax these.
8. **English-only comments**, professional tone. File-header comment on every non-trivial config explaining its role.
9. **Minimize dependencies (supply-chain).** Add only the tooling these 8 tasks require. Prefer the canonical template
   files under `~/.claude/templates/` as the source of truth for config contents — copy/adapt, do not invent.

---

## Reference docs

> The minimum set an executing agent must read (token economy — read only the listed file, not whole trees).

- `docs/tasks/README.md` — task-file format, status legend, **Specialist-Agents table**, **Self-update protocol**, token economy.
- `docs/plans/landing-page-plan.md` § "Global conventions" + § "P0 — monorepo-bootstrap" + § "Decisions & open questions" (items 1–7).
- **Canonical config templates** (the source of truth for file contents — copy/adapt these, do not author from scratch):
  `~/.claude/templates/` → `eslint.config.next.cjs`, `eslint.config.tailwind.cjs`, `prettier.universal.json`,
  `tsconfig.universal.json`, `vscode-settings.json`, `vscode-extensions.json`, `commitlint.universal.cjs`,
  `husky-pre-commit`, `husky-commit-msg`, `lint-staged.universal.cjs`, `gitignore.universal`, `editorconfig.universal`.
- **Applied Next-landing reference** (a real, shipped Bymax Next 16 landing): `bymax.one/` →
  `package.json`, `eslint.config.mjs`, `.prettierrc`, `.vscode/settings.json`, `tsconfig.json`, `next.config.js`.
  Path: `/Users/maximiliano/Documents/MyApps/bymax.one/`.
- **Monorepo reference**: `bymax-fitness-ai/` → `pnpm-workspace.yaml`, root `package.json` (scripts), `.npmrc`,
  `.vscode/settings.json` (note `eslint.workingDirectories`). Path: `/Users/maximiliano/Documents/MyApps/bymax-fitness-ai/`.
- `/bymax-workflow:standards` skill — universal coding rules (TypeScript discipline, JSDoc policy, suppression bans, Conventional Commits).

> **Do not** load the reference repos or templates in full — open only the specific file a task names.

---

## Task index

| ID | Task | Status | Priority | Size | Depends on |
|---|---|---|---|---|---|
| 0.1 | pnpm workspace + root `package.json` + `.npmrc` + `.nvmrc` | ✅ Done | P0 | M | — |
| 0.2 | Turborepo — `turbo` devDep + `turbo.json` pipeline | ✅ Done | P0 | S | 0.1 |
| 0.3 | Root `tsconfig.base.json` (strict, shared base) | ✅ Done | P0 | S | 0.1 |
| 0.4 | Root ESLint flat config `eslint.config.mjs` (full plugin set) | ✅ Done | P0 | M | 0.1, 0.3 |
| 0.5 | Prettier `.prettierrc` + `.editorconfig` | ✅ Done | P1 | S | 0.1 |
| 0.6 | `.vscode/settings.json` + `.vscode/extensions.json` | ✅ Done | P1 | S | 0.4, 0.5 |
| 0.7 | Git hooks — `husky` + `commitlint` + `lint-staged` | ✅ Done | P1 | M | 0.4, 0.5 |
| 0.8 | `.gitignore` + `.browserslistrc` + `README.md` + bootstrap verification | ✅ Done | P0 | S | 0.1–0.7 |

---

## Tasks

### Task 0.1 — pnpm workspace + root `package.json` + `.npmrc` + `.nvmrc`

- **Status**: ✅ Done
- **Priority**: P0
- **Size**: M
- **Depends on**: —
- **Agent**: `bymax-quality:architect`

#### Description

Lay the foundation: declare the pnpm workspace (`apps/*`, `packages/*`), create the **private** root `package.json`
with the pinned package manager (`pnpm@10.22.0`), pinned runtime (`engines.node: "24.x"`), and the orchestration
scripts that run through Turborepo (`turbo run …`). Add `.npmrc` (workspace install hygiene) and `.nvmrc` (`24`). The
root package itself ships no application code — it only orchestrates the workspace. `turbo` itself is wired in 0.2; here
the scripts are authored to *call* `turbo run …` and a placeholder script exists, but `pnpm install` must already succeed.

#### Acceptance criteria

- [x] `pnpm-workspace.yaml` declares exactly `apps/*` and `packages/*` (no other globs).
- [x] Root `package.json` is `private: true`, has `packageManager: "pnpm@10.22.0"`, `engines.node: "24.x"` and `engines.pnpm: ">=10.0.0"`.
- [x] Root scripts present: `dev`, `build`, `lint`, `lint:fix`, `type-check`, `format`, `format:check`, `clean` — the pipelined ones (`dev`/`build`/`lint`/`type-check`) invoke `turbo run …`.
- [x] `.npmrc` and `.nvmrc` exist; `.nvmrc` pins `24`; Node/pnpm versions are internally consistent across all three files.
- [x] `pnpm install` succeeds on a clean checkout (empty workspace, lockfile generated/updated).
- [x] All universal gates pass for what exists so far (no TS/lint targets yet — `pnpm install` clean is the gate here; full `turbo run lint type-check build` is verified in 0.8).

#### Files to create / modify

- ✚ `package.json` — root, private, packageManager + engines + orchestration scripts.
- ✚ `pnpm-workspace.yaml` — `apps/*`, `packages/*`.
- ✚ `.npmrc` — install hygiene.
- ✚ `.nvmrc` — `24`.

#### Agent prompt (EN)

````
ROLE: senior monorepo / build-tooling engineer on the Bymax Bio landing.

PROJECT: Bymax Bio — privacy-first tracker for injectable protocols (GLP-1, peptides, TRT, vitamins); this is its marketing landing page.
STACK: Next.js 16 · React 19 · TS 5.9 strict · Tailwind v4 · next-intl · pnpm workspaces + Turborepo · native CSS only (no animation libs).

CURRENT PHASE: 0 (monorepo-bootstrap) — Task 0.1 of 8 (FIRST of this phase).

PRECONDITIONS
- Repo holds only `docs/` and `.git`. There is no `package.json`, no `node_modules`, no workspace yet.
- Node 24 LTS and pnpm 10.x are available on the machine (`node -v` → 24.x, `pnpm -v` → 10.x).

REQUIRED READING (only these — do not load more):
- `docs/plans/landing-page-plan.md` § "Global conventions" + § "P0 — monorepo-bootstrap" + § "Decisions & open questions" (items 1, 4, 6, 7).
- `bymax-fitness-ai/pnpm-workspace.yaml` and `bymax-fitness-ai/package.json` (scripts only) at `/Users/maximiliano/Documents/MyApps/bymax-fitness-ai/` — the monorepo precedent (we improve on it with Turborepo + root configs).
- `bymax.one/package.json` at `/Users/maximiliano/Documents/MyApps/bymax.one/` — for the pinned `packageManager` (`pnpm@10.22.0`) and `engines` shape.
- `docs/tasks/README.md` § "Self-update protocol" (you run it at the end).

TASK
Create the pnpm workspace declaration and the private root `package.json` (pinned package manager + Node 24 engines + Turbo-driven orchestration scripts), plus `.npmrc` and `.nvmrc`, so a clean `pnpm install` succeeds on the empty workspace.

DELIVERABLES

1. `pnpm-workspace.yaml` — declare exactly the two workspace globs:

   ```yaml
   packages:
     - 'apps/*'
     - 'packages/*'
   ```

2. `package.json` (repo root) — private orchestrator. Skeleton (fill exact pinned versions; `turbo` devDep is added in Task 0.2 — leave a placeholder note, do not guess a version here):

   ```json
   {
     "name": "bymax-bio-web",
     "version": "0.1.0",
     "private": true,
     "description": "Bymax Bio — marketing landing page (monorepo root).",
     "packageManager": "pnpm@10.22.0",
     "engines": {
       "node": "24.x",
       "pnpm": ">=10.0.0"
     },
     "scripts": {
       "dev": "turbo run dev",
       "build": "turbo run build",
       "lint": "turbo run lint",
       "lint:fix": "turbo run lint -- --fix",
       "type-check": "turbo run type-check",
       "format": "prettier --write \"**/*.{ts,tsx,js,jsx,cjs,mjs,json,jsonc,md,yml,yaml,css,html}\"",
       "format:check": "prettier --check \"**/*.{ts,tsx,js,jsx,cjs,mjs,json,jsonc,md,yml,yaml,css,html}\"",
       "clean": "turbo run clean && rm -rf node_modules .turbo"
     }
   }
   ```
   - WHY private: the root is never published; it only orchestrates `apps/*`/`packages/*`.
   - WHY `turbo run …` for dev/build/lint/type-check: enables the cached task pipeline (Decision #1). `format`/`format:check` run Prettier directly at the root (whole-repo formatting is not a per-package Turbo task).
   - Do NOT add `prettier` / `turbo` / any tool to `devDependencies` here unless you also install it now; `turbo` lands in 0.2, `prettier` + ESLint stack in 0.4/0.5. If `pnpm install` needs `prettier`/`turbo` present for the scripts to *exist* that is fine — scripts may reference not-yet-installed bins; they are only executed in later tasks/0.8.

3. `.npmrc` — workspace install hygiene. Recommended baseline (justify each line in a header comment is not possible in `.npmrc`; keep it minimal):

   ```
   # pnpm workspace install settings — keep minimal for supply-chain hygiene.
   auto-install-peers=true
   strict-peer-dependencies=false
   ```
   - NOTE: `bymax-fitness-ai` uses `legacy-peer-deps=true` (an npm flag, inert under pnpm). Prefer the pnpm-native `auto-install-peers` / `strict-peer-dependencies=false` here. Do NOT add `shamefully-hoist` unless a later task proves a tool needs it.

4. `.nvmrc` — a single line:

   ```
   24
   ```

CONSTRAINTS
- Root `package.json` MUST be `private: true`. Pin `packageManager` to `pnpm@10.22.0` (the Bymax-standard exact version) and `engines.node` to `"24.x"`.
- `pnpm-workspace.yaml` contains ONLY `apps/*` and `packages/*` — no extra entries (Decision #3: no `packages/ui` is planned, but the glob stays generic).
- Apply the 7-day rule + `pnpm audit` discipline to any version you pin (here that's mainly the implicit pnpm/Node, already chosen). No `latest`.
- English comments only. No suppression directives anywhere.
- Do NOT create `apps/` or `packages/` directories or any stub package — the workspace is intentionally empty until P1.
- Minimize dependencies — add nothing beyond what this task strictly needs.

VERIFICATION
- `pnpm install` — expected: succeeds, generates/updates `pnpm-lock.yaml`, warns about an empty workspace at most (no error).
- `node -v` → 24.x and `pnpm -v` → 10.x (sanity, confirms `.nvmrc` / `packageManager` intent).
- `cat package.json` shows `private: true`, the pinned `packageManager`, `engines.node: "24.x"`, and the 8 scripts.
- Manual: confirm no `apps/`/`packages/` folder was created and `pnpm-workspace.yaml` lists exactly the two globs.

COMPLETION PROTOCOL (run `docs/tasks/README.md` § "Self-update protocol"):
1. Set this task's Status → ✅ Done; tick its acceptance-criteria checkboxes.
2. Update task 0.1's row in the Task index (status column).
3. Increment the phase Progress counter in the header (`n/8 tasks`) + bump `Last updated`.
4. Update the P0 row in `docs/plans/landing-page-plan.md` (status + progress + date) and recompute Overall progress %.
5. Append a Completion-log line: `- 0.1 ✅ YYYY-MM-DD — <one-line summary>`.
6. Commit ONLY if the user asked: `chore(landing): pnpm workspace + root package.json (P0.1)`.

REVIEW: pair with `bymax-quality:security-reviewer` to sanity-check the supply-chain posture of `.npmrc` (no `shamefully-hoist`, no unsafe scripts opt-in) before marking ✅.
````

---

### Task 0.2 — Turborepo (`turbo` devDep + `turbo.json` pipeline)

- **Status**: ✅ Done
- **Priority**: P0
- **Size**: S
- **Depends on**: 0.1
- **Agent**: `bymax-quality:architect`

#### Description

Wire Turborepo: add `turbo` as a pinned **root devDependency** and author `turbo.json` declaring the
`build` / `lint` / `type-check` / `dev` task pipeline. `build` depends on upstream builds (`dependsOn: ["^build"]`),
caches the right outputs (`.next/**` excluding `.next/cache/**`, plus `dist/**`), and `dev` is non-cached + persistent.
This is the orchestration engine that 0.1's root scripts call.

#### Acceptance criteria

- [x] `turbo` is a root `devDependency`, pinned to an exact version (7-day rule + `pnpm audit` clean).
- [x] `turbo.json` declares tasks `build`, `lint`, `type-check`, `dev`.
- [x] `build.dependsOn` is `["^build"]`; `build.outputs` is `[".next/**", "!.next/cache/**", "dist/**"]`.
- [x] `dev` has `cache: false` and `persistent: true`; `lint`/`type-check` have no `outputs` (or `[]`).
- [x] `turbo run build --dry=json` parses the pipeline without error on the empty workspace (0 tasks scheduled).
- [x] All universal gates pass for what exists (full no-op pipeline green is verified in 0.8).

#### Files to create / modify

- ✚ `turbo.json` — pipeline definition.
- ✎ `package.json` — add `turbo` to `devDependencies` (and `$schema` reference is optional).

#### Agent prompt (EN)

````
ROLE: senior monorepo / build-tooling engineer on the Bymax Bio landing.

PROJECT: Bymax Bio — privacy-first tracker for injectable protocols (GLP-1, peptides, TRT, vitamins); this is its marketing landing page.
STACK: Next.js 16 · React 19 · TS 5.9 strict · Tailwind v4 · next-intl · pnpm workspaces + Turborepo · native CSS only (no animation libs).

CURRENT PHASE: 0 (monorepo-bootstrap) — Task 0.2 of 8 (MIDDLE of this phase).

PRECONDITIONS
- Task 0.1 is ✅ Done — root `package.json` (private, scripts call `turbo run …`), `pnpm-workspace.yaml`, `.npmrc`, `.nvmrc` exist; `pnpm install` succeeds.

REQUIRED READING (only these):
- `docs/plans/landing-page-plan.md` § "Decisions & open questions" item 1 (the Turborepo decision + pipeline shape).
- The root `package.json` from Task 0.1 (to confirm the script names that map to Turbo tasks).
- Turborepo `turbo.json` task-config reference (consult context7/official docs for the current schema: `tasks` vs legacy `pipeline`, `dependsOn`, `outputs`, `cache`, `persistent`). Use the CURRENT key name for the installed `turbo` major.

TASK
Add `turbo` as a pinned root devDependency and author `turbo.json` with the build/lint/type-check/dev pipeline (`build.dependsOn: ["^build"]`, sensible cache outputs, non-cached persistent dev).

DELIVERABLES

1. Add `turbo` to root `devDependencies`:
   - Run `pnpm audit` first, then `pnpm add -Dw turbo@<exact-pinned-version>` (root workspace). Pick a version ≥ 7 days old (verify with `npm view turbo time`). `-w` targets the workspace root.

2. `turbo.json` — pipeline. Skeleton (use the correct top-level key for the installed Turbo major — newer Turbo uses `tasks`, older used `pipeline`; verify against the version you installed):

   ```json
   {
     "$schema": "https://turborepo.com/schema.json",
     "tasks": {
       "build": {
         "dependsOn": ["^build"],
         "outputs": [".next/**", "!.next/cache/**", "dist/**"]
       },
       "lint": {
         "dependsOn": ["^build"]
       },
       "type-check": {
         "dependsOn": ["^build"]
       },
       "dev": {
         "cache": false,
         "persistent": true
       }
     }
   }
   ```
   - WHY `^build` on build/lint/type-check: upstream packages must be built before a dependent is checked (matters once `packages/*` exist).
   - WHY exclude `.next/cache/**` from outputs: Next's incremental cache is machine-local and must not be cached/restored by Turbo.
   - WHY `dev` is `cache:false` + `persistent:true`: long-running watch process, never cached.
   - Keep `lint`/`type-check` without `outputs` (they produce no build artifacts) — Turbo still caches their success state by inputs.

CONSTRAINTS
- Pin the exact `turbo` version (no `latest`, no caret on a fresh add unless that's the Bymax convention — prefer an exact pin). 7-day rule + `pnpm audit` before adding.
- `turbo.json` MUST use the key name valid for the installed Turbo major (`tasks` for current versions). Do not author a config that the installed binary rejects.
- English comments only (note: strict JSON has no comments — keep `turbo.json` comment-free; explain choices in the PR/commit body, not the file).
- No suppression directives. Minimize dependencies.

VERIFICATION
- `pnpm turbo run build --dry=json` (or `pnpm exec turbo run build --dry`) — expected: parses cleanly, schedules 0 tasks (empty workspace), exits 0.
- `pnpm turbo run lint type-check --dry` — expected: parses, 0 tasks, exit 0.
- Manual: open `turbo.json`, confirm `build.dependsOn: ["^build"]`, the outputs array excludes `.next/cache/**`, and `dev` is `cache:false`+`persistent:true`.

COMPLETION PROTOCOL (run `docs/tasks/README.md` § "Self-update protocol"):
1. Status → ✅; tick checkboxes. 2. Update task 0.2 row in Task index. 3. Bump Progress (`n/8`) + Last updated.
4. Update P0 row + Overall % in `docs/plans/landing-page-plan.md`. 5. Completion-log: `- 0.2 ✅ YYYY-MM-DD — <summary>`.
6. Commit only if asked: `chore(landing): turbo pipeline (P0.2)`.

REVIEW: pair with `bymax-quality:security-reviewer` to confirm the pinned `turbo` version passed `pnpm audit`.
````

---

### Task 0.3 — Root `tsconfig.base.json` (strict, shared base)

- **Status**: ✅ Done
- **Priority**: P0
- **Size**: S
- **Depends on**: 0.1
- **Agent**: `bymax-quality:architect`

#### Description

Author the single shared TypeScript base, `tsconfig.base.json`, at the repo root. It is the one place strictness and
module settings live; each future package ships a thin `tsconfig.json` that `extends "../../tsconfig.base.json"` and
only adds package-local `include`/`paths`. Settings: `strict: true`, `target: "ES2022"`, `moduleResolution: "bundler"`,
`jsx: "react-jsx"`, `@/*` → `src/*` path alias, plus the Bymax extra-strict flags.

#### Acceptance criteria

- [x] `tsconfig.base.json` exists at the repo root and is intended to be `extends`-ed (no `include`/`exclude` that assume a package layout, or minimal/empty ones).
- [x] Compiler options include `strict: true`, `target: "ES2022"`, `module: "ESNext"`, `moduleResolution: "Bundler"`, `jsx: "react-jsx"`, and `lib: ["ES2022", "DOM", "DOM.Iterable"]`.
- [x] `paths` maps `@/*` → `["src/*"]` with `baseUrl: "."`.
- [x] Extra-strict flags on: `noUncheckedIndexedAccess`, `noImplicitOverride`, `noFallthroughCasesInSwitch`, `noUnusedLocals`, `noUnusedParameters`, `forceConsistentCasingInFileNames`, `isolatedModules`, `resolveJsonModule`, `esModuleInterop`, `skipLibCheck`.
- [x] `tsc --noEmit -p tsconfig.base.json` does not error on the empty workspace (or the base is validated by `tsc --showConfig`).
- [x] All universal gates pass for what exists (full `turbo run type-check` no-op is verified in 0.8).

#### Files to create / modify

- ✚ `tsconfig.base.json` — shared strict TypeScript base for all packages.

#### Agent prompt (EN)

````
ROLE: senior monorepo / build-tooling engineer on the Bymax Bio landing.

PROJECT: Bymax Bio — privacy-first tracker for injectable protocols (GLP-1, peptides, TRT, vitamins); this is its marketing landing page.
STACK: Next.js 16 · React 19 · TS 5.9 strict · Tailwind v4 · next-intl · pnpm workspaces + Turborepo · native CSS only (no animation libs).

CURRENT PHASE: 0 (monorepo-bootstrap) — Task 0.3 of 8 (MIDDLE of this phase).

PRECONDITIONS
- Task 0.1 ✅ Done — workspace + root `package.json` exist.
- (0.2 may or may not be done; this task is independent of Turbo.)

REQUIRED READING (only these):
- `~/.claude/templates/tsconfig.universal.json` — the canonical strict base (source of truth for compiler options).
- `bymax.one/tsconfig.json` at `/Users/maximiliano/Documents/MyApps/bymax.one/` — the applied Next 16 variant (note `jsx: "react-jsx"`, `moduleResolution: "bundler"`, `@/*` → `./src/*`, the `next` plugin which belongs in the PACKAGE tsconfig, not the base).
- `docs/plans/landing-page-plan.md` § "Global conventions" (TypeScript row).

TASK
Author the root `tsconfig.base.json` — the single strict TS base every future package `extends`. Encode `strict`, `target ES2022`, `moduleResolution bundler`, `jsx react-jsx`, `@/*` paths, and the Bymax extra-strict flags.

DELIVERABLES

1. `tsconfig.base.json` (repo root). Base this on `~/.claude/templates/tsconfig.universal.json` but adapt for a SHARED, EXTENDABLE base and for Next/React (so `jsx: "react-jsx"` per `bymax.one`, NOT `"preserve"`). Skeleton:

   ```jsonc
   {
     "$schema": "https://json.schemastore.org/tsconfig",
     "compilerOptions": {
       "target": "ES2022",
       "module": "ESNext",
       "moduleResolution": "Bundler",
       "lib": ["ES2022", "DOM", "DOM.Iterable"],

       "strict": true,
       "noUncheckedIndexedAccess": true,
       "noImplicitOverride": true,
       "noFallthroughCasesInSwitch": true,
       "noUnusedLocals": true,
       "noUnusedParameters": true,

       "esModuleInterop": true,
       "forceConsistentCasingInFileNames": true,
       "skipLibCheck": true,
       "isolatedModules": true,
       "resolveJsonModule": true,
       "allowSyntheticDefaultImports": true,

       "jsx": "react-jsx",
       "useDefineForClassFields": true,
       "noEmit": true,

       "baseUrl": ".",
       "paths": {
         "@/*": ["src/*"]
       }
     }
   }
   ```
   - WHY no `include`/`exclude` here: a base meant for `extends` should not hard-code a package's file layout — each package's own `tsconfig.json` supplies `include`/`exclude` (and re-points `paths`/`baseUrl` relative to itself).
   - WHY `jsx: "react-jsx"` (not the template's `"preserve"`): this monorepo's apps are Next/React; `bymax.one` uses `react-jsx`. The Next package tsconfig can still add the `next` plugin on top.
   - WHY keep `noUncheckedIndexedAccess`: it is part of the Bymax strict baseline (the universal template ships it) — keep it on to harden array/record access. Set `exactOptionalPropertyTypes: false` (match the template) to avoid noise.

CONSTRAINTS
- This is the ONLY tsconfig in the repo at the end of P0 (no package tsconfig yet — P1 adds `apps/landing/tsconfig.json` that extends this).
- `strict: true` and the extra-strict flags MUST be on. No relaxing of strictness anywhere.
- JSONC comments are allowed in `tsconfig.*` (TS supports them) — use English `//`/`/* */` only if you annotate; keep it clean.
- No suppression directives. Minimize surface — only the options listed.

VERIFICATION
- `pnpm exec tsc --showConfig -p tsconfig.base.json` — expected: prints the resolved config without error (proves it is valid and parseable).
- `pnpm exec tsc --noEmit -p tsconfig.base.json` — expected: exits 0 (no files matched / nothing to type-check on the empty workspace).
- Manual: confirm `strict`, `target ES2022`, `moduleResolution Bundler`, `jsx react-jsx`, `paths @/* → src/*` are all present.

COMPLETION PROTOCOL (run `docs/tasks/README.md` § "Self-update protocol"):
1. Status → ✅; tick checkboxes. 2. Update task 0.3 row. 3. Bump Progress (`n/8`) + Last updated.
4. Update P0 row + Overall % in the roadmap. 5. Completion-log: `- 0.3 ✅ YYYY-MM-DD — <summary>`.
6. Commit only if asked: `chore(landing): shared strict tsconfig base (P0.3)`.

REVIEW: pair with `bymax-quality:typescript-reviewer` to confirm the strict flag set matches the Bymax baseline before marking ✅.
````

---

### Task 0.4 — Root ESLint flat config `eslint.config.mjs` (full plugin set)

- **Status**: ✅ Done
- **Priority**: P0
- **Size**: M
- **Depends on**: 0.1, 0.3
- **Agent**: `bymax-quality:architect`

#### Description

Author the single root **flat** ESLint config (`eslint.config.mjs`) carrying the full Bymax plugin set —
`@typescript-eslint`, `react`, `react-hooks`, `jsx-a11y`, `import` (ordered + alphabetized), `prettier`, and
`eslint-plugin-better-tailwindcss` — modeled on `bymax.one/eslint.config.mjs` but **tightened for this repo's
zero-suppression policy** (`@typescript-eslint/no-explicit-any` = `error`). Pin and `pnpm audit` every plugin. Add a
header note documenting the monorepo `eslint.workingDirectories` expectation (the actual VS Code setting lands in 0.6).

#### Acceptance criteria

- [x] `eslint.config.mjs` is a flat config (ESM `export default [ … ]`) at the repo root.
- [x] All plugins wired: `@typescript-eslint`, `eslint-plugin-react`, `eslint-plugin-react-hooks`, `eslint-plugin-jsx-a11y`, `eslint-plugin-import` (with `import/order` groups + `alphabetize` asc, case-insensitive, `newlines-between: always`), `eslint-plugin-prettier`, `eslint-config-prettier`, `eslint-plugin-better-tailwindcss`.
- [x] `@typescript-eslint/no-explicit-any` is `"error"` (NOT `off` as in `bymax.one`).
- [x] `@typescript-eslint/ban-ts-comment` forbids `ts-ignore`/`ts-nocheck` (and `ts-expect-error` without description) — i.e. suppression directives are rejected by lint, not relied upon.
- [x] `prettier/prettier` rule (and any inline Prettier options) reflects the Bymax style (`singleQuote`, `semi:false`, `tabWidth:2`, `trailingComma:none`, `arrowParens:avoid`) — consistent with Task 0.5's `.prettierrc`.
- [x] A header comment documents that, in this monorepo, VS Code uses `eslint.workingDirectories: [{ mode: "auto" }]` (so ESLint resolves each package's `tsconfig`/config locally) — the setting itself is added in Task 0.6.
- [x] Global `ignores` cover `.next/**`, `node_modules/**`, `dist/**`, `build/**`, `out/**`, `coverage/**`, `.turbo/**`, and config files as needed.
- [x] All dev plugins are pinned (7-day rule) and `pnpm audit` is clean before adding.
- [x] All universal gates pass for what exists (full `turbo run lint` no-op is verified in 0.8).

#### Files to create / modify

- ✚ `eslint.config.mjs` — root flat config, full plugin set.
- ✎ `package.json` — add the ESLint stack to `devDependencies`.

#### Agent prompt (EN)

````
ROLE: senior monorepo / build-tooling engineer on the Bymax Bio landing.

PROJECT: Bymax Bio — privacy-first tracker for injectable protocols (GLP-1, peptides, TRT, vitamins); this is its marketing landing page.
STACK: Next.js 16 · React 19 · TS 5.9 strict · Tailwind v4 · next-intl · pnpm workspaces + Turborepo · native CSS only (no animation libs).

CURRENT PHASE: 0 (monorepo-bootstrap) — Task 0.4 of 8 (MIDDLE of this phase).

PRECONDITIONS
- Task 0.1 ✅ (root `package.json`, workspace) and Task 0.3 ✅ (`tsconfig.base.json`) are done.

REQUIRED READING (only these):
- `bymax.one/eslint.config.mjs` at `/Users/maximiliano/Documents/MyApps/bymax.one/` — the AUTHORITATIVE applied flat config (full plugin set, `import/order`, `better-tailwindcss`, `prettier` integration). COPY its structure; then tighten per the constraints below.
- `bymax.one/package.json` (devDependencies) at the same path — for the exact plugin names + a reference pin baseline (you still re-verify versions with the 7-day rule).
- `~/.claude/templates/eslint.config.tailwind.cjs` — for the Tailwind-v4-aware rule intent (this project is Tailwind v4). NOTE: `bymax.one` uses `eslint-plugin-better-tailwindcss`; KEEP that plugin (do not swap to `eslint-plugin-tailwindcss`). Read the template only to understand the v4 expectations.
- `docs/plans/landing-page-plan.md` § "Global conventions" (Lint + Suppression rows) and § "P0 — monorepo-bootstrap".

TASK
Author the root flat `eslint.config.mjs` with the full Bymax plugin set (modeled on `bymax.one`), tightened so suppressions are impossible and `no-explicit-any` is an error. Add and pin the ESLint stack in `package.json`.

DELIVERABLES

1. Install the ESLint stack at the root (run `pnpm audit` first; pin exact versions ≥ 7 days old — cross-check `bymax.one/package.json` for the baseline, then `npm view <pkg> time`):
   `pnpm add -Dw eslint @eslint/js globals @typescript-eslint/parser @typescript-eslint/eslint-plugin eslint-plugin-react eslint-plugin-react-hooks eslint-plugin-jsx-a11y eslint-plugin-import eslint-import-resolver-typescript eslint-plugin-prettier eslint-config-prettier eslint-plugin-better-tailwindcss`
   - Minimize: add ONLY these. Do NOT add `eslint-config-next` yet (no Next app exists in P0; it is added in P1 when `apps/landing` is created, layered into the app's own config). The root config is the shared base; the Next preset layers in per-app later.

2. `eslint.config.mjs` (repo root) — flat config. Model on `bymax.one/eslint.config.mjs` with these MANDATORY differences:
   - Header comment block (English) stating: this is the shared monorepo root config; in VS Code `eslint.workingDirectories: [{ mode: "auto" }]` lets ESLint resolve each package's local `tsconfig`/config (the setting lives in `.vscode/settings.json`, added in Task 0.6); and that suppression directives are banned by policy and by the rules below.
   - `@typescript-eslint/no-explicit-any`: `"error"` (bymax.one has `off` — we DIVERGE, zero `any`).
   - `@typescript-eslint/ban-ts-comment`: `["error", { "ts-ignore": true, "ts-nocheck": true, "ts-expect-error": "allow-with-description" }]` — makes `@ts-ignore`/`@ts-nocheck` a lint error.
   - `@typescript-eslint/no-unused-vars`: `"error"` (bymax.one uses `warn`; tighten to error) with `argsIgnorePattern/varsIgnorePattern/caughtErrorsIgnorePattern: "^_"`.
   - Keep `import/order` exactly as `bymax.one` (groups builtin→external→internal→[parent,sibling], `react`/`next/**`/`@/**` pathGroups, `newlines-between: always`, `alphabetize: { order: "asc", caseInsensitive: true }`).
   - Keep the `better-tailwindcss` rules from `bymax.one` (`enforce-consistent-class-order`, `enforce-consistent-line-wrapping`, `no-duplicate-classes`, `no-unregistered-classes`). For `better-tailwindcss.settings.entryPoint`: in P0 there is no `globals.css` yet — set it to the path P1 will create (`apps/landing/src/app/globals.css`) OR add a header TODO noting P1 must point it at the real entry. Pick whichever keeps `eslint .` from crashing on the empty repo; document the choice in the header.
   - Keep React rules off-for-new-JSX-transform (`react/react-in-jsx-scope: off`, `react/prop-types: off`, etc.), `react-hooks/rules-of-hooks: error`, `react-hooks/exhaustive-deps: error` (tighten bymax.one's `warn` → `error` to match the global "exhaustive-deps error" intent; if too strict for P0 keep `warn` and note it — prefer `error`).
   - `prettier/prettier`: configure with the Bymax style inline so editor + CLI agree: `{ singleQuote: true, semi: false, tabWidth: 2, trailingComma: 'none', arrowParens: 'avoid', printWidth: 100, endOfLine: 'lf' }`. (The standalone `.prettierrc` in Task 0.5 is the canonical source; keep the two in sync.)
   - `import/resolver.typescript`: point at the base/each package tsconfig; in the monorepo prefer `{ alwaysTryTypes: true, project: ['./tsconfig.base.json', './apps/*/tsconfig.json', './packages/*/tsconfig.json'] }` so it resolves once apps exist (globs that match nothing are harmless).
   - Global `ignores`: `.next/**`, `node_modules/**`, `out/**`, `build/**`, `dist/**`, `coverage/**`, `.turbo/**`, `*.config.js`, `next-env.d.ts`.

   Illustrative shape (NOT exhaustive — port the full rule set from bymax.one):
   ```js
   // Shared monorepo ESLint flat config. VS Code: eslint.workingDirectories: [{ mode: 'auto' }] (see .vscode/settings.json).
   // Suppression directives are banned by policy AND by ban-ts-comment below.
   import js from '@eslint/js'
   import tsParser from '@typescript-eslint/parser'
   import tsPlugin from '@typescript-eslint/eslint-plugin'
   // ...react, reactHooks, jsxA11y, importPlugin, prettier, betterTailwindcss, globals
   export default [
     { ignores: ['.next/**', 'node_modules/**', 'dist/**', 'build/**', 'out/**', 'coverage/**', '.turbo/**'] },
     js.configs.recommended,
     {
       files: ['**/*.{js,jsx,ts,tsx}'],
       languageOptions: { parser: tsParser, /* parserOptions.project, globals */ },
       plugins: { '@typescript-eslint': tsPlugin /* , react, 'react-hooks', 'jsx-a11y', import, prettier, 'better-tailwindcss' */ },
       rules: {
         '@typescript-eslint/no-explicit-any': 'error',
         '@typescript-eslint/ban-ts-comment': ['error', { 'ts-ignore': true, 'ts-nocheck': true, 'ts-expect-error': 'allow-with-description' }],
         // ...import/order, react-hooks, better-tailwindcss, prettier/prettier (Bymax style)
       }
     }
   ]
   ```

CONSTRAINTS
- ONE root config — no per-package ESLint config in P0. (P1's Next app may layer `eslint-config-next` on top in its own `apps/landing/eslint.config.mjs` that imports/spreads this root.)
- `no-explicit-any` = error; `ban-ts-comment` rejects `@ts-ignore`/`@ts-nocheck`. The config must NOT contain any `eslint-disable` line itself.
- Prettier options inside ESLint MUST match Task 0.5's `.prettierrc` exactly (single source of truth = `.prettierrc`; mirror it here).
- English comments only. Pin + `pnpm audit` every plugin (7-day rule). Minimize: no plugin beyond the listed set.

VERIFICATION
- `pnpm exec eslint . --max-warnings=0` — expected: exits 0 (nothing to lint on the empty workspace; config loads without throwing). If it errors purely because `better-tailwindcss.entryPoint` is missing, fix the entryPoint/TODO so the config loads clean.
- `pnpm exec eslint --print-config eslint.config.mjs` (or `eslint --print-config <a.ts>`) — expected: resolves, showing `no-explicit-any: error` and `ban-ts-comment` active.
- Manual: grep the file to confirm it contains NO `eslint-disable`, and that `no-explicit-any` is `'error'`.

COMPLETION PROTOCOL (run `docs/tasks/README.md` § "Self-update protocol"):
1. Status → ✅; tick checkboxes. 2. Update task 0.4 row. 3. Bump Progress (`n/8`) + Last updated.
4. Update P0 row + Overall % in the roadmap. 5. Completion-log: `- 0.4 ✅ YYYY-MM-DD — <summary>`.
6. Commit only if asked: `chore(landing): root eslint flat config (P0.4)`.

REVIEW: pair with `bymax-quality:security-reviewer` to vet the supply-chain of every newly-added ESLint plugin (audit clean, versions pinned, no transitive surprises) before marking ✅.
````

---

### Task 0.5 — Prettier `.prettierrc` + `.editorconfig`

- **Status**: ✅ Done
- **Priority**: P1
- **Size**: S
- **Depends on**: 0.1
- **Agent**: `general-purpose`

#### Description

Add the canonical root Prettier config in the exact Bymax landing style (matching `bymax.one/.prettierrc`) and the
`.editorconfig` baseline. These are the single source of truth for formatting; the ESLint `prettier/prettier` rule
(Task 0.4) mirrors them.

#### Acceptance criteria

- [x] `.prettierrc` exists at the repo root with exactly: `singleQuote: true`, `semi: false`, `tabWidth: 2`, `trailingComma: "none"`, `printWidth: 100`, `arrowParens: "avoid"`, `endOfLine: "lf"`.
- [x] `.editorconfig` exists with `root = true`, 2-space indent, `end_of_line = lf`, `charset = utf-8`, trim trailing whitespace, final newline, `max_line_length = 100`, and the `*.md` / `Makefile` / `*.{yml,yaml}` / `*.{json,jsonc}` overrides.
- [x] `pnpm format:check` runs (formats nothing or reports already-formatted) without crashing.
- [x] The Prettier options match the inline `prettier/prettier` options in `eslint.config.mjs` (no drift).
- [x] All universal gates pass for what exists.

#### Files to create / modify

- ✚ `.prettierrc` — Bymax landing Prettier style.
- ✚ `.editorconfig` — universal editor baseline.

#### Agent prompt (EN)

````
ROLE: senior frontend tooling engineer on the Bymax Bio landing.

PROJECT: Bymax Bio — privacy-first tracker for injectable protocols (GLP-1, peptides, TRT, vitamins); this is its marketing landing page.
STACK: Next.js 16 · React 19 · TS 5.9 strict · Tailwind v4 · next-intl · pnpm workspaces + Turborepo · native CSS only (no animation libs).

CURRENT PHASE: 0 (monorepo-bootstrap) — Task 0.5 of 8 (MIDDLE of this phase).

PRECONDITIONS
- Task 0.1 ✅ Done (root `package.json` with `format` / `format:check` scripts that call `prettier`).

REQUIRED READING (only these):
- `bymax.one/.prettierrc` at `/Users/maximiliano/Documents/MyApps/bymax.one/` — the EXACT style to replicate (it is the authority; it deliberately differs from the universal template).
- `~/.claude/templates/editorconfig.universal` — copy verbatim for `.editorconfig`.
- `~/.claude/templates/prettier.universal.json` — READ ONLY to see what we are OVERRIDING (its `semi:true`/`trailingComma:"all"`/`arrowParens:"always"` do NOT apply here — the `bymax.one` style wins).
- `docs/plans/landing-page-plan.md` § "Global conventions" (Format row).

TASK
Create the root `.prettierrc` in the Bymax landing style and the `.editorconfig` baseline.

DELIVERABLES

1. `.prettierrc` (repo root) — replicate `bymax.one/.prettierrc` exactly, but set `endOfLine` to `"lf"` (the monorepo standard; `bymax.one` uses `"auto"`):
   ```json
   {
     "singleQuote": true,
     "semi": false,
     "tabWidth": 2,
     "trailingComma": "none",
     "printWidth": 100,
     "arrowParens": "avoid",
     "endOfLine": "lf"
   }
   ```
   - WHY this overrides the universal template: the Bymax landing house style (used in `bymax.one`) is no-semicolons / no-trailing-comma / arrow-parens-avoid. The ESLint `prettier/prettier` rule in Task 0.4 mirrors these exact values — keep them in lockstep.
   - Do NOT add `prettier` plugins (e.g. `prettier-plugin-tailwindcss`) unless a later phase needs class sorting; ESLint `better-tailwindcss` already enforces class order. Minimize.

2. `.editorconfig` (repo root) — copy `~/.claude/templates/editorconfig.universal` verbatim (it already encodes 2-space, lf, utf-8, trim, final newline, max_line_length 100, and the md/Makefile/yaml/json overrides).

CONSTRAINTS
- `.prettierrc` MUST match the values listed (and stay in sync with `eslint.config.mjs`'s inline Prettier options).
- English comments only (JSON has no comments — keep `.prettierrc` comment-free).
- No suppression directives. Add no dependencies in this task.

VERIFICATION
- `pnpm exec prettier --check .` (or `pnpm format:check`) — expected: exits 0 or lists files to format (no crash); run `pnpm format` to normalize the repo if needed.
- Manual: open `.prettierrc`, confirm `semi:false`, `trailingComma:none`, `arrowParens:avoid`, `singleQuote:true`, `printWidth:100`, `endOfLine:lf`.
- Manual: confirm `.editorconfig` has `root = true` and the 2-space/lf baseline.

COMPLETION PROTOCOL (run `docs/tasks/README.md` § "Self-update protocol"):
1. Status → ✅; tick checkboxes. 2. Update task 0.5 row. 3. Bump Progress (`n/8`) + Last updated.
4. Update P0 row + Overall % in the roadmap. 5. Completion-log: `- 0.5 ✅ YYYY-MM-DD — <summary>`.
6. Commit only if asked: `chore(landing): prettier + editorconfig (P0.5)`.

REVIEW: optional `bymax-quality:code-reviewer` spot-check that `.prettierrc` and the ESLint inline Prettier options agree.
````

---

### Task 0.6 — `.vscode/settings.json` + `.vscode/extensions.json`

- **Status**: ✅ Done
- **Priority**: P1
- **Size**: S
- **Depends on**: 0.4, 0.5
- **Agent**: `general-purpose`

#### Description

Commit the shared VS Code workspace settings (format-on-save via Prettier, `source.fixAll.eslint`, Prettier as default
formatter, `[typescriptreact]` formatter, `files.eol: "\n"`, and crucially `eslint.workingDirectories: [{ mode: "auto" }]`
so ESLint resolves each package's config in the monorepo) plus the recommended-extensions list (Prettier, ESLint,
Tailwind, +the Bymax baseline set).

#### Acceptance criteria

- [x] `.vscode/settings.json` sets `editor.formatOnSave: true`, `editor.defaultFormatter: "esbenp.prettier-vscode"`, and `editor.codeActionsOnSave: { "source.fixAll.eslint": "explicit" }`.
- [x] It sets `[typescriptreact]` (and the other language overrides) to the Prettier formatter, `files.eol: "\n"`, `editor.tabSize: 2`, `eslint.useFlatConfig: true`, and `eslint.workingDirectories: [{ "mode": "auto" }]`.
- [x] `.vscode/extensions.json` recommends at minimum `esbenp.prettier-vscode`, `dbaeumer.vscode-eslint`, `bradlc.vscode-tailwindcss` (plus the rest of the Bymax baseline).
- [x] Settings JSON is valid (parses) and contains no `tsdk` path with backslashes (use the POSIX `node_modules/typescript/lib`).
- [x] All universal gates pass for what exists.

#### Files to create / modify

- ✚ `.vscode/settings.json` — workspace editor settings.
- ✚ `.vscode/extensions.json` — recommended extensions.

#### Agent prompt (EN)

````
ROLE: senior frontend tooling engineer on the Bymax Bio landing.

PROJECT: Bymax Bio — privacy-first tracker for injectable protocols (GLP-1, peptides, TRT, vitamins); this is its marketing landing page.
STACK: Next.js 16 · React 19 · TS 5.9 strict · Tailwind v4 · next-intl · pnpm workspaces + Turborepo · native CSS only (no animation libs).

CURRENT PHASE: 0 (monorepo-bootstrap) — Task 0.6 of 8 (MIDDLE of this phase).

PRECONDITIONS
- Task 0.4 ✅ (root `eslint.config.mjs`, flat) and Task 0.5 ✅ (`.prettierrc`) are done.

REQUIRED READING (only these):
- `~/.claude/templates/vscode-settings.json` — the canonical workspace settings (source of truth; has `eslint.useFlatConfig`, `eslint.workingDirectories: [{ mode: 'auto' }]`, the per-language Prettier formatters, `files.eol`).
- `~/.claude/templates/vscode-extensions.json` — the canonical recommendations list.
- `bymax-fitness-ai/.vscode/settings.json` at `/Users/maximiliano/Documents/MyApps/bymax-fitness-ai/` — confirms the MONOREPO `eslint.workingDirectories: [{ mode: 'auto' }]` is required (the key difference from a single-package repo).
- `bymax.one/.vscode/settings.json` at `/Users/maximiliano/Documents/MyApps/bymax.one/` — the applied single-app baseline (note it uses a Windows `tsdk` path with backslashes — DO NOT copy that; use POSIX).

TASK
Create `.vscode/settings.json` and `.vscode/extensions.json` for the monorepo: format-on-save with Prettier, ESLint fix-on-save, flat-config + `workingDirectories: [{ mode: 'auto' }]`, and the recommended extension set.

DELIVERABLES

1. `.vscode/settings.json` — start from `~/.claude/templates/vscode-settings.json`. KEEP these essentials and ensure they are present:
   ```jsonc
   {
     "editor.formatOnSave": true,
     "editor.defaultFormatter": "esbenp.prettier-vscode",
     "editor.codeActionsOnSave": { "source.fixAll.eslint": "explicit", "source.organizeImports": "never" },
     "editor.tabSize": 2,
     "[typescript]": { "editor.defaultFormatter": "esbenp.prettier-vscode" },
     "[typescriptreact]": { "editor.defaultFormatter": "esbenp.prettier-vscode" },
     "[json]": { "editor.defaultFormatter": "esbenp.prettier-vscode" },
     "[css]": { "editor.defaultFormatter": "esbenp.prettier-vscode" },
     "[markdown]": { "editor.defaultFormatter": "esbenp.prettier-vscode" },
     "eslint.useFlatConfig": true,
     "eslint.workingDirectories": [{ "mode": "auto" }],
     "eslint.validate": ["javascript", "javascriptreact", "typescript", "typescriptreact"],
     "files.eol": "\n",
     "files.insertFinalNewline": true,
     "files.trimTrailingWhitespace": true,
     "typescript.tsdk": "node_modules/typescript/lib",
     "typescript.enablePromptUseWorkspaceTsdk": true,
     "typescript.preferences.importModuleSpecifier": "non-relative"
   }
   ```
   - WHY `eslint.workingDirectories: [{ mode: 'auto' }]`: in a pnpm monorepo, ESLint must resolve each package's local `tsconfig`/config relative to that package — `auto` makes the extension cd into the nearest package dir (matches `bymax-fitness-ai`).
   - WHY POSIX `tsdk` path: the repo is developed on macOS/Linux CI; use `node_modules/typescript/lib` (NOT `bymax.one`'s `node_modules\\typescript\\lib`).
   - You may keep the template's `files.exclude` / `search.exclude` / `tailwindCSS.experimental.classRegex` blocks — they are useful and safe. Add `.turbo` to the excludes (the template already does).

2. `.vscode/extensions.json` — copy `~/.claude/templates/vscode-extensions.json` (it already lists `esbenp.prettier-vscode`, `dbaeumer.vscode-eslint`, `bradlc.vscode-tailwindcss`, editorconfig, errorlens, pretty-ts-errors, gitlens, dotenv, yaml). Trim only entries that are clearly irrelevant to a static landing (e.g. `ms-azuretools.vscode-docker` may be dropped — optional). Keep the three core ones at minimum.

CONSTRAINTS
- `settings.json` MUST set `eslint.workingDirectories: [{ mode: 'auto' }]`, `files.eol: "\n"`, Prettier as default + `[typescriptreact]` formatter, and `source.fixAll.eslint`.
- Use POSIX paths (no Windows backslashes).
- English comments only (the template's `"//"` key-comments are fine to keep).
- No suppression directives. No new dependencies.

VERIFICATION
- `pnpm exec prettier --check .vscode/*.json` — expected: passes (or normalize with `pnpm format`).
- Validate JSON parses: `node -e "JSON.parse(require('fs').readFileSync('.vscode/extensions.json','utf8'))"` (extensions.json is strict JSON; settings.json may be JSONC — VS Code parses it, so a manual read is enough).
- Manual (the phase DoD): open the repo in VS Code, edit a `.ts`/`.tsx` scratch file, confirm format-on-save (Prettier) + ESLint-fix-on-save fire from the committed `.vscode/`. (Verifiable fully once `apps/landing` exists in P1, but the settings must be correct now.)

COMPLETION PROTOCOL (run `docs/tasks/README.md` § "Self-update protocol"):
1. Status → ✅; tick checkboxes. 2. Update task 0.6 row. 3. Bump Progress (`n/8`) + Last updated.
4. Update P0 row + Overall % in the roadmap. 5. Completion-log: `- 0.6 ✅ YYYY-MM-DD — <summary>`.
6. Commit only if asked: `chore(landing): vscode workspace settings (P0.6)`.

REVIEW: optional `bymax-quality:code-reviewer` confirming the settings match the documented Bymax landing standard.
````

---

### Task 0.7 — Git hooks (`husky` + `commitlint` + `lint-staged`)

- **Status**: ✅ Done
- **Priority**: P1
- **Size**: M
- **Depends on**: 0.4, 0.5
- **Agent**: `general-purpose`

#### Description

Wire the pre-commit quality gate: `husky` (Git hooks), `commitlint` (Conventional Commits on `commit-msg`), and
`lint-staged` (run `eslint --fix` + `prettier --write` on staged files in `pre-commit`). All three configs come from the
universal templates. Pin every package and `pnpm audit` before adding.

#### Acceptance criteria

- [x] `husky` installed + initialized; `package.json` has a `prepare: "husky"` script; `.husky/pre-commit` and `.husky/commit-msg` exist and are executable.
- [x] `.husky/pre-commit` runs `lint-staged` (via the package-manager-detecting universal hook); `.husky/commit-msg` runs `commitlint --edit "$1"`.
- [x] `commitlint.config.cjs` extends `@commitlint/config-conventional` with the universal rule overrides (header-max-length 100, type-enum, subject-case, etc.).
- [x] `lint-staged.config.cjs` (or `package.json#lint-staged`) runs `eslint --fix` + `prettier --write` on `*.{ts,tsx,js,jsx,cjs,mjs}` and `prettier --write` on `*.{json,jsonc,md,yml,yaml,css,html}`.
- [x] `husky`, `@commitlint/cli`, `@commitlint/config-conventional`, `lint-staged` are pinned (7-day rule) and `pnpm audit` is clean.
- [x] A bad commit message is rejected and a well-formed Conventional Commit passes (demonstrable).
- [x] All universal gates pass for what exists.

#### Files to create / modify

- ✚ `.husky/pre-commit` — runs lint-staged.
- ✚ `.husky/commit-msg` — runs commitlint.
- ✚ `commitlint.config.cjs` — Conventional Commits rules.
- ✚ `lint-staged.config.cjs` — staged-file tasks.
- ✎ `package.json` — add `prepare: "husky"` + the dev dependencies.

#### Agent prompt (EN)

````
ROLE: senior frontend tooling engineer on the Bymax Bio landing.

PROJECT: Bymax Bio — privacy-first tracker for injectable protocols (GLP-1, peptides, TRT, vitamins); this is its marketing landing page.
STACK: Next.js 16 · React 19 · TS 5.9 strict · Tailwind v4 · next-intl · pnpm workspaces + Turborepo · native CSS only (no animation libs).

CURRENT PHASE: 0 (monorepo-bootstrap) — Task 0.7 of 8 (MIDDLE of this phase).

PRECONDITIONS
- Task 0.4 ✅ (`eslint.config.mjs`) and Task 0.5 ✅ (`.prettierrc`) — the hooks call `eslint`/`prettier`, which must exist.
- The repo is a Git repo (it is).

REQUIRED READING (only these — copy these templates):
- `~/.claude/templates/husky-pre-commit` — the pre-commit hook body (detects pnpm, runs `lint-staged`).
- `~/.claude/templates/husky-commit-msg` — the commit-msg hook body (runs `commitlint --edit "$1"`).
- `~/.claude/templates/commitlint.universal.cjs` — the commitlint config (Conventional Commits + rule set).
- `~/.claude/templates/lint-staged.universal.cjs` — the lint-staged config.
- `docs/plans/landing-page-plan.md` § "Global conventions" (Commits + Suppression rows).
- NOTE: modern Husky (v9+) DROPPED the `_/husky.sh` shim and the `husky install` command. The templates reference `. "$(dirname -- "$0")/_/husky.sh"` and `husky install` (v8 style). Use the CURRENT Husky API: init with `pnpm exec husky init`, and hook files are plain scripts WITHOUT the `_/husky.sh` source line. Keep the package-manager-detection body from the template, but drop the deprecated source line if the installed Husky major is ≥ 9.

TASK
Install and wire husky + commitlint + lint-staged so every commit runs eslint+prettier on staged files (pre-commit) and enforces Conventional Commits (commit-msg).

DELIVERABLES

1. Install (run `pnpm audit` first; pin exact versions ≥ 7 days old):
   `pnpm add -Dw husky @commitlint/cli @commitlint/config-conventional lint-staged`

2. Initialize husky + add the `prepare` script:
   - `pnpm exec husky init` (creates `.husky/` and adds `"prepare": "husky"` to `package.json` — verify it did; if not, add `"prepare": "husky"` manually).

3. `.husky/pre-commit` — body from `~/.claude/templates/husky-pre-commit` MINUS the deprecated `_/husky.sh` source line (Husky ≥ 9). Final content runs lint-staged via pnpm:
   ```sh
   # Pre-commit — runs lint-staged on staged files. Bypassing with --no-verify is banned (standards §8).
   if [ -f "pnpm-lock.yaml" ]; then
     pnpm exec lint-staged
   else
     npx lint-staged
   fi
   ```

4. `.husky/commit-msg` — body from `~/.claude/templates/husky-commit-msg` MINUS the deprecated source line:
   ```sh
   if [ -f "pnpm-lock.yaml" ]; then
     pnpm exec commitlint --edit "$1"
   else
     npx --no-install commitlint --edit "$1"
   fi
   ```
   - Ensure both hook files are executable (`chmod +x .husky/pre-commit .husky/commit-msg`).

5. `commitlint.config.cjs` — copy `~/.claude/templates/commitlint.universal.cjs` verbatim (extends `@commitlint/config-conventional`; header-max-length 100; type-enum feat/fix/docs/style/refactor/perf/test/build/ci/chore/revert; subject-case/empty/full-stop; type-case/empty).

6. `lint-staged.config.cjs` — copy `~/.claude/templates/lint-staged.universal.cjs` verbatim:
   ```js
   module.exports = {
     '*.{ts,tsx,js,jsx,cjs,mjs}': ['eslint --fix', 'prettier --write'],
     '*.{json,jsonc,md,yml,yaml,css,html}': ['prettier --write'],
   }
   ```
   - NOTE: per the Bymax style this file uses no semicolons when Prettier reformats it — that's fine; the template ships semicolons, Prettier will normalize on first run.

CONSTRAINTS
- Use the CURRENT Husky API (v9+: `husky init`, plain hook scripts, no `_/husky.sh`). Do NOT reintroduce deprecated husky v8 boilerplate.
- Hooks MUST run from the repo root and use `pnpm exec` (pnpm is the package manager).
- `--no-verify` bypass is banned by policy — do not add any escape hatch.
- English comments only. Pin + `pnpm audit` all four packages (7-day rule). Add nothing else.

VERIFICATION
- `git commit -m "bad message"` on a trivial staged change — expected: REJECTED by commit-msg (non-conventional). (Use a throwaway staged file; do not actually land the commit.)
- `git commit -m "chore(bootstrap): wire git hooks"` — expected: passes commitlint; pre-commit runs lint-staged (no staged lintable files → no-op, exit 0).
- `ls -l .husky/` — expected: `pre-commit` and `commit-msg` present and executable.
- `pnpm exec commitlint --version` and `pnpm exec lint-staged --help` — expected: resolve (installed).

COMPLETION PROTOCOL (run `docs/tasks/README.md` § "Self-update protocol"):
1. Status → ✅; tick checkboxes. 2. Update task 0.7 row. 3. Bump Progress (`n/8`) + Last updated.
4. Update P0 row + Overall % in the roadmap. 5. Completion-log: `- 0.7 ✅ YYYY-MM-DD — <summary>`.
6. Commit only if asked: `chore(landing): husky + commitlint + lint-staged (P0.7)`.

REVIEW: pair with `bymax-quality:security-reviewer` to vet the four new packages (audit clean, pinned) and confirm no `--no-verify` escape hatch was added.
````

---

### Task 0.8 — `.gitignore` + `.browserslistrc` + `README.md` + bootstrap verification

- **Status**: ✅ Done
- **Priority**: P0
- **Size**: S
- **Depends on**: 0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.7
- **Agent**: `general-purpose`

#### Description

Finish the skeleton and prove it green. Add `.gitignore` (from the universal template), `.browserslistrc` (the Bymax
landing target matrix, matching `bymax.one`'s `browserslist`), and a `README.md` skeleton (project intro + stack +
how-to-run + workspace layout). Then run the **bootstrap verification**: a clean `pnpm install` succeeds and
`turbo run lint type-check build` is green as a **no-op across the empty workspace** (Turbo schedules 0 tasks, exits 0).

#### Acceptance criteria

- [x] `.gitignore` exists (from `~/.claude/templates/gitignore.universal`) and ignores `node_modules/`, `.next/`, `.turbo/`, build output, env files (`!.env.example`), editor/OS junk.
- [x] `.browserslistrc` exists with the Bymax landing target matrix (Chrome ≥ 93, Firefox ≥ 92, Safari ≥ 15.4, Edge ≥ 93, iOS ≥ 15.4, ChromeAndroid ≥ 93, `not dead`, `not IE 11`, `not op_mini all`).
- [x] `README.md` exists with: project one-liner, stack, prerequisites (Node 24 / pnpm 10), `pnpm install` + `turbo run …` usage, and the `apps/*` + `packages/*` layout note.
- [x] `pnpm install --frozen-lockfile` succeeds on a clean checkout (lockfile committed).
- [x] `turbo run lint type-check build` exits 0 (no-op: 0 packages → 0 tasks scheduled). Capture the output showing 0 tasks / success.
- [x] All universal gates pass: `turbo run type-check` (0 errors), `turbo run lint` (0 errors / 0 new warnings), `pnpm format:check` clean — all green on the empty workspace. (No app-level build target yet — `turbo run build` is the no-op that stands in for `pnpm --filter @bymax/landing build`, which arrives in P1.)

#### Files to create / modify

- ✚ `.gitignore` — from universal template.
- ✚ `.browserslistrc` — Bymax target matrix.
- ✚ `README.md` — root skeleton.

#### Agent prompt (EN)

````
ROLE: senior monorepo / build-tooling engineer on the Bymax Bio landing.

PROJECT: Bymax Bio — privacy-first tracker for injectable protocols (GLP-1, peptides, TRT, vitamins); this is its marketing landing page.
STACK: Next.js 16 · React 19 · TS 5.9 strict · Tailwind v4 · next-intl · pnpm workspaces + Turborepo · native CSS only (no animation libs).

CURRENT PHASE: 0 (monorepo-bootstrap) — Task 0.8 of 8 (LAST of this phase — this task also runs the phase's bootstrap verification / Definition of Done).

PRECONDITIONS
- Tasks 0.1–0.7 are ✅ Done: workspace, root `package.json`, Turbo + `turbo.json`, `tsconfig.base.json`, `eslint.config.mjs`, `.prettierrc` + `.editorconfig`, `.vscode/*`, git hooks all exist.

REQUIRED READING (only these):
- `~/.claude/templates/gitignore.universal` — copy verbatim for `.gitignore`.
- `bymax.one/package.json` at `/Users/maximiliano/Documents/MyApps/bymax.one/` — the `browserslist` array (replicate it as `.browserslistrc`).
- `docs/plans/landing-page-plan.md` § "P0 — monorepo-bootstrap" → "Definition of Done" (the exact bootstrap checks to satisfy).

TASK
Add `.gitignore`, `.browserslistrc`, and a `README.md` skeleton, then run the bootstrap verification proving a clean install + a green no-op `turbo run lint type-check build` across the empty workspace.

DELIVERABLES

1. `.gitignore` (repo root) — copy `~/.claude/templates/gitignore.universal` verbatim. Confirm it ignores `node_modules/`, `.next/`, `.turbo/`, `dist/`/`build/`/`out/`, `*.tsbuildinfo`, `.env`/`.env.local`/`.env.*.local` (with `!.env.example`), `.vercel/`, `.DS_Store`. (It already does — just verify nothing critical is missing for this stack.)

2. `.browserslistrc` (repo root) — the Bymax landing target matrix (one query per line; same set as `bymax.one`'s `browserslist`):
   ```
   Chrome >= 93
   Firefox >= 92
   Safari >= 15.4
   Edge >= 93
   iOS >= 15.4
   ChromeAndroid >= 93
   not dead
   not IE 11
   not op_mini all
   ```

3. `README.md` (repo root) — a concise skeleton. Required sections:
   ```md
   # Bymax Bio — Web

   Marketing landing page for **Bymax Bio**, a privacy-first tracker for injectable protocols
   (GLP-1, peptides, TRT, vitamins).

   ## Stack
   Next.js 16 · React 19 · TypeScript 5.9 (strict) · Tailwind v4 · next-intl ·
   pnpm workspaces + Turborepo. Native CSS only — no animation libraries.

   ## Prerequisites
   - Node 24 LTS (`.nvmrc` → 24)
   - pnpm 10.x (`packageManager` pinned)

   ## Getting started
   ```sh
   pnpm install
   pnpm dev          # turbo run dev across apps
   pnpm build        # turbo run build
   pnpm lint         # turbo run lint
   pnpm type-check   # turbo run type-check
   ```

   ## Workspace layout
   - `apps/*`     — applications (the landing lands in `apps/landing` in P1)
   - `packages/*` — shared packages (none yet — components are landing-scoped per the roadmap)
   - `docs/`      — roadmap (`docs/plans/`), phase tasks (`docs/tasks/`), design inputs (`docs/landing/`)
   ```
   - Keep it skeletal but accurate. English only. Do NOT invent a license/URL/badges.

4. BOOTSTRAP VERIFICATION (the phase Definition of Done) — run and capture results:
   - `rm -rf node_modules && pnpm install --frozen-lockfile` → succeeds (commit `pnpm-lock.yaml` if not already).
   - `pnpm turbo run lint type-check build` → exits 0; on the empty workspace Turbo reports 0 packages / 0 tasks. Capture the summary line.
   - `pnpm format:check` → clean (run `pnpm format` first if needed, then re-check).
   - If ANY of these fail, FIX the root cause in the owning file (do not suppress, do not `--no-verify`); re-run until green.

CONSTRAINTS
- English only. No suppression directives. Add no dependencies in this task.
- The verification must be a genuine no-op success (0 scheduled tasks), NOT a skipped/errored run. If Turbo errors because a task is undefined or a config is malformed, that is a real failure to fix.
- `.browserslistrc` is the single browser-target source; do NOT also add a `browserslist` key to `package.json` (avoid two sources of truth).

VERIFICATION
- `pnpm install --frozen-lockfile` — expected: success on a clean `node_modules`.
- `pnpm turbo run lint type-check build` — expected: exit 0, "no tasks" / all-cached-or-empty summary.
- `pnpm format:check` — expected: exit 0.
- Manual: `git status` shows only the intended new root files; `.gitignore` keeps `node_modules`/`.turbo`/`.next` untracked.

COMPLETION PROTOCOL (run `docs/tasks/README.md` § "Self-update protocol"):
1. Status → ✅; tick checkboxes (this is the LAST task — the phase header should now read 8/8).
2. Update task 0.8 row in the Task index.
3. Set the phase Progress to 8/8 + bump `Last updated`.
4. Flip the P0 row in `docs/plans/landing-page-plan.md` to ✅ Done (progress 8/8, date), recompute Overall progress %, and update "Active phase" → P1 (now unblocked) per the roadmap dependency graph.
5. Append the Completion-log line: `- 0.8 ✅ YYYY-MM-DD — bootstrap verified, empty-workspace turbo pipeline green`.
6. Commit only if asked: `chore(landing): gitignore + browserslist + readme + bootstrap verify (P0.8)`.

REVIEW: pair with `bymax-quality:code-reviewer` for a final pass that every P0 acceptance criterion (across all 8 tasks) is met and the empty-workspace pipeline is genuinely green before the phase is closed.
````

---

## Completion log

> Append-only. One line per task completion. Format: `- <task-id> ✅ YYYY-MM-DD — <one-line summary>`.

- 0.1 ✅ 2026-06-04 — pnpm workspace + private root package.json (pnpm@10.22.0, Node 24) + .npmrc + .nvmrc; clean install green.
- 0.2 ✅ 2026-06-04 — Turborepo wired (turbo@2.9.16 pinned) + turbo.json pipeline (build/lint/type-check/dev/clean); dry-run parses, 0 tasks.
- 0.3 ✅ 2026-06-04 — shared strict tsconfig.base.json (all extra-strict flags, react-jsx, @/* paths); validated via extend-probe.
- 0.4 ✅ 2026-06-04 — root ESLint flat config (full plugin set, ESLint 9 stack pinned exact); no-explicit-any=error, ban-ts-comment, zero suppressions.
- 0.5 ✅ 2026-06-04 — Prettier .prettierrc (Bymax style, eol lf) + .editorconfig + .prettierignore (docs/ + lockfile shielded); format:check clean.
- 0.6 ✅ 2026-06-04 — .vscode/settings.json (format-on-save, flat config, workingDirectories auto, POSIX tsdk) + extensions.json.
- 0.7 ✅ 2026-06-04 — Husky v9 hooks + commitlint (Conventional Commits) + lint-staged, all pinned; wired hook rejects bad / accepts good msg.
- 0.8 ✅ 2026-06-04 — .gitignore (+out/+.vercel) + .browserslistrc + README; bootstrap verified: frozen install + empty-workspace turbo pipeline green.
