<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

# bymax-bio-web — Agent Specification

`bymax-bio-web` is the **marketing site for Bymax Bio**, a Next.js 16 app in a pnpm + Turborepo
monorepo, deployed to Cloudflare Workers through the OpenNext adapter on the Free plan. It is a
static, three-language landing page whose only dynamic behaviour is locale negotiation and two
client-side switches: which of three home screenshots to show for the visitor's time of day, and
the copyright year. Everything else is prerendered.

> **Prerequisite:** Read [CLAUDE.md](./CLAUDE.md) first for critical rules. This file extends it with architecture and patterns — load on demand, not every session.

---

## Code Review Rules

<!-- shared:begin -->
<!--
  CANONICAL COPY: bymaxone/.github → agents/code-review-rules.md
  Do not edit this block in a consuming repository. It is replaced wholesale by
  the `agents-sync` reusable workflow, so a local edit is reverted on the next
  run. Change it here, cut a release, and every repository is offered the update.

  Repository-specific rules go OUTSIDE this block, below the closing marker.
  Editing notes: AGENTS.md in bymaxone/.github.
-->

These rules hold in every Bymax repository. What is specific to this one is written after this
block, and the two are read together.

The pipeline already enforces formatting, linting, dependency policy, coverage and — where the
repository has one — the mutation gate. Do not spend a review on a **violation** of one of those: it
is a red check, not a comment. What follows is what CI cannot see.

A violation of a rule in this block is reported at **P1** at minimum. Codex surfaces only P0 and P1
on a pull request, so a rule whose violations land at P2 is a rule nobody sees.

**When a rule moves from here into a check, it leaves here.** A red check is proportionate to a
correctness failure that is invisible without it, and disproportionate to style enforced at an
inconvenient moment. Never carry both: a rule stated here _and_ enforced by CI spends a reviewer's
attention on what a gate already reports.

**A change to the enforcing configuration is the opposite case, and it is in scope.** Every gate runs
the configuration from the branch under review — that branch's lint config, its coverage thresholds,
its mutation thresholds. So a pull request that deletes a rule, lowers a threshold or widens an
ignore glob turns the check **green**, because a gate reports on the rules it was handed. For those
diffs the review is the only independent check there is, and a weakened gate needs the same
justification a suppression does.

### A finding names what it read

Every factual claim in a review — about a library's API, about this repository's history, about what
a file contains — has to come from something read in the tree under review, and the finding should
say which. A claim assembled from recollection is likely to describe a previous version of whatever
it is about.

**Safe path**, by the kind of claim:

| Claim about                             | Read this                                                                      |
| --------------------------------------- | ------------------------------------------------------------------------------ |
| A library's API **shape**               | `node_modules/<pkg>/dist/**/*.d.ts` in this tree                               |
| A library's **runtime behaviour**       | that version's changelog entry, its documentation, or a test that exercises it |
| A commit's author or committer identity | out of scope: it is not text a change introduces                               |
| What a file contains                    | the file at the revision under review, not an earlier one                      |

The first two rows are separate on purpose: a `.d.ts` settles what a signature accepts and nothing
about what the implementation does with it, so a behavioural claim resting on one is unfounded.

Weight the checking by what acting on the finding would cost. A comment that asks for a reworded
sentence is cheap to be wrong about; one that asks for history to be rewritten, a merge reverted, or
a release pulled is not — verify that class before raising it, and raise it at the severity the
evidence supports rather than the severity the consequence would deserve if true.

### A bug reproduces, and a finding is this change's

Unless a rule here says to report without one, raise a bug only with its trigger: the input or
repository state, the command, the wrong result. Letting through what should be refused is P1 at
least, as is a crash an untrusted caller can trigger; a refusal, or a crash no untrusted caller can
reach, on input the project does not claim to support is not. Behaviour already present at the merge
base belongs to another change. On new commits, review what changed since the last reviewed commit.
A thread is settled only when the reply cites evidence that disproves the finding (a command, a
test, a file:line) or the code it names changed; a resolved thread or a bare reason is not evidence,
so re-check the current code and raise the finding again only if its trigger still reproduces. One
comment per root cause, its siblings named in it.

