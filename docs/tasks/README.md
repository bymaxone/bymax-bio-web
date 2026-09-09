# Phase Tasks — Bymax Bio Landing

> **Standard** for the per-phase task files in this folder. Every `phase-NN-<slug>.md` here MUST follow
> this format. The pattern is the union of `~/.claude/templates/phase-tasks.template.md` (canonical task
> file) and the `@bymax-one/nest-*` lib convention (status legend + Specialist-Agents table + self-update
> protocol + token-economy reading rules).
>
> **Source roadmap**: [`docs/plans/landing-page-plan.md`](../plans/landing-page-plan.md)
> **Source "spec"**: [`docs/landing/`](../landing/) — `preview/` (pixel/effect source of truth),
> `DESIGN.md`, `BENCHMARK-E-BLUEPRINT.md`, `STACK.md`.

---

## How these files are used

**Store readiness (2026-09-09):** [Phase 11](phase-11-store-readiness.md) adds eight tasks for public
disclosures, support, URL validation and Cloudflare-safe release verification. It coordinates with
the mobile remediation plan (`bymax-bio-mobile/docs/tasks/phase-24-store-readiness.md`).
For this phase, approved current product facts supersede historical verbatim preview-copy requirements;
the current Cloudflare/OpenNext setup supersedes old Vercel deployment assumptions.

Each file is the **executable plan for one roadmap phase**. A downstream AI agent picks a task, reads only
that task's "Agent prompt (EN)" block + its REQUIRED READING, implements it, runs the verification gates, and
then applies the **Self-update protocol** below. Run one task at a time, in dependency order, within a phase;
finish a phase before starting the next (mirrors the roadmap dependency graph).

You can drive a task manually (copy the Agent-prompt block into an agent) or via `/bymax-workflow:task`.

---

## Status legend (use exactly these)

| Emoji | Meaning     |
| ----- | ----------- |
| 📋    | ToDo        |
| 🔄    | In Progress |
| 👀    | Review      |
| ✅    | Done        |
| ⛔    | Blocked     |
| 🟡    | Partial     |

Priority: `P0` (must, blocks the phase) · `P1` (should) · `P2` (nice-to-have).
Size: `S` (≤1h) · `M` (1–3h) · `L` (3–6h).

---

## File structure (every `phase-NN-*.md` has these sections, in order)

1. **Header** — `Status · Progress (n/total tasks) · Last updated`, link to the roadmap phase + the spec source(s).
2. **Context** — the state the repo must be in when the phase starts, and the deliverable when it ends.
3. **Rules-of-phase** — numbered, concrete, code-review-enforceable rules lifted from the roadmap.
4. **Reference docs** — the minimum set an executing agent must read (exact files + sections — token economy).
5. **Task index** — table: `ID | Task | Status | Priority | Size | Depends on`.
6. **Tasks** — one block per task (in execution order), each with:
   - meta line (`Status · Priority · Size · Depends on · Agent`)
   - **Description**
   - **Acceptance criteria** — observable checkboxes; the last one is always the universal gates.
   - **Files to create / modify** — exact paths, `✚` create / `✎` modify / `␡` delete.
   - **Agent prompt (EN)** — a fenced block, self-contained, with the canonical sections (below).
7. **Completion log** — append-only, one line per task completion.

### Canonical "Agent prompt (EN)" sections

```
ROLE: senior <frontend/devops/...> engineer on the Bymax Bio landing.
PROJECT: <one-line> + STACK line.
CURRENT PHASE: <N> (<title>) — Task <N.x> of <total> (FIRST/MIDDLE/LAST).
PRECONDITIONS: what must already be true / done.
REQUIRED READING: only the listed files + sections (do NOT load whole files).
TASK: 1–2 sentence objective.
DELIVERABLES: numbered, exact file paths + what & why; small illustrative skeletons only.
CONSTRAINTS: the global constraints (below) + any phase-specific ones.
VERIFICATION: exact commands + expected results + a concrete manual check.
COMPLETION PROTOCOL: the Self-update steps (below).
```

---

## Specialist Agents (assign one per task in its Agent-prompt header)

| Agent                               | Use for                                                                                                     |
| ----------------------------------- | ----------------------------------------------------------------------------------------------------------- |
| `bymax-quality:architect`           | Repo/monorepo scaffold, Turborepo pipeline, folder structure, component API design, tokens architecture     |
| `general-purpose`                   | Implementation of components/sections/pages, configs, i18n wiring, route handlers, SEO metadata, CI/deploy  |
| `bymax-quality:typescript-reviewer` | Type design (props, generics), async correctness, after any non-trivial TS authored                         |
| `bymax-quality:code-reviewer`       | Quality/maintainability review after a section or primitive is built (MUST run before a task is ✅)         |
| `bymax-quality:security-reviewer`   | Anything touching env/secrets (Resend waitlist), route handlers, robots/headers, supply-chain on `pnpm add` |
| `bymax-quality:tester`              | Tests for logic-bearing units (cn helper, count-up math, sticky-pin progress, email validation)             |

> Default executor is `general-purpose`; pair it with the matching reviewer in the task's Verification.

---

## Global constraints (apply to EVERY task — from the roadmap "Global conventions" + resolved Decisions)

