---
name: solid-2
description: Solid 2.0 (solid-js 2.x) engineering rules, split into topic references. Covers Loading/Errored boundary placement, lazy and clientOnly components, derived state instead of effects, hydration-safe and SSR-safe code, reactivity rules the linter and diagnostics miss (async inputs, waterfalls, cancellation, memos, containers, isPending/latest, onFlush, optimistic state, accessor-based primitives), production observability, and Vitest testing with flush() and @solidjs/diagnostics. Use this skill whenever writing, reviewing, testing or fixing Solid 2.0 code — effects, memos, async memos, stores, signals, context, custom primitives, components that touch window or the DOM, SSR or hydration, error reporting or profiling — or when dev reports ASYNC_OUTSIDE_LOADING_BOUNDARY, REACTIVITY_HALTED, EFFECT_RELAY_TEAR, EFFECT_WRITES_OWN_SOURCE, SERVER_WRITE, REACTIVE_WRITE_IN_OWNED_SCOPE or a Hydration warning, even if the user does not name the topic.
---

# Solid 2.0

Topic rules for Solid 2.0 code. Pick the references that match the task, and read each one in full before writing code. Most tasks need more than one. For example, an async memo touches `derived-state`, `reactivity` and `async-boundaries`.

## References

| Reference                                                | Read when                                                                                                                                                                                        |
| -------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| [async-boundaries](references/async-boundaries.md)       | Creating an async memo, a store from an async function or a `lazy` component; placing `Loading` / `Errored`; `ASYNC_OUTSIDE_LOADING_BOUNDARY` or `REACTIVITY_HALTED`                             |
| [components-jsx](references/components-jsx.md)           | Code-splitting with `lazy`, browser-only widgets with `clientOnly`, CSS module classes and asset URLs in JSX, comparing compiler output                                                          |
| [derived-state](references/derived-state.md)             | About to write `createEffect` / `createRenderEffect` / `createReaction`, copying one value into another signal, syncing a prop, fetching data; `EFFECT_RELAY_TEAR` or `EFFECT_WRITES_OWN_SOURCE` |
| [reactivity](references/reactivity.md)                   | Async memos, request waterfalls, cancellation, memo equality, choosing signal vs store vs projection, loading indicators, `onFlush`, optimistic state, custom primitives                         |
| [hydration-safe-code](references/hydration-safe-code.md) | Code touching `window`, `document`, `localStorage`, time, random values, generated ids or HTML nesting under `ssr: true`; `window is not defined` or `Hydration` warnings                        |
| [ssr-safe-state](references/ssr-safe-state.md)           | Adding shared or global state, context, a session or a current user under `ssr: true`; `SERVER_WRITE`; one visitor seeing another's data                                                         |
| [observability](references/observability.md)             | Error reporting, Sentry, OpenTelemetry, tracing, `OBSERVE` records, performance tracks and profiling                                                                                             |
| [testing](references/testing.md)                         | Writing or configuring Vitest tests for components, stores, async memos or server rendering; asserting rerun budgets with `@solidjs/diagnostics`                                                 |

## Notes

- References mention other skills (`app-setup`, `router-setup`, `router-data`, `server-functions`) that are not installed in this repository. Treat those as pointers to the official Solid docs.
- The official Solid 2.0 reference is `node_modules/solid-js/CHEATSHEET.md` (also the `solid-2.0-cheatsheet` skill in `node_modules/solid-js/skills/`). `node_modules/solid-js/skills/reactivity-diagnostics/SKILL.md` maps each diagnostic code to its fix.
- In this repository, `AGENTS.md` and the `base-ui-parity` skill take precedence for library architecture. For example, the test setup already aliases `@solidjs/testing-library` to a wrapper that flushes after every `fireEvent`.
