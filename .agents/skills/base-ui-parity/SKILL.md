---
name: base-ui-parity
description: End-to-end workflow for migrating new components from mui/base-ui to @subf/ui (SolidJS 2.0) or auditing and updating existing components, tests, exports, and docs for full Base UI parity.
---

# Base UI Parity Migration & Update Workflow

Use this workflow when porting a new component from `mui/base-ui` into `@subf/ui` (`subframe7536/ui`) or auditing and updating an existing component so its parts, props, ARIA contracts, `data-*` attributes, CSS variables, interactions, tests, and docs match upstream Base UI while remaining 100% native SolidJS 2.0 JSX.

Always follow `AGENTS.md` and `docs/architecture.md` as the source of truth for repository architecture.

## Phase 1: Fetch Upstream & Audit Parity Gaps

1. **Sparse-clone upstream `mui/base-ui`** into `/tmp/base-ui` (avoid cloning the full monorepo):

   ```bash
   git clone --filter=blob:none --no-checkout --depth=1 https://github.com/mui/base-ui.git /tmp/base-ui
   git -C /tmp/base-ui sparse-checkout init --cone
   git -C /tmp/base-ui sparse-checkout set packages/react/src/<component>
   git -C /tmp/base-ui checkout
   ```

   When checking shared popup/list/transition behavior, also add `packages/react/src/utils/popups` or `packages/react/src/internals` to sparse-checkout.

2. **Build a parity audit matrix** comparing `packages/react/src/<component>/` against `src/<component>/`:
   - **Parts & exports**: Every kebab-case part directory, `index.parts.ts`, `index.ts`, `*DataAttributes.ts`, `*CssVars.ts`, and detached trigger handles (`store/<Component>Handle.ts` when upstream exports `createHandle` / `Handle`).
   - **API surface**: Props, defaults, `REASONS`, cancelable `eventDetails`, `actionsRef`, and merged `export namespace <Component><Part>` (`Props`, `State`, `Actions`, `ChangeEventReason`, `ChangeEventDetails`).
   - **Behavior & DOM**: ARIA roles/relationships, `data-*` state hooks, CSS custom properties, keyboard navigation, typeahead, pointer/touch semantics, focus management, modal `aria-hidden`/scroll-lock, and exit transitions.
   - **Upstream test suites**: List every `*.test.tsx` in upstream `<component>/`. Classify each test file/case as:
     - **Migrate**: All component behavior, ARIA, style hooks, keyboard/pointer/touch, controlled/uncontrolled, render prop, and detached handle tests.
     - **Defer explicitly**: Cross-component integration tests targeting components not yet in `@subf/ui` (e.g., `Field`, `Form`, `Popover`, `Menu`, `Tooltip`), React-internal store tests (`store.test.tsx`), React element-cloning `render={<a />}` tests, or unexported experimental parts.

3. **Confirm scope when ambiguous**: If an update reveals missing sub-components (e.g. `ScrollUpArrow`/`ScrollDownArrow`, `createHandle`) or cross-component tests that must be deferred, confirm scope before editing.

## Phase 2: Implement Component Parity (Native SolidJS 2.0)

### 2.1 File Structure & Export Surface

Mirror `mui/base-ui/packages/react/src/<component>/` 1:1 under `src/<component>/`:

- One kebab-case folder per part (`src/<component>/<part>/<Component><Part>.tsx`).
- Context files live beside their owning part (`root/<Component>RootContext.ts`, `portal/<Component>PortalContext.ts`, etc.).
- `src/<component>/index.parts.ts` exports short names only (`export { DialogPopup as Popup } from './popup/DialogPopup'`).
- `src/<component>/index.ts` exports `export * as <Component> from './index.parts'`, `export type *` from each part, and `*DataAttributes` / `*CssVariables` namespaces. Never export flat runtime components.
- For a **new component**, register its subpath in:
  1. `src/index.ts` (`export * from './<component>'`)
  2. `tsdown.config.ts` (both ESM+DTS entry and `.jsx` entry)
  3. `package.json` (`exports["./<component>"]`)
- Never export `src/internals/*` from `src/index.ts` or `package.json`.
- Omit React-only adapters (`store/` pub-sub stores, `useRenderElement`, `mergeProps`, `composeRefs`, `mergeClass`). Keep `store/<Component>Handle.ts` only when implementing public `createHandle` / `Handle` APIs.

### 2.2 SolidJS 2.0 Implementation Rules & Pitfalls

- **Context creation**: Always use `createContextProvider` from `src/internals/create-context-provider.tsx` (SolidJS 2.0 `createContext` does not expose `.Provider`).
- **No reactive writes in owned scope (`REACTIVE_WRITE_IN_OWNED_SCOPE`)**: Never write signals synchronously inside a component body or `createMemo`. For synchronous registration (e.g. detached handle root attachment), push to a plain array/map synchronously and update reactive signals inside `createEffect`.
- **Direct JSX + local `<Render>` wrapper**:
  - Support `render` as a function (`untrack(() => props.render(p, state()))`), a string tag (`dynamic(() => props.render)`), or the default intrinsic tag.
  - Strip consumed props with `omit(props, ...)` before `{...rest}`.
  - When `nativeButton={false}` (or non-button tag), omit the HTML `disabled` attribute and emit `aria-disabled` + `data-disabled`, and remove `tabindex` when disabled.
  - Compose refs natively with `ref={[props.ref, internalRef]}` and events explicitly with `composeHandlers(props.onClick, internalHandler)`.