- **Monorepo**: pnpm workspaces **+ Turborepo** (`turbo run …`), `apps/*` + `packages/*`. `pnpm@10.x`, Node 24 LTS.
- **Framework**: Next.js 16 App Router + React 19 + TS 5.9 `strict`. **SSG / Server Components by default**;
  `'use client'` only for interactive islands.
- **Styling**: Tailwind v4 `@theme` tokens in CSS — **mirror `DESIGN.md`/preview 1:1; never inline a hex**.
- **No animation library** — native CSS `@keyframes` + `IntersectionObserver` + `requestAnimationFrame` +
  `position: sticky` only. **No `motion`, no `lenis`, no GSAP.** Keep `clsx` + `tailwind-merge`; inline-SVG icons.
- **Components are landing-scoped** — co-located in `apps/landing/src/components` (`ui/` for primitives). No `packages/ui`.
- **i18n**: next-intl, locales `pt-BR` (default) · `en` · `es`, `localePrefix: 'as-needed'`, curated copy, key parity.
- **Naming**: `PascalCase.tsx` components (one major piece/file) · `camelCase.ts` others · folders lowercase/camelCase.
- **Small files**: components ideally < 200 lines, hard cap **500** — extract hooks/subcomponents past that.
- **Comments English only**; JSDoc on every export; comment the _why_.
- **Zero suppression**: no `eslint-disable*`, `@ts-ignore`, `@ts-expect-error`, `as any` — fix the root cause.
- **Accessibility**: WCAG AA; full `prefers-reduced-motion` parity; focus rings; aria on icon-only controls; alt text.
- **🎯 #1 acceptance criterion of the whole build: effect/pixel parity with `docs/landing/preview/`.**
- **Universal gates** (the last acceptance criterion of every task): `turbo run type-check` (0 errors),
  `turbo run lint` (0 errors / 0 new warnings on touched files), `pnpm --filter @bymax/landing build` (succeeds),
  tests for any logic-bearing unit touched. Plus a concrete manual/browser check.

---

## Self-update protocol (mandatory at the end of every task)

When a task's acceptance criteria are met and verification passes, update **in this order**:

1. Set the task's `Status` → ✅ Done in its block, and tick its acceptance-criteria checkboxes.
2. Update the task's row in the **Task index** table (status column).
3. Increment the phase **Progress** counter in the file header (`n/total tasks`) + `Last updated` date.
4. Update the phase row in the master roadmap dashboard `docs/plans/landing-page-plan.md` (status + progress + date),
   and recompute the roadmap **Overall progress** %.
5. Append a **Completion log** line at the bottom of this file: `- <N.x> ✅ YYYY-MM-DD — <one-line summary>`.
6. Commit (only if the user asked) with Conventional Commits: `<type>(landing): <subject> (P<N>.<x>)`.

If blocked: set `Status` → ⛔ Blocked and add a `#### Blocker` note describing what's needed.

---

## Token economy (rules for executing agents)

1. **Do NOT load an entire task file** — navigate to your task ID; use `Read` with `offset`/`limit`.
2. **Do NOT load `DESIGN.md` / the roadmap in full** — read only the sections your task's REQUIRED READING lists.
3. **The `docs/landing/preview/` files are the source of truth** for markup, CSS values, and JS behavior —
   read the specific section/selector you're porting, not the whole bundle, when you can scope it.
4. **Do NOT load the reference repos (`bymax.one`, `bymax-fitness-ai`) in full** — read only the specific files a
   task names (e.g. `bymax.one/eslint.config.mjs`).

---

## Phase files in this folder

| File                                                       | Phase | Tasks                                                                                  |
| ---------------------------------------------------------- | ----- | -------------------------------------------------------------------------------------- |
| `phase-00-monorepo-bootstrap.md`                           | P0    | workspace + Turbo + lint/format/tsconfig/.vscode/hooks                                 |
| `phase-01-landing-scaffold-and-tokens.md`                  | P1    | Next app + fonts + `@theme` tokens + keyframes + cn()                                  |
| `phase-02-design-system-primitives.md`                     | P2    | Button/Card/Pill/Section/Reveal/Counter/PhoneFrame/GlassHud/icons                      |
| `phase-03-sections-shell.md`                               | P3    | nav · hero · marquee · problem · footer                                                |
| `phase-04-sections-signature.md`                           | P4    | pharmacokinetic pin · register · heatmap · pdf                                         |
| `phase-05-sections-conversion.md`                          | P5    | carousel · privacy · compare · waitlist · pricing · faq · cta                          |
| `phase-06-legal-pages.md`                                  | P6    | privacy · terms · disclaimer + shared chrome                                           |
| `phase-07-i18n-pt-en-es.md`                                | P7    | next-intl routing + messages + switcher                                                |
| `phase-08-seo-and-ai-discoverability.md`                   | P8    | metadata · sitemap · robots+AI crawlers · llms.txt · JSON-LD                           |
| `phase-09-performance-a11y-qa.md`                          | P9    | perf · a11y · reduced-motion · responsive · fidelity QA                                |
| `phase-10-ci-and-deploy.md`                                | P10   | CI gate + Vercel deploy                                                                |
| [phase-11-store-readiness.md](phase-11-store-readiness.md) | P11   | 0/8 · release contract, copy, legal/support, URLs, Cloudflare, assets and verification |
