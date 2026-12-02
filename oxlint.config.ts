import { defineConfig } from 'oxlint'

export default defineConfig({
  ignorePatterns: ['dist/**', 'node_modules/**'],
  rules: {
    'no-unused-vars': 'warn',
  },
})
