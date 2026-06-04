# Phase 10 — CI & Deploy

> **Status**: 📋 ToDo · **Progress**: 0/4 tasks · **Last updated**: 2026-06-03
> **Roadmap phase**: [`docs/plans/landing-page-plan.md` → P10 — ci-and-deploy](../plans/landing-page-plan.md#p10--ci-and-deploy)
> **Spec source(s)**: roadmap "Global conventions" + P10 scope/DoD; CI mirrors the **local** universal gates 1:1.

---

## Context

**State the repo must be in when this phase starts**

- **P9 is green** (production deploy depends on it): Lighthouse/CWV/fidelity targets met, `turbo run lint type-check`
  clean, zero suppressions. _The CI **scaffold** (10.1/10.2) may start earlier — any time after P0 — but the
  **production** deploy (10.3 live + 10.4 verification) gates on P9._
- The monorepo from P0 exists and works on a clean clone: `pnpm-workspace.yaml`, root `package.json`
  (`packageManager: pnpm@10.x`, `engines.node: 24.x`, scripts via `turbo run …`), `turbo.json` (pipeline
  `build` / `lint` / `type-check` / `dev`, `dependsOn: ['^build']`), committed `pnpm-lock.yaml`.
- The landing builds locally: `pnpm --filter @bymax/landing build` succeeds; `turbo run type-check lint build` is clean.
- **No CI and no deploy config at the repo root yet.** The root `README.md` and `.gitignore` **already exist** (both
  created in P0) — confirm `.gitignore` ignores `.vercel/`, `.turbo/`, `.next/`, `.env*`. P10 **extends** the existing
  README (adds a "Deploy & CI" section); it does **not** create one.

**Deliverable when this phase ends**

- A PR gate (`.github/workflows/ci.yml`) that runs `dependency-review` (on PRs) → `turbo run type-check lint build test`
  on every PR and **blocks merge** on any failure — mirroring the local gates exactly, with pnpm-store + Turbo caching.
- `.github/dependabot.yml` keeping the pnpm dependency tree and the GitHub Actions pinned versions current
  (weekly, grouped minor/patch, **PRs only — never auto-merge**).
- A Vercel project wired to this monorepo (Root Directory `apps/landing`, `framework: nextjs`, workspace-aware
  install/build honoring Turbo), production env vars set **in the Vercel dashboard** (never committed), and the
  **custom production domain** live over HTTPS.
- Per-PR **preview deploys** that post a deploy URL / comment, and the deploy flow **documented in the root `README.md`**.

---

## Rules-of-phase

> Numbered, concrete, code-review-enforceable. Lifted from the roadmap P10 + Global conventions + vault
> `03 - Resources/GitHub-Actions/Bymax-Conventions.md` (the **app-level subset** — we are a landing app, **not** a
> published `@bymax-one/*` lib, so the lib-only workflows `codeql.yml` / `scorecard.yml` / `release.yml` / `bench.yml`
> are **out of scope**; OIDC npm publishing is **N/A**).

1. **CI mirrors local gates exactly.** The PR gate runs the **same** commands the universal gates run locally —
   `turbo run type-check lint build test` (the `test` task is wired by P1 — Vitest) — no more, no less. Do not add
   steps that don't exist locally; do not skip one.
2. **`pnpm install --frozen-lockfile`** in CI always (reproducible; fails if `pnpm-lock.yaml` is out of sync). Never
   `pnpm install` without it in a workflow.
3. **Least-privilege permissions.** `permissions: contents: read` at the workflow top; each job widens **only** the
   scope it needs (`dependency-review` needs `pull-requests: read` / `contents: read`). **Never** grant write globally.
4. **Pin action major versions** (`actions/checkout@v6`, `actions/setup-node@v6`, `pnpm/action-setup@v6`,
   `actions/dependency-review-action@v4`). Pin pnpm (`10.x` — match the repo's `packageManager`) and Node (`24.x`).
5. **Concurrency**: `group: ci-${{ github.workflow }}-${{ github.ref }}` + `cancel-in-progress: true` to cancel
   superseded runs on a branch.
6. **`timeout-minutes`** on every job (e.g. `15`) so a hung step can't burn minutes indefinitely.
7. **No secret is ever committed.** `RESEND_API_KEY` and any SEO/site-URL var live in **Vercel** project env
   (Production / Preview scopes) and, if a workflow ever needs one, in **GitHub Actions secrets** — never in
   `vercel.json`, never in a workflow file, never in the repo. Secrets are **not** baked into the build artifact.
8. **`turbo run` for all tasks** — CI and Vercel build invoke tasks through Turbo (cache-aware), not bare `next build`
   / `tsc` / `eslint`. Cache the pnpm store **and** the Turbo cache in CI.
9. **English comments only** in every YAML / JSON / README; comment the **why** (e.g. why `dependency-review` is
   PR-only, why Root Directory is `apps/landing`). **Zero suppression** — no skipped/`continue-on-error` gate steps.
10. **Branch protection is the enforcement surface**: the required status checks must include the CI job so the gate
    actually **blocks** merge (a green-looking workflow that isn't a required check is not a gate).

---

## Reference docs (read only these — token economy)

| Read | Why |
|---|---|
| [`docs/plans/landing-page-plan.md`](../plans/landing-page-plan.md) → "Global conventions" + "P10 — ci-and-deploy" | Phase scope, DoD, the universal-gate commands CI must mirror. |
| [`docs/tasks/README.md`](./README.md) → "Global constraints" + "Specialist Agents" + "Self-update protocol" | Format + the exact universal gates + completion protocol. |
| `03 - Resources/GitHub-Actions/Bymax-Conventions.md` (Obsidian) → "Princípios" + "`ci.yml` — anatomia" + "`dependabot.yml`" | Canonical Bymax CI shape to adapt **down** to an app subset (least-privilege, frozen-lockfile, concurrency, dependency-review-on-PR ordering). |
| `03 - Resources/GitHub-Actions/Gotchas.md` (Obsidian) → "Secrets em build args vazam…" | Why secrets must stay in Vercel/Actions env, never baked into the build. |
| `/Users/maximiliano/Documents/MyApps/bymax-fitness-ai/.github/workflows/deploy-droplet.yml` | Existing Bymax Actions **style** (header comment block, secret handling). NB: it's **deploy-only** — we **add** a real PR gate, we do **not** copy its SSH/Droplet model. |
| `/Users/maximiliano/Documents/MyApps/bymax.one/vercel.json` + its `package.json` scripts | Minimal `{"framework":"nextjs"}` precedent + the `dev`/`build`/`start`/`lint`/`type-check` script names. Note `bymax.one` is a **single-package** repo; **we are a Turborepo monorepo** with the app under `apps/landing` — adapt accordingly. |

> Do **not** load the reference repos in full — read only the two `bymax.one` files and the one fitness workflow named above.

---

## Task index

| ID | Task | Status | Priority | Size | Depends on |
|---|---|---|---|---|---|
| 10.1 | CI PR gate — `ci.yml` (dependency-review → `turbo run type-check lint build test`, pnpm+Turbo cache) | 📋 ToDo | P0 | M | P0 monorepo |
| 10.2 | `dependabot.yml` (pnpm + github-actions, weekly, grouped) + workflow hardening notes | 📋 ToDo | P1 | S | 10.1 |
| 10.3 | Vercel monorepo config — `vercel.json` + Root Dir `apps/landing` + env + custom domain | 📋 ToDo | P0 | M | P9 green |
| 10.4 | Deploy verification — preview comments, prod live on domain, CI blocks, README deploy flow | 📋 ToDo | P0 | M | 10.1, 10.3 |

---

## Tasks

### 10.1 — CI PR gate (`.github/workflows/ci.yml`)

**Status**: 📋 ToDo · **Priority**: P0 · **Size**: M · **Depends on**: P0 monorepo · **Agent**: `bymax-quality:architect` (CI/monorepo wiring) → review by `bymax-quality:security-reviewer`

**Description**

Author the single PR-gate workflow that runs on every pull request (and pushes to `main`) and **mirrors the local
universal gates exactly**: checkout → setup pnpm + Node 24 → `pnpm install --frozen-lockfile` → `dependency-review`
(PRs only) → `turbo run type-check lint build test`. Cache the **pnpm store** and the **Turbo cache** so reruns are fast.
Least-privilege permissions, concurrency cancel-in-progress, pinned action majors, per-job timeout. This is the
**app-level subset** of the Bymax lib CI. P1 wires a `test` task into `turbo.json` (the Vitest runner), so CI **must**
run `test` as part of the gate; the lib-only `test:cov`/build-integrity/size jobs stay out of scope.

**Acceptance criteria**

- [ ] `.github/workflows/ci.yml` exists; triggers on `pull_request` and `push` to `main` (plus `workflow_dispatch`).
- [ ] Top-level `permissions: contents: read`; the `dependency-review` step/job adds only `pull-requests: read`
      (+ `contents: read`); **no global write**.
- [ ] `concurrency: { group: ci-${{ github.workflow }}-${{ github.ref }}, cancel-in-progress: true }`.
- [ ] Steps in order: `actions/checkout@v6` → `pnpm/action-setup@v6` (version `10`/`10.x` matching `packageManager`)
      → `actions/setup-node@v6` with `node-version: 24` **and** `cache: pnpm` → `pnpm install --frozen-lockfile`
      → `actions/dependency-review-action@v4` (**guarded `if: github.event_name == 'pull_request'`**)
      → `turbo run type-check lint build test` (the `test` task is wired by P1 — Vitest).
- [ ] Turbo cache is restored/saved via `actions/cache@v4` keyed on the lockfile + source (or `setup-node` pnpm cache
      for the store **plus** an explicit `.turbo` cache) — a second run on an unchanged branch hits the cache.
- [ ] Every job has `timeout-minutes` and `runs-on: ubuntu-latest`; all comments are in **English** and explain the *why*.
- [ ] Opening a PR that breaks lint **or** type-check **or** build **or** test makes this workflow **fail** (verified in 10.4).
- [ ] **Universal gates** pass locally for the repo and the workflow is valid YAML (e.g. `actionlint` clean if available);
      `turbo run type-check lint build test` is green; a concrete manual check: push a trivial PR and watch the run go green.

**Files to create / modify**

- ✚ `.github/workflows/ci.yml`

**Agent prompt (EN)**

```
ROLE: senior CI/CD + DevOps engineer on the Bymax Bio landing.
PROJECT: Bymax Bio landing (pnpm workspaces + Turborepo monorepo; landing at apps/landing).
         STACK: Next 16 · pnpm 10 · Turborepo · Vercel.
CURRENT PHASE: 10 (CI & Deploy) — Task 10.1 of 4 (FIRST).
PRECONDITIONS:
  - P0 monorepo exists and works on a clean clone (pnpm-workspace.yaml, root package.json with
    packageManager pnpm@10.x + engines.node 24.x + scripts via `turbo run …`, turbo.json pipeline,
    committed pnpm-lock.yaml). `turbo run type-check lint build` is green locally; the landing builds.
  - No CI exists yet. `.gitignore` already ignores .turbo/, .next/, .vercel/, .env*.
REQUIRED READING (only these, only the named sections — do NOT load whole files/repos):
  - docs/plans/landing-page-plan.md → "Global conventions" + "P10 — ci-and-deploy" (the universal-gate commands).
  - docs/tasks/README.md → "Global constraints" (the exact universal gates) + "Self-update protocol".
  - Obsidian: 03 - Resources/GitHub-Actions/Bymax-Conventions.md → "Princípios (valem para TODO workflow)"
    + "`ci.yml` — anatomia". Adapt DOWN to an app: keep dependency-review-on-PR, frozen-lockfile,
    least-privilege, concurrency, pinned majors; DROP test:cov/build-integrity/size (those are lib-only).
    P1 wires a `test` task into turbo.json (Vitest), so INCLUDE `test` in the turbo run line (type-check lint build test).
  - /Users/maximiliano/Documents/MyApps/bymax-fitness-ai/.github/workflows/deploy-droplet.yml — for the
    Bymax header-comment STYLE only. Do NOT copy its SSH/Droplet deploy model.
TASK: Create `.github/workflows/ci.yml` — a PR gate that mirrors the local universal gates exactly
      (dependency-review on PRs, then `turbo run type-check lint build test`) with pnpm-store + Turbo caching.
DELIVERABLES (exact path + what & why; small skeleton only — adapt versions to the repo's actual pins):
  1. .github/workflows/ci.yml — single `verify` job. Skeleton (English comments, fill real pins):

       # CI PR gate — mirrors the LOCAL universal gates 1:1 (type-check · lint · build via Turbo).
       # No deploy here (Vercel owns deploys). Lib-only jobs (codeql/scorecard/release) are out of scope:
       # this is an app, not a published @bymax-one/* package.
       name: CI
       on:
         pull_request:
         push:
           branches: [main]
         workflow_dispatch:
       permissions:
         contents: read            # least privilege; widened per-job only where needed
       concurrency:
         group: ci-${{ github.workflow }}-${{ github.ref }}
         cancel-in-progress: true   # cancel superseded runs on the same ref
       jobs:
         verify:
           runs-on: ubuntu-latest
           timeout-minutes: 15
           permissions:
             contents: read
             pull-requests: read    # dependency-review needs to read the PR
           steps:
             - uses: actions/checkout@v6
             - uses: pnpm/action-setup@v6
               with: { version: 10 }            # match packageManager pnpm@10.x
             - uses: actions/setup-node@v6
               with:
                 node-version: 24                # roadmap Node 24 LTS decision
                 cache: pnpm                      # caches the pnpm store
             - run: pnpm install --frozen-lockfile
             # Supply-chain gate — PRs only (no PR context on push/dispatch).
             - name: Dependency review
               if: github.event_name == 'pull_request'
               uses: actions/dependency-review-action@v4
               with:
                 fail-on-severity: high           # block high+ CVEs; tune license policy as needed
             # Restore/save the Turbo cache so unchanged tasks are replayed, not re-run.
             - uses: actions/cache@v4
               with:
                 path: .turbo
                 key: turbo-${{ runner.os }}-${{ github.sha }}
                 restore-keys: turbo-${{ runner.os }}-
             # THE GATE — identical to the local universal gates (test task wired by P1 — Vitest).
             - run: pnpm turbo run type-check lint build test

     NOTES on the Turbo cache: the simplest correct setup is the `actions/cache@v4` on `.turbo` shown above.
     If/when a Turbo remote cache is wired (10.x optional), it would instead use `TURBO_TOKEN` +
     `TURBO_TEAM` repo secrets/vars and `--remote-only` — DO NOT add secrets in this task; local `.turbo`
     cache is sufficient for the gate. Document the remote-cache option as a comment only.
CONSTRAINTS:
  - CI mirrors local gates EXACTLY: `type-check lint build test` (the `test` task is wired by P1 in turbo.json — include it).
  - `pnpm install --frozen-lockfile` always. Least-privilege permissions. Concurrency cancel-in-progress.
  - Pin action majors (checkout@v6, setup-node@v6, pnpm/action-setup@v6, dependency-review-action@v4).
  - timeout-minutes on the job. English comments explaining the WHY. Zero suppression / no continue-on-error on gates.
  - No secret in this file. `turbo run` for all tasks (no bare next/tsc/eslint).
VERIFICATION:
  - YAML validity: `actionlint .github/workflows/ci.yml` (if installed) → 0 errors; otherwise a YAML lint.
  - Repo gates green locally: `pnpm turbo run type-check lint build test`.
  - Manual: this is validated end-to-end in 10.4 by opening a real PR; for now confirm the file parses and the
    command list matches `package.json`/`turbo.json` task names exactly (including the `test` task from P1).
  - Then have `bymax-quality:security-reviewer` review: permissions are least-privilege, dependency-review is
    PR-guarded, no secret/token is present, no `continue-on-error` weakens the gate.
COMPLETION PROTOCOL (docs/tasks/README.md → "Self-update protocol", in order):
  1. Set this task Status → ✅ Done; tick its acceptance checkboxes.
  2. Update its row in the Task index (status column).
  3. Bump the phase Progress counter (n/4) + Last updated in the file header.
  4. Update the P10 row in docs/plans/landing-page-plan.md (status/progress/date) + recompute Overall progress %.
  5. Append a Completion log line: `- 10.1 ✅ YYYY-MM-DD — <one-line summary>`.
  6. Commit ONLY if the user asked: `ci(landing): add PR gate workflow (P10.1)`.
```

---

### 10.2 — Dependabot + workflow hardening (`.github/dependabot.yml`)

**Status**: 📋 ToDo · **Priority**: P1 · **Size**: S · **Depends on**: 10.1 · **Agent**: `bymax-quality:architect` (config) → review by `bymax-quality:security-reviewer`

**Description**

Add `.github/dependabot.yml` to keep dependencies and pinned GitHub Actions current automatically: the **pnpm**
ecosystem (root, where `pnpm-lock.yaml` lives) **weekly**, with **minor + patch grouped** into a single PR to cut
noise, and the **github-actions** ecosystem weekly so the pinned action majors in `ci.yml` get security bumps.
**PRs only — never auto-merge** (a human reviews; the 10.1 gate runs on each Dependabot PR). Add a short
hardening-notes comment block (least-privilege reminder, pin discipline) so future workflow authors keep the standard.

**Acceptance criteria**

- [ ] `.github/dependabot.yml` exists with `version: 2`.
- [ ] `package-ecosystem: "npm"` (pnpm uses the npm ecosystem in Dependabot) at `directory: "/"`,
      `schedule.interval: "weekly"`, with a `groups:` entry bundling `update-types: ["minor","patch"]`.
- [ ] A second `package-ecosystem: "github-actions"` at `directory: "/"`, `schedule.interval: "weekly"`
      (keeps `ci.yml` action majors patched), ideally grouped minor/patch too.
- [ ] Sensible `open-pull-requests-limit` (e.g. 5) and a `commit-message` prefix (e.g. `chore(deps)`); **no
      `automerge`** anywhere (Bymax convention: Dependabot opens PRs, humans merge).
- [ ] A leading English comment block documents the **why** + 2–3 workflow-hardening reminders (least-privilege
      `permissions`, pin action majors, `--frozen-lockfile`, never commit a secret).
- [ ] **Universal gates**: file is valid YAML and accepted by GitHub (Insights → Dependency graph → Dependabot shows
      it as recognized once on the default branch); `turbo run type-check lint build` still green (file is inert to the build).

**Files to create / modify**

- ✚ `.github/dependabot.yml`

**Agent prompt (EN)**

```
ROLE: senior CI/CD + DevOps engineer on the Bymax Bio landing.
PROJECT: Bymax Bio landing (pnpm workspaces + Turborepo monorepo; landing at apps/landing).
         STACK: Next 16 · pnpm 10 · Turborepo · Vercel.
CURRENT PHASE: 10 (CI & Deploy) — Task 10.2 of 4 (MIDDLE).
PRECONDITIONS:
  - 10.1 done: `.github/workflows/ci.yml` exists and pins action majors (checkout/setup-node/pnpm/dependency-review).
  - `pnpm-lock.yaml` is at the repo root (single lockfile for the workspace).
REQUIRED READING (only these):
  - Obsidian: 03 - Resources/GitHub-Actions/Bymax-Conventions.md → the sentence on dependabot
    ("`dependabot.yml` (npm + github-actions, weekly, PRs only — nunca auto-merge)") + "Princípios".
  - docs/tasks/README.md → "Self-update protocol".
TASK: Create `.github/dependabot.yml` — weekly pnpm (npm ecosystem) + github-actions updates, minor/patch grouped,
      PRs only (no auto-merge), with a hardening-notes comment block.
DELIVERABLES (exact path + skeleton; English comments):
  1. .github/dependabot.yml — Skeleton:

       # Dependabot — keeps the pnpm dependency tree and pinned GitHub Actions current.
       # PRs ONLY — never auto-merge (Bymax convention): a human reviews; the CI gate (ci.yml) runs on each PR.
       # Workflow-hardening reminders for future authors:
       #   * permissions: contents: read at the top; widen per-job only.
       #   * pin action MAJORS (e.g. actions/checkout@v6); Dependabot bumps them here.
       #   * pnpm install --frozen-lockfile in CI; never commit a secret (env lives in Vercel/Actions secrets).
       version: 2
       updates:
         - package-ecosystem: "npm"            # pnpm is handled under the npm ecosystem
           directory: "/"                        # root pnpm-lock.yaml covers the workspace
           schedule: { interval: "weekly" }
           open-pull-requests-limit: 5
           commit-message: { prefix: "chore(deps)" }
           groups:
             minor-and-patch:
               update-types: ["minor", "patch"]   # one PR for the low-risk bumps
         - package-ecosystem: "github-actions"
           directory: "/"
           schedule: { interval: "weekly" }
           commit-message: { prefix: "chore(ci)" }
           groups:
             actions-minor-and-patch:
               update-types: ["minor", "patch"]

     If the team prefers major bumps isolated, leave majors ungrouped (default) so each gets its own reviewable PR.
CONSTRAINTS:
  - Weekly cadence; minor/patch grouped. NO auto-merge config. PRs only.
  - English comments; the WHY + hardening reminders present. Zero secrets.
VERIFICATION:
  - YAML validity (actionlint won't parse dependabot; use a YAML linter or GitHub's own validation after push).
  - After it lands on the default branch, GitHub Insights → "Dependency graph → Dependabot" lists the two ecosystems.
  - Build unaffected: `pnpm turbo run type-check lint build` green.
  - `bymax-quality:security-reviewer` review: confirms PRs-only (no automerge), and the hardening comment is accurate.
COMPLETION PROTOCOL (docs/tasks/README.md → "Self-update protocol", in order):
  1. Status → ✅ Done + tick checkboxes.  2. Task-index row.  3. Phase Progress (n/4) + Last updated.
  4. P10 row in docs/plans/landing-page-plan.md + Overall %.  5. Completion log: `- 10.2 ✅ YYYY-MM-DD — …`.
  6. Commit ONLY if asked: `ci(landing): add dependabot config (P10.2)`.
```

---

### 10.3 — Vercel monorepo config (`vercel.json` + Root Directory + env + domain)

**Status**: 📋 ToDo · **Priority**: P0 · **Size**: M · **Depends on**: P9 green · **Agent**: `bymax-quality:architect` (monorepo wiring) → review by `bymax-quality:security-reviewer` (secrets handling)

**Description**

Wire a Vercel project to this Turborepo monorepo so the landing builds and deploys correctly. Set the project's
**Root Directory to `apps/landing`** (dashboard setting) and add a minimal **`vercel.json`** with `framework: nextjs`
and the workspace-aware install/build commands that honor pnpm + Turbo. Configure **production environment variables**
(`RESEND_API_KEY`, `RESEND_FROM_EMAIL`, `RESEND_TO_EMAIL`, plus the SEO / site-URL var `NEXT_PUBLIC_SITE_URL`) **in the
Vercel dashboard only — never committed** and never baked into the build args. Attach the **custom production domain** and confirm HTTPS. This task
also confirms the assumed production domain (see "Assumption" below) before pointing DNS.

> ⚠️ **Assumption to confirm with the user before DNS/domain steps**: the production domain is **`bymax.bio`**
> (apex) with `www.bymax.bio` redirecting to it. **Do not** finalize the domain attachment until the user confirms
> the exact host. The `NEXT_PUBLIC_SITE_URL` / canonical (set in P8) must match whatever is confirmed.

**Acceptance criteria**

- [ ] A Vercel project is linked to this repo with **Root Directory = `apps/landing`** (Project → Settings → General).
- [ ] `vercel.json` exists (committed) with `"framework": "nextjs"` and workspace-aware commands honoring Turbo
      (install runs from the **repo root** with `--frozen-lockfile`; build runs the landing's build through Turbo).
- [ ] **No secret is in `vercel.json`** or anywhere in the repo. `RESEND_API_KEY`, `RESEND_FROM_EMAIL`,
      `RESEND_TO_EMAIL` and the SEO/site-URL var (`NEXT_PUBLIC_SITE_URL`) are set in Vercel → Settings → Environment
      Variables for the **Production** (and Preview, if needed) environment only.
- [ ] A production deployment succeeds from `main`; the build log shows pnpm `--frozen-lockfile` + Turbo running the build.
- [ ] The **custom production domain is attached** (pending user confirmation of the host), serves over **HTTPS** with
      a valid certificate, and `www` → apex (or chosen canonical) redirect is configured.
- [ ] **Universal gates** still pass locally (`turbo run type-check lint build test`); the **production URL renders** the
      full landing (manual browser check: hero, sections, legal links, locale routes resolve).

**Files to create / modify**

- ✚ `vercel.json`  *(repo root — Vercel reads it relative to the project Root Directory; keep it minimal and
  monorepo-correct, see prompt)*

**Agent prompt (EN)**

```
ROLE: senior CI/CD + DevOps engineer on the Bymax Bio landing.
PROJECT: Bymax Bio landing (pnpm workspaces + Turborepo monorepo; landing at apps/landing).
         STACK: Next 16 · pnpm 10 · Turborepo · Vercel.
CURRENT PHASE: 10 (CI & Deploy) — Task 10.3 of 4 (MIDDLE).
PRECONDITIONS:
  - P9 is green (this is the production wiring). The landing builds locally via
    `pnpm --filter @bymax/landing build` and `turbo run build`.
  - P8 set the canonical/site-URL — keep it consistent with the confirmed production host.
  - You have (or the user grants) access to the Vercel team/project and DNS for the domain.
REQUIRED READING (only these):
  - /Users/maximiliano/Documents/MyApps/bymax.one/vercel.json  (the `{"framework":"nextjs"}` precedent)
    + its package.json scripts (dev/build/start/lint/type-check names). NOTE bymax.one is a SINGLE-package
    repo at the root; WE are a Turborepo monorepo with the app at apps/landing — adapt the Root Directory + commands.
  - Obsidian: 03 - Resources/GitHub-Actions/Gotchas.md → "Secrets em build args vazam para o histórico…"
    (reinforces: secrets stay in Vercel env, never baked into the build).
  - docs/tasks/README.md → "Self-update protocol".
TASK: Link a Vercel project to this monorepo (Root Directory apps/landing), add a minimal monorepo-correct
      vercel.json, set production env vars in the dashboard (RESEND_API_KEY + SEO/site-URL), attach the custom
      domain over HTTPS. Confirm the production host with the user before DNS.
HOW TO SET UP THE VERCEL MONOREPO ROOT DIRECTORY (do this in the dashboard; it cannot live only in vercel.json):
  1. Vercel → Add New Project → import this Git repo.
  2. Project → Settings → General → "Root Directory" = `apps/landing`. Vercel auto-detects Next.js there.
     With a Root Directory set, Vercel runs the build FROM that subdir but still installs from the workspace root.
  3. Framework Preset: Next.js (or rely on vercel.json `framework: nextjs`).
  4. Install Command: ensure it is `pnpm install --frozen-lockfile` (Vercel detects pnpm from packageManager).
     Because the lockfile is at the repo root, Vercel installs the whole workspace — correct for a monorepo.
  5. Build Command: run the landing build THROUGH Turbo so caching applies, e.g.
     `cd ../.. && pnpm turbo run build --filter=@bymax/landing`  (Turbo builds the app + its internal deps),
     OR the simpler `pnpm --filter @bymax/landing build` if Turbo orchestration isn't needed at deploy time.
     Output Directory: leave as Next.js default (`.next`) — do NOT hardcode a wrong path.
  6. (Optional) Turbo Remote Cache on Vercel: Vercel provides remote caching natively for Turborepo when the
     project is linked — no token needed for Vercel-hosted builds. For CI remote caching you'd set TURBO_TOKEN/
     TURBO_TEAM (out of scope here; see 10.1 note). Mention this as a comment, do not add secrets.
DELIVERABLES (exact path + skeleton):
  1. vercel.json (repo root) — minimal, monorepo-correct. Skeleton (adapt commands to what the dashboard needs;
     prefer configuring commands in the dashboard and keeping vercel.json minimal like bymax.one):

       {
         "$schema": "https://openapi.vercel.sh/vercel.json",
         "framework": "nextjs"
       }

     If commands must be pinned in-file (instead of the dashboard), use a monorepo-correct shape, e.g.:
       {
         "$schema": "https://openapi.vercel.sh/vercel.json",
         "framework": "nextjs",
         "installCommand": "pnpm install --frozen-lockfile",
         "buildCommand": "pnpm turbo run build --filter=@bymax/landing"
       }
     NEVER put env values here — env lives in the Vercel dashboard.
  2. Dashboard config (NOT a repo file — document what you set in the README in 10.4):
     - Root Directory = apps/landing.
     - Env (Production [+ Preview]): RESEND_API_KEY=<from secret store>, RESEND_FROM_EMAIL=<sender, fallback
       noreply@bymax.one>, RESEND_TO_EMAIL=<waitlist inbox, fallback support@bymax.one — confirm before launch>,
       NEXT_PUBLIC_SITE_URL=<confirmed prod URL>. Mark NEXT_PUBLIC_* as plaintext (they ship to client by design);
       keep RESEND_API_KEY / RESEND_FROM_EMAIL / RESEND_TO_EMAIL as server-only (no NEXT_PUBLIC_ prefix).
     - Domain: add the CONFIRMED production domain; set www→apex (or chosen) redirect; verify HTTPS cert issued.
CONSTRAINTS:
  - framework: nextjs. Root Directory apps/landing. Install honors the workspace (--frozen-lockfile from root).
  - Build via Turbo (turbo run build --filter). NO secret committed — env in Vercel only; not baked into build args.
  - Confirm the production domain (assumption: bymax.bio) with the user BEFORE DNS/attach. English comments only.
VERIFICATION:
  - `vercel.json` is valid JSON and minimal; repo grep for `RESEND` / API-key patterns finds NOTHING in the repo.
  - A production deploy from main succeeds; build log shows `--frozen-lockfile` + Turbo build.
  - The production domain loads over HTTPS and renders the full landing (hero + sections + /en, /es + legal links).
  - `bymax-quality:security-reviewer` MUST review: no secret in vercel.json/repo, RESEND_API_KEY is server-only and
    set only in Vercel env, NEXT_PUBLIC_* contains nothing sensitive, no secret baked into build args/output.
COMPLETION PROTOCOL (docs/tasks/README.md → "Self-update protocol", in order):
  1. Status → ✅ Done + tick checkboxes.  2. Task-index row.  3. Phase Progress (n/4) + Last updated.
  4. P10 row in docs/plans/landing-page-plan.md + Overall %.  5. Completion log: `- 10.3 ✅ YYYY-MM-DD — …`.
  6. Commit ONLY if asked: `ci(landing): add vercel monorepo config (P10.3)`.
```

---

### 10.4 — Deploy verification + README deploy flow

**Status**: 📋 ToDo · **Priority**: P0 · **Size**: M · **Depends on**: 10.1, 10.3 · **Agent**: `general-purpose` (verification + docs) → review by `bymax-quality:security-reviewer` (secrets/permissions sign-off)

**Description**

Prove the whole pipeline end-to-end and document it. Confirm that (a) every PR gets a **Vercel preview deploy** whose
URL is posted as a status/comment on the PR; (b) the **production** deploy is live on the confirmed domain over HTTPS;
(c) the **CI gate actually blocks** merge — a PR that fails lint / type-check / build / dependency-review cannot be
merged (this requires the CI check to be a **required status check** in branch protection); and (d) the **deploy flow
is documented in the root `README.md`** (which **already exists** from P0 — **extend** it with a "Deploy & CI"
section): how the gate works, how previews/prod deploy, where env vars live, and how to add a new env var.

**Acceptance criteria**

- [ ] Opening a PR triggers a **Vercel preview deploy**; its URL is visible on the PR (Vercel GitHub app comment or
      the deploy status check). Reviewers can click through to the preview.
- [ ] The **production deployment is live** on the confirmed domain (assumption `bymax.bio` — confirmed in 10.3) over
      **HTTPS**; visiting it renders the full landing.
- [ ] **CI blocks merge on failure**: a deliberately-broken test PR (e.g. a lint error or a type error) shows the CI
      workflow **red** and the PR **not mergeable**; the CI job is configured as a **required status check** on `main`
      (Settings → Branches → branch protection, or repo Rulesets). Document this requirement explicitly in the README.
- [ ] The **root `README.md`** (created in P0) is **extended** with a "Deploy & CI" section documenting: the gate
      (`turbo run type-check lint build test` + dependency-review on PRs), preview-vs-production deploys (Vercel, Root
      Dir `apps/landing`), the env-var locations (Vercel dashboard, **never committed**) and how to add one, the
      confirmed production domain, and the branch-protection requirement that makes CI a hard gate. (Do **not** recreate
      the README — append the section; preserve P0's existing content.)
- [ ] **No secret appears** anywhere in the repo (final grep) — env is Vercel-only.
- [ ] **Universal gates** pass (`turbo run type-check lint build test`); a concrete end-to-end manual check is recorded:
      one PR shows {preview URL posted + CI green → mergeable}, and one broken PR shows {CI red → blocked}.

**Files to create / modify**

- ✎ `README.md`  *(repo root — already created in P0; **extend** it with the "Deploy & CI" section, preserving existing content)*

**Agent prompt (EN)**

```
ROLE: senior CI/CD + DevOps engineer on the Bymax Bio landing.
PROJECT: Bymax Bio landing (pnpm workspaces + Turborepo monorepo; landing at apps/landing).
         STACK: Next 16 · pnpm 10 · Turborepo · Vercel.
CURRENT PHASE: 10 (CI & Deploy) — Task 10.4 of 4 (LAST).
PRECONDITIONS:
  - 10.1 done (ci.yml gate exists). 10.3 done (Vercel project, Root Dir apps/landing, env set, domain attached, HTTPS).
  - P9 green. The production host is confirmed with the user (assumed bymax.bio).
REQUIRED READING (only these):
  - docs/plans/landing-page-plan.md → "P10 — ci-and-deploy" Definition of Done (the three deploy/CI guarantees).
  - README.md (repo root, created in P0) — read it first so you EXTEND it (append the "Deploy & CI" section),
    rather than recreating it; preserve P0's existing content.
  - .github/workflows/ci.yml (the gate authored in 10.1) — to describe it accurately in the README.
  - /Users/maximiliano/Documents/MyApps/bymax-fitness-ai/.github/workflows/deploy-droplet.yml — for the Bymax
    README documentation STYLE (concise, "Requires:" lists). Do NOT copy its deploy model.
  - docs/tasks/README.md → "Self-update protocol".
TASK: Verify the pipeline end-to-end (preview per PR, prod live on domain, CI blocks on failure) and document the
      deploy flow in a new root README.md.
DELIVERABLES:
  1. Verify preview deploys: open a throwaway PR (or use an existing one); confirm the Vercel GitHub app posts the
     preview URL (comment or "Visit Preview" status). Capture the URL in the verification note.
  2. Verify production: confirm the prod domain loads over HTTPS and renders the landing (hero + sections + /en,/es
     + legal links). Note the live URL.
  3. Verify the gate BLOCKS: push a branch with a deliberate lint OR type error, open a PR, confirm CI goes RED and
     the PR is not mergeable. Then ensure the CI job is a REQUIRED status check on main (branch protection / ruleset)
     so the block is enforced, not advisory. Revert the broken branch.
  4. README.md (repo root) — it ALREADY EXISTS (created in P0); EXTEND it with a "Deploy & CI" section (preserve the
     existing P0 content — append, do not recreate). Section skeleton (English, concise — fill real values):

       ## Develop
       - `pnpm install` then `pnpm turbo run dev --filter=@bymax/landing`
       - Gates (run before pushing): `pnpm turbo run type-check lint build test`

       ## CI (PR gate)
       `.github/workflows/ci.yml` runs on every PR and mirrors the local gates exactly:
       `dependency-review` (PRs) → `turbo run type-check lint build test`. It is a **required status check** on `main`
       (Settings → Branches): a PR cannot merge while it is red. Dependabot (`.github/dependabot.yml`) opens weekly
       dependency/action-update PRs (reviewed by a human; the gate runs on them).

       ## Deploy (Vercel)
       - Hosted on **Vercel**; project **Root Directory = `apps/landing`**, framework `nextjs` (`vercel.json`).
       - **Every PR → a preview deploy** (URL posted on the PR by the Vercel GitHub app).
       - **Merge to `main` → production deploy** at **https://<confirmed-domain>** (HTTPS, auto-cert).

       ## Environment variables
       Set in **Vercel → Settings → Environment Variables** — **never committed**:
       | Var | Scope | Notes |
       |-----|-------|-------|
       | `RESEND_API_KEY` | Production (+Preview) | server-only secret (waitlist email); no `NEXT_PUBLIC_` prefix |
       | `RESEND_FROM_EMAIL` | Production (+Preview) | sender for waitlist email (fallback `noreply@bymax.one`); server-only |
       | `RESEND_TO_EMAIL` | Production (+Preview) | waitlist destination inbox (fallback `support@bymax.one` — confirm before launch); server-only |
       | `NEXT_PUBLIC_SITE_URL` | Production (+Preview) | canonical/site URL used by SEO (P8); public by design |
       To add one: add it in the Vercel dashboard for the right environment, then redeploy. Do not put secrets in
       `vercel.json` or any workflow file.

CONSTRAINTS:
  - The three roadmap guarantees must be OBSERVABLY true (preview posts, prod live on domain, CI blocks).
  - CI must be a REQUIRED status check (otherwise it's not a gate). Document that requirement.
  - No secret in the repo (final grep). English only. Concise, accurate README.
VERIFICATION:
  - `pnpm turbo run type-check lint build test` green.
  - Evidence captured: one PR with {preview URL + green CI → mergeable}; one broken PR with {red CI → blocked}.
  - Prod domain renders over HTTPS.
  - `bymax-quality:security-reviewer` MUST sign off: no secret committed, ci.yml permissions least-privilege +
    dependency-review present, branch protection makes CI required.
COMPLETION PROTOCOL (docs/tasks/README.md → "Self-update protocol", in order):
  1. Status → ✅ Done + tick checkboxes.  2. Task-index row.  3. Phase Progress (4/4) + Last updated.
  4. Mark P10 ✅ in docs/plans/landing-page-plan.md (status/progress/date) + recompute Overall % + Completion log
     line in the roadmap.  5. This file's Completion log: `- 10.4 ✅ YYYY-MM-DD — …`.
  6. Commit ONLY if asked: `ci(landing): document deploy flow + verify pipeline (P10.4)`.
```

---

## Completion log

> Append-only. One line per task completion: `- <N.x> ✅ YYYY-MM-DD — <one-line summary>`.

- _(none yet)_
