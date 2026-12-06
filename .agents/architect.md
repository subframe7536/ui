# @subf/ui Target Architecture & Base UI Dependency Graph

Complete target architecture and component dependency reference for **@subf/ui** (`subframe7536/ui`), mirroring the full [`mui/base-ui`](https://github.com/mui/base-ui) (`@base-ui/react`) component surface on native **SolidJS 2.0 JSX and fine-grained reactivity**.

For live migration status, verification baseline, and wave progress, see [`.agents/status.md`](./status.md). For local upstream and Solid 2.0 reference inspection, **always check the local git submodules in `ref/`** (`ref/base-ui`, `ref/kobalte`, `ref/moraine`) rather than fetching or cloning from remote.

---

## 1. Architectural Principles

1. **1:1 External Parity with Base UI**: Every public component directory, part name, `index.parts.ts` / `index.ts` export surface, prop signature, default value, `REASONS` / cancelable `eventDetails`, ARIA contract, `data-*` attribute (`*DataAttributes.ts`), CSS custom property (`*CssVars.ts`), and keyboard/pointer/touch behavior mirrors `ref/base-ui/packages/react/src/` (`mui/base-ui`).
2. **100% Native SolidJS 2.0 Internals**: Omit React-only runtime adapters (`merge-props`, `use-render`, `React.cloneElement`, external pub/sub `Store`/`useStore`). Use SolidJS 2.0 signals, memos, `createContextProvider`, `omit()`, native `ref={[...]}`, native `class` (`ClassValue`), explicit `composeHandlers()`, and direct JSX with the shared `<Render>` component (`src/internals/render.tsx`).
3. **Pure Headless (Zero Styling Layer)**: No CSS framework or visual styles in `src/`. Only functional inline styles (Floating UI coordinates, visually-hidden inputs, and Base UI CSS custom properties).
4. **Dual Package Build (`tsdown`)**: Every public subpath (`src/<component>/index.ts`) emits unbundled compiled ESM (`.mjs`), Solid JSX (`.jsx` under the `"solid"` export condition), and `.d.mts` declarations (`tsrs`). `src/internals/*` is strictly private.

---

## 2. Complete Layered Architecture

```text
@subf/ui (target full Base UI surface)
├── Layer 0: Public Types & Providers
│   ├── src/types/                  # Shared Base UI public types (@subf/ui/types)
│   ├── src/direction-provider/     # RTL / LTR direction context (DirectionProvider)
│   └── src/csp-provider/           # Content-Security-Policy nonce context (CSPProvider)
│
├── Layer 1: Private Headless Internals (src/internals/)
│   ├── Reactivity & Events
│   │   ├── create-context-provider # SolidJS 2.0 typed context provider helper
│   │   ├── controllable-value      # Controlled/uncontrolled triples + cancelable details
│   │   ├── event-details           # BaseUIChangeEventDetails / Generic / Highlight
│   │   ├── reasons                 # Canonical Base UI REASONS constants
│   │   ├── events                  # composeHandlers + event.preventBaseUIHandler()
│   │   ├── event-listener          # Managed DOM event subscriptions
│   │   ├── timeout-manager         # Cancellable timers (delays, press-and-hold, toast)
│   │   ├── highlight-projection    # O(1) pure signal-based highlighted item tracking (Menu/Select/Combobox)
│   │   ├── number-format           # Shared locale-aware Intl.NumberFormat & range formatting
│   │   └── utils / types           # createId, EMPTY_STATE, clamp, VISUALLY_HIDDEN_STYLE, BaseUIComponentProps
│   ├── Transition & Animation
│   │   └── transition-status       # data-open/closed/starting-style/ending-style + exit wait
│   ├── Form & Data Primitives
│   │   ├── hidden-input            # Visually-hidden native <input> for form submission
│   │   ├── labelable-provider      # Shared control id / label association
│   │   ├── field-root-context      # Field state (disabled, valid, dirty, touched, filled)
│   │   ├── form-context            # Form validation, errors, field registry coordination
│   │   ├── form-reset              # Native <form> reset event listener (zero-dependency)
│   │   ├── item-equality           # Custom value equality & label/value resolution
│   │   ├── filter                  # Locale-aware Intl.Collator filtering (Combobox/Autocomplete)
│   │   └── typeahead               # Incremental keyboard character-buffer matching
│   ├── Interaction & Navigation
│   │   ├── button-behavior         # Native vs non-native button keyboard/disabled semantics
│   │   ├── composite               # 1D/2D roving tabindex & aria-activedescendant navigation
│   │   └── press-and-hold          # Auto-repeating pointer hold (NumberField, ScrollArrow)
│   └── Overlay Engine (src/internals/overlay/)
│       ├── overlay-stack           # Per-document LIFO stack (nested Escape / outside-press)
│       ├── floating                # @floating-ui/dom autoUpdate + placement + CSS vars + direction/transformOrigin
│       ├── floating-context        # Owner-scoped OverlayPortalProvider & OverlayPositionerProvider
│       ├── positioner              # useOverlayPositioner, FloatingPortal/Arrow/Backdrop, computeActivationDirection
│       ├── hover                   # Shared hover open/close delays, safe-polygon corridor & pointer-events mask
│       ├── dismissal               # createOverlayDismissal (Escape/outside-press) & createOverlayChangeEventDetails
│       ├── root-state              # createDetachedOverlayRoot (open, transition, triggers, handles, renderChildren)
│       ├── placement               # Base UI side/align <-> Floating UI placement mapping
│       ├── focus                   # Composed-tree focusable scan, initial/finalFocus, Tab trap
│       ├── outside-press           # composedPath() Shadow DOM + touch-scroll-safe dismissal
│       ├── aria-hide               # Ref-counted aria-hidden="true" outside modal layers
│       ├── scroll-lock             # Ref-counted scrollbar-compensated body scroll lock
│       ├── scroll-into-view        # Active option scroll alignment
│       ├── safe-polygon            # Point-in-polygon diagonal hover corridor checks
│       ├── swipe-math              # Shared directional damping & transform extraction
│       ├── dom                     # Event target, platform & Shadow DOM helpers
│       └── handle                  # Detached trigger handle & reactive payload handoff pattern
│
├── Layer 2: Public Base UI Components (src/<component>/ -> @subf/ui/<component>)
│   ├── Display & Action (5):        Avatar, Button, Meter, Progress, Separator
│   ├── Form & Inputs (15):          Form, Field, Fieldset, Input, Checkbox, CheckboxGroup,
│   │                                Radio, RadioGroup, Switch, Toggle, ToggleGroup,
│   │                                NumberField, Slider, OTPField, PasswordField
│   ├── Disclosure & Layout (5):     Collapsible, Accordion, Tabs, Toolbar, ScrollArea
│   ├── Overlays & Feedback (7):     Dialog, AlertDialog, Drawer, Popover, Tooltip,
│   │                                PreviewCard, Toast
│   └── Menus & Pickers (7):         Select, Menu, ContextMenu, Menubar, NavigationMenu,
│                                    Combobox, Autocomplete
│
├── Layer 3: Docs, Demos & Automation
│   ├── docs/                       # solid-file-router + @subf/unocss + MDX + live demos
│   ├── .github/workflows/          # CI (qa + git diff + test) & Pages (main + PR previews)
│   └── .agents/                    # architect.md, status.md, plan.md, skills/base-ui-parity/
│
└── Reference Submodules (ref/, read-only local checkouts — ignored by oxlint/oxfmt & tsdown)
    ├── ref/base-ui/                # mui/base-ui (packages/react/src/, docs/src/app/(docs)/react/components/)
    ├── ref/kobalte/                # kobaltedev/kobalte v2 (packages/core/src/ Solid 2.0 primitives)
    └── ref/moraine/                # subframe7536/moraine (src/, docs/ companion Solid 2.0 patterns)
```

### 2.1 Local Reference Submodules (`ref/`)

Always inspect these local submodules directly instead of cloning or fetching from remote (if uninitialized on a fresh checkout, run `git submodule update --init --depth 1`):

| Local Path    | Upstream Repository    | Role in `@subf/ui` Development                                                                                                     |
| :------------ | :--------------------- | :--------------------------------------------------------------------------------------------------------------------------------- |
| `ref/base-ui` | `mui/base-ui`          | Canonical API/ARIA/`data-*`/CSS-var/keyboard/test/docs parity target (`ref/base-ui/packages/react/src/`, `ref/base-ui/docs/src/`). |
| `ref/kobalte` | `kobaltedev/kobalte`   | SolidJS 2.0 reactive primitives & DOM edge-case reference (`ref/kobalte/packages/core/src/`, adapted zero-dependency into `src/`). |
| `ref/moraine` | `subframe7536/moraine` | Author's companion SolidJS 2.0 UI library (`ref/moraine/src/`, `ref/moraine/docs/`) for JSX, testing, and docs conventions.        |

---

## 3. Complete Base UI Component Dependency Graph

### 3.1 Cross-Cutting Foundations

```text
DirectionProvider ──► direction-context ──► Tabs, Slider, Toolbar, ToggleGroup, Menu,
                                            Menubar, NavigationMenu, ScrollArea, Select,
                                            Popover, Tooltip, PreviewCard, Combobox

CSPProvider ────────► csp-context ────────► ScrollArea, Slider, NumberField (inline styles)

Form ───────────────► form-context ───────► Field ──► Fieldset
                                              │
                                              ▼ (field-root-context + labelable-provider)
                      Input, Checkbox, CheckboxGroup, RadioGroup, Switch, Select,
                      Slider, NumberField, OTPField, PasswordField, Combobox, Autocomplete
```

### 3.2 Component-to-Component & Shared Engine Dependencies

```text
button-behavior ────► Button, Toggle, Collapsible.Trigger, Dialog.Trigger, Popover.Trigger,
                      Menu.Trigger, Select.Trigger, Tabs.Tab, Toolbar.Button

composite (1D/2D) ──► ToggleGroup, RadioGroup, Tabs, Toolbar, Menu, Menubar,
                      NavigationMenu, Combobox, Autocomplete

transition-status ──► Collapsible, Accordion, Dialog, AlertDialog, Drawer, Popover,
                      Tooltip, PreviewCard, Select, Menu, ContextMenu, Menubar,
                      NavigationMenu, Combobox, Autocomplete, Toast

overlay-engine ─────► Dialog ──┬──► AlertDialog (alertdialog role, pointer dismissal off)
  (stack, focus,               └──► Drawer (swipe gestures, snap points, modal/non-modal)
   outside-press,     Popover, Tooltip (+ Provider delay group), PreviewCard, Toast
   aria-hide,         Select (floating + typeahead + hidden-input + scroll arrows)
   scroll-lock,       Menu ────┬──► ContextMenu (virtual pointer-coordinate anchor)
   floating)                   └──► Menubar (horizontal composite bar + hover switching)
                      NavigationMenu (shared viewport + hover/focus switching)
                      Combobox ───► Autocomplete (free-form input mode + filter)

Group / Parent-Child Component Pairs:
  Checkbox ─────────► CheckboxGroup (shared value[], allValues, parent indeterminate)
  Radio ────────────► RadioGroup (roving focus, shared name/value)
  Toggle ───────────► ToggleGroup (single/multiple pressed state + composite focus)
  Collapsible ──────► Accordion (coordinated single/multiple collapsible panels)
  Input ────────────► NumberField, PasswordField, Combobox, Autocomplete (input semantics)
```

### 3.3 Full Component-to-Primitive Matrix (All 39 Components + 2 Providers)

| Category                | Component / Utility | Direct Component Dependencies       | Core Internal Primitives Required                                                                                                                               |
| :---------------------- | :------------------ | :---------------------------------- | :-------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Providers**           | `CSPProvider`       | —                                   | `create-context-provider`, `csp-context`                                                                                                                        |
| **Providers**           | `DirectionProvider` | —                                   | `create-context-provider`, `direction-context`                                                                                                                  |
| **Display & Action**    | `Avatar`            | —                                   | `create-context-provider`, image load status state                                                                                                              |
| **Display & Action**    | `Button`            | —                                   | `button-behavior` (`nativeButton`, disabled, keyboard activation)                                                                                               |
| **Display & Action**    | `Meter`             | —                                   | `create-context-provider`, `labelable-provider`                                                                                                                 |
| **Display & Action**    | `Progress`          | —                                   | `create-context-provider`, `labelable-provider`                                                                                                                 |
| **Display & Action**    | `Separator`         | —                                   | Pure ARIA `separator` + orientation                                                                                                                             |
| **Form & Inputs**       | `Form`              | —                                   | `form-context`, native constraint validation, `errors` / `onFormSubmit`                                                                                         |
| **Form & Inputs**       | `Field`             | `Form` (optional)                   | `field-root-context`, `labelable-provider`, validity/dirty/touched/filled tracking                                                                              |
| **Form & Inputs**       | `Fieldset`          | `Form` (optional)                   | `create-context-provider`, legend `aria-labelledby`, group `disabled`                                                                                           |
| **Form & Inputs**       | `Input`             | `Field` (optional)                  | `controllable-value`, `field-root-context`                                                                                                                      |
| **Form & Inputs**       | `Checkbox`          | `Field`, `CheckboxGroup` (optional) | `controllable-value`, `hidden-input`, `button-behavior`                                                                                                         |
| **Form & Inputs**       | `CheckboxGroup`     | `Checkbox`, `Field` (optional)      | `controllable-value`, `create-context-provider` (parent/allValues)                                                                                              |
| **Form & Inputs**       | `Radio`             | `RadioGroup`                        | `button-behavior`, `create-context-provider`                                                                                                                    |
| **Form & Inputs**       | `RadioGroup`        | `Radio`, `Field` (optional)         | `controllable-value`, `hidden-input`, `composite`, `direction-context`                                                                                          |
| **Form & Inputs**       | `Switch`            | `Field` (optional)                  | `controllable-value`, `hidden-input`, `button-behavior`                                                                                                         |
| **Form & Inputs**       | `Toggle`            | `ToggleGroup` (optional)            | `controllable-value`, `button-behavior`                                                                                                                         |
| **Form & Inputs**       | `ToggleGroup`       | `Toggle`                            | `controllable-value`, `composite`, `direction-context`                                                                                                          |
| **Form & Inputs**       | `NumberField`       | `Input`, `Field` (optional)         | `controllable-value`, `press-and-hold`, `Intl.NumberFormat`, pointer-lock scrub                                                                                 |
| **Form & Inputs**       | `Slider`            | `Field` (optional)                  | `controllable-value`, `hidden-input`, `direction-context`, pointer drag & step math                                                                             |
| **Form & Inputs**       | `OTPField`          | `Field` (optional)                  | `controllable-value`, `hidden-input`, multi-slot focus/paste/backspace                                                                                          |
| **Form & Inputs**       | `PasswordField`     | `Input`, `Field` (optional)         | `controllable-value`, `button-behavior` (visibility toggle)                                                                                                     |
| **Disclosure & Layout** | `Collapsible`       | —                                   | `controllable-value`, `transition-status`, panel size CSS vars                                                                                                  |
| **Disclosure & Layout** | `Accordion`         | `Collapsible`                       | `controllable-value`, `composite` (header navigation), `direction-context`                                                                                      |
| **Disclosure & Layout** | `Tabs`              | —                                   | `controllable-value`, `composite`, `direction-context`, indicator rect CSS vars                                                                                 |
| **Disclosure & Layout** | `Toolbar`           | `Button`, `Separator` (optional)    | `composite`, `direction-context`                                                                                                                                |
| **Disclosure & Layout** | `ScrollArea`        | `DirectionProvider`, `CSPProvider`  | Scroll metrics, thumb drag, `timeout-manager`, overflow `data-*` hooks                                                                                          |
| **Overlays & Feedback** | `Dialog`            | —                                   | `overlay-stack`, `focus`, `outside-press`, `aria-hide`, `scroll-lock`, `transition-status`, `handle`                                                            |
| **Overlays & Feedback** | `AlertDialog`       | `Dialog` mechanics                  | Same as `Dialog` with `role="alertdialog"` and pointer dismissal disabled                                                                                       |
| **Overlays & Feedback** | `Drawer`            | `Dialog` mechanics                  | Same as `Dialog` + swipe gesture velocity/snap points + `handle`                                                                                                |
| **Overlays & Feedback** | `Popover`           | —                                   | `overlay-stack`, `floating`, `focus`, `outside-press`, `transition-status`, hover/click, `handle`                                                               |
| **Overlays & Feedback** | `Tooltip`           | —                                   | `floating`, `transition-status`, `timeout-manager`, delay group provider, `handle`                                                                              |
| **Overlays & Feedback** | `PreviewCard`       | —                                   | `floating`, `transition-status`, `timeout-manager`, hover/focus trigger, `handle`                                                                               |
| **Overlays & Feedback** | `Toast`             | —                                   | `transition-status`, `timeout-manager`, swipe-to-dismiss, imperative manager queue                                                                              |
| **Menus & Pickers**     | `Select`            | `Field` (optional)                  | `overlay-stack`, `floating`, `outside-press`, `aria-hide`, `scroll-lock`, `transition-status`, `typeahead`, `hidden-input`, `item-equality`, `scroll-into-view` |
| **Menus & Pickers**     | `Menu`              | `Menubar` / `ContextMenu` (opt.)    | `overlay-stack`, `floating`, `composite`, `typeahead`, `outside-press`, `transition-status`, nested submenus, `handle`                                          |
| **Menus & Pickers**     | `ContextMenu`       | `Menu`                              | Virtual anchor at pointer `(clientX, clientY)` + `contextmenu` trigger                                                                                          |
| **Menus & Pickers**     | `Menubar`           | `Menu`                              | Horizontal `composite` bar + hover-switch coordination across child `Menu`s                                                                                     |
| **Menus & Pickers**     | `NavigationMenu`    | —                                   | `floating`, `composite`, `transition-status`, `timeout-manager`, shared viewport & direction                                                                    |
| **Menus & Pickers**     | `Combobox`          | `Input`, `Field` (optional)         | `floating`, `composite`, `filter`, `item-equality`, `transition-status`, `hidden-input`, `scroll-into-view`                                                     |
| **Menus & Pickers**     | `Autocomplete`      | `Combobox`, `Input`, `Field` (opt.) | `Combobox` engine in free-form text mode + inline completion                                                                                                    |

---

## 4. Recommended Implementation Order (Dependency-Driven)

1. **Foundation Utilities & Overlay Engine**: `DirectionProvider`, `CSPProvider`, `internals/overlay/*`, `internals/transition-status`, `internals/controllable-value`, `internals/typeahead`, `internals/button-behavior`, `internals/composite`, `internals/timeout-manager`, `internals/labelable-provider`, `internals/field-root-context`, `internals/form-context`.
2. **Wave 1 — Leaf Primitives & Form Infrastructure**: `Separator`, `Avatar`, `Button`, `Progress`, `Meter`, `Form`, `Field`, `Fieldset`, `Input`, `Checkbox`, `CheckboxGroup`, `Radio`, `RadioGroup`, `Switch`, `Toggle`, `ToggleGroup`, `Collapsible`, `Accordion`, `Tabs`, `Toolbar`, `ScrollArea`.
3. **Wave 2 — Overlays & Feedback**: `Dialog`, `AlertDialog` _(depends on `Dialog` mechanics)_, `Drawer` _(depends on `Dialog` mechanics)_, `Popover`, `Tooltip`, `PreviewCard`, `Toast`.
4. **Wave 3 — Menus, Pickers & Advanced Inputs**: `Select`, `Menu`, `ContextMenu` _(depends on `Menu`)_, `Menubar` _(depends on `Menu`)_, `NavigationMenu`, `Combobox`, `Autocomplete` _(depends on `Combobox`)_, `NumberField`, `Slider`, `OTPField`, `PasswordField`.