### A dependency upgrade migrates every call site, not only the ones that fail to compile

When an upgrade tightens a contract, the compiler catches only the call sites whose **shape**
changed. A field that stays optional in the published type while becoming mandatory in behaviour
compiles, passes the unit suite, and fails in production.

A `@bymax-one/*` version number carries **no compatibility information** while the libraries are
pre-stable: breaking changes ship in minor and patch releases by explicit policy, so `^` and `~`
protect against nothing. The migration note under **Apply to a derived backend** in the library's own
changelog is the compatibility contract.

**Safe path:** read **every** changelog entry from the version being replaced up to the proposed
one, not only the proposed one's, and check every call site they name — not only the ones the
compiler rejected. Upgrades routinely skip releases, and the entry that matters is often not the
last one: adopting `@bymax-one/nest-cache` 1.1.0 → 1.2.1 skipped 1.2.0, whose entry holds a security
fix. Diff the `.d.ts` of the **previously adopted** version against the **proposed** one — `npm
pack` both, and name the two versions. Reaching for "the installed declarations" is the trap: in a
checkout of the branch under review the installed tree is already the new version, so that diff
compares a release with itself and shows nothing.

### Settled decisions are not review findings

Both are settled deliberately, and reopening either costs a round trip and changes nothing:

- **Do not propose a major version bump** for a breaking change in a `@bymax-one/*` library, and do
  not assert that this ecosystem follows strict SemVer. Until an API is declared stable, breaking
  changes ship in minor and patch releases; the migration note carries the compatibility information
  the number does not. If a document claims strict SemVer, the finding is that the claim is wrong —
  not that the version should be raised.
- **Do not propose pinning `bymaxone/.github` reusable workflows to a commit SHA.** They are
  referenced by the `@v1` alias on purpose: a fix has to land once and reach every repository, the
  tag is immutable and the alias moves only on a release, and pinning was measured to cost ~58
  dependency pull requests to propagate one change. Third-party actions are the opposite case and
  **are** pinned by SHA. The one exception among the `bymaxone/.github` reusables is `agents-sync.yml`:
  it is handed the sync App's private key, so a caller pins it to a release commit; do not propose
  moving it back to `@v1`.

**Safe path:** if you believe a settled decision is now wrong, say so as a question in the pull
request rather than as a finding.

### Suppressions are refusals, not exceptions

`@ts-ignore`, `@ts-expect-error`, `@ts-nocheck`, `eslint-disable` in any form,
`as unknown as` laundering a real type error, `istanbul ignore`, and in Rust `#[allow(...)]` over a
lint gate or `unsafe` without a `// SAFETY:` comment are blocking findings.

Anything a configured gate already reports belongs to the gate, not to a review: where a repository
lints `no-explicit-any` as an error — most do — an `as any` is a red check, and raising it here only
duplicates it. Check the repository's lint configuration before reporting a suppression rather than
assuming the list is exhaustive in either direction.

A failing gate means the code is wrong, the type is wrong, or the rule is wrong. **Safe path:** fix
whichever it is. Changing a rule's configuration with a stated reason is legitimate; scattering
per-call-site silencers is not.

### A key built from more than one field keeps its boundaries

A key or digest derived from **two or more variable fields** must not let a field's content move the
boundary between them. `${tenantId}:${recipient}` makes `('a:b','c')` and `('a','b:c')` one key,
which no digest strength repairs, and one tenant's lookup then resolves another's record. Rejecting
empty fields does not fix it, and neither does a caller that validates its input — the property has
to hold in the construction. A fixed prefix beside a single field is not this shape.

