# @subf/ui Migration Status & Progress

Live progress tracker for **@subf/ui** (`subframe7536/ui`). Coding agents **MUST** update this file whenever a component, internal primitive, test suite, or docs/demo milestone is completed or deferred.

For the complete Base UI target architecture and component dependency graph, see [`.agents/architect.md`](./architect.md).

---

## 1. Verification Baseline

- **Tests (`pnpm run test`)**: **29 test files / 139 tests passing**
- **QA (`pnpm run qa`)**: `oxlint` 0 warnings / 0 errors, `oxfmt` clean, `tsrs --noEmit --fast` clean
- **Library Build (`pnpm run build`)**: Passing (`tsdown` dual `.mjs` + `.jsx` + `.d.mts`)
- **Docs Build (`pnpm run docs:build`)**: Passing (13 prerendered routes, GitHub Pages + PR branch preview active)

---

## 2. Shipped Modules

| Module                  | Subpath           | Parts / Scope                                                                                                                                                                                                          | Test Suites                                   | Docs & Demos                                 | Parity Status                                                                                             |
| :---------------------- | :---------------- | :--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | :-------------------------------------------- | :------------------------------------------- | :-------------------------------------------------------------------------------------------------------- |
| `internals` & `overlay` | _(private)_       | 11 core + 11 overlay modules                                                                                                                                                                                           | 1 suite (`transition-status.test.tsx`)        | `docs/architecture.md`                       | Active foundation                                                                                         |
| `Dialog`                | `@subf/ui/dialog` | `Root`, `Trigger`, `Portal`, `Backdrop`, `Viewport`, `Popup`, `Title`, `Description`, `Close`, `Handle` / `createHandle`                                                                                               | 10 suites (72 tests, incl. detached triggers) | `docs/pages/components/dialog.mdx` + 3 demos | **Base UI parity complete** _(cross-component `Popover`/`Menu`/`Tooltip`/`Form` tests deferred)_          |
| `Select`                | `@subf/ui/select` | `Root`, `Label`, `Trigger`, `Value`, `Icon`, `Portal`, `Backdrop`, `Positioner`, `Popup`, `List`, `Item`, `ItemText`, `ItemIndicator`, `Group`, `GroupLabel`, `Separator`, `Arrow`, `ScrollUpArrow`, `ScrollDownArrow` | 18 suites                                     | `docs/pages/components/select.mdx` + 3 demos | **Base UI parity complete** _(cross-component `Field`/`Form` & experimental `FilterRoot` tests deferred)_ |

---

## 3. Complete Base UI Migration Tracker (2 / 41 Shipped)

| Wave                                      | Components & Providers                                                                                                                                                                                                                         | Status      | Key Prerequisites / Notes                                                                                                     |
| :---------------------------------------- | :--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | :---------- | :---------------------------------------------------------------------------------------------------------------------------- |
| **PoC**                                   | `Dialog`, `Select`                                                                                                                                                                                                                             | **Done**    | Detached triggers, scroll arrows, exit transitions, touch highlight, full colocated test suites                               |
| **Foundations**                           | `DirectionProvider`, `CSPProvider`, `internals/composite`, `internals/button-behavior`, `internals/timeout-manager`, `internals/field-root-context`, `internals/form-context`                                                                  | **Planned** | Unblocks Wave 1–3 components and deferred `Field`/`Form` cross-component tests                                                |
| **Wave 1 — Leaf, Form & Disclosure (21)** | `Separator`, `Avatar`, `Button`, `Progress`, `Meter`, `Form`, `Field`, `Fieldset`, `Input`, `Checkbox`, `CheckboxGroup`, `Radio`, `RadioGroup`, `Switch`, `Toggle`, `ToggleGroup`, `Collapsible`, `Accordion`, `Tabs`, `Toolbar`, `ScrollArea` | **Planned** | `Field`/`Form` unlocks deferred `Select`/`Dialog` form tests; `Composite` unlocks `RadioGroup`/`ToggleGroup`/`Tabs`/`Toolbar` |
| **Wave 2 — Overlays & Feedback (6)**      | `AlertDialog`, `Popover`, `Tooltip`, `PreviewCard`, `Drawer`, `Toast`                                                                                                                                                                          | **Planned** | Reuses `overlay/*`, `transition-status`, and `DialogHandle` patterns; unlocks deferred `Dialog` cross-overlay tests           |
| **Wave 3 — Menus & Advanced Inputs (10)** | `Menu`, `ContextMenu`, `Menubar`, `NavigationMenu`, `Combobox`, `Autocomplete`, `NumberField`, `Slider`, `OTPField`, `PasswordField`                                                                                                           | **Planned** | Depends on `Composite`, `overlay/floating`, `typeahead`, `filter`, `press-and-hold`, and `Field`                              |

---

## 4. Deferred Parity & Follow-Up Items

- **Dialog**: Cross-component tests with `Popover`, `Menu`, `Tooltip`, and `Form` (blocked until those components are migrated).
- **Select**: Cross-component tests with `Field` and `Form` (blocked until `Field`/`Form` are migrated), and experimental `SelectFilterRoot` (unexported upstream).
- **Docs sync**: Add dedicated demos and API reference entries in `docs/pages/components/dialog.mdx` and `docs/pages/components/select.mdx` for `Dialog.createHandle` / `Dialog.Handle` and `Select.ScrollUpArrow` / `Select.ScrollDownArrow`.
