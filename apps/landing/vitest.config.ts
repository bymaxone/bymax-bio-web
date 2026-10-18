import path from 'node:path'

import { defineConfig } from 'vitest/config'

/**
 * Vitest config for the landing app. Covers the logic-bearing units (helpers,
 * scroll/count math), the i18n parity gate's pure logic under `scripts/`, and
 * the catalog-content invariants under `src/i18n/` that no key gate can see;
 * the default Node environment is enough since no DOM is exercised yet. Coverage
 * is collected from `src/lib/` and held at 100% so a new untested helper fails
 * the gate; App Router route files sit outside it, so a test beside a route
 * still runs under `include` without counting toward the threshold.
 * The `@/*` alias mirrors `tsconfig.json` so tests can import via `@/` the same
 * way source does.
 */
export default defineConfig({
  resolve: {
    alias: {
      '@': path.resolve(import.meta.dirname, './src')
    }
  },
  test: {
    environment: 'node',
    include: ['src/**/*.test.{ts,tsx}', 'scripts/**/*.test.mjs'],
    coverage: {
      provider: 'v8',
      include: ['src/lib/**/*.{ts,tsx}'],
      thresholds: {
        statements: 100,
        branches: 100,
        functions: 100,
        lines: 100
      }
    }
  }
})
