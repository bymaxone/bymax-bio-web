---
applyTo: 'apps/**/*.test.ts,apps/**/*.test.tsx,packages/**/*.test.ts,packages/**/*.test.tsx'
---

# Testing standards

No test runner is configured yet — **Vitest** is the repo's standard runner (a `vitest.config.ts` + a `test` task in `turbo.json`), added when the landing app is scaffolded alongside the `cn()` helper. These standards apply to every `*.test.ts(x)`.

## What to test

This is a static marketing site, so most components are presentational. Concentrate tests on **logic-bearing units** — the standard there is **100% coverage** (statements, branches, functions, lines):

- `cn()` class-merge helper
- count-up / `MetricCounter` math
- sticky-pin scroll-progress math (frame index from scroll position)
- email / form validation (if a form ships)
- i18n key-parity checks

Presentational components are covered as needed (80%+); prefer one render + accessible-output assertion over snapshotting markup.

## Mandatory `it` comment policy

Every `it(...)` carries a block comment stating the **scenario** and the **rule it protects** — enforced project convention, not optional:

```ts
it('clamps to the last frame when scroll is past the pin end', () => {
  /*
   * Scenario: the user has scrolled beyond the sticky-pin container.
   * Rule: progress clamps to the final frame — it never overflows the frame array.
   */
  expect(frameForProgress(1.4, 5)).toBe(4)
})
```

Group with `describe`; write `it('<does X> when <condition>')`. Avoid `it('works')`.

## Mutation-aware assertion patterns

There is no mutation-testing gate, but write assertions that would survive mutation — they make the coverage meaningful:

1. **Assert the value, not just existence** — `expect(result.frame).toBe(4)`, not `expect(result).toBeDefined()`.
2. **Test BOTH sides of every `||` / `&&`** — add a case where only one operand is true to kill the `&&`→`||` mutant.
3. **Assert boundaries** — for `<` / `<=` / `>` math (clamps, thresholds), test the exact boundary value.
4. **Cover the acceptance path of every guard/predicate**, not just rejection — otherwise the `() => false` mutant survives.

## Scope & honesty

- Test through the public surface (exported helpers/hooks/components). Don't reach into private internals; if behaviour is only reachable privately, refactor.
- **Never assert on fabricated/implementation `className`s or internal DOM structure.** Assert observable behaviour and accessible output (queries by role/text/label). Branches must be real, not faked to hit a line — no `istanbul ignore` where a pure extracted function would cover it.

## React & DOM patterns

- Render / `renderHook` from the project's Testing Library; assert accessible output (role/name/label), not class strings.
- For `IntersectionObserver` / `requestAnimationFrame`-driven effects, mock the observer/rAF and assert the resulting state transition (e.g. hidden → revealed), covering **both** the motion and the `prefers-reduced-motion` paths.
- Restore mocks (`clearAllMocks` / `restoreAllMocks`) in `afterEach` so nothing bleeds across files.

## No tracking in tests

The site ships no product analytics — tests must never introduce or assert analytics calls, and fixtures use neutral placeholder copy (no real user data).
