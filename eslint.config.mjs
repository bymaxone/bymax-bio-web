/**
 * Shared monorepo ESLint flat config (Bymax Bio landing).
 *
 * This is the SINGLE root config every package inherits. It carries the full
 * Bymax plugin set (@typescript-eslint, react, react-hooks, jsx-a11y, import,
 * prettier, better-tailwindcss) and is tightened for this repo's
 * zero-suppression policy: `no-explicit-any` is an error and `ban-ts-comment`
 * rejects TypeScript suppression comments. This config contains no lint
 * suppression directives — if a rule fires, fix the root cause.
 *
 * Monorepo notes:
 * - VS Code resolves each package locally via `eslint.workingDirectories:
 *   [{ mode: 'auto' }]` (see `.vscode/settings.json`).
 * - The root config is intentionally NOT type-aware (no `parserOptions.project`):
 *   none of the enabled rules need type information, and a shared base must not
 *   depend on a single package's `tsconfig` membership. Per-app configs may
 *   layer `eslint-config-next` and type-aware rules scoped to their own sources.
 * - `better-tailwindcss` is scoped to `apps/**` / `packages/**` component files so
 *   its `entryPoint` (the Tailwind v4 globals at
 *   `apps/landing/src/app/globals.css`) is only resolved once app code exists —
 *   keeping `eslint .` green on the empty workspace.
 */

import js from '@eslint/js'
import tsPlugin from '@typescript-eslint/eslint-plugin'
import tsParser from '@typescript-eslint/parser'
import betterTailwindcss from 'eslint-plugin-better-tailwindcss'
import importPlugin from 'eslint-plugin-import'
import jsxA11y from 'eslint-plugin-jsx-a11y'
import prettier from 'eslint-plugin-prettier'
import react from 'eslint-plugin-react'
import reactHooks from 'eslint-plugin-react-hooks'
import prettierConfig from 'eslint-config-prettier'
import globals from 'globals'

// Bymax landing Prettier style — MUST stay in lockstep with `.prettierrc`.
const prettierOptions = {
  singleQuote: true,
  semi: false,
  tabWidth: 2,
  trailingComma: 'none',
  printWidth: 100,
  arrowParens: 'avoid',
  endOfLine: 'lf'
}

export default [
  // Global ignores — build output, vendored docs/preview, and CommonJS config files.
  {
    ignores: [
      '.next/**',
      // OpenNext output: a traced copy of node_modules plus the worker bundle —
      // over a thousand generated files that lint would crawl for minutes.
      '.open-next/**',
      '.wrangler/**',
      'node_modules/**',
      'out/**',
      'build/**',
      'dist/**',
      'coverage/**',
      '.turbo/**',
      'docs/**',
      '*.config.{js,cjs,mjs,ts}',
      'next-env.d.ts'
    ]
  },

  // Base recommended JS rules.
  js.configs.recommended,

  // TypeScript + JavaScript source.
  {
    files: ['**/*.{js,jsx,ts,tsx}'],
    languageOptions: {
      parser: tsParser,
      ecmaVersion: 'latest',
      sourceType: 'module',
      parserOptions: {
        ecmaFeatures: { jsx: true }
      },
      globals: {
        ...globals.browser,
        ...globals.node,
        ...globals.es2021
      }
    },
    plugins: {
      '@typescript-eslint': tsPlugin,
      react,
      'react-hooks': reactHooks,
      'jsx-a11y': jsxA11y,
      import: importPlugin,
      prettier
    },
    settings: {
      react: { version: 'detect' },
      'import/resolver': {
        typescript: {
          alwaysTryTypes: true,
          project: ['./tsconfig.base.json', './apps/*/tsconfig.json', './packages/*/tsconfig.json']
        }
      }
    },
    rules: {
      // TypeScript discipline — zero suppression, zero `any`.
      'no-unused-vars': 'off',
      '@typescript-eslint/no-unused-vars': [
        'error',
        {
          argsIgnorePattern: '^_',
          varsIgnorePattern: '^_',
          caughtErrorsIgnorePattern: '^_'
        }
      ],
      '@typescript-eslint/no-explicit-any': 'error',
      '@typescript-eslint/ban-ts-comment': [
        'error',
        {
          'ts-ignore': true,
          'ts-nocheck': true,
          'ts-expect-error': 'allow-with-description'
        }
      ],

      // Import ordering — grouped + alphabetized.
      'import/no-unresolved': ['error', { ignore: ['^@/'] }],
      'import/order': [
        'error',
        {
          groups: ['builtin', 'external', 'internal', ['parent', 'sibling']],
          pathGroups: [
            { pattern: 'react', group: 'external', position: 'before' },
            { pattern: 'next/**', group: 'external', position: 'before' },
            { pattern: '@/**', group: 'internal', position: 'before' }
          ],
          pathGroupsExcludedImportTypes: ['builtin'],
          'newlines-between': 'always',
          alphabetize: { order: 'asc', caseInsensitive: true }
        }
      ],

      // React — new JSX transform, no prop-types.
      'react/prop-types': 'off',
      'react/react-in-jsx-scope': 'off',
      'react/jsx-uses-react': 'off',
      'react-hooks/rules-of-hooks': 'error',
      'react-hooks/exhaustive-deps': 'error',

      // Accessibility.
      'jsx-a11y/no-autofocus': 'warn',
      'jsx-a11y/anchor-is-valid': [
        'error',
        {
          components: ['Link'],
          specialLink: ['hrefLeft', 'hrefRight'],
          aspects: ['invalidHref', 'preferButton']
        }
      ],

      // Code quality.
      'no-console': ['warn', { allow: ['warn', 'error'] }],
      'prefer-const': 'error',
      'no-var': 'error',
      'no-empty': ['error', { allowEmptyCatch: true }],
      'no-undef': 'off',

      // Formatting — Prettier is the single source of truth.
      'prettier/prettier': ['error', prettierOptions]
    }
  },

  // Node ESM build/tooling scripts (e.g. the i18n parity check). These run under
  // Node, not the browser, so they get the Node globals (`process`, `console`)
  // and module source type — keeping `eslint .` green without suppressions.
  {
    files: ['**/scripts/**/*.mjs', '**/scripts/*.mjs'],
    languageOptions: {
      sourceType: 'module',
      globals: {
        ...globals.node
      }
    },
    rules: {
      'no-undef': 'off'
    }
  },

  // Tailwind v4 linting — scoped to app/package component sources only.
  {
    files: ['apps/**/*.{js,jsx,ts,tsx}', 'packages/**/*.{js,jsx,ts,tsx}'],
    plugins: { 'better-tailwindcss': betterTailwindcss },
    settings: {
      'better-tailwindcss': {
        // The landing app creates this Tailwind v4 entry; until then no app file
        // matches, so the path is never resolved on the empty workspace.
        entryPoint: 'apps/landing/src/app/globals.css'
      }
    },
    rules: {
      'better-tailwindcss/enforce-consistent-class-order': 'warn',
      'better-tailwindcss/enforce-consistent-line-wrapping': 'warn',
      'better-tailwindcss/no-duplicate-classes': 'error',
      // Renamed upstream from `no-unregistered-classes`. The old name made this
      // whole config unloadable — ESLint rejects an unknown rule key outright —
      // so every lint-staged run on a commit died before checking anything. It
      // went unnoticed because `pnpm lint` goes through Turbo, which runs each
      // package's own config and never loads this one.
      'better-tailwindcss/no-unknown-classes': 'error'
    }
  },

  // Disable stylistic rules that would conflict with Prettier (keep last).
  prettierConfig
]