- **Actual DOM `id` sync & multi-instance cleanup guard**:
  - For label/title/description parts (`Dialog.Title`, `Dialog.Description`, `Select.Label`, `Select.GroupLabel`), read `node?.getAttribute('id') || undefined` inside `createEffect` so a custom `render={(p) => <h2 {...p} id="custom" />}` or `id={undefined}` stays accurate on `aria-labelledby` / `aria-describedby`.
  - Guard unmount cleanup with `if (domId && untrack(ctx.xxxId) === domId)` so an older unmounting instance never clears a newer instance's ID.
- **Exit transitions & positioning**:
  - Drive mount/unmount and `data-open` / `data-closed` / `data-starting-style` / `data-ending-style` with `createTransitionStatus`.
  - Keep floating positioners active and visible while `ctx.mounted()` (not just `ctx.open()`) so exit animations do not snap or jump before unmounting.
  - Preserve transient visual state (such as `Select` highlighted item) during exit transitions; reset highlight only after unmount or when re-opening.
  - When `Portal` uses `keepMounted`, apply `hidden={!ctx.mounted()}` on popup/backdrop elements so closed elements stay hidden from accessibility and layout.
- **Pointer, touch & Shadow DOM semantics**:
  - Ignore non-main button clicks (`event.button !== 0`) on triggers and outside-press handlers.
  - Use `event.composedPath()` in outside-press containment checks so Shadow DOM targets work properly.
  - Distinguish `pointerType === 'touch'` where Base UI does (e.g. highlight on touch `pointerdown`, ignore touch `pointermove` and `pointerleave` so scrolling and tapping behave natively on mobile).
- **Controlled state & event details**:
  - Use `createControllableValue` for every controlled/uncontrolled triple.
  - Emit `createChangeEventDetails(REASONS.xxx, nativeEvent, triggerEl)` and honor `details.isCanceled` and `details.isPropagationAllowed`.
- **Comments & JSDoc**: Migrate and preserve all upstream JSDoc comments on components, props, `State`, `*DataAttributes.ts`, `*CssVars.ts`, and non-obvious behavioral comments (adapting React wording to SolidJS 2.0).

## Phase 3: Migrate & Verify Test Suites

1. **Colocate tests** beside each part: `src/<component>/<part>/<Component><Part>.test.tsx` (plus `root/<Component>Root.detached-triggers.test.tsx` when detached handles exist).
2. **Follow `@subf/ui` testing patterns**:
   - Tests run in Vitest + `jsdom`; `@solidjs/testing-library` is aliased to `src/test-util/testing-library.ts`, which flushes Solid 2 microtasks after every `fireEvent`.
   - Call `flush()` from `solid-js` after direct signal writes (`setOpen(false); flush()`).
   - When an overlay is open with `modal={true}`, outside elements (including the trigger) are inside an `aria-hidden="true"` container—query them with `{ hidden: true }`.
3. **Required coverage per component**:
   - Default, controlled, and uncontrolled state transitions.
   - Full ARIA roles and ID wiring (`aria-expanded`, `aria-controls`, `aria-labelledby`, `aria-describedby`, `aria-selected`, `aria-modal`, `aria-readonly`, `aria-required`, `aria-disabled`).
   - All `data-*` attributes in `*DataAttributes.ts` and CSS vars in `*CssVars.ts`.
   - Keyboard navigation (Arrow keys, Home/End, Enter/Space, Escape, Tab focus trap, typeahead).
   - Pointer & touch interactions (hover highlight, touch tap/scroll, non-main button ignore, multi-touch outside-press).
   - `eventDetails.reason`, `details.cancel()`, `details.allowPropagation()`, `event.preventBaseUIHandler()`.
   - `keepMounted`, `initialFocus` / `finalFocus`, nested overlays, functional `class`/`style`, `ref` composition, and `render` prop (function and string tag).
4. **Never weaken assertions** or delete existing tests to make a refactor pass.

## Phase 4: Update Documentation & Demos

When adding a new component or new public parts/props:

1. Create or update live demos under `docs/src/demos/<component>/`.
   - For components like `Select` whose popup is unmounted initially, always pass `items` to `<Select.Root>` when using `defaultValue` so SSR and initial closed state display labels rather than raw values.
2. Create or update `docs/pages/components/<component>.mdx` with:
   - Interactive `<Demo>` blocks whose code fences match `docs/src/demos/<component>/*.tsx`.
   - Anatomy snippet and complete `<PropsTable>`, `<DataAttributesTable>`, and `<CssVarsTable>` entries.
3. For a **new component**, register the route in `docs/src/nav.ts` and update `docs/pages/components/roadmap.mdx`.

## Phase 5: Quality Gate & Commit

Run the complete local verification suite before pushing:

```bash
pnpm run qa          # oxlint --fix --max-warnings 0, oxfmt, tsrs --noEmit --fast
pnpm run test        # vitest run
pnpm run build       # tsdown (.jsx, .mjs, .d.mts)
pnpm run docs:build  # vite client + ssr + prerender
```

Confirm:

- `oxlint` reports **0 warnings and 0 errors**.
- All formatted files match `oxfmt` output verbatim (CI checks `git diff --exit-code` after `pnpm run qa`).
- Every test file and test case passes.
- Both library build (`tsdown`) and docs prerender build (`docs:build`) succeed.

Commit changes using Conventional Commits (`<type>(<scope>): <description>`, lowercase imperative English, no trailing period), grouping logical layers cleanly (e.g. `feat(<component>): ...`, `test(<component>): ...`, `docs(<component>): ...`).