**Safe path:** encode each field so it cannot contain the delimiter, or hash each to a fixed width.
Any other composition needs an argument that every boundary is recoverable, and one bounded field
does not rescue two free ones beside it. Then assert it in a test: where the property holds only
because of the values in play, the next one added takes it away and nothing says so.

### Comments state constraints, never history

A comment must read as true for whoever opens the file next. Flag any comment that narrates what a
previous version did, names a phase, task, ticket or review round, or explains a change rather than
the code. **Safe path:** state the constraint that still holds, and let `git log` carry the history.

Evidence for a constraint is not history, and how the evidence was obtained does not decide which it
is. The test is whether the fact still binds the next reader. A measurement that predicts what they
will hit on the other path — what the alternative did, what it costs in numbers — belongs beside the
constraint it supports, however it was obtained. What ages is the part that cannot recur for them:
what a previous version of this code did, a version number, a registry state, a review round, a
failure that has since been fixed. Flag those; keep the measurement.

A test's title states only what its assertions establish; a title that names a behaviour no assertion checks is a finding.

### Size and layering

Functions over **50 lines** and nesting deeper than four levels are findings **for what a change
introduces** — a new function, or a change that pushes an existing one past the limit — in the
repository's own source and test directories. A test-suite grouping construct (`describe`, `context`,
`mod tests`, a table of cases) is not a function; the unit under the limit is the body of a single
`it`/`test`/`#[test]`. On the same terms, every non-trivial source file a change introduces opens
with a header stating its purpose and its layer, and every exported symbol a change introduces
carries a doc comment.

**The 800-line file limit applies to what a change introduces, not to what it inherits.** A
repository that already carries a file past the line — a generator, a long end-to-end suite — would
otherwise produce a finding on every pull request touching three lines of it, which the author
cannot act on and did not cause. Raise it for a **new** file over the limit, or when a change pushes
a file past it or materially grows one already over.

Markdown, generated output and lockfiles are **out of scope**: none has layers, and reporting their
length fires on every dependency bump and release note.

**Safe path:** extract by responsibility rather than by line count — the limit is a symptom, and one
file doing two jobs is the defect.

### Language and attribution

Everything published is English — source, comments, tests, commit messages, pull request titles and
bodies, `README.md`, `CHANGELOG.md` and everything under `.github/`.

Each repository states its language policy for `docs/` below this block. Report a language finding in
`docs/` only against what the repository states; where it states nothing, `docs/` is English like
everything else. A `docs/` language other than English is a repository-owner decision recorded in the
narrowings, not a convention a contributor may introduce.

No commit, pull request, comment or code may attribute authorship to an AI assistant or coding tool,
in any form. **Only text the change introduces is in scope** — a trailer, a "generated with" line, a
signature in a comment or a description.

A commit's author and committer fields are not that: they come from the contributor's git
configuration rather than from the diff, and a review reading the diff cannot see them. Never report
an identity field, and never present a command's reconstructed output as evidence for one. Measured:
twenty-six such findings, every SHA resolving nowhere and every `git log` line unrun, each asking to
rewrite published history.

<!-- shared:end -->

## Where this repository narrows a shared rule

<!--
  BYTE BUDGET. Codex reads this file per directory, root to changed file, and stops at
  `project_doc_max_bytes` — 32768 by default — counting every AGENTS.md on the path together.
  Past that it truncates silently. The shared block above is centrally managed and grows when
  the org adds a rule, so check `wc -c apps/landing/AGENTS.md` before adding a section, and
  prefer `docs/` for anything a reviewer does not need in the diff.
-->

Only the rules a reviewer of **this** repository gets wrong. Each one has cost something real here.

### A screenshot is keyed by locale, and the home screen by time of day too

