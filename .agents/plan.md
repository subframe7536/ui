# @subf/ui Executable Migration & Implementation Plan

This plan builds on [`.agents/status.md`](./status.md), the 41-module target architecture in [`.agents/architect.md`](./architect.md), [`AGENTS.md`](../AGENTS.md), and the 1:1 parity workflow in [`.agents/skills/base-ui-parity/SKILL.md`](./skills/base-ui-parity/SKILL.md). It breaks down the remaining **39 public modules (37 components + 2 providers)** and missing internal primitives into dependency-ordered, independently shippable milestones.

Implementation patterns draw from the repository's local commits and the read-only git submodules in `ref/` (**always check local `ref/` submodules directly instead of cloning or fetching from remote**; if uninitialized, run `git submodule update --init --depth 1`):

- **Latest `subframe7536/ui` commits** (`77b6bec` -> `795644b` -> `b868869` -> `7c0d428` -> `eb0421d`): pure SolidJS 2.0 native JSX, `render` polymorphism, deferred exit-animation checks, detached `Handle` registration, shared interaction/overlay primitives, and colocated test suites.
- **`ref/base-ui`** (`mui/base-ui`): canonical upstream component implementations (`ref/base-ui/packages/react/src/<component>/`), shared internals/utils (`ref/base-ui/packages/react/src/internals/` & `utils/`), unit/interaction test suites, and MDX docs/demos (`ref/base-ui/docs/src/app/(docs)/react/components/<component>/`).
- **`ref/kobalte`** (`kobaltedev/kobalte` v2, Solid 2.0, `ref/kobalte/packages/core/src/`): DOM-ordered collection registration, SSR ID fallbacks, `onSettled` layout measurements, native form reset listeners, safe-area hover polygons, and Solid 2.0 strict-mode safeguards — adapted natively into `src/internals/` while keeping `@subf/ui` **free of extra runtime dependencies (only `@floating-ui/dom`)** and without adopting `@solid-primitives/*` or `<Polymorphic as>`.
- **`ref/moraine`** (`subframe7536/moraine`, `ref/moraine/src/` & `ref/moraine/docs/`): companion SolidJS 2.0 component library conventions, test utilities, and documentation/demo patterns.

---

## 1. Current Baseline & Gaps

- **Shipped (PoC, 2 / 41)**: `Dialog` (10 test suites / 72 tests), `Select` (18 test suites), and `src/internals/` (11 core primitives + 11 overlay engine modules).
- **Verification baseline**: 29 test files / 139 tests passing; `pnpm run qa`, `pnpm run build`, and `pnpm run docs:build` (13 prerendered routes) all green.
- **Remaining gaps**:
  1. **Docs sync**: Missing MDX API tables and demos for `Dialog.createHandle` / `Dialog.Handle` and `Select.ScrollUpArrow` / `Select.ScrollDownArrow`; `docs/pages/components/roadmap.mdx` needs to match the full 41-module list in `.agents/architect.md`.
  2. **Deferred cross-component tests**: `Dialog` x (`Popover` / `Menu` / `Tooltip` / `Form`), and `Select` x (`Field` / `Form`).
  3. **Missing internal primitives**: `DirectionProvider`, `CSPProvider`, `internals/button-behavior`, `internals/composite`, `internals/timeout-manager`, `internals/press-and-hold`, `internals/labelable-provider`, `internals/form-reset`, `internals/field-root-context`, `internals/form-context`, `internals/item-equality`, `internals/filter`, `internals/overlay/handle`, `internals/overlay/safe-polygon`.
  4. **Remaining 37 public components**: Sequenced across Wave 1 (21) -> Wave 2 (6) -> Wave 3 (10).

---

## 2. SolidJS 2.0 Implementation Blueprint

### 2.1 Established Patterns from Latest `subframe7536/ui` Commits

