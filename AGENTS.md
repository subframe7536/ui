# AGENTS.md

Definitive engineering guidelines for coding agents working on **@subf/ui** (`subframe7536/ui`) — an unstyled, accessible SolidJS 2.0 UI primitive library aligned with [Base UI](https://base-ui.com) component props, keyboard behavior, ARIA contracts, `data-*` DOM attributes, file structure, and public export surface.

Current stage: **PoC / pre-1.0**. Prioritize strict `mui/base-ui` structural & export parity for effortless side-by-side auditing, paired with pure SolidJS 2.0 native reactivity internally.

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
- Scope: affected component or layer (`internals`, `overlay`, `dialog`, `select`, `types`, `docs`, etc.).
- Imperative English description, lowercase, no trailing period.

## Base UI File Structure & Export Parity Rules (Mandatory for Review)

**`src/` MUST mirror `mui/base-ui/packages/react/src/` 1:1** so reviewers can diff any component directly against upstream Base UI:

```text
src/                              <── mirrors mui/base-ui/packages/react/src/
├── index.ts                      <── `export * from './<component>'` + `export type * from './types'`
├── types/
│   └── index.ts                  <── public Base UI types (`@subf/ui/types`)
├── internals/                    <── internal SolidJS 2.0 primitives (NOT exported from root `src/index.ts`)
│   ├── controllable-value.ts
│   ├── create-context-provider.tsx
│   ├── element.tsx
│   ├── event-details.ts
│   ├── event-listener.ts
│   ├── events.ts
│   ├── hidden-input.tsx
│   ├── reasons.ts
│   ├── resolve-props.ts
│   ├── state-attributes.ts
│   ├── transition-status.ts
│   ├── typeahead.ts
│   ├── types.ts
│   ├── utils.ts
│   └── overlay/                  <── headless overlay engine (`@floating-ui/dom`, stack, focus, aria-hide, scroll-lock)
├── <component>/                  <── e.g. `dialog/`, `select/` (`@subf/ui/<component>`)
│   ├── index.ts                  <── namespace export + `export type *` + `*DataAttributes` / `*CssVariables`
│   ├── index.parts.ts            <── `export { <Component><Part> as <Part> } from './<part>/<Component><Part>'`
│   ├── root/
│   │   ├── <Component>Root.tsx
│   │   ├── <Component>RootContext.ts
│   │   └── <Component>Root.test.tsx
│   └── <part>/                   <── kebab-case directory per part (e.g. `trigger/`, `item-indicator/`)
│       ├── <Component><Part>.tsx             <── PascalCase component + merged `export namespace <Component><Part>`
│       ├── <Component><Part>DataAttributes.ts <── present when the part emits `data-*` attributes
│       └── <Component><Part>CssVars.ts        <── present when the part emits CSS custom properties
└── test-util/                    <── Solid 2 microtask-flushing `@solidjs/testing-library` wrapper
```

### Strict Rules for Every Component Directory

1. **One kebab-case folder per part, PascalCase filenames:**
   - Every part lives in `src/<component>/<part>/<Component><Part>.tsx` (e.g. `src/select/item-indicator/SelectItemIndicator.tsx`, `src/dialog/popup/DialogPopup.tsx`).
   - Context files sit alongside their owning part in PascalCase: `root/<Component>RootContext.ts`, `item/<Component>ItemContext.ts`, `group/<Component>GroupContext.ts`.
   - Never flatten component parts into `src/<component>/<component>-<part>.tsx`.
2. **Exact `index.parts.ts` format:**
   - Export each part aliased to its short name: `export { DialogPopup as Popup } from './popup/DialogPopup'`.
   - Do not export types, contexts, or helpers from `index.parts.ts`.
3. **Exact `index.ts` export surface (no flat runtime component exports):**
   - Namespace export: `export * as Dialog from './index.parts'`.
   - Type re-exports for every part: `export type * from './root/DialogRoot'`, etc.
   - Attribute & CSS var namespace exports matching upstream names:
     - `export * as <Component><Part>DataAttributes from './<part>/<Component><Part>DataAttributes'`
     - `export * as <Component><Part>CssVariables from './<part>/<Component><Part>CssVars'`
   - **Never** re-export flat runtime components (like `export { DialogRoot }`) from `src/<component>/index.ts`; consumers always import `Dialog.Root` (matching `@base-ui/react`).
4. **Merged TypeScript `namespace` on every part file:**
   - Every `<Component><Part>.tsx` MUST declare a merged `export namespace <Component><Part>` exporting `Props`, `State`, and (on `Root`) `Actions`, `ChangeEventReason`, `ChangeEventDetails` so `Dialog.Root.Props`, `Select.Popup.State`, etc. work identically to `@base-ui/react`.
5. **Root `src/index.ts` and `package.json` `exports`:**
   - `src/index.ts` only re-exports public components (`export * from './dialog'`) and `export type * from './types'`.
   - **Never** export `src/internals/*` from `src/index.ts` or `package.json` `exports`.
   - Every component must have a matching subpath entry in both `package.json` (`"./<component>"`) and `tsdown.config.ts`.
6. **Do NOT mirror React-only files from Base UI:**
   - Omit `store/` (`DialogStore.ts`, `select/store.ts`), `merge-props/`, and `use-render/` — those are replaced by SolidJS 2.0 native signals/memos/context and `src/internals/`.

See [docs/architecture.md](./docs/architecture.md) for the full Base UI -> SolidJS 2.0 mechanism mapping.

## Non-Negotiable Architecture Rules

### 1. Pure Headless — Zero Styling Layer
- Never add UnoCSS, Tailwind, CSS-in-JS, or `*.recipe.ts` files.
- Only functional inline styles are permitted (Floating UI positioning, visually-hidden `<input>`, CSS custom properties like `--nested-dialogs`, `--anchor-width`, `--anchor-height`, `--available-width`, `--available-height`, `--transform-origin`).

### 2. SolidJS 2.0 Native Reactivity Only
- **Do not port** Base UI's React runtime adapters: no custom `Store` / `useStore`, no React `useRender` / `cloneElement`, and no Base UI `mergeProps`.
- Use SolidJS 2.0 primitives directly: `createSignal`, `createMemo`, `createStore`, `createProjection`, `createEffect(compute, apply)`, `merge`, `omit`, `untrack`, and `@solidjs/web` `dynamic()`.
- **Ref callbacks are assign-only:** Never attach event listeners, register transitions, or create effects inside a `ref` callback. Assign the DOM node to a signal (`setEl`) and manage side effects + returned cleanups in `createEffect(el, (node) => { ... })`.
- **Two-argument `createEffect(compute, apply)`:** Separate tracked reads (`compute`) from DOM side effects (`apply`). Always return cleanup functions directly from `apply`.
- **Microtask batching & `flush()`:** Rely on Solid 2's microtask flush during reactive updates. Only call `flush()` in unowned async callbacks (e.g., after `await computePosition(...)`) or inside test helpers.
- **Keep prop reads lazy:** When passing `internalProps` or `dataAttrs` to `renderBaseUIElement`, use property getters (`get 'aria-expanded'() { ... }`, `get 'data-open'() { ... }`) so Solid tracks each attribute fine-grainedly.
- **No accidental outer tracking in `render` props:** Parameterized `render={(props, state) => ...}` callbacks must execute inside `untrack(...)` (handled by `renderBaseUIElement`).

### 3. Base UI API, Behavior & DOM Parity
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
- Colocate tests beside the part they verify (e.g. `src/dialog/root/DialogRoot.test.tsx`).
- Every component test suite must verify:
  1. Default & controlled/uncontrolled state transitions.
  2. Full ARIA roles and relationships (`aria-expanded`, `aria-controls`, `aria-labelledby`, `aria-describedby`, `aria-selected`, `aria-modal`, etc.).
  3. All `data-*` state attributes matching `*DataAttributes.ts`.
  4. Keyboard interactions (arrows, Home/End, Enter/Space, Escape, Tab focus containment, Typeahead where applicable).
  5. Event details (`reason`, `details.cancel()`) and `event.preventBaseUIHandler()`.
  6. Function `class`/`style` and function `render` prop composition.

## Checklist for Adding a New Component

1. Inspect upstream `mui/base-ui/packages/react/src/<component>/` for exact part folders, filenames, `index.ts`, `index.parts.ts`, `*DataAttributes.ts`, `*CssVars.ts`, props, `REASONS`, ARIA attributes, and keyboard map.
2. Mirror the directory layout under `src/<component>/` (omitting React-only `store/` files; use `<Component>RootContext.ts` + Solid 2 signals/memos instead).
3. Add merged `export namespace <Component><Part>` on every part file and verify `index.ts` exports match upstream.
4. Register the subpath entry in `src/index.ts`, `tsdown.config.ts`, and `package.json` (`exports`).
5. Run `pnpm run test && pnpm run qa && pnpm run build` and confirm 0 warnings and 0 type errors.
