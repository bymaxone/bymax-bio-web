import path from 'node:path'

import { defineConfig } from 'vitest/config'

/**
 * Vitest config for the landing app. Covers the logic-bearing units (helpers,
 * scroll/count math); the default Node environment is enough since no DOM is
 * exercised yet. Coverage is collected from `src/lib/` (the App Router route
 * files are verified visually, not by unit tests) and held at 100% so a new
 * untested helper fails the gate. The `@/*` alias mirrors `tsconfig.json` so
 * tests can import via `@/` the same way source does.
 */
export default defineConfig({
  resolve: {
    alias: {
      '@': path.resolve(import.meta.dirname, './src')
    }
  },
  test: {
    environment: 'node',
    include: ['src/**/*.test.{ts,tsx}'],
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
