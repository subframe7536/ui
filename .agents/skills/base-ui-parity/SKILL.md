---
name: base-ui-parity
description: End-to-end workflow for migrating new components from mui/base-ui to @subf/ui (SolidJS 2.0) or auditing and updating existing components, props, DOM attributes, a11y, keyboard events, tests, MDX docs, and demos for complete Base UI parity.
---

# Base UI Parity Migration & Update Workflow

Use this workflow when porting a new component from `mui/base-ui` into `@subf/ui` (`subframe7536/ui`) or auditing and updating an existing component for **complete, item-by-item Base UI parity** while keeping the implementation 100% native SolidJS 2.0 JSX.

Always follow `AGENTS.md` and `docs/architecture.md` as the source of truth for repository architecture.

## Mandatory Complete-Migration Bar (Zero Omissions)

Every component migration or parity update **MUST** achieve complete 1:1 coverage across all 7 dimensions—never ship a partial subset or omit secondary parts/props without explicit user approval:

1. **Every part & component prop**: Every public `<Component>.<Part>`, detached handle (`createHandle` / `Handle`), prop, default value, `State`, `Actions`, `REASONS`, cancelable `eventDetails`, and merged `export namespace <Component><Part>`.
2. **Every DOM attribute & CSS variable**: Every `data-*` attribute defined in upstream `*DataAttributes.ts`, every CSS custom property defined in `*CssVars.ts`, and all native/conditional HTML attributes (`id`, `role`, `hidden`, `disabled`, `tabindex`, `type`, etc.).
3. **Complete a11y contract**: Every ARIA role, dynamic relationship (`aria-expanded`, `aria-controls`, `aria-labelledby`, `aria-describedby`, `aria-activedescendant`, `aria-selected`, `aria-checked`, `aria-pressed`, `aria-modal`, `aria-readonly`, `aria-required`, `aria-disabled`, `aria-hidden`, `aria-multiselectable`, etc.), focus management (`initialFocus`, `finalFocus`, focus trap, focus restoration), and modal inertness/scroll-lock.
4. **Complete keyboard interaction map**: Every upstream keyboard binding and edge case (Arrow keys, `Home`/`End`, `PageUp`/`PageDown`, `Enter`/`Space`, `Escape`, `Tab`/`Shift+Tab`, loop/skip-disabled rules, open/closed typeahead, modifier guards, and propagation/cancelation behavior).
5. **Complete test suites**: Every applicable upstream `*.test.tsx` file and test case migrated to colocated `<Component><Part>.test.tsx` files with full assertions preserved.
6. **Complete MDX documentation**: Full `docs/pages/components/<component>.mdx` covering anatomy, all parts' `<PropsTable>`, `<DataAttributesTable>`, `<CssVarsTable>`, a11y/keyboard behavior, and navigation/roadmap registration.
7. **Complete interactive demos**: Every applicable example from upstream Base UI docs implemented as live SolidJS 2.0 demos under `docs/src/demos/<component>/*.tsx` and embedded in `<component>.mdx` with matching code blocks.

## Phase 1: Fetch Upstream & Build Complete Audit Matrix

1. **Sparse-clone upstream `mui/base-ui` source and docs** into `/tmp/base-ui` (avoid cloning the full monorepo):

   ```bash
   git clone --filter=blob:none --no-checkout --depth=1 https://github.com/mui/base-ui.git /tmp/base-ui
   git -C /tmp/base-ui sparse-checkout init --cone
   git -C /tmp/base-ui sparse-checkout set \
     packages/react/src/<component> \
     docs/src/app/(docs)/react/components/<component>
   git -C /tmp/base-ui checkout
   ```

   When checking shared popup/list/transition/composite behavior, also add `packages/react/src/utils/popups` or `packages/react/src/internals` to sparse-checkout.

2. **Audit every single item against `src/<component>/` and `docs/`**:
   - **Parts & exports**: Every kebab-case part directory, `index.parts.ts`, `index.ts`, `*DataAttributes.ts`, `*CssVars.ts`, and `store/<Component>Handle.ts`.
   - **Props & types**: Diff every prop name, type signature, default value, callback parameter (`eventDetails`, `reason`), and `State` field on every part.
   - **DOM attributes & CSS vars**: Verify every entry in `*DataAttributes.ts` and `*CssVars.ts` is emitted under the exact same state conditions.
   - **a11y & keyboard map**: Walk through every ARIA attribute and `onKeyDown` / `keydown` handler in upstream source and tests; list every key and state transition.
   - **Upstream test suites**: Enumerate every `*.test.tsx` file and every `it(...)` block in upstream `<component>/`. Classify each strictly as:
     - **Migrate (required)**: All component behavior, props, DOM attributes, a11y, keyboard, pointer/touch, transitions, controlled/uncontrolled, render prop, and detached handle tests.
     - **Defer only when blocked**: Cross-component integration tests for components not yet in `@subf/ui` (e.g. `Field`, `Form`, `Popover`, `Menu`, `Tooltip`), React-internal store tests (`store.test.tsx`), React element-cloning `render={<a />}` tests, or unexported experimental parts.
   - **Upstream docs & demos**: Enumerate every demo and API table in upstream `docs/src/app/(docs)/react/components/<component>/`.

