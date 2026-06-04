/**
 * PostCSS config — Tailwind v4 is applied through its dedicated PostCSS plugin.
 * Tailwind is configured entirely in CSS (`src/app/globals.css` via `@import
 * 'tailwindcss'` + `@theme`); there is deliberately no `tailwind.config.js`.
 */
const config = {
  plugins: {
    '@tailwindcss/postcss': {}
  }
}

export default config