1. **Direct native JSX + local `<Render>` wrapper**: Support `render` as an HTML tag string (`dynamic(() => props.render)`) or a render function (`untrack(() => props.render(p, state()))`). Strip consumed props with `omit(props, ...)`. For button parts, default `isNativeButton = false` when `render` is a non-`'button'` string tag.
2. **Native composition**: Use `ref={[props.ref, internalRef]}` and native `class` (`JSX.ClassValue` or `(state) => ClassValue`). Chain events explicitly with `composeHandlers(props.onXxx, internalHandler)` while honoring `event.preventBaseUIHandler()`. Use lazy `const state = () => ({ ... })` getters (or `EMPTY_STATE` for stateless parts).
3. **Exit transitions & floating stability (`b868869`)**:
   - Drive `data-open`, `data-closed`, `data-starting-style`, and `data-ending-style` with `createTransitionStatus`, deferring `getAnimations()` until `data-ending-style` flushes to the DOM.
   - Keep floating positioners active and preserve transient visual state (such as active item highlights) while `ctx.mounted()` is true; reset only after unmount or on re-open.
4. **Actual DOM `id` sync & multi-instance cleanup guard**: In label/title/description parts, read `node?.getAttribute('id') || undefined` inside `createEffect` and guard unmount cleanup with `if (domId && untrack(ctx.xxxId) === domId)`.
5. **Avoid `REACTIVE_WRITE_IN_OWNED_SCOPE` (`DialogHandle` pattern)**: Never write signals synchronously in a component body or `createMemo`. For detached handles, register into a plain array/Map synchronously (`registerRootSync`) and update reactive signals inside `createEffect` (`attachRoot`).
6. **Pointer, touch & Shadow DOM semantics**: Ignore non-main button clicks (`event.button !== 0`), use `event.composedPath()` for outside-press checks across Shadow DOM boundaries, and distinguish `pointerType === 'touch'` so mobile tap and scroll behave natively.

### 2.2 Adapted Patterns from `ref/kobalte` (Zero-Dependency `src/internals/` Equivalents)

1. **DOM-ordered collection registration** (cf. `ref/kobalte/packages/core/src/primitives/create-dom-collection/`):
   - Under Solid 2.0 microtask batching, concurrent `registerItem` calls must use functional setters (`setItems((prev) => ...)`) paired with `latest(items)` so earlier registrations are never overwritten.
   - Maintain DOM order via `compareDocumentPosition` (`findDOMIndex`) to power `internals/composite` (`RadioGroup`, `ToggleGroup`, `Tabs`, `Toolbar`, `Accordion`, `Menu`, `Menubar`, `Combobox`).
2. **SSR ID association fallback** (cf. `ref/kobalte/packages/core/src/form-control/create-form-control.tsx`):
   - Because `createEffect` does not run on the server, fall back to deterministic default IDs when `isServer` is true in `internals/labelable-provider` and `Field` so `for`, `aria-labelledby`, and `aria-describedby` are present in SSR HTML and hydrate without mismatches while client-registered DOM IDs take precedence.
3. **`onSettled` post-commit layout measurement** (cf. `ref/kobalte/packages/core/src/tabs/tabs-indicator.tsx`):
   - Use Solid 2.0 `onSettled` with `ResizeObserver` for DOM geometry reads (`Tabs.Indicator`, `Collapsible.Panel` / `Accordion.Panel` size CSS vars, `ScrollArea` metrics) to prevent first-frame flicker and `STRICT_READ_UNTRACKED` warnings.
4. **Native `<form>` reset listener** (cf. `createFormResetListener` usage in `ref/kobalte/packages/core/src/switch/switch-root.tsx`):
   - Add `src/internals/form-reset.ts` to listen for native `<form>` `reset` events and restore uncontrolled defaults across all form controls (`Input`, `Checkbox`, `CheckboxGroup`, `RadioGroup`, `Switch`, `Select`, `Slider`, `NumberField`, `OTPField`, `PasswordField`, `Combobox`).
5. **Hover safe-area polygon** (cf. `getTooltipSafeArea` in `ref/kobalte/packages/core/src/tooltip/utils.ts`):
   - Add `src/internals/overlay/safe-polygon.ts` to compute the anchor-to-floating safe triangle/polygon for diagonal pointer movement in `Tooltip`, `PreviewCard`, hover-triggered `Popover`, and nested `Menu` submenus.