3. **Confirm deferrals explicitly**: If any upstream sub-part or cross-component test cannot be ported yet due to missing external components, state the exact list and confirm scope before proceeding.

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
- **Direct JSX + shared `<Render>` component (`src/internals/render.tsx`)**:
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

## Phase 3: Complete Test Suite Migration

1. **Colocate tests** beside every part: `src/<component>/<part>/<Component><Part>.test.tsx` (plus `root/<Component>Root.detached-triggers.test.tsx` when detached handles exist).
2. **Follow `@subf/ui` testing patterns**:
   - Tests run in Vitest + `jsdom`; `@solidjs/testing-library` is aliased to `src/test-util/testing-library.ts`, which flushes Solid 2 microtasks after every `fireEvent`.
   - Call `flush()` from `solid-js` after direct signal writes (`setOpen(false); flush()`).
   - When an overlay is open with `modal={true}`, outside elements (including the trigger) are inside an `aria-hidden="true"` container—query them with `{ hidden: true }`.
3. **Verify 100% coverage across every migrated test case**:
   - Every part's default, controlled, and uncontrolled transitions and error messages when rendered outside its required context/portal.
   - Every ARIA role and attribute (`aria-*`) and dynamic ID cleanup.
   - Every `data-*` attribute in `*DataAttributes.ts` and CSS var in `*CssVars.ts`.
   - Every keyboard event and navigation rule (Arrow keys, `Home`/`End`, `PageUp`/`PageDown`, `Enter`/`Space`, `Escape`, `Tab`/`Shift+Tab`, disabled skipping, typeahead).
   - Every pointer & touch interaction (hover highlight, touch tap/scroll, non-main button ignore, multi-touch outside-press, Shadow DOM outside-press).
   - `eventDetails.reason`, `details.cancel()`, `details.allowPropagation()`, `event.preventBaseUIHandler()`.
   - `keepMounted`, `initialFocus` / `finalFocus`, nested overlays, functional `class`/`style`, `ref` composition, and `render` prop (function and string tag).
4. **Never weaken assertions** or delete existing tests to make a refactor pass.

## Phase 4: Complete MDX Documentation & Demos Migration

1. **Migrate all applicable demos** under `docs/src/demos/<component>/*.tsx` using `@subf/ui/<component>` and UnoCSS:
   - Cover the primary usage plus every feature demo (controlled, grouped/disabled, multiple, nested, detached triggers, scroll arrows, transitions, etc.).
   - For components like `Select` whose popup is unmounted initially, always pass `items` to `<Select.Root>` when using `defaultValue` so SSR and initial closed state display labels rather than raw values.
   - Verify prerendered HTML renders the expected initial label/state without hydration mismatches.
2. **Write complete `docs/pages/components/<component>.mdx`**:
   - Interactive `<Demo>` blocks for every demo file, with code fences kept 1:1 in sync with `docs/src/demos/<component>/*.tsx`.
   - Complete **Anatomy** snippet showing all parts.
   - Complete **API Reference** documenting **every part** with `<PropsTable>`, `<DataAttributesTable>`, and `<CssVarsTable>` matching the implemented TypeScript definitions and `*DataAttributes.ts` / `*CssVars.ts`.
   - Document keyboard interactions and accessibility notes where applicable.
3. **Update docs navigation, roadmap & agent trackers**:
   - Register the component page in `docs/src/nav.ts`.
   - Update status in `docs/pages/components/roadmap.mdx`.
   - Update `.agents/status.md` (shipped modules, test baseline, wave status, deferred items) and `.agents/architect.md` (when adding new internal primitives or dependency edges).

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
- Every migrated test file and test case passes.
- Both library build (`tsdown`) and docs prerender build (`docs:build`) succeed.

Commit changes using Conventional Commits (`<type>(<scope>): <description>`, lowercase imperative English, no trailing period), grouping logical layers cleanly (e.g. `feat(<component>): ...`, `test(<component>): ...`, `docs(<component>): ...`).