`public/assets/screens/<locale>/` holds every app screenshot three times, once per language, and
`screen-home-{morning,afternoon,evening}.png` three more times each. `screenAsset()` in
`src/lib/screens.ts` is the only path builder for those; a literal `/assets/screen-*.png` in a
component is a regression to the single-language site. Two more trees are captured and named
differently and have their own builder in the same module, `onboardingAsset()` for
`public/assets/onboarding/<locale>/` and `guideScreenAsset()` for `public/assets/guides/<locale>/`
(keyed by screen id). A component never
builds any of these paths itself. The home variant is picked in the browser by `useDaypart()`
with the same thresholds as the mobile app's greeting (noon and six), through `useSyncExternalStore`
so the server renders `morning` and hydration swaps without a mismatch. Do not "simplify" it into
`new Date()` in a Server Component: the pages are prerendered, so that is the build's clock.

### The phone frame is measured, not styled

`PhoneChrome` draws an iPhone 17 in CSS from percentages measured off the simulator. Two facts are
load-bearing and read as mistakes: the screen is exactly 402:874 so a simulator capture fills it
with nothing cropped, and every inset is written twice (`RIM_X`/`RIM_Y`, `SCREEN_INSET_X`/`_Y`)
because a CSS percentage offset resolves against the containing block's **width** for `left`/`right`
and its **height** for `top`/`bottom`. One shared value drew a bezel twice as thick top and bottom
as at the sides. Corner radii are nested (body, chrome, screen) for the same reason.

### Three catalogs move together

`messages/pt-BR.json`, `en.json` and `es.json` are parity-checked by `check:i18n`. A unit inside a
number (`days`, `%`) is catalog text, never a literal in a component — `metricStreakUnit` exists
because `" dias"` shipped in English. The dev server caches the catalog; after editing a message
file, restart it before believing the preview.

### A route segment is English, and an old address keeps answering

Every route segment is an English word, identical in all three locales: `/privacy`, `/en/privacy`,
`/es/privacy`, as `/guides` already was. Only the locale prefix changes between languages. A
renamed route keeps every address it was published at: add its old segment to
`RETIRED_LEGAL_SLUGS` (or the next table like it) in `src/lib/redirects.ts`. App store listings,
the mobile app and search engines hold those URLs long after the rename. Before choosing a
redirect for an old address, check whether production ever sent a 308 **to** it: browsers keep a
308 indefinitely, so redirecting it back loops, and that address must serve the page instead.

### The download path ends at the store badges, and nowhere else

Every download call to action points at `#download`, the badge block in the footer. The badges
link to the listings in `src/lib/appStores.ts`, which the `/app` short link (middleware) also
reads; a badge without an `href` renders inert (`role="img"`, not a dead link). Never reintroduce
a button pointing at `#`, and never put badges inside the pricing card:
a price stays a price. Pricing copy says the app is free **during the launch period**; it does not
promise "forever", because a reinstall after plans launch is not free.

### The Worker stays on the Free plan, and the adapter has three traps

