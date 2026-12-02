# @subf/ui Architecture

## 1. Design Philosophy

**@subf/ui** delivers unstyled, accessible SolidJS 2.0 UI primitives whose **external contract and directory layout** (`src/` mirroring `mui/base-ui/packages/react/src/`) align with [Base UI](https://base-ui.com), while its **internal runtime** is 100% native SolidJS 2.0 reactivity.

Base UI's React implementation (`@base-ui/react`) carries several internal abstractions specifically designed to work around React's component-rerender model:

- A custom pub/sub `Store` + `useSyncExternalStore` + memoized selectors to avoid Context fan-out rerenders.
- `useRenderElement` + `React.cloneElement` to inject props into user-supplied JSX elements.
- `mergeProps` to clone and combine prop objects on every render pass.

In SolidJS 2.0, components execute once and updates flow through fine-grained signals, memos, and lazy property getters. Instead of porting those React adapters, **@subf/ui** builds on the headless SolidJS 2.0 infrastructure extracted from `subframe7536/moraine#176` (`feat/solid-2-migration`), stripped of all styling/recipe layers and organized under `src/internals/` to match Base UI's repository structure.

## 2. Repository & Export Parity with Base UI

`src/` maps 1:1 to `mui/base-ui/packages/react/src/`:

- **Root entry (`src/index.ts`)**: Re-exports public component modules (`export * from './dialog'`, `export * from './select'`) and `export type * from './types'`. Never exports `src/internals/`.
- **Public types (`src/types/index.ts` -> `@subf/ui/types`)**: Exports `BaseUIEvent`, `BaseUIChangeEventDetails`, `BaseUIGenericEventDetails`, `BaseUIHighlightEventDetails`, `ComponentRenderFn`, `BaseUIComponentProps`, `NativeButtonProps`, etc.
- **Component modules (`src/<component>/` -> `@subf/ui/<component>`)**:
  - `index.parts.ts`: Exports short part names (`Root`, `Trigger`, `Popup`, ...).
  - `index.ts`: Exports `export * as <Component> from './index.parts'`, `export type *` from each part file, and `*DataAttributes` / `*CssVariables` namespaces (no flat runtime component exports).
  - `<part>/<Component><Part>.tsx`: One kebab-case folder per part, PascalCase file, merged `export namespace <Component><Part>` exposing `Props` / `State` / `Actions` / `ChangeEventReason` / `ChangeEventDetails`.

## 3. Base UI -> SolidJS 2.0 Mechanism Mapping

| Base UI (`@base-ui/react`) | `@subf/ui` (SolidJS 2.0) | Notes & Intentional Boundaries |
| :--- | :--- | :--- |
| `Store` + `useStore` + selectors | `createSignal`, `createMemo`, `createStore`, `createContextProvider` | Fine-grained per-property tracking out of the box; no external subscription bridge. |
| `useRenderElement` + `cloneElement` | `renderBaseUIElement` (`src/internals/element.tsx`) + `@solidjs/web` `dynamic()` | Supports `render={(props, state) => ...}` and `as` tag/component. React-style element cloning (`render={<a />}`) is intentionally omitted because Solid JSX eagerly creates DOM nodes. |
| `mergeProps` | Solid 2 `merge` / `omit` + `composeBaseUIEventHandler` + `mergeClass` / `mergeStyle` | Preserves reactive getters across merged sources while chaining event handlers right-to-left with `event.preventBaseUIHandler()`. |
| `useControlled` | `createControllableValue` (`src/internals/controllable-value.ts`) | Supports Base UI's cancelable `eventDetails` (`details.isCanceled` aborts uncontrolled state commits). |
| `useTransitionStatus` + `useAnimationsFinished` | `createTransitionStatus` (`src/internals/transition-status.ts`) | Emits lazy `data-open`, `data-closed`, `data-starting-style`, `data-ending-style` and defers unmount until finite Web Animations (`element.getAnimations()`) settle. |
| `@floating-ui/react-dom` + popup hooks | `@floating-ui/dom` + `src/internals/overlay/*` | Shared positioning, overlay stack, focus containment, outside-press, scroll-lock, and `aria-hidden` management. |

## 4. Internals Layer (`src/internals/`)

### 4.1 Element Rendering Pipeline (`element.tsx`)

Every rendered component part delegates DOM creation to `renderBaseUIElement`:

```text
internalProps (lazy getters: ARIA, role, tabIndex, internal handlers)
   + dataAttrs (lazy getters: data-open, data-selected, data-side, ...)
   + restUserProps (omit reserved keys via Solid `omit`)
   + eventOverrides (right-to-left chaining via `composeBaseUIEventHandler`)
   + resolved class/className & style (createMemo over state())
   + composed ref (internal signal setter + user ref)
        │
        ▼
  Solid `merge(...)`  ──► preserves reactive property descriptors
        │
        ├─ userProps.render is a function ─► untrack(() => render(mergedProps, state()))
        └─ otherwise ──────────────────────► dynamic(() => userProps.as ?? defaultTag, mergedProps)
```

### 4.2 Event Contract (`reasons.ts`, `event-details.ts`, `events.ts`)

1. **DOM-level interception (`event.preventBaseUIHandler()`)**: `composeBaseUIEventHandler(userHandler, internalHandler)` invokes `userHandler` first and skips `internalHandler` if `baseUIHandlerPrevented` is `true`.
2. **State-level interception (`eventDetails`)**: `createChangeEventDetails(reason, nativeEvent, triggerEl)` provides `cancel()` and `allowPropagation()` on change callbacks.

### 4.3 Transition Lifecycle (`transition-status.ts`)

`createTransitionStatus({ open, onOpenChangeComplete })` drives mounting and CSS transition hooks (`data-open`, `data-closed`, `data-starting-style`, `data-ending-style`) and defers Portal unmount until finite Web Animations (`element.getAnimations()`) finish.

### 4.4 Headless Overlay Engine (`src/internals/overlay/`)

- **`overlay-stack.ts`**: Per-document LIFO stack (`pushOverlayLayer`, `isTopOverlay`, `isInsideOverlayLayer`) for nested Escape and outside-press coordination.
- **`floating.ts`**: `@floating-ui/dom` `autoUpdate` + `computePosition` pipeline emitting Base UI CSS custom properties (`--anchor-width`, `--anchor-height`, `--available-width`, `--available-height`, `--transform-origin`).
- **`focus.ts`**: Composed-tree focusable discovery, `focusContent`, `focusTrigger`, and `containFocusInContainer` (`Tab` / `Shift+Tab` trap).
- **`outside-press.ts`**: Touch-scroll-safe pointer dismissal.
- **`aria-hide.ts` & `scroll-lock.ts`**: Reference-counted `aria-hidden="true"` and scrollbar-compensated scroll locking.

## 5. PoC Components

- **`src/dialog/` (`@subf/ui/dialog`)**: `Dialog.Root`, `Trigger`, `Portal`, `Backdrop`, `Viewport`, `Popup`, `Title`, `Description`, `Close` + `*DataAttributes` & `DialogPopupCssVariables`.
- **`src/select/` (`@subf/ui/select`)**: `Select.Root`, `Label`, `Trigger`, `Value`, `Icon`, `Portal`, `Backdrop`, `Positioner`, `Popup`, `List`, `Item`, `ItemText`, `ItemIndicator`, `Group`, `GroupLabel`, `Separator`, `Arrow` + `*DataAttributes` & `SelectPositionerCssVariables`.

## 6. Known Boundaries & Roadmap

1. **Element-style `render={<a />}`**: Omitted by design in SolidJS 2.0. Consumers use `render={(props, state) => <a {...props} />}` or `as="a"`.
2. **Next Internal Primitives**: 2D Composite keyboard navigation, detached trigger handles (`createHandle`), and `Field` / `Form` context integration.
3. **Migration Waves**:
   - **Wave 1**: `Separator`, `Progress`, `Meter`, `Toggle`, `ToggleGroup`, `Switch`, `Checkbox`, `CheckboxGroup`, `Radio`, `RadioGroup`, `Collapsible`, `Accordion`, `Tabs`.
   - **Wave 2**: `AlertDialog`, `Popover`, `Tooltip`, `PreviewCard`, `Drawer`.
   - **Wave 3**: `Menu`, `ContextMenu`, `Menubar`, `Combobox`, `Autocomplete`, `NavigationMenu`, `NumberField`, `Slider`, `Toast`.
