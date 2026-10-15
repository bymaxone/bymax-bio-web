# Phase 11 — Store Readiness and Public Disclosure Alignment

> **Status**: 📋 ToDo · **Progress**: 0/8 tasks · **Last updated**: 2026-09-09
> **Roadmap phase**: [P11 — Store readiness](../plans/landing-page-plan.md#p11--store-readiness)
> **Mobile counterpart**: `bymax-bio-mobile/docs/tasks/phase-24-store-readiness.md`
> **Audit**: `bymax-bio-mobile/docs/operations/store-readiness-2026-09-09.md`

## Context

The Next.js marketing site is already online at bymax.bio through Cloudflare Workers/OpenNext.
Its local catalogs include legal pages in PT/EN/ES. The home was inspected on 2026-09-09; the privacy
page subsequently returned Cloudflare 1015. The owner asked that the rate limit be respected.
Do not start this phase by crawling production.

This phase follows the existing task-file structure, but does not inherit stale Vercel or
preview-copy assumptions from P6/P10. It aligns the public site with a corrected, evidenced mobile
release and returns legal/support URL evidence. It does not own native app fixes or store submissions.
The entire new plan is English as explicitly requested by the owner, overriding the usual docs language.

## Rules-of-phase

1. Read `apps/landing/CLAUDE.md` and the applicable `AGENTS.md` before execution. Preserve Next Server
   Components, catalog-based i18n, current tokens, native CSS motion, measured frames and Cloudflare Free
   architecture. This work is a content/compliance correction, not a redesign.
2. Planning does not authorize production deployment, WAF changes or publication. A later implementation
   request authorizes ordinary local tasks; external mutations still follow current user authorization/tool rules.
   Do not execute Git commands in this coordinated work; prepare suggestions only.
3. Mobile owns product behavior and legal facts. Web owns public wording/rendering, support, URLs,
   metadata, website assets and Cloudflare evidence. Do not edit sibling mobile code.
4. **No production requests until task 11.8's coordinated window.** Use local Next/OpenNext previews for
   repeated checks. No crawler, repeated curl, production Lighthouse, IP rotation, challenge bypass or
   assumed Cloudflare allowance. Follow the 11.5 budget and stop immediately on 429/1015/challenge.
5. Never mark proposed mobile behavior as shipped. Missing contract facts block only dependent final
   copy or deployment; continue local route/support structure and other independent preparation.
6. Preserve `/privacy` and `/terms` used by installed mobile builds. Do not infer a 404 from differing
   language slugs. Do not globally weaken WAF to fix access to legal pages.
7. Do not add analytics, backend forms or a third-party medical service. Never use real health records
   in screenshots/support examples. No fabricated contact identities, approvals, reviews or legal guarantees.
8. The website keeps its 804×1748 screenshot geometry; mobile owns store-size exports. Download badges
   stay noninteractive until actual listing availability is confirmed, independently per platform.
9. Read only the selected task's files. Current evidence overrides stale historical task assumptions.
   Preserve old completion history; record new remediation separately.

## Reference docs

| Reference                                              | Read for                                                   |
| ------------------------------------------------------ | ---------------------------------------------------------- |
| `docs/tasks/README.md`                                 | Status legend, task format and completion protocol         |
| `apps/landing/CLAUDE.md`, `apps/landing/AGENTS.md`     | Current source/hosting constraints                         |
| `README.md`                                            | Installed commands and actual Cloudflare deployment        |
| `docs/landing/DESIGN.md`                               | Only affected existing visual components                   |
| Mobile `docs/operations/store-release-contract.md`     | Accepted product/legal/data facts; created by mobile 24.R1 |
| Mobile `docs/operations/store-readiness-2026-09-09.md` | Dated evidence and official policy links; not an approval  |

### Specialist Agents

| Responsibility                                 | Executor/reviewer                                |
| ---------------------------------------------- | ------------------------------------------------ |
| Local copy, routes, metadata and documentation | `general-purpose` executor                       |
| Architecture changes                           | `bymax-quality:architect` when available         |
| Logic-bearing tests                            | `bymax-quality:tester` when available            |
| Cloudflare/privacy changes                     | `bymax-quality:security-reviewer` when available |
| Final code review                              | `bymax-quality:code-reviewer` when available     |

These are role assignments following the existing template, not claims that those plugins were run.
Use available equivalent review with recorded evidence if a named capability is unavailable. Execute one task
at a time; do not create user-visible tasks or spawn a team merely because this table exists.

### Ownership and scheduling

Mobile 24.R1 → web 11.1 intake. Web 11.2 waits for health/pricing decisions; 11.3 waits for mobile 24.R8
legal facts. Local route scaffolding and Cloudflare read-only diagnosis can proceed while copy is pending.
Mobile 24.R10 supplies candidate captures to web 11.6. Web 11.7 local acceptance + 11.5 access plan →
11.8 authorized deployment/URL evidence → mobile 24.R12 final readiness.

**No circular gate:** web 11.8 needs the qualified candidate's factual/legal package, not mobile 24.R12
completion. Mobile final acceptance consumes web evidence. Later store approval/link activation is separate.

The receipt `docs/plans/store-readiness-handoff.md` records contract revision, accepted decisions,
data/consent/retention facts, legal dates, feature states, prices/reinstall limits, support contact,
screenshots and unresolved questions. Return deployment/version and legal URL evidence via
`docs/operations/store-evidence/deployment-and-urls.md`. File existence alone is not acceptance.

### Universal gates and self-update protocol

For application work on Node 24:

```bash
nvm use 24
pnpm turbo run type-check lint build test check:i18n
```

Use the installed package scripts; `pnpm --filter @bymax/landing preview` exercises the local
OpenNext runtime and may require authorized tooling access. Do not substitute bare Wrangler.
Format changed files with Prettier. Pure-helper coverage stays at the existing gate.
For documentation-only tasks, scoped formatting and link/factual checks suffice; do not claim app gates ran.

On completion, update the task block and index, header progress/date, P11 dashboard and overall roadmap
phase percentage; append the completion log. Do not retroactively mark P10 deployed just because its stale
notes were noticed. Tick criteria only with evidence. If blocked, add a `#### Blocker` containing the
missing dependency, owner and next step; independent local work continues. Use the existing status
legend 📋 ToDo / 🔄 In Progress / 👀 Review / ✅ Done / ⛔ Blocked / 🟡 Partial.

## Task index

| ID   | Task                                                                   | Status  | Priority | Size | Depends on                                                 |
| ---- | ---------------------------------------------------------------------- | ------- | -------- | ---- | ---------------------------------------------------------- |
| 11.1 | Receive and reconcile the mobile release contract                      | 📋 ToDo | P0       | M    | Mobile 24.R1 provisional contract                          |
| 11.2 | Align health, privacy and pricing claims across all locales            | 📋 ToDo | P0       | M    | 11.1; mobile D1/D2/D5 resolved for final copy              |
| 11.3 | Synchronize legal pages and provide a real support destination         | 📋 ToDo | P0       | M    | 11.1; mobile 24.R8 approved text package                   |
| 11.4 | Verify canonical URLs, legacy aliases and language negotiation locally | 📋 ToDo | P0       | M    | 11.3                                                       |
| 11.5 | Prepare a scoped Cloudflare rate-limit diagnosis and recovery plan     | 📋 ToDo | P0       | M    | 11.1; 11.4 for route inventory                             |
| 11.6 | Synchronize screenshots, SEO, social cards and launch-link states      | 📋 ToDo | P1       | M    | 11.2; 11.3; mobile 24.R10 capture handoff for final assets |
| 11.7 | Complete local quality and cross-project content acceptance            | 📋 ToDo | P0       | M    | 11.2–11.6 local deliverables; no production dependency     |
| 11.8 | Perform an authorized controlled deployment and return URL evidence    | 📋 ToDo | P0       | M    | 11.5 resolved access plan; 11.7; deployment authorization  |

## Tasks

### 11.1 — Receive and reconcile the mobile release contract

**Status**: 📋 ToDo · **Priority**: P0 · **Size**: M · **Depends on**: Mobile 24.R1 provisional contract · **Agent**: `general-purpose`

**Description**

The website is already deployed on Cloudflare Workers. Historical web phase files still mention Vercel and immutable old preview copy; current source and the accepted release facts must govern the remediation.

**Acceptance criteria**

- [ ] Handoff receipt distinguishes proposed, accepted, implemented and verified facts.
- [ ] Every known public claim has a catalog/component owner and mobile evidence reference.
- [ ] Missing decisions have owners and do not block unrelated local preparation.
- [ ] No production request or mobile source edit is performed.
- [ ] Required review performed and recorded; no unavailable reviewer falsely claimed.
- [ ] Documentation-only: format changed Markdown and check links/path existence; no full build is required solely for the receipt.

**Files to create / modify**

- ✚ docs/plans/store-readiness-handoff.md
- ✚ docs/operations/store-evidence/README.md
- ✎ docs/plans/landing-page-plan.md (remediation state only)
- ✎ docs/landing/legal/README.md (source-of-truth clarification)

**Required reading**

- apps/landing/CLAUDE.md; apps/landing/AGENTS.md
- README.md — Cloudflare deployment
- ../bymax-bio-mobile/docs/operations/store-release-contract.md (sibling path from web root)
- ../bymax-bio-mobile/docs/operations/store-readiness-2026-09-09.md

**Implementation steps**

1. Create a receipt identifying the mobile contract revision, candidate version when available, accepted/pending decisions, legal text/date per locale, feature availability, privacy behavior, retention/deletion facts, pricing/reinstall limits and support contact.

2. Map each audited web claim to its source catalog key, rendered surface, mobile evidence and disposition: keep, qualify, replace, remove or pending. Include hero, pharmacokinetic steps, privacy, comparison, pricing, FAQ, legal pages, image alt text, SEO, JSON-LD, llms.txt and social cards.

3. Flag missing facts back to the mobile owner with an exact question and affected task; do not invent the answer or edit mobile code. D1 calculator and D2 estimator decisions are product decisions; a marketing rewrite cannot make them compliant.

4. Record the existing public-home observation and the privacy-page Cloudflare 1015 as historical session evidence. Do not recheck production for this task. Inspect source and localhost instead.

5. Set a release-content revision and handoff format. Web owns URLs/layout/hosting; mobile owns behavior and canonical legal facts. Replace assumptions that the site is unbuilt, that Vercel hosts it, or that 804×1748 is a store screenshot specification.

**Agent prompt (EN)**

```text
ROLE: general-purpose; senior web engineer on Bymax Bio.
PROJECT: bymax-bio-web; Next.js marketing site at apps/landing.
STACK: TypeScript, next-intl, Tailwind, native CSS motion, Cloudflare Workers/OpenNext.
CURRENT PHASE: 11 (Store Readiness) — Task 11.1 of 8.
PRECONDITIONS: Mobile 24.R1 provisional contract. Work only in the web repository.
REQUIRED READING: apps/landing/CLAUDE.md and applicable AGENTS.md;
Rules-of-phase, ownership and Task 11.1 in docs/tasks/phase-11-store-readiness.md; then:
- apps/landing/CLAUDE.md; apps/landing/AGENTS.md
- README.md — Cloudflare deployment
- ../bymax-bio-mobile/docs/operations/store-release-contract.md (sibling path from web root)
- ../bymax-bio-mobile/docs/operations/store-readiness-2026-09-09.md
TASK: The website is already deployed on Cloudflare Workers. Historical web phase files still mention Vercel and immutable old preview copy; current source and the accepted release facts must govern the remediation.
DELIVERABLES:
1. Create a receipt identifying the mobile contract revision, candidate version when available, accepted/pending decisions, legal text/date per locale, feature availability, privacy behavior, retention/deletion facts, pricing/reinstall limits and support contact.
2. Map each audited web claim to its source catalog key, rendered surface, mobile evidence and disposition: keep, qualify, replace, remove or pending. Include hero, pharmacokinetic steps, privacy, comparison, pricing, FAQ, legal pages, image alt text, SEO, JSON-LD, llms.txt and social cards.
3. Flag missing facts back to the mobile owner with an exact question and affected task; do not invent the answer or edit mobile code. D1 calculator and D2 estimator decisions are product decisions; a marketing rewrite cannot make them compliant.
4. Record the existing public-home observation and the privacy-page Cloudflare 1015 as historical session evidence. Do not recheck production for this task. Inspect source and localhost instead.
5. Set a release-content revision and handoff format. Web owns URLs/layout/hosting; mobile owns behavior and canonical legal facts. Replace assumptions that the site is unbuilt, that Vercel hosts it, or that 804×1748 is a store screenshot specification.
FILES: Follow this task's exact file list. Establish existing ownership before
adding an extra path and explain it; do not modify mobile source.
CONSTRAINTS: preserve existing design and frame geometry; PT/EN/ES parity;
strict types, no suppressions, documented exports, scenario-commented tests.
No Git, fabricated policy facts or automatic publishing. No production probing
outside the controlled 11.8 window; stop on the first rate-limit response.
VERIFICATION: Documentation-only: format changed Markdown and check links/path existence; no full build is required solely for the receipt.
ACCEPTANCE:
- Handoff receipt distinguishes proposed, accepted, implemented and verified facts.
- Every known public claim has a catalog/component owner and mobile evidence reference.
- Missing decisions have owners and do not block unrelated local preparation.
- No production request or mobile source edit is performed.
COMPLETION PROTOCOL: update task block/index/header, P11 roadmap row and phase
percentage, then append a completion-log entry with evidence. Use Review/Blocked
for missing approvals/evidence; never mark an unperformed public check passed.
```

### 11.2 — Align health, privacy and pricing claims across all locales

**Status**: 📋 ToDo · **Priority**: P0 · **Size**: M · **Depends on**: 11.1; mobile D1/D2/D5 resolved for final copy · **Agent**: `general-purpose`

**Description**

The public home uses absolute privacy language and equates estimated curves with knowing when an effect declines. Pricing and early-adopter promises also need to match reinstall and entitlement behavior.

**Acceptance criteria**

- [ ] All three catalogs convey equivalent, evidence-supported health/privacy/pricing meaning.
- [ ] No surface contradicts pending or excluded mobile features.
- [ ] Limitations are visible beside relevant claims; not disclaimer-only remediation.
- [ ] No broad redesign or layout regression is introduced.
- [ ] Required review performed and recorded; no unavailable reviewer falsely claimed.
- [ ] Restart the local dev server after catalog edits; inspect all locales and narrow/wide layouts. Run the universal web gates and relevant semantic/structure tests.

**Files to create / modify**

- ✎ apps/landing/messages/pt-BR.json; en.json; es.json
- ✎ apps/landing/src/components/sections/PharmacokineticPin.tsx; Privacy.tsx; Pricing.tsx; Faq.tsx (only where structure needs change)
- ✎ apps/landing/src/components/sections/HeroCopy.tsx; Problem.tsx; Footer.tsx (only where needed)
- ✎ apps/landing/src/lib/catalogGuards.test.ts; apps/landing/src/i18n/messages.test.ts (meaningful invariants only)
- ✎ docs/plans/store-readiness-handoff.md

**Required reading**

- apps/landing/AGENTS.md — Three catalogs, download/pricing, screenshot fidelity
- docs/plans/store-readiness-handoff.md
- Mobile contract — approved/prohibited claims and actual consent model
- docs/landing/DESIGN.md — affected existing components only

**Implementation steps**

1. Replace absolute 'all data never leaves' and 'no servers' assertions with precise statements about health records stored on-device, user-initiated sharing and disclosed operational/optional telemetry, matching the corrected mobile behavior. Do not publish that health-derived analytics are absent before mobile evidence supports it.

2. Describe medication activity as an educational relative estimate with population assumptions. Remove claims of exact effect, ideal injection timing, guaranteed appetite prediction or lab-like measurement. Make limitations visible near the explanatory curve, not only buried in legal text.

3. Review the catalog marquee and FAQ lists against the approved mobile catalog. Do not independently certify any substance's safety or regulatory status; avoid promotion or sourcing guidance. Correct outdated feature counts and eliminate unsupported superiority/competitor claims.

4. Align current free-launch copy, future prices, purchases, cancellation and early-adopter/reinstall limitations with D5. Do not promise lifetime or account-based restoration where the app cannot guarantee it.

5. Edit PT/EN/ES together, preserving tone, typography and native CSS motion. Qualify sample percentages as illustrative where appropriate; do not manufacture clinical measurements. Record every changed claim in the handoff.

**Agent prompt (EN)**

```text
ROLE: general-purpose; senior web engineer on Bymax Bio.
PROJECT: bymax-bio-web; Next.js marketing site at apps/landing.
STACK: TypeScript, next-intl, Tailwind, native CSS motion, Cloudflare Workers/OpenNext.
CURRENT PHASE: 11 (Store Readiness) — Task 11.2 of 8.
PRECONDITIONS: 11.1; mobile D1/D2/D5 resolved for final copy. Work only in the web repository.
REQUIRED READING: apps/landing/CLAUDE.md and applicable AGENTS.md;
Rules-of-phase, ownership and Task 11.2 in docs/tasks/phase-11-store-readiness.md; then:
- apps/landing/AGENTS.md — Three catalogs, download/pricing, screenshot fidelity
- docs/plans/store-readiness-handoff.md
- Mobile contract — approved/prohibited claims and actual consent model
- docs/landing/DESIGN.md — affected existing components only
TASK: The public home uses absolute privacy language and equates estimated curves with knowing when an effect declines. Pricing and early-adopter promises also need to match reinstall and entitlement behavior.
DELIVERABLES:
1. Replace absolute 'all data never leaves' and 'no servers' assertions with precise statements about health records stored on-device, user-initiated sharing and disclosed operational/optional telemetry, matching the corrected mobile behavior. Do not publish that health-derived analytics are absent before mobile evidence supports it.
2. Describe medication activity as an educational relative estimate with population assumptions. Remove claims of exact effect, ideal injection timing, guaranteed appetite prediction or lab-like measurement. Make limitations visible near the explanatory curve, not only buried in legal text.
3. Review the catalog marquee and FAQ lists against the approved mobile catalog. Do not independently certify any substance's safety or regulatory status; avoid promotion or sourcing guidance. Correct outdated feature counts and eliminate unsupported superiority/competitor claims.
4. Align current free-launch copy, future prices, purchases, cancellation and early-adopter/reinstall limitations with D5. Do not promise lifetime or account-based restoration where the app cannot guarantee it.
5. Edit PT/EN/ES together, preserving tone, typography and native CSS motion. Qualify sample percentages as illustrative where appropriate; do not manufacture clinical measurements. Record every changed claim in the handoff.
FILES: Follow this task's exact file list. Establish existing ownership before
adding an extra path and explain it; do not modify mobile source.
CONSTRAINTS: preserve existing design and frame geometry; PT/EN/ES parity;
strict types, no suppressions, documented exports, scenario-commented tests.
No Git, fabricated policy facts or automatic publishing. No production probing
outside the controlled 11.8 window; stop on the first rate-limit response.
VERIFICATION: Restart the local dev server after catalog edits; inspect all locales and narrow/wide layouts. Run the universal web gates and relevant semantic/structure tests.
ACCEPTANCE:
- All three catalogs convey equivalent, evidence-supported health/privacy/pricing meaning.
- No surface contradicts pending or excluded mobile features.
- Limitations are visible beside relevant claims; not disclaimer-only remediation.
- No broad redesign or layout regression is introduced.
COMPLETION PROTOCOL: update task block/index/header, P11 roadmap row and phase
percentage, then append a completion-log entry with evidence. Use Review/Blocked
for missing approvals/evidence; never mark an unperformed public check passed.
```

### 11.3 — Synchronize legal pages and provide a real support destination

**Status**: 📋 ToDo · **Priority**: P0 · **Size**: M · **Depends on**: 11.1; mobile 24.R8 approved text package · **Agent**: `general-purpose`

**Description**

The legal catalogs identify pseudonymous data but still use anonymous/aggregate wording elsewhere. Store support must lead to actual contact information, not just a marketing homepage.

**Acceptance criteria**

- [ ] Public-page source and mobile legal package match in meaning, providers and dates.
- [ ] Support route has reachable contact and no unnecessary data collection.
- [ ] All legal/support routes render locally without login or collapsed-only content.
- [ ] Obsolete legal drafts identify the current source package and cannot be mistaken for approved copy.
- [ ] Required review performed and recorded; no unavailable reviewer falsely claimed.
- [ ] Inspect full pages in PT/EN/ES on localhost, keyboard navigation and mailto destinations. Run universal web gates; test routing/metadata changes meaningfully.

**Files to create / modify**

- ✎ apps/landing/messages/pt-BR.json; en.json; es.json
- ✎ apps/landing/src/app/[locale]/(legal)/privacy/page.tsx; terms/page.tsx; disclaimer/page.tsx (English slugs since 2026-10-15; the Portuguese ones keep answering, see src/lib/redirects.ts)
- ✎ apps/landing/src/components/legal/LegalNav.tsx; LegalFooter.tsx
- ✎ apps/landing/src/components/sections/Footer.tsx
- ✚ apps/landing/src/app/[locale]/(legal)/support/page.tsx
- ✎ apps/landing/src/lib/seo.ts; apps/landing/src/app/sitemap.ts (support route metadata)
- ✎ docs/landing/legal/privacy-policy.md; terms-of-use.md; medical-disclaimer.md; README.md

**Required reading**

- Mobile 24.R8 legal package and docs/operations/store-release-contract.md
- apps/landing/src/components/legal/LegalCard.tsx
- apps/landing/src/i18n/routing.ts
- apps/landing/AGENTS.md — static routes, catalogs, code documentation
- docs/tasks/phase-06-legal-pages.md (layout history only; not obsolete copy requirements)

**Implementation steps**

1. Apply the mobile-approved legal meaning in all three catalogs: collected/on-device data, SDK recipients, consent/defaults, identity, retention, deletion, sharing, reproductive data and contact. Preserve readable semantic structure and current design.

2. Use a consistent effective date and identify the actual controller supplied by the owner. Never invent a company registration number, address, retention period, contractual safeguard or medical-device approval. An unresolved legal fact remains explicitly pending.

3. Add a localized static /support page using existing legal chrome, with a working support@bymax.one mailto link if that contact is confirmed, product scope, where to find privacy controls, and a minimal support checklist. Tell users not to send doses, diagnoses, notes, receipts or identifiers unnecessarily. No support form, tracker or backend is required.

4. Link support from home/legal footers and make /support, /en/support and /es/support available through current locale routing. Keep app-used /privacy and /terms aliases; coordinate URL changes with mobile rather than silently replacing them.

5. Do not copy store-generated age ratings into product eligibility. Mirror accepted medical/cycle limitations, calculator availability and non-medical-device wording only if supported by the mobile release decision.

**Agent prompt (EN)**

```text
ROLE: general-purpose; senior web engineer on Bymax Bio.
PROJECT: bymax-bio-web; Next.js marketing site at apps/landing.
STACK: TypeScript, next-intl, Tailwind, native CSS motion, Cloudflare Workers/OpenNext.
CURRENT PHASE: 11 (Store Readiness) — Task 11.3 of 8.
PRECONDITIONS: 11.1; mobile 24.R8 approved text package. Work only in the web repository.
REQUIRED READING: apps/landing/CLAUDE.md and applicable AGENTS.md;
Rules-of-phase, ownership and Task 11.3 in docs/tasks/phase-11-store-readiness.md; then:
- Mobile 24.R8 legal package and docs/operations/store-release-contract.md
- apps/landing/src/components/legal/LegalCard.tsx
- apps/landing/src/i18n/routing.ts
- apps/landing/AGENTS.md — static routes, catalogs, code documentation
- docs/tasks/phase-06-legal-pages.md (layout history only; not obsolete copy requirements)
TASK: The legal catalogs identify pseudonymous data but still use anonymous/aggregate wording elsewhere. Store support must lead to actual contact information, not just a marketing homepage.
DELIVERABLES:
1. Apply the mobile-approved legal meaning in all three catalogs: collected/on-device data, SDK recipients, consent/defaults, identity, retention, deletion, sharing, reproductive data and contact. Preserve readable semantic structure and current design.
2. Use a consistent effective date and identify the actual controller supplied by the owner. Never invent a company registration number, address, retention period, contractual safeguard or medical-device approval. An unresolved legal fact remains explicitly pending.
3. Add a localized static /support page using existing legal chrome, with a working support@bymax.one mailto link if that contact is confirmed, product scope, where to find privacy controls, and a minimal support checklist. Tell users not to send doses, diagnoses, notes, receipts or identifiers unnecessarily. No support form, tracker or backend is required.
4. Link support from home/legal footers and make /support, /en/support and /es/support available through current locale routing. Keep app-used /privacy and /terms aliases; coordinate URL changes with mobile rather than silently replacing them.
5. Do not copy store-generated age ratings into product eligibility. Mirror accepted medical/cycle limitations, calculator availability and non-medical-device wording only if supported by the mobile release decision.
FILES: Follow this task's exact file list. Establish existing ownership before
adding an extra path and explain it; do not modify mobile source.
CONSTRAINTS: preserve existing design and frame geometry; PT/EN/ES parity;
strict types, no suppressions, documented exports, scenario-commented tests.
No Git, fabricated policy facts or automatic publishing. No production probing
outside the controlled 11.8 window; stop on the first rate-limit response.
VERIFICATION: Inspect full pages in PT/EN/ES on localhost, keyboard navigation and mailto destinations. Run universal web gates; test routing/metadata changes meaningfully.
ACCEPTANCE:
- Public-page source and mobile legal package match in meaning, providers and dates.
- Support route has reachable contact and no unnecessary data collection.
- All legal/support routes render locally without login or collapsed-only content.
- Obsolete legal drafts identify the current source package and cannot be mistaken for approved copy.
COMPLETION PROTOCOL: update task block/index/header, P11 roadmap row and phase
percentage, then append a completion-log entry with evidence. Use Review/Blocked
for missing approvals/evidence; never mark an unperformed public check passed.
```

### 11.4 — Verify canonical URLs, legacy aliases and language negotiation locally

**Status**: 📋 ToDo · **Priority**: P0 · **Size**: M · **Depends on**: 11.3 · **Agent**: `general-purpose`

**Description**

The mobile app links to /privacy and /terms while web routes use Portuguese slugs. Existing alias/middleware code is intentional; different paths are not proof of a broken link.

**Acceptance criteria**

- [ ] App-used aliases reach the expected localized legal pages in local runtime tests.
- [ ] Language-negotiated redirects and cache behavior are tested.
- [ ] Canonical/support/legal URLs are documented and handed to mobile 24.R11.
- [ ] No public-site requests are needed to finish local routing work.
- [ ] Required review performed and recorded; no unavailable reviewer falsely claimed.
- [ ] Run redirects/acceptLanguage/SEO tests, universal gates and local OpenNext preview verification. Keep middleware runtime compatible with the adapter.

**Files to create / modify**

- ✎ apps/landing/src/lib/redirects.ts; redirects.test.ts
- ✎ apps/landing/src/lib/acceptLanguage.ts; acceptLanguage.test.ts (only if a defect is found)
- ✎ apps/landing/src/middleware.ts; apps/landing/next.config.ts
- ✎ apps/landing/src/i18n/routing.ts; locales.ts
- ✎ apps/landing/src/app/sitemap.ts; apps/landing/src/lib/seo.ts; seo.test.ts
- ✚ docs/operations/store-evidence/legal-url-matrix.md

**Required reading**

- apps/landing/AGENTS.md — Worker/Edge constraints
- apps/landing/src/lib/redirects.ts comments and tests
- apps/landing/src/middleware.ts
- docs/plans/store-readiness-handoff.md — mobile URLs

**Implementation steps**

1. Create a local URL matrix: /privacy, /terms, /disclaimer; /privacidade, /termos, /aviso-medico, /support; EN/ES canonical routes and their existing aliases. Record Accept-Language input, expected redirect status, final locale/path, canonical and result.

2. Exercise missing, unsupported and weighted Accept-Language values using the existing parser; ensure default-locale behavior is stable. Do not make a request-header-dependent redirect permanently cache a language choice.

3. Verify canonical/hreflang/sitemap entries for legal/support pages, trailing-slash behavior and no redirect loops. Confirm content is readable without session or consent walls.

4. Fix only observed defects. Preserve Edge middleware, permanent static aliases where appropriate and configuration-safe imports; do not introduce a Node proxy or a new localization library.

5. Run the matrix against local Next and local OpenNext preview. Store local evidence separately from the very small later production smoke list so no agent turns the full matrix into a public crawler.

**Agent prompt (EN)**

```text
ROLE: general-purpose; senior web engineer on Bymax Bio.
PROJECT: bymax-bio-web; Next.js marketing site at apps/landing.
STACK: TypeScript, next-intl, Tailwind, native CSS motion, Cloudflare Workers/OpenNext.
CURRENT PHASE: 11 (Store Readiness) — Task 11.4 of 8.
PRECONDITIONS: 11.3. Work only in the web repository.
REQUIRED READING: apps/landing/CLAUDE.md and applicable AGENTS.md;
Rules-of-phase, ownership and Task 11.4 in docs/tasks/phase-11-store-readiness.md; then:
- apps/landing/AGENTS.md — Worker/Edge constraints
- apps/landing/src/lib/redirects.ts comments and tests
- apps/landing/src/middleware.ts
- docs/plans/store-readiness-handoff.md — mobile URLs
TASK: The mobile app links to /privacy and /terms while web routes use Portuguese slugs. Existing alias/middleware code is intentional; different paths are not proof of a broken link.
DELIVERABLES:
1. Create a local URL matrix: /privacy, /terms, /disclaimer; /privacidade, /termos, /aviso-medico, /support; EN/ES canonical routes and their existing aliases. Record Accept-Language input, expected redirect status, final locale/path, canonical and result.
2. Exercise missing, unsupported and weighted Accept-Language values using the existing parser; ensure default-locale behavior is stable. Do not make a request-header-dependent redirect permanently cache a language choice.
3. Verify canonical/hreflang/sitemap entries for legal/support pages, trailing-slash behavior and no redirect loops. Confirm content is readable without session or consent walls.
4. Fix only observed defects. Preserve Edge middleware, permanent static aliases where appropriate and configuration-safe imports; do not introduce a Node proxy or a new localization library.
5. Run the matrix against local Next and local OpenNext preview. Store local evidence separately from the very small later production smoke list so no agent turns the full matrix into a public crawler.
FILES: Follow this task's exact file list. Establish existing ownership before
adding an extra path and explain it; do not modify mobile source.
CONSTRAINTS: preserve existing design and frame geometry; PT/EN/ES parity;
strict types, no suppressions, documented exports, scenario-commented tests.
No Git, fabricated policy facts or automatic publishing. No production probing
outside the controlled 11.8 window; stop on the first rate-limit response.
VERIFICATION: Run redirects/acceptLanguage/SEO tests, universal gates and local OpenNext preview verification. Keep middleware runtime compatible with the adapter.
ACCEPTANCE:
- App-used aliases reach the expected localized legal pages in local runtime tests.
- Language-negotiated redirects and cache behavior are tested.
- Canonical/support/legal URLs are documented and handed to mobile 24.R11.
- No public-site requests are needed to finish local routing work.
COMPLETION PROTOCOL: update task block/index/header, P11 roadmap row and phase
percentage, then append a completion-log entry with evidence. Use Review/Blocked
for missing approvals/evidence; never mark an unperformed public check passed.
```

### 11.5 — Prepare a scoped Cloudflare rate-limit diagnosis and recovery plan

**Status**: 📋 ToDo · **Priority**: P0 · **Size**: M · **Depends on**: 11.1; 11.4 for route inventory · **Agent**: `general-purpose`

**Description**

The audit observed Cloudflare 1015 on /privacidade. The user explicitly warned against hitting the rate limit. A one-session block does not prove all users are blocked.

**Acceptance criteria**

- [ ] Cause is evidenced or the missing dashboard observation is explicitly pending.
- [ ] A concrete minimal change and rollback are prepared only if warranted.
- [ ] Request budget, stop conditions and verification owner are unambiguous.
- [ ] No protection is weakened and no production probing occurs under this task.
- [ ] Required review performed and recorded; no unavailable reviewer falsely claimed.
- [ ] Review the runbook against actual authorized dashboard evidence and local config. Documentation-only checks unless a demonstrated source change is implemented.

**Files to create / modify**

- ✚ docs/operations/cloudflare-store-review-access.md
- ✎ docs/operations/store-evidence/legal-url-matrix.md (remote section stays pending)
- ✎ README.md — deployment/access troubleshooting references
- ✎ apps/landing/wrangler.jsonc; apps/landing/open-next.config.ts (only if evidence identifies a source-config defect)

**Required reading**

- apps/landing/AGENTS.md — Cloudflare adapter constraints
- README.md — Cloudflare Workers deployment
- apps/landing/wrangler.jsonc; apps/landing/open-next.config.ts
- Audit event: 2026-09-09 20:27:45 UTC, Ray ID a388ef796ab71b1c

**Implementation steps**

1. Do not send any new production requests in this diagnostic task. Inspect authorized Cloudflare event/configuration data read-only, or prepare the exact operator checklist if access is unavailable. Identify rule ID, expression, action, threshold/window, scope and cooldown from evidence.

2. Differentiate WAF/rate rule, Worker quota/CPU, bot challenge, redirect amplification and ordinary missing route. Do not label the observed 1015 as a universal outage or assume a code fix is necessary.

3. If a rule change is indicated, prepare its exact before/after scope and impact, emphasizing public legal/support access while retaining protection elsewhere. Do not disable WAF globally, bypass challenges, spoof clients, rotate IPs or guess reviewer IP allowlists.

4. Document rollback using the saved previous setting and owner-approved deployment/configuration process. Any security-sensitive production change requires the user's appropriate authorization at execution time; local preparation continues without it.

5. Define a conservative verification budget as a project choice, not a Cloudflare limit: one operator-owned smoke window, serialized top-level navigations, at least 30 seconds between them, maximum four initially. Honor any longer observed Retry-After/cooldown. Stop immediately on 429, 1015 or a challenge; record it and do not retry in the same window. Browser asset/subrequests mean four navigations are not four HTTP requests.

**Agent prompt (EN)**

```text
ROLE: general-purpose; senior web engineer on Bymax Bio.
PROJECT: bymax-bio-web; Next.js marketing site at apps/landing.
STACK: TypeScript, next-intl, Tailwind, native CSS motion, Cloudflare Workers/OpenNext.
CURRENT PHASE: 11 (Store Readiness) — Task 11.5 of 8.
PRECONDITIONS: 11.1; 11.4 for route inventory. Work only in the web repository.
REQUIRED READING: apps/landing/CLAUDE.md and applicable AGENTS.md;
Rules-of-phase, ownership and Task 11.5 in docs/tasks/phase-11-store-readiness.md; then:
- apps/landing/AGENTS.md — Cloudflare adapter constraints
- README.md — Cloudflare Workers deployment
- apps/landing/wrangler.jsonc; apps/landing/open-next.config.ts
- Audit event: 2026-09-09 20:27:45 UTC, Ray ID a388ef796ab71b1c
TASK: The audit observed Cloudflare 1015 on /privacidade. The user explicitly warned against hitting the rate limit. A one-session block does not prove all users are blocked.
DELIVERABLES:
1. Do not send any new production requests in this diagnostic task. Inspect authorized Cloudflare event/configuration data read-only, or prepare the exact operator checklist if access is unavailable. Identify rule ID, expression, action, threshold/window, scope and cooldown from evidence.
2. Differentiate WAF/rate rule, Worker quota/CPU, bot challenge, redirect amplification and ordinary missing route. Do not label the observed 1015 as a universal outage or assume a code fix is necessary.
3. If a rule change is indicated, prepare its exact before/after scope and impact, emphasizing public legal/support access while retaining protection elsewhere. Do not disable WAF globally, bypass challenges, spoof clients, rotate IPs or guess reviewer IP allowlists.
4. Document rollback using the saved previous setting and owner-approved deployment/configuration process. Any security-sensitive production change requires the user's appropriate authorization at execution time; local preparation continues without it.
5. Define a conservative verification budget as a project choice, not a Cloudflare limit: one operator-owned smoke window, serialized top-level navigations, at least 30 seconds between them, maximum four initially. Honor any longer observed Retry-After/cooldown. Stop immediately on 429, 1015 or a challenge; record it and do not retry in the same window. Browser asset/subrequests mean four navigations are not four HTTP requests.
FILES: Follow this task's exact file list. Establish existing ownership before
adding an extra path and explain it; do not modify mobile source.
CONSTRAINTS: preserve existing design and frame geometry; PT/EN/ES parity;
strict types, no suppressions, documented exports, scenario-commented tests.
No Git, fabricated policy facts or automatic publishing. No production probing
outside the controlled 11.8 window; stop on the first rate-limit response.
VERIFICATION: Review the runbook against actual authorized dashboard evidence and local config. Documentation-only checks unless a demonstrated source change is implemented.
ACCEPTANCE:
- Cause is evidenced or the missing dashboard observation is explicitly pending.
- A concrete minimal change and rollback are prepared only if warranted.
- Request budget, stop conditions and verification owner are unambiguous.
- No protection is weakened and no production probing occurs under this task.
COMPLETION PROTOCOL: update task block/index/header, P11 roadmap row and phase
percentage, then append a completion-log entry with evidence. Use Review/Blocked
for missing approvals/evidence; never mark an unperformed public check passed.
```

### 11.6 — Synchronize screenshots, SEO, social cards and launch-link states

**Status**: 📋 ToDo · **Priority**: P1 · **Size**: M · **Depends on**: 11.2; 11.3; mobile 24.R10 capture handoff for final assets · **Agent**: `general-purpose`

**Description**

Rendered claims also exist in metadata, JSON-LD, llms.txt and social cards. Website screenshot geometry and prelaunch badge behavior are intentional and must not be replaced by store requirements.

**Acceptance criteria**

- [ ] Visible, machine-readable and image-based claims are consistent.
- [ ] Website captures preserve measured geometry/localization and reflect the candidate.
- [ ] Unavailable platforms remain honestly labeled; no fake or guessed store URLs.
- [ ] Any deferred post-approval badge activation is explicitly listed, not falsely marked shipped.
- [ ] Required review performed and recorded; no unavailable reviewer falsely claimed.
- [ ] Run relevant helper/social-card tests, universal web gates and local visual inspection after cache refresh. Do not run external indexing scripts as part of verification.

**Files to create / modify**

- ✎ apps/landing/src/lib/seo.ts; seo.test.ts; jsonLd.ts; jsonLd.test.ts; llmsTxt.ts; llmsTxt.test.ts
- ✎ apps/landing/src/components/ui/StoreBadge.tsx; apps/landing/src/components/sections/Footer.tsx (only for approved launch states)
- ✎ apps/landing/public/assets/screens/{pt-BR,en,es}/ affected captures
- ✎ apps/landing/public/assets/onboarding/{pt-BR,en,es}/ affected captures
- ✎ apps/landing/scripts/build-social-cards.mjs; social-cards.manifest.json (when relevant)
- ✎ apps/landing/public/og-image-{pt-BR,en,es}.png; twitter-card-{pt-BR,en,es}.png (generated outputs when affected)
- ✎ docs/plans/store-readiness-handoff.md

**Required reading**

- apps/landing/AGENTS.md — screenshot/daypart geometry and download path
- apps/landing/src/lib/screens.ts; screens.test.ts
- apps/landing/src/lib/jsonLd.ts; llmsTxt.ts
- apps/landing/scripts/build-social-cards.test.mjs
- Mobile store asset manifest and website-specific capture handoff

**Implementation steps**

1. Search all message catalogs, metadata builders and generated content for superseded health/privacy/pricing claims. Keep JSON-LD featureList/FAQ/offers consistent with visible text and the actual free-launch model. Never fabricate reviews, ratings, approval badges or availability.

2. Replace only screenshots affected by mobile UI changes, with synthetic data, per locale and home daypart. Preserve website 804×1748/402:874 geometry, status bar conventions and screenAsset(); store originals belong to mobile. Do not enlarge website thumbnails as a substitute for native capture.

3. Regenerate social cards only when their input content changes, using the existing script/manifest. Invalidate local preview cache/restart as documented; inspect the rendered output rather than trusting filenames.

4. Keep prelaunch badges noninteractive and labeled coming soon; maintain every download CTA's #download destination. Remove contradictory 'install now' urgency where downloads are not available yet, while preserving navigation.

5. Prepare a later per-platform activation checklist: mobile provides a verified public listing URL and release state; only that platform becomes linked. Do not derive a live listing from the presence of an Apple ID or package alone. No automatic IndexNow submission or production deployment in this task.

**Agent prompt (EN)**

```text
ROLE: general-purpose; senior web engineer on Bymax Bio.
PROJECT: bymax-bio-web; Next.js marketing site at apps/landing.
STACK: TypeScript, next-intl, Tailwind, native CSS motion, Cloudflare Workers/OpenNext.
CURRENT PHASE: 11 (Store Readiness) — Task 11.6 of 8.
PRECONDITIONS: 11.2; 11.3; mobile 24.R10 capture handoff for final assets. Work only in the web repository.
REQUIRED READING: apps/landing/CLAUDE.md and applicable AGENTS.md;
Rules-of-phase, ownership and Task 11.6 in docs/tasks/phase-11-store-readiness.md; then:
- apps/landing/AGENTS.md — screenshot/daypart geometry and download path
- apps/landing/src/lib/screens.ts; screens.test.ts
- apps/landing/src/lib/jsonLd.ts; llmsTxt.ts
- apps/landing/scripts/build-social-cards.test.mjs
- Mobile store asset manifest and website-specific capture handoff
TASK: Rendered claims also exist in metadata, JSON-LD, llms.txt and social cards. Website screenshot geometry and prelaunch badge behavior are intentional and must not be replaced by store requirements.
DELIVERABLES:
1. Search all message catalogs, metadata builders and generated content for superseded health/privacy/pricing claims. Keep JSON-LD featureList/FAQ/offers consistent with visible text and the actual free-launch model. Never fabricate reviews, ratings, approval badges or availability.
2. Replace only screenshots affected by mobile UI changes, with synthetic data, per locale and home daypart. Preserve website 804×1748/402:874 geometry, status bar conventions and screenAsset(); store originals belong to mobile. Do not enlarge website thumbnails as a substitute for native capture.
3. Regenerate social cards only when their input content changes, using the existing script/manifest. Invalidate local preview cache/restart as documented; inspect the rendered output rather than trusting filenames.
4. Keep prelaunch badges noninteractive and labeled coming soon; maintain every download CTA's #download destination. Remove contradictory 'install now' urgency where downloads are not available yet, while preserving navigation.
5. Prepare a later per-platform activation checklist: mobile provides a verified public listing URL and release state; only that platform becomes linked. Do not derive a live listing from the presence of an Apple ID or package alone. No automatic IndexNow submission or production deployment in this task.
FILES: Follow this task's exact file list. Establish existing ownership before
adding an extra path and explain it; do not modify mobile source.
CONSTRAINTS: preserve existing design and frame geometry; PT/EN/ES parity;
strict types, no suppressions, documented exports, scenario-commented tests.
No Git, fabricated policy facts or automatic publishing. No production probing
outside the controlled 11.8 window; stop on the first rate-limit response.
VERIFICATION: Run relevant helper/social-card tests, universal web gates and local visual inspection after cache refresh. Do not run external indexing scripts as part of verification.
ACCEPTANCE:
- Visible, machine-readable and image-based claims are consistent.
- Website captures preserve measured geometry/localization and reflect the candidate.
- Unavailable platforms remain honestly labeled; no fake or guessed store URLs.
- Any deferred post-approval badge activation is explicitly listed, not falsely marked shipped.
COMPLETION PROTOCOL: update task block/index/header, P11 roadmap row and phase
percentage, then append a completion-log entry with evidence. Use Review/Blocked
for missing approvals/evidence; never mark an unperformed public check passed.
```

### 11.7 — Complete local quality and cross-project content acceptance

**Status**: 📋 ToDo · **Priority**: P0 · **Size**: M · **Depends on**: 11.2–11.6 local deliverables; no production dependency · **Agent**: `general-purpose`

**Description**

Local rendering and the Cloudflare adapter must be verified before touching production. Checking only source strings misses stale catalogs, generated metadata and broken layouts.

**Acceptance criteria**

- [ ] Universal gates and local adapter checks pass with evidence.
- [ ] PT/EN/ES pages and all mobile-used aliases pass local acceptance.
- [ ] No unsupported claim or extra data collection is introduced.
- [ ] Local acceptance identifies the exact contract revision to deploy.
- [ ] Required review performed and recorded; no unavailable reviewer falsely claimed.
- [ ] Node 24: pnpm turbo run type-check lint build test check:i18n; targeted formatting; pnpm --filter @bymax/landing test:coverage where applicable; local adapter preview and recorded UI checks.

**Files to create / modify**

- ✚ docs/operations/store-evidence/web-acceptance.md
- ✎ Existing source/test files only for defects found in this task
- ✎ docs/plans/store-readiness-handoff.md
- ✎ docs/tasks/phase-11-store-readiness.md

**Required reading**

- apps/landing/CLAUDE.md — verification
- apps/landing/AGENTS.md — testing/gates and adapter
- docs/operations/store-evidence/legal-url-matrix.md
- Mobile approved contract and legal package

**Implementation steps**

1. Run universal gates and the applicable coverage checks without weakening thresholds. Distinguish baseline failures, actual failures and unrun checks. For copy-only changes, do not add brittle tests that assert every sentence merely to inflate counts.

2. Build/preview with the existing OpenNext adapter locally. Check home, all legal/support pages, redirects, footer, phone frames, long translations, mobile/desktop layouts, keyboard focus and reduced motion. Restart after catalog edits.

3. Verify no new analytics, cookies, health forms, tracking pixels or unapproved external embeds were introduced. Inspect initial legal-page readability and access without login in the local Worker runtime.

4. Cross-check the mobile legal text/contract revision, feature screenshots, estimator limits and pricing. Record the exact mismatch if mobile changes during verification; invalidate only affected acceptance rows.

5. Write a reviewed acceptance matrix with expected/observed result, locale, viewport, source/content revision and evidence path. Complete the required code review using the available reviewer capability; if unavailable, document the manual equivalent and limitation, never claim a named tool ran.

**Agent prompt (EN)**

```text
ROLE: general-purpose; senior web engineer on Bymax Bio.
PROJECT: bymax-bio-web; Next.js marketing site at apps/landing.
STACK: TypeScript, next-intl, Tailwind, native CSS motion, Cloudflare Workers/OpenNext.
CURRENT PHASE: 11 (Store Readiness) — Task 11.7 of 8.
PRECONDITIONS: 11.2–11.6 local deliverables; no production dependency. Work only in the web repository.
REQUIRED READING: apps/landing/CLAUDE.md and applicable AGENTS.md;
Rules-of-phase, ownership and Task 11.7 in docs/tasks/phase-11-store-readiness.md; then:
- apps/landing/CLAUDE.md — verification
- apps/landing/AGENTS.md — testing/gates and adapter
- docs/operations/store-evidence/legal-url-matrix.md
- Mobile approved contract and legal package
TASK: Local rendering and the Cloudflare adapter must be verified before touching production. Checking only source strings misses stale catalogs, generated metadata and broken layouts.
DELIVERABLES:
1. Run universal gates and the applicable coverage checks without weakening thresholds. Distinguish baseline failures, actual failures and unrun checks. For copy-only changes, do not add brittle tests that assert every sentence merely to inflate counts.
2. Build/preview with the existing OpenNext adapter locally. Check home, all legal/support pages, redirects, footer, phone frames, long translations, mobile/desktop layouts, keyboard focus and reduced motion. Restart after catalog edits.
3. Verify no new analytics, cookies, health forms, tracking pixels or unapproved external embeds were introduced. Inspect initial legal-page readability and access without login in the local Worker runtime.
4. Cross-check the mobile legal text/contract revision, feature screenshots, estimator limits and pricing. Record the exact mismatch if mobile changes during verification; invalidate only affected acceptance rows.
5. Write a reviewed acceptance matrix with expected/observed result, locale, viewport, source/content revision and evidence path. Complete the required code review using the available reviewer capability; if unavailable, document the manual equivalent and limitation, never claim a named tool ran.
FILES: Follow this task's exact file list. Establish existing ownership before
adding an extra path and explain it; do not modify mobile source.
CONSTRAINTS: preserve existing design and frame geometry; PT/EN/ES parity;
strict types, no suppressions, documented exports, scenario-commented tests.
No Git, fabricated policy facts or automatic publishing. No production probing
outside the controlled 11.8 window; stop on the first rate-limit response.
VERIFICATION: Node 24: pnpm turbo run type-check lint build test check:i18n; targeted formatting; pnpm --filter @bymax/landing test:coverage where applicable; local adapter preview and recorded UI checks.
ACCEPTANCE:
- Universal gates and local adapter checks pass with evidence.
- PT/EN/ES pages and all mobile-used aliases pass local acceptance.
- No unsupported claim or extra data collection is introduced.
- Local acceptance identifies the exact contract revision to deploy.
COMPLETION PROTOCOL: update task block/index/header, P11 roadmap row and phase
percentage, then append a completion-log entry with evidence. Use Review/Blocked
for missing approvals/evidence; never mark an unperformed public check passed.
```

### 11.8 — Perform an authorized controlled deployment and return URL evidence

**Status**: 📋 ToDo · **Priority**: P0 · **Size**: M · **Depends on**: 11.5 resolved access plan; 11.7; deployment authorization · **Agent**: `general-purpose`

**Description**

Mobile final readiness needs genuine public URL evidence, but production testing must remain small and coordinated. Local work can be complete while this external gate is pending.

**Acceptance criteria**

- [ ] Deployment authorization and exact deployed revision are recorded, or the task remains pending.
- [ ] Public legal/support evidence is genuine and explicitly bounded.
- [ ] Any rate limit halts the check without repeated requests.
- [ ] Mobile receives usable URL evidence and unresolved items; no store submission or approval is implied.
- [ ] Required review performed and recorded; no unavailable reviewer falsely claimed.
- [ ] Use only the controlled production smoke budget after local gates. Record deployment/redirect/content evidence, rollback readiness and final handoff; do not rerun broad production tests.

**Files to create / modify**

- ✚ docs/operations/store-evidence/deployment-and-urls.md
- ✎ docs/operations/cloudflare-store-review-access.md
- ✎ docs/plans/store-readiness-handoff.md
- ✎ docs/plans/landing-page-plan.md; docs/tasks/phase-11-store-readiness.md

**Required reading**

- README.md — actual Cloudflare Workers deployment
- apps/landing/AGENTS.md — adapter and Free-plan limits
- docs/operations/cloudflare-store-review-access.md
- docs/operations/store-evidence/web-acceptance.md

**Implementation steps**

1. Prepare a concrete deployment record with content/contract revision, prior deployment ID for rollback, generated artifacts, environment variable names and exact expected public changes. Use the existing Cloudflare/OpenNext flow, not legacy Vercel instructions or bare Wrangler deployment.

2. Deploy only with current user authorization and any required tool confirmation. Do not treat this plan-writing request as permission. Prefer existing authenticated tooling; never expose secrets or add paid infrastructure.

3. After the evidenced cooldown/access fix and in one agreed verification window, use the budget from 11.5. Prioritize the exact privacy alias used by mobile, support, terms alias and medical disclaimer. Observe final URL/content and status where available. Do not run a browser crawl, Lighthouse loop or HTTP polling job.

4. On the first 429/1015/challenge, stop immediately. Record timestamp/rule evidence without retry or IP workaround. Remaining locales/routes stay locally verified but remotely pending; request another coordinated window only when necessary. No claim of universal reachability from a single successful request.

5. Return public canonical/legacy URL results, deployment ID, content revision, observed locales, status and limitations to mobile 24.R11/24.R12. Do not wait for the mobile final gate before sending these prerequisite facts. Store badges remain prelaunch until verified listing URLs are supplied in a later authorized activation.

**Agent prompt (EN)**

```text
ROLE: general-purpose; senior web engineer on Bymax Bio.
PROJECT: bymax-bio-web; Next.js marketing site at apps/landing.
STACK: TypeScript, next-intl, Tailwind, native CSS motion, Cloudflare Workers/OpenNext.
CURRENT PHASE: 11 (Store Readiness) — Task 11.8 of 8.
PRECONDITIONS: 11.5 resolved access plan; 11.7; deployment authorization. Work only in the web repository.
REQUIRED READING: apps/landing/CLAUDE.md and applicable AGENTS.md;
Rules-of-phase, ownership and Task 11.8 in docs/tasks/phase-11-store-readiness.md; then:
- README.md — actual Cloudflare Workers deployment
- apps/landing/AGENTS.md — adapter and Free-plan limits
- docs/operations/cloudflare-store-review-access.md
- docs/operations/store-evidence/web-acceptance.md
TASK: Mobile final readiness needs genuine public URL evidence, but production testing must remain small and coordinated. Local work can be complete while this external gate is pending.
DELIVERABLES:
1. Prepare a concrete deployment record with content/contract revision, prior deployment ID for rollback, generated artifacts, environment variable names and exact expected public changes. Use the existing Cloudflare/OpenNext flow, not legacy Vercel instructions or bare Wrangler deployment.
2. Deploy only with current user authorization and any required tool confirmation. Do not treat this plan-writing request as permission. Prefer existing authenticated tooling; never expose secrets or add paid infrastructure.
3. After the evidenced cooldown/access fix and in one agreed verification window, use the budget from 11.5. Prioritize the exact privacy alias used by mobile, support, terms alias and medical disclaimer. Observe final URL/content and status where available. Do not run a browser crawl, Lighthouse loop or HTTP polling job.
4. On the first 429/1015/challenge, stop immediately. Record timestamp/rule evidence without retry or IP workaround. Remaining locales/routes stay locally verified but remotely pending; request another coordinated window only when necessary. No claim of universal reachability from a single successful request.
5. Return public canonical/legacy URL results, deployment ID, content revision, observed locales, status and limitations to mobile 24.R11/24.R12. Do not wait for the mobile final gate before sending these prerequisite facts. Store badges remain prelaunch until verified listing URLs are supplied in a later authorized activation.
FILES: Follow this task's exact file list. Establish existing ownership before
adding an extra path and explain it; do not modify mobile source.
CONSTRAINTS: preserve existing design and frame geometry; PT/EN/ES parity;
strict types, no suppressions, documented exports, scenario-commented tests.
No Git, fabricated policy facts or automatic publishing. No production probing
outside the controlled 11.8 window; stop on the first rate-limit response.
VERIFICATION: Use only the controlled production smoke budget after local gates. Record deployment/redirect/content evidence, rollback readiness and final handoff; do not rerun broad production tests.
ACCEPTANCE:
- Deployment authorization and exact deployed revision are recorded, or the task remains pending.
- Public legal/support evidence is genuine and explicitly bounded.
- Any rate limit halts the check without repeated requests.
- Mobile receives usable URL evidence and unresolved items; no store submission or approval is implied.
COMPLETION PROTOCOL: update task block/index/header, P11 roadmap row and phase
percentage, then append a completion-log entry with evidence. Use Review/Blocked
for missing approvals/evidence; never mark an unperformed public check passed.
```

## Completion log

No remediation tasks have been executed. This planning document was prepared on 2026-09-09.
