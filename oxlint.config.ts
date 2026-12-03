import { defineConfig } from 'oxlint'

export default defineConfig({
  ignorePatterns: ['dist/**', 'node_modules/**', 'docs/dist/**', 'docs/routes.d.ts', 'ref/**'],
  rules: {
    'no-unused-vars': 'warn',
  },
})
