# AGENTS.md

Definitive engineering guidelines for coding agents working on **@subf/ui** (`subframe7536/ui`) — an unstyled, accessible SolidJS 2.0 UI primitive library aligned with [Base UI](https://base-ui.com) component props, keyboard behavior, ARIA contracts, and `data-*` DOM attributes.

Current stage: **PoC / pre-1.0**. Prioritize clean architecture, strict SolidJS 2.0 reactivity idioms, and faithful Base UI behavioral parity.

## Essential Commands

Use `pnpm` for package management and script execution.

- `pnpm run build` — Build library ESM (`.mjs`), Solid JSX (`.jsx`), and `.d.mts` declarations with `tsdown` (`dts.generator: 'tsrs'`).
- `pnpm run test` — Run all unit tests in `jsdom` via `vitest`.
- `pnpm vitest run <file>` — Run a single test file.
- `pnpm run typecheck` — Run TypeScript type checking via `tsrs --noEmit --fast` (`typescript` is not installed).
- `pnpm run lint` — Run `oxlint --fix --max-warnings 0 --report-unused-disable-directives`.
- `pnpm run format` — Format code with `oxfmt`.
- `pnpm run qa` — Run `lint`, `format`, and `typecheck` together. **Run this before every commit.**

### Commit Messages

Follow Conventional Commits: `<type>(<scope>): <description>`.

- Types: `feat`, `fix`, `refactor`, `docs`, `test`, `style`, `perf`, `build`, `ci`, `chore`, `revert`.
- Scope: affected component or layer (`shared`, `overlay`, `dialog`, `select`, `docs`, etc.).
- Imperative English description, lowercase, no trailing period (e.g. `feat(select): support typeahead when trigger is closed`).

## Repository Structure

```text
src/
├── index.ts                # Root package entry (`@subf/ui`)
├── shared/                 # Headless SolidJS 2.0 primitives (`@subf/ui/shared`)
│   ├── controllable-value.ts   # Controlled/uncontrolled state with cancelable eventDetails
│   ├── create-context-provider.tsx
│   ├── element.tsx             # `renderBaseUIElement` (Solid 2 dynamic + render fn + lazy getters)
│   ├── event-details.ts        # Base UI `createChangeEventDetails` / `createGenericEventDetails`
│   ├── event-listener.ts       # `attachEventListener` / `createEventListener`
│   ├── events.ts               # `ensureBaseUIEvent` + `composeBaseUIEventHandler` (`preventBaseUIHandler`)
│   ├── hidden-input.tsx        # Visually hidden native `<input>` for form integration
│   ├── reasons.ts              # Base UI `REASONS` constants
│   ├── resolve-props.ts        # Function `class`/`className` & `style` resolution + merging
│   ├── state-attributes.ts     # `StateAttributesMapping`, `TransitionStatus`
│   ├── transition-status.ts    # `createTransitionStatus` (`data-open`/`data-closed`/`data-starting-style`/`data-ending-style`)
│   ├── typeahead.ts            # `Intl.Collator`-based keyboard typeahead
│   ├── types.ts                # `BaseUIComponentProps`, `BaseUIEvent`, `NativeButtonProps`
│   ├── utils.ts                # `createId`, `callHandler`, `publishElement`, `mergeDefinedProps`
│   └── overlay/                # Headless overlay engine extracted from moraine#176
│       ├── aria-hide.ts        # `acquireAriaHideOutside`
│       ├── direction.ts        # `resolveDirection`
│       ├── dom.ts              # Shadow/slot-safe DOM traversal
│       ├── floating.ts         # `@floating-ui/dom` pipeline with Base UI CSS variables
│       ├── focus.ts            # `focusContent`, `focusTrigger`, `containFocusInContainer`
│       ├── outside-press.ts    # `createOutsidePressHandlers` (touch-scroll safe)
│       ├── overlay-stack.ts    # Nested overlay stack (`pushOverlayLayer`, `isTopOverlay`)
│       ├── placement.ts        # Side/align <-> Floating UI placement conversion
│       ├── scroll-into-view.ts # `scrollIntoViewWithin`
│       ├── scroll-lock.ts      # `acquireBodyScrollLock`
│       └── transform-origin.ts # `getTransformOrigin`
├── dialog/                 # `@subf/ui/dialog`
├── select/                 # `@subf/ui/select`
└── test-util/              # Solid 2 microtask-flushing `@solidjs/testing-library` wrapper
```

See [docs/architecture.md](./docs/architecture.md) for the full design rationale and Base UI mechanism mapping.

## Non-Negotiable Architecture Rules

### 1. Pure Headless — Zero Styling Layer
- Never add UnoCSS, Tailwind, CSS-in-JS, or `*.recipe.ts` files.
- Only functional inline styles are permitted (e.g., Floating UI positioning coordinates, visually-hidden `<input>`, CSS custom properties like `--nested-dialogs`, `--anchor-width`, `--available-width`, `--available-height`, `--transform-origin`).

### 2. SolidJS 2.0 Native Reactivity Only
- **Do not port** Base UI's React runtime adapters: no custom `Store` / `useStore`, no React `useRender` / `cloneElement`, and no Base UI `mergeProps`.
- Use SolidJS 2.0 primitives directly: `createSignal`, `createMemo`, `createStore`, `createProjection`, `createEffect(compute, apply)`, `merge`, `omit`, `untrack`, and `@solidjs/web` `dynamic()`.
- **Ref callbacks are assign-only:** Never attach event listeners, register transitions, or create effects inside a `ref` callback. Assign the DOM node to a signal (`setEl`) and manage side effects + returned cleanups in `createEffect(el, (node) => { ... })`.
- **Two-argument `createEffect(compute, apply)`:** Separate tracked reads (`compute`) from DOM side effects (`apply`). Always return cleanup functions directly from `apply`.
- **Microtask batching & `flush()`:** Rely on Solid 2's microtask flush during reactive updates. Only call `flush()` in unowned async callbacks (e.g., after `await computePosition(...)`) or inside test helpers.
- **Keep prop reads lazy:** When passing `internalProps` or `dataAttrs` to `renderBaseUIElement`, use property getters (`get 'aria-expanded'() { ... }`, `get 'data-open'() { ... }`) so Solid tracks each attribute fine-grainedly.
- **No accidental outer tracking in `render` props:** Parameterized `render={(props, state) => ...}` callbacks must execute inside `untrack(...)` (handled by `renderBaseUIElement`).

### 3. Base UI API, Behavior & DOM Parity
- **Compound namespace exports:** Every component directory must export `index.parts.ts` (`export { XxxRoot as Root } ...`) and `index.ts` (`export * as Xxx from './index.parts'` plus named component & type exports). Also expose a subpath entry in `package.json` and `tsdown.config.ts`.
- **Controlled / uncontrolled triples:** Use `createControllableValue` for every controllable prop (`open`/`defaultOpen`/`onOpenChange`, `value`/`defaultValue`/`onValueChange`).
- **Cancelable `eventDetails`:** Always pass a `createChangeEventDetails(REASONS.xxx, nativeEvent, triggerEl)` object as the second argument to change callbacks. Respect `details.isCanceled` before committing state or closing popups, and respect `details.isPropagationAllowed` before calling `event.stopPropagation()`.
- **Event handler chaining:** User handlers run **before** internal handlers via `composeBaseUIEventHandler`. If the user calls `event.preventBaseUIHandler()`, skip the internal handler. Note that `callHandler(event, handler)` takes `event` first and `handler` second.
- **Polymorphism boundary:** Support function `render={(props, state) => ...}` and `as` tag/component via `renderBaseUIElement`. Do **not** attempt React element cloning (`render={<a />}`).
- **Function `class` / `className` / `style`:** Every rendered part must support both static values and `(state) => ...` functions via `BaseUIComponentProps`.
- **DOM attribute semantics (Solid 2 HTML model):**
  - Boolean `data-*` attributes must be `''` when active and `undefined` when absent (never `'true'` / `'false'`).
  - `aria-*` boolean attributes must be explicit `'true'` / `'false'` or `undefined` as required by the ARIA spec.
  - Transition attributes must follow Base UI: `data-open`, `data-closed`, `data-starting-style`, `data-ending-style`.

## Testing Guidelines

- Tests run in `jsdom` via Vitest. `vitest.config.ts` aliases `@solidjs/testing-library` to `src/test-util/testing-library.ts`, which calls `flush()` after every `fireEvent` dispatch so DOM assertions observe settled Solid 2 state.
- Every component test suite must verify:
  1. Default & controlled/uncontrolled state transitions.
  2. Full ARIA roles and relationships (`aria-expanded`, `aria-controls`, `aria-labelledby`, `aria-describedby`, `aria-selected`, `aria-modal`, etc.).
  3. All `data-*` state attributes (`data-open`, `data-closed`, `data-popup-open`, `data-disabled`, `data-selected`, `data-highlighted`, `data-placeholder`, `data-side`, `data-align`, etc.).
  4. Keyboard interactions (arrows, Home/End, Enter/Space, Escape, Tab focus containment, Typeahead where applicable).
  5. Event details (`reason`, `details.cancel()`) and `event.preventBaseUIHandler()`.
  6. Function `class`/`style` and function `render` prop composition.

## Checklist for Adding a New Component

1. Inspect upstream `mui/base-ui` (`packages/react/src/<component>/`) for exact parts, props, `REASONS`, ARIA attributes, keyboard map, and `data-*` attributes.
2. Create `src/<component>/` with `<component>-context.ts`, one file per part (`<component>-<part>.tsx`), `index.parts.ts`, `index.ts`, and `<component>.test.tsx`.
3. Reuse `src/shared/` and `src/shared/overlay/` primitives; only add new shared helpers when at least two component families need them.
4. Register the subpath entry in `src/index.ts`, `tsdown.config.ts`, and `package.json` (`exports`).
5. Run `pnpm run test && pnpm run qa && pnpm run build` and confirm 0 warnings and 0 type errors.
