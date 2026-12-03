# @subf/ui Migration Status & Progress

Live progress tracker for **@subf/ui** (`subframe7536/ui`). Coding agents **MUST** update this file whenever a component, internal primitive, test suite, or docs/demo milestone is completed or deferred.

For system architecture and dependency edges, see [`.agents/architect.md`](./architect.md).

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

## 3. Migration Roadmap Tracker

| Wave                                | Components                                                                                                                                                                               | Status      | Key Prerequisites / Notes                                                                                                   |
| :---------------------------------- | :--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | :---------- | :-------------------------------------------------------------------------------------------------------------------------- |
| **PoC**                             | `Dialog`, `Select`                                                                                                                                                                       | **Done**    | Detached triggers, scroll arrows, exit transitions, touch highlight, full colocated test suites                             |
| **Wave 1 — Form & Disclosure**      | `Separator`, `Progress`, `Meter`, `Toggle`, `ToggleGroup`, `Switch`, `Checkbox`, `CheckboxGroup`, `Radio`, `RadioGroup`, `Collapsible`, `Accordion`, `Tabs`, `Field`, `Fieldset`, `Form` | **Planned** | Add Composite 2D nav before `ToggleGroup`/`RadioGroup`/`Tabs`; `Field`/`Form` unlocks deferred `Select`/`Dialog` form tests |
| **Wave 2 — Overlays & Popups**      | `AlertDialog`, `Popover`, `Tooltip`, `PreviewCard`, `Drawer`                                                                                                                             | **Planned** | Reuses `overlay/*`, `transition-status`, and `DialogHandle` patterns; unlocks deferred `Dialog` cross-overlay tests         |
| **Wave 3 — Composite & Data Input** | `Menu`, `ContextMenu`, `Menubar`, `Combobox`, `Autocomplete`, `NavigationMenu`, `NumberField`, `Slider`, `Toast`, `Toolbar`, `ScrollArea`                                                | **Planned** | Depends on Composite 2D nav + `overlay/floating` + `typeahead` + `Field`                                                    |

---

## 4. Deferred Parity & Follow-Up Items

- **Dialog**: Cross-component tests with `Popover`, `Menu`, `Tooltip`, and `Form` (blocked until those components are migrated).
- **Select**: Cross-component tests with `Field` and `Form` (blocked until `Field`/`Form` are migrated), and experimental `SelectFilterRoot` (unexported upstream).
- **Docs sync**: Add dedicated demos and API reference entries in `docs/pages/components/dialog.mdx` and `docs/pages/components/select.mdx` for `Dialog.createHandle` / `Dialog.Handle` and `Select.ScrollUpArrow` / `Select.ScrollDownArrow`.
