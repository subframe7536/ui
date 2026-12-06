# AGENTS.md

Definitive engineering guidelines for coding agents working on **@subf/ui** (`subframe7536/ui`) — an unstyled, accessible SolidJS 2.0 UI primitive library aligned with [Base UI](https://base-ui.com) component props, keyboard behavior, ARIA contracts, `data-*` DOM attributes, file structure, and public export surface.

Current stage: **PoC / pre-1.0**. Prioritize strict `mui/base-ui` structural & export parity for effortless side-by-side auditing, paired with pure SolidJS 2.0 native JSX & reactivity internally.

> **DO NOT USE SUBAGENT UNLESS EXPLICIT REQUIRED**

## Essential Commands

Use `pnpm` for package management and script execution.

- `pnpm run test` — Run Vitest unit & interaction tests once (`vitest run`).
- `pnpm run qa` — Run `oxlint`, `oxfmt --check`, and `tsc --noEmit` via `tsrs`.
- `pnpm run build` — Build ESM + `.jsx` + `.d.mts` bundles via `tsdown`.
- `pnpm run lint:fix` / `pnpm run fmt` — Auto-fix lint and formatting issues.

Before committing or opening a PR, always verify `pnpm run test && pnpm run qa && pnpm run build` pass cleanly.

## Commit Convention

Follow Conventional Commits: `<type>(<scope>): <description>`.

- Types: `feat`, `fix`, `refactor`, `docs`, `test`, `style`, `perf`, `build`, `ci`, `chore`, `revert`.
- Scope: affected component or layer (`internals`, `overlay`, `dialog`, `select`, `types`, `docs`, `ci`, etc.).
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
│   ├── event-details.ts
│   ├── event-listener.ts
│   ├── events.ts
│   ├── hidden-input.tsx
│   ├── reasons.ts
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
│       ├── <Component><Part>.test.tsx        <── colocated tests for this part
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
   - Omit `store/` (`DialogStore.ts`, `select/store.ts`), `merge-props/`, `use-render/`, and wrapper helpers like `renderBaseUIElement`, `mergeClass`, `mergeStyle`, or `composeRefs` — use SolidJS 2.0 native JSX, signals/memos/context, `omit`, `ref={[...]}`, and `class` (`ClassValue`) directly.
7. **Preserve ALL comments and test cases (Mandatory):**
   - **Comments & JSDoc:** Preserve and migrate all JSDoc comments on components, props, `State` interfaces, `*DataAttributes.ts`, `*CssVars.ts`, and non-obvious inline behavioral comments from upstream `mui/base-ui` (adapting only React-specific wording to Solid 2.0). Never strip existing JSDoc or explanatory comments during refactoring or porting.
   - **Test cases:** Preserve all existing unit/interaction tests and migrate corresponding colocated test suites (`<Component><Part>.test.tsx`) from upstream `mui/base-ui` whenever porting or modifying a component. Never delete or weaken test assertions to make a refactor pass.

Agent working references (keep up to date on every migration or architectural change):

- **[.agents/architect.md](./.agents/architect.md)** — System architecture, layered directory layout, and internal/cross-component dependency graph.
- **[.agents/status.md](./.agents/status.md)** — Live component migration status, verification baseline, roadmap tracker, and deferred parity items (**MUST** be maintained and updated whenever a component, internal primitive, test suite, or docs milestone changes).
- **[.agents/skills/base-ui-parity/SKILL.md](./.agents/skills/base-ui-parity/SKILL.md)** — End-to-end Base UI 1:1 parity migration & update workflow.
- **[docs/architecture.md](./docs/architecture.md)** — Public Base UI -> SolidJS 2.0 mechanism mapping.

## Non-Negotiable Architecture Rules

### 1. Pure Headless — Zero Styling Layer

- Never add UnoCSS, Tailwind, CSS-in-JS, or `*.recipe.ts` files.
- Only functional inline styles are permitted (Floating UI positioning, visually-hidden `<input>`, CSS custom properties like `--nested-dialogs`, `--anchor-width`, `--anchor-height`, `--available-width`, `--available-height`, `--transform-origin`).

### 2. SolidJS 2.0 Native JSX & Reactivity Only

- **Do not port** Base UI's React runtime adapters: no custom `Store` / `useStore`, no React `useRender` / `cloneElement`, no `renderBaseUIElement`, no `mergeClass` / `mergeStyle` / `composeRefs` wrappers.
- **Direct JSX in every part:** Render native JSX elements directly (`<button>`, `<div>`, `<h2>`, `<p>`, `<span>`), using `omit(props, ...)` to strip consumed props and letting the Solid compiler emit fine-grained attribute updates.
- **Native `ref` & `class` composition:** Use Solid 2.0's native `ref={[props.ref, internalRef]}` array flattening and native `class` (`JSX.ClassValue` strings/objects/arrays) with inline functional evaluation (`typeof props.class === 'function' ? props.class(state()) : props.class`).
- **Explicit event chaining:** Use `composeHandlers(props.onClick, internalHandler)` directly on the specific JSX event props a part handles — never scan `Object.keys` dynamically.
- **No accidental outer tracking in `render` props:** Parameterized `render={(props, state) => ...}` callbacks must execute inside `untrack(...)` via the shared `<Render>` component (`src/internals/render.tsx`).
- **Lazy state accessors:** Use plain getter functions `const state = () => ({ ... })` (or `EMPTY_STATE` for stateless parts) rather than eagerly allocating `createMemo` objects on every component instance.

### 3. Base UI API, Behavior & DOM Parity

- **Controlled / uncontrolled triples:** Use `createControllableValue` for every controllable prop (`open`/`defaultOpen`/`onOpenChange`, `value`/`defaultValue`/`onValueChange`).
- **Cancelable `eventDetails`:** Always pass a `createChangeEventDetails(REASONS.xxx, nativeEvent, triggerEl)` object as the second argument to change callbacks. Respect `details.isCanceled` before committing state or closing popups, and respect `details.isPropagationAllowed` before calling `event.stopPropagation()`.
- **Event handler chaining:** User handlers run **before** internal handlers via `composeHandlers`. If the user calls `event.preventBaseUIHandler()`, skip the internal handler. Note that `callHandler(event, handler)` takes `event` first and `handler` second.
- **Transition lifecycle:** Overlay popups and backdrops must use `createTransitionStatus` so `data-open`, `data-closed`, `data-starting-style`, and `data-ending-style` follow Base UI semantics and exit animations finish before unmounting.
- **Nested overlays:** Always register open overlays with `pushOverlayLayer` and gate `Escape` / outside-press dismissal with `isTopOverlay` and `isInsideOverlayLayer`.

## Testing Guidelines

- Tests run in `jsdom` via Vitest. `vitest.config.ts` aliases `@solidjs/testing-library` to `src/test-util/testing-library.ts`, which calls `flush()` after every `fireEvent` dispatch so DOM assertions observe settled Solid 2 state.
- Colocate tests beside the part they verify (e.g. `src/dialog/root/DialogRoot.test.tsx`, `src/dialog/trigger/DialogTrigger.test.tsx`, `src/dialog/popup/DialogPopup.test.tsx`).
- Every component test suite must preserve all existing assertions and verify:
  1. Default & controlled/uncontrolled state transitions.
  2. Full ARIA roles and relationships (`aria-expanded`, `aria-controls`, `aria-labelledby`, `aria-describedby`, `aria-selected`, `aria-modal`, etc.).
  3. All `data-*` state attributes matching `*DataAttributes.ts`.
  4. Keyboard interactions (arrows, Home/End, Enter/Space, Escape, Tab focus containment, Typeahead where applicable).
  5. Event details (`reason`, `details.cancel()`, `details.allowPropagation()`) and `event.preventBaseUIHandler()`.
  6. Function `class`/`style`, Solid 2 `class` array/object values, `ref` composition, and function `render` prop composition.

## Checklist for Adding a New Component

1. Inspect upstream `mui/base-ui/packages/react/src/<component>/` for exact part folders, filenames, `index.ts`, `index.parts.ts`, `*DataAttributes.ts`, `*CssVars.ts`, JSDoc comments, tests, props, `REASONS`, ARIA attributes, and keyboard map.
2. Mirror the directory layout under `src/<component>/` (omitting React-only `store/` files; use `<Component>RootContext.ts` + Solid 2 signals/memos and native JSX directly).
3. Preserve all JSDoc comments on components, props, data attributes, and CSS variables, and migrate colocated `<Component><Part>.test.tsx` test suites.
4. Add merged `export namespace <Component><Part>` on every part file and verify `index.ts` exports match upstream.
5. Register the subpath entry in `src/index.ts`, `tsdown.config.ts`, and `package.json` (`exports`).
6. Run `pnpm run test && pnpm run qa && pnpm run build` and confirm 0 warnings and 0 type errors.