6. **Solid 2.0 strict-mode guardrails**:
   - Wrap external callback notifications and handle reads in `untrack(...)` to prevent `STRICT_READ_UNTRACKED`.
   - Never invoke state-mutating callbacks inside `createMemo` (avoids `REACTIVE_WRITE_IN_OWNED_SCOPE`, as seen in Kobalte 2 `#769`).

---

## 3. Per-Milestone Definition of Done

Every milestone / PR must satisfy all 7 parity dimensions in `.agents/skills/base-ui-parity/SKILL.md`:

1. **1:1 file layout & export surface**: `src/<component>/<part>/<Component><Part>.tsx`, `index.parts.ts`, `index.ts`, merged `export namespace <Component><Part>`, `*DataAttributes.ts`, and `*CssVars.ts`; subpath registered in `src/index.ts`, `tsdown.config.ts` (ESM+DTS and `.jsx` entries), and `package.json` (`exports`).
2. **Full JSDoc & comments**: Preserve and migrate all upstream `mui/base-ui` JSDoc comments and behavioral notes (adapting React wording to SolidJS 2.0).
3. **Complete colocated tests**: Migrate all applicable upstream `*.test.tsx` suites beside each part, verifying controlled/uncontrolled state, ARIA, every `data-*` attribute and CSS var, keyboard map, pointer/touch, `eventDetails.cancel()` / `allowPropagation()`, `preventBaseUIHandler()`, and `render` (string tag and function). Use `flush()` for settled Solid 2 assertions.
4. **Complete MDX docs & demos**: Add `docs/pages/components/<component>.mdx` (Anatomy, all parts' `<PropsTable>`, `<DataAttributesTable>`, `<CssVarsTable>`, keyboard/a11y notes) and live demos in `docs/src/demos/<component>/*.tsx`; update `docs/src/nav.ts` and `docs/pages/components/roadmap.mdx`.
5. **Tracker sync**: Update `.agents/status.md` (shipped modules, test counts, deferred items) and check off the completed milestone below; update `.agents/architect.md` when adding new internal primitives.
6. **Clean quality gate**:

```bash
pnpm run qa && pnpm run test && pnpm run build && pnpm run docs:build
```

---

## 4. Phased Executable Roadmap

### Phase 0: Baseline Sync & Shared Foundations (Unblocks Waves 1-3)

- [x] **M0.1 Docs & Roadmap Sync**
  - Add `Dialog.createHandle` / `Dialog.Handle` API docs and detached-trigger demo to `docs/pages/components/dialog.mdx`.
  - Add `Select.ScrollUpArrow` / `Select.ScrollDownArrow` API docs and scrollable demo to `docs/pages/components/select.mdx`.
  - Sync `docs/pages/components/roadmap.mdx` with all 41 modules in `.agents/architect.md` (including `DirectionProvider`, `CSPProvider`, `Avatar`, `Button`, `Form`, `Field`, `Fieldset`, `Input`, `Toolbar`, `ScrollArea`, `OTPField`, `PasswordField`).

- [x] **M0.2 Layer 0 Global Context Providers (2 public modules)**
  - `src/direction-provider/` (`DirectionProvider`) + `src/internals/direction-context.ts`, wired into `src/internals/overlay/direction.ts`.
  - `src/csp-provider/` (`CSPProvider`) + `src/internals/csp-context.ts` for inline style `nonce` propagation (`ScrollArea`, `Slider`, `NumberField`).
  - Register subpaths, colocated tests, and docs.

- [x] **M0.3 Core Interaction & Overlay Internals**
  - `src/internals/button-behavior.ts`: Shared `nativeButton`, non-button `role="button"` / `tabindex` / `Enter`+`Space` activation, and `aria-disabled` / `data-disabled` semantics (reused by `Dialog.Trigger`, `Select.Trigger`, and all upcoming button parts).
  - `src/internals/timeout-manager.ts`: Cancellable timer manager (`Tooltip`, `PreviewCard`, `ScrollArea`, `Toast`, `NavigationMenu`).
  - `src/internals/composite.ts`: `ref/kobalte`-style DOM-ordered collection (functional setter + `latest()` + `compareDocumentPosition`) + 1D/2D roving tabindex & `aria-activedescendant` navigation, loop/skip-disabled rules, and RTL mirroring.
  - `src/internals/press-and-hold.ts`: Auto-repeating pointer hold controller (`NumberField`, `Select.ScrollArrow`).
  - `src/internals/overlay/handle.ts`: Extract generic detached-trigger handle base from `DialogHandle` for `AlertDialog`, `Drawer`, `Popover`, `Tooltip`, `PreviewCard`, and `Menu`.
  - `src/internals/overlay/safe-polygon.ts`: Anchor-to-floating safe hover polygon (adapted from `getTooltipSafeArea` in `ref/kobalte/packages/core/src/tooltip/utils.ts`).

- [x] **M0.4 Form & Data Retrieval Internals**
  - `src/internals/labelable-provider.tsx`: Shared control-to-label association with `isServer` SSR fallback IDs.
  - `src/internals/form-reset.ts`: Native `<form>` `reset` event listener for uncontrolled state reset.
  - `src/internals/field-root-context.ts` & `src/internals/form-context.ts`: Field state (`disabled`, `valid`, `dirty`, `touched`, `filled`, `focused`) and form validation/error coordination contracts.
  - `src/internals/item-equality.ts` & `src/internals/filter.ts`: Shared `isItemEqualToValue` / `itemToStringLabel` and `Intl.Collator` filtering engine (aligned with `Select`).

---

### Phase 1: Wave 1 — Leaf Primitives, Form Ecosystem & Disclosure/Layout (21 components)

- [x] **M1.1 Display & Action Leaf Components (5)**
  - `Separator` (`orientation` + ARIA `separator`)
  - `Button` (powered by `internals/button-behavior`, including `focusableWhenDisabled`)
  - `Avatar` (`Root`, `Image`, `Fallback` with image load state machine and SSR safety)
  - `Progress` (`Root`, `Label`, `Track`, `Indicator`, `Value` with `labelable-provider` and `Intl.NumberFormat`)
  - `Meter` (`Root`, `Label`, `Track`, `Indicator`, `Value`)

- [x] **M1.2 Form Infrastructure (4) + Unlock Deferred Tests**
  - `Form` (native constraint validation, external `errors`, `onClearErrors`, `onFormSubmit`, `validationMode`)
  - `Field` (`Root`, `Label`, `Control`, `Description`, `Error`, `Validity`, `Item`, wired to `field-root-context`, `labelable-provider`, `form-reset`)
  - `Fieldset` (`Root`, `Legend`, `aria-labelledby`, group `disabled`)
  - `Input` (`Field` integration, `onValueChange`, `REASONS`, `form-reset`)
  - **Unlock deferred tests**: Wire `Select` into `Field` / `Form` (including reset & validity state) and migrate deferred `Select` x `Field`/`Form` and `Dialog` x `Form` test suites.

- [x] **M1.3 Binary & Toggle Inputs (4)**
  - `Switch` (`Root`, `Thumb`, `HiddenInput`, `Field`, `form-reset`)
  - `Checkbox` (`Root`, `Indicator`, `indeterminate`, `parent`, `HiddenInput`, `Field`)
  - `CheckboxGroup` (shared `value[]`, `allValues`, parent indeterminate coordination)
  - `Toggle` (standalone or `ToggleGroup`-managed `aria-pressed` button)

- [x] **M1.4 Group Selection Inputs (3)**
  - `ToggleGroup` (single/multiple pressed state + `internals/composite` + `DirectionProvider`)
  - `Radio` (`Root`, `Indicator`)
  - `RadioGroup` (`HiddenInput`, `Field`, `form-reset`, `internals/composite` arrow selection & roving focus)

- [x] **M1.5 Disclosure & Navigation Layout (4)**
  - `Collapsible` (`Root`, `Trigger`, `Panel`, `createTransitionStatus`, `onSettled` panel size CSS vars `--collapsible-panel-height` / `--collapsible-panel-width`, `hiddenUntilFound`)
  - `Accordion` (`Root`, `Item`, `Header`, `Trigger`, `Panel`, reusing `Collapsible` mechanics + `internals/composite` header navigation)
  - `Tabs` (`Root`, `List`, `Tab`, `Indicator`, `Panel`, `internals/composite`, `activateOnFocus`, `onSettled` + `ResizeObserver` for `--active-tab-*` CSS vars)
  - `Toolbar` (`Root`, `Button`, `Link`, `Separator`, `Group`, `Input`, `internals/composite` + `DirectionProvider`)

- [x] **M1.6 Custom Scroll Container (1)**
  - `ScrollArea` (`Root`, `Viewport`, `Content`, `Scrollbar`, `Thumb`, `Corner`, wired to `DirectionProvider`, `CSPProvider`, `timeout-manager`, `ResizeObserver`, overflow `data-overflow-*` hooks, and thumb drag)

---

### Phase 2: Wave 2 — Overlays & Feedback (6 components)

- [x] **M2.1 Alert Dialog (1)**
  - `AlertDialog` (reuses `Dialog` primitives and `overlay/handle` with `role="alertdialog"`, pointer dismissal disabled by default, nesting, and detached triggers)

- [x] **M2.2 Anchored Popups & Tooltips (2) + Unlock Deferred Tests**
  - `Popover` (`Root`, `Trigger`, `Portal`, `Backdrop`, `Positioner`, `Popup`, `Arrow`, `Title`, `Description`, `Close`, `Viewport`, `createHandle`; click & hover triggers, `safe-polygon`, `modal`, `trap-focus`)
  - `Tooltip` (`Provider`, `Root`, `Trigger`, `Portal`, `Positioner`, `Popup`, `Arrow`, `Viewport`, `createHandle`; `timeout-manager` delay group warmup/cooldown, `safe-polygon`, hoverable popup)
  - **Unlock deferred tests**: Migrate deferred `Dialog` x `Popover` and `Dialog` x `Tooltip` cross-overlay nesting and focus-restoration tests.

- [x] **M2.3 Hover Preview & Swipe Drawer (2)**
  - `PreviewCard` (`Root`, `Trigger`, `Portal`, `Backdrop`, `Positioner`, `Popup`, `Arrow`, `Viewport`, `createHandle`; hover/focus delay + `safe-polygon`)
  - `Drawer` (reuses `Dialog` stack/focus/scroll-lock/handle mechanics + pointer swipe velocity, multi-directional `swipeDirection`, and `snapPoints`)

- [x] **M2.4 Imperative Toast Queue (1)**
  - `Toast` (`Provider`, `Portal`, `Viewport`, `Root`, `Content`, `Title`, `Description`, `Action`, `Close`, `Positioner`, `Arrow`, `createToastManager` / `useToastManager`; timer pause/resume queue inspired by `ref/kobalte/packages/core/src/toast/`, swipe-to-dismiss, `createTransitionStatus`, and ARIA live region)

---

### Phase 3: Wave 3 — Menus, Pickers & Advanced Inputs (10 components)

- [x] **M3.1 Menu Core (1) + Unlock Deferred Tests**
  - `Menu` (`Root`, `Trigger`, `Portal`, `Backdrop`, `Positioner`, `Popup`, `Arrow`, `Item`, `LinkItem`, `Group`, `GroupLabel`, `RadioGroup`, `RadioItem`, `RadioItemIndicator`, `CheckboxItem`, `CheckboxItemIndicator`, `Separator`, `SubmenuRoot`, `SubmenuTrigger`, `createHandle`)
  - Integrates `overlay-stack`, `floating`, `composite`, `typeahead`, `safe-polygon` nested submenus, and detached triggers.
  - **Unlock deferred tests**: Migrate deferred `Dialog` x `Menu` tests (clearing all remaining deferred `Dialog` and `Select` cross-component tests).

- [x] **M3.2 Menu Extensions (2)**
  - `ContextMenu` (built on `Menu`, `contextmenu` trigger, `(clientX, clientY)` virtual anchor positioning, touch long-press)
  - `Menubar` (built on `Menu` + horizontal `internals/composite` bar + hover-switch coordination)

- [x] **M3.3 Navigation Menu (1)**
  - `NavigationMenu` (`Root`, `List`, `Item`, `Trigger`, `Content`, `Link`, `Portal`, `Backdrop`, `Positioner`, `Popup`, `Viewport`, `Arrow`, `Icon`; shared viewport transitions, `data-activation-direction`, `timeout-manager`)

- [x] **M3.4 Filterable Pickers (2)**
  - `Combobox` (`Root`, `Value`, `Input`, `Trigger`, `Clear`, `Icon`, `Portal`, `Backdrop`, `Positioner`, `Popup`, `List`, `Empty`, `Status`, `Item`, `ItemIndicator`, `Group`, `GroupLabel`, `Separator`, `Collection`, `Row`, `Chips`, `Chip`, `ChipRemove`, `Arrow`; wired to `filter`, `item-equality`, `composite`, `Field`, `form-reset`, `scroll-into-view`)
  - `Autocomplete` (built on `Combobox` engine in free-form input mode with `inline` completion and `Field`/`Form` integration)

- [x] **M3.5 Specialized Inputs (4)**
  - `PasswordField` (`Root`, `Input`, `Toggle`, `Icon`, visibility toggle + `Field` integration)
  - `OTPField` (adapted from `ref/kobalte/packages/core/src/otp-field/` single hidden-input / slot-sync mechanics: multi-slot focus, paste splitting, backspace navigation, password-manager shift, `Field`/`form-reset`)
  - `Slider` (`Root`, `Control`, `Track`, `Indicator`, `Thumb`, `Value`, `Label`; single/range thumbs, RTL/`DirectionProvider`, pointer drag & step math, `HiddenInput`, `Field`)
  - `NumberField` (`Root`, `Group`, `Input`, `Increment`, `Decrement`, `ScrubArea`, `ScrubAreaCursor`; `press-and-hold`, `Intl.NumberFormat` locale parsing/formatting, Pointer Lock scrub, `Field`/`form-reset`)

---

### Phase 4: Pre-1.0 Hardening & Release Readiness

- [x] **M4.1 Full Cross-Component & SSR / Hydration Verification**
  - Confirm all 41 / 41 modules reach Base UI 1:1 parity with zero remaining deferred items in `.agents/status.md`.
  - Verify SSR prerendering and client hydration produce zero warnings/mismatches across all 41 modules and `docs:build` routes.

- [x] **M4.2 Package Exports & Release Checklist**
  - Audit `tsdown` output across all 41 subpaths (`.mjs`, `.jsx`, `.d.mts`, `sideEffects: false`, zero `internals` leaks).
  - Verify `docs/src/nav.ts`, `docs/pages/components/roadmap.mdx`, `README.md`, and `.agents/status.md` are fully aligned for `0.1.0` / `1.0.0` release.

---

## 5. Execution & Maintenance Protocol

1. **One milestone per PR**: Work strictly in dependency order. Split large components (`Menu`, `Combobox`, `NumberField`) into dedicated single-component PRs to keep reviews focused.
2. **Audit before coding**: At the start of each milestone, inspect the local submodules in `ref/` directly instead of cloning or fetching from remote: audit `ref/base-ui/packages/react/src/<component>/` and `ref/base-ui/docs/src/app/(docs)/react/components/<component>/` to build the full parity matrix per `.agents/skills/base-ui-parity/SKILL.md` (Phase 1), cross-check `ref/kobalte/packages/core/src/` when implementing complex Solid 2.0 reactivity or DOM edge cases, and consult `ref/moraine/src/` / `ref/moraine/docs/` for companion Solid 2.0 conventions.
3. **Update trackers on completion**: Check off the finished milestone (`- [x]`) in this file and update `.agents/status.md` (plus `.agents/architect.md` if new internal primitives were added) in the same PR.