No R2, KV or Durable Objects: `open-next.config.ts` uses the static-assets incremental cache with
`enableCacheInterception`. `pnpm preview` / `opennextjs-cloudflare deploy|upload` populate that
cache; a bare `wrangler dev` or `wrangler deploy` ships without it and every page logs a
`StaticAssetsIncrementalCache` error. `experimental.optimizeCss` must stay off (Turbopack emits no
`.next/static/css`, the adapter tries to copy it — opennextjs-cloudflare#1372). The middleware is
Edge (`src/middleware.ts`); the Node `proxy.ts` form is experimental in the adapter. `workers_dev`
is off and `preview_urls` is set to `true` explicitly, because the latter defaults to the former.

### Security overrides are exact pins

`pnpm-workspace.yaml` overrides advisories with exact versions, not carets: a caret pulled releases
younger than the seven-day install policy and failed the gate. Bump the pin, do not loosen it.

### One unknown ESLint rule key silences every hook

The root flat config rejects the whole file on an unknown rule name, which made lint-staged pass
nothing and block every commit. When a plugin renames a rule, the fix is the key, never a
`--no-verify`.

---

## Table of Contents

- [Code Review Rules](#code-review-rules) — shared across every Bymax repository
- [Where this repository narrows a shared rule](#where-this-repository-narrows-a-shared-rule)

1. [Project Overview](#1-project-overview)
2. [Architecture](#2-architecture)
3. [Patterns](#3-patterns)
4. [Deploy](#4-deploy)
5. [Testing and Gates](#5-testing-and-gates)
6. [Common Pitfalls](#6-common-pitfalls)
7. [Pre-Task Checklist](#7-pre-task-checklist)
8. [Guidelines Reference](#8-guidelines-reference)

---

## 1. Project Overview

- **What:** the public site for the Bymax Bio mobile app — hero, feature sections, app tour
  carousel, pharmacokinetic explainer, privacy and onboarding gallery, pricing, FAQ, legal pages.
- **Languages:** `pt-BR` (default), `en`, `es`, routed as `/[locale]` by next-intl with a
  cookie-free negotiation in the Edge middleware.
- **Fidelity contract:** every claim and every screenshot mirrors the mobile app at
  `../bymax-bio-mobile` (same organisation). When the app changes a screen, the site recaptures it;
  when the catalog grows, the FAQ list grows with it.
- **Stack:** Next.js 16 (App Router, Turbopack), React 19, TypeScript strict, Tailwind v4,
  next-intl, Vitest. Native CSS only — no animation libraries.

## 2. Architecture

```
apps/landing/
  src/app/[locale]/        routes (page, legal pages, dev kitchen-sink)
  src/components/sections/ one file per page section, Server Components unless `'use client'`
  src/components/ui/       portable primitives (PhoneChrome, PhoneFrame, StoreBadge, CopyrightLine…)
  src/components/legal/    legal-page shell
  src/lib/                 pure helpers with co-located tests (screens, redirects, seo, jsonLd…)
  src/i18n/                locales list (dependency-free, loaded by next.config) + request config
  messages/                the three catalogs
  public/assets/screens/   app screenshots, per locale (+ per daypart for home)
  public/assets/onboarding/ the seven onboarding steps, per locale
  wrangler.jsonc, open-next.config.ts   Cloudflare Workers adapter config
```

Sections are Server Components; a section reaches for `'use client'` only for real browser state
(carousel tabs, daypart, copyright year, sticky CTA visibility). Client islands stay small and
receive the locale as a prop rather than re-reading it.

## 3. Patterns

- **Copy lives in the catalogs**, keyed by section; components call `useTranslations('<section>')`.
  Rich text uses `t.rich` with `<small>` for unit suffixes.
- **Structure in code, copy in catalogs:** `carouselSlides.ts` and `ONBOARDING_STEPS` hold ids and
  file names; the parallel `slides` / `steps` arrays in the catalogs hold the words, paired by index.
- **Images — nothing on this page goes through `/_next/image`, and that is a measurement, not a
  style.** On Workers the optimizer is a Worker invocation plus a Cloudflare Images
  transformation whose response carries no `Cache-Control` unless the source asset's own header
  says `immutable` — which `public/_headers` deliberately withholds so an updated screenshot
  reaches a returning visitor. Measured against production: **371–856 ms of TTFB, re-paid on
  every visit, to deliver 78 KB whose download takes ~6 ms.** The wait is the transform. So every
  image ships pre-sized and in its delivery format, served from the static-asset store:
  app screenshots through `components/ui/AppScreenshot` (`unoptimized`, and **no `sizes`** —
  `unoptimized` emits no srcSet for a hint to steer), and the brand marks as a `<picture>` of
  AVIF with WebP behind it for Safari before 16.4.
  **The criterion for a new image:** the transform pays only when the bytes it saves cost more
  than ~300–850 ms of uncached TTFB. Pre-size the asset and it never does — the 1.3 MB helix
  source became a 78 KB AVIF once, at author time, instead of on every request.
  **A new image extension needs a line in `public/_headers`**, or Workers Assets answers
  `max-age=0, must-revalidate` and hands back the whole saving.
  Two further traps, both measured rather than assumed: a `<source media>` that does not match is
  never requested, but `loading="lazy"` inside a `display:none` ancestor **is** still fetched —
  which is why the helix backdrop, hidden under 640px, gates its sources on width instead. And
  the preload that `priority` emits carries no `media`, so it fetches on every phone regardless.
- **Redirects:** the retired legal slugs' redirects and rewrites are generated in `src/lib/redirects.ts` from the locale list,
  imported relatively because `next.config.ts` cannot resolve path aliases.
- **Design language:** the device frame is reserved for the product "in hand" (hero, register,
  carousel); documentary galleries stay unframed with the frame's screen radius. Numbered markers
  only where order is information (the onboarding sequence).

## 4. Deploy

Cloudflare Workers via Workers Builds: root `apps/landing`, build `pnpm exec opennextjs-cloudflare build`,
deploy `opennextjs-cloudflare deploy` on `main` and `upload` on branches. `bymax.bio` is attached
by the `routes` entry with `custom_domain: true`; `www` is answered by a zone redirect rule. Free
plan ceilings that matter: 100k requests/day, 10 ms CPU, 5,000 image transformations/month.
Environment variables are set in the dashboard, never in `wrangler.jsonc`.

## 5. Testing and Gates

```bash
pnpm turbo run type-check lint build test check:i18n
```

Unit tests are co-located (`*.test.ts`), Vitest, AAA with a comment per `it` stating the scenario
and the rule it protects. `check:i18n` fails on any key missing from one of the three catalogs.
Husky runs lint-staged and commitlint (Conventional Commits, English). CI mirrors the command above
and is a required check on `main`.

## 6. Common Pitfalls

| Symptom                                                | Cause / fix                                                                                                                                                                                                                                   |
| ------------------------------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Preview shows old copy after editing `messages/*.json` | Dev server caches the catalog — restart it                                                                                                                                                                                                    |
| `StaticAssetsIncrementalCache: Failed to set`          | Ran bare `wrangler dev`; use `pnpm preview` or `populateCache local`                                                                                                                                                                          |
| `ENOENT .next/standalone/.../static/css`               | `experimental.optimizeCss` re-enabled                                                                                                                                                                                                         |
| Bezel thicker top/bottom than at the sides             | An inset collapsed to one percentage; see `PhoneChrome`                                                                                                                                                                                       |
| A phone shows the wrong language                       | A literal asset path bypassed `screenAsset()`                                                                                                                                                                                                 |
| Pre-commit lints nothing and blocks                    | An unknown rule key in the root ESLint config                                                                                                                                                                                                 |
| Next.js re-adds its block at the top of this file      | Expected; keep the block and commit it                                                                                                                                                                                                        |
| A replaced screenshot still looks old                  | Two caches. Delete `.next/cache/images` for the server; the browser needs a hard reload, since the optimizer URL is unchanged. Do not add `?v=` — Next 16 rejects a query string unless `images.localPatterns` whitelists that exact `search` |

## 7. Pre-Task Checklist

1. Read the section and catalog entry you are changing, in all three languages.
2. If the change touches a screenshot, capture from the simulator at 2× (804×1748), status bar
   11:11, per locale — and per daypart for home.
3. Run the gates. For copy, restart the dev server and read the preview.
4. Before any push: `/bymax-quality:code-review`, resolve every finding, then push. No AI
   attribution anywhere in the repo.

## 8. Guidelines Reference

- `README.md` — setup, deploy, environment variables.
- `docs/` — plans and task specs (Portuguese by organisation convention; everything else English).
- Obsidian vault `02 - Areas/Bymax/bymax-bio-web/` — learnings and decisions from past sessions.
