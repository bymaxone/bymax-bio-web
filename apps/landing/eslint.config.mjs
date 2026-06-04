import baseConfig from '../../eslint.config.mjs'

/**
 * ESLint for the landing app. Inherits the shared root flat config and adapts
 * two settings to this package, since the root config is anchored at the repo
 * root: the import resolver points at the app `tsconfig.json`, and CSS-module
 * side-effect imports (`./globals.css`) are exempt from `import/no-unresolved`.
 */
export default [
  ...baseConfig,
  {
    files: ['**/*.{js,jsx,ts,tsx}'],
    settings: {
      'import/resolver': {
        typescript: { alwaysTryTypes: true, project: './tsconfig.json' }
      }
    },
    rules: {
      'import/no-unresolved': ['error', { ignore: ['^@/', '\\.css$'] }]
    }
  }
]
