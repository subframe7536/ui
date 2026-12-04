import { subfLint } from '@subf/config/oxlint'

export default subfLint(
  {
    ignorePatterns: ['dist/**', 'node_modules/**', 'docs/dist/**', 'docs/routes.d.ts', 'ref/**'],
    solid: true,
    rules: {
      // Ported Base UI generics (`Value = any`, `Item = any`) and `noUncheckedIndexedAccess`
      // index reads keep upstream's public type surface, so these two stay off project-wide.
      'typescript/no-explicit-any': 'off',
      'typescript/no-non-null-assertion': 'off',
      // TODO)) remove this off
      // Every part dispatches once on the (non-reactive) `render` prop shape, e.g.
      // `if (typeof props.render === 'function') return untrack(() => props.render(...))`.
      // That early return is the documented render-prop contract, not a reactivity bug.
      'subf/solid-components-return-once': 'off',
    },
  },
  {
    // Tests read signals outside any reactive owner on purpose to assert settled state.
    files: ['**/*.test.{ts,tsx}'],
    rules: { 'subf/solid-reactivity': 'off' },
  },
)
