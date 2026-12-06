# @subf/ui Architecture & Base UI Mapping

## 1. Design Philosophy

**@subf/ui** delivers unstyled, accessible SolidJS 2.0 UI primitives whose **external contract and directory layout** (`src/` mirroring `mui/base-ui/packages/react/src/`) align with [Base UI](https://base-ui.com), while its **internal runtime** is 100% native SolidJS 2.0 JSX and fine-grained reactivity.

Base UI's React implementation (`@base-ui/react`) carries several internal abstractions specifically designed to work around React's component-rerender model:

- A custom pub/sub `Store` + `useSyncExternalStore` + memoized selectors to avoid Context fan-out rerenders.
- `useRenderElement` + `React.cloneElement` to inject props into user-supplied JSX elements.
- `mergeProps` + `StateAttributesMapping` to clone and combine prop objects on every render pass.

In SolidJS 2.0, components execute once and the JSX compiler turns reactive expressions into fine-grained DOM bindings automatically. Instead of porting those React adapters (or wrapping every component in a `renderBaseUIElement` / `mergeClass` / `composeRefs` helper), **@subf/ui** writes native Solid 2.0 JSX directly in each part component and keeps `src/internals/` focused strictly on headless behavioral primitives.

## 2. Repository & Export Parity with Base UI

`src/` maps 1:1 to `mui/base-ui/packages/react/src/`:

- **Root entry (`src/index.ts`)**: Re-exports public component modules (`export * from './dialog'`, `export * from './select'`) and `export type * from './types'`. Never exports `src/internals/`.
- **Public types (`src/types/index.ts` -> `@subf/ui/types`)**: Exports `BaseUIEvent`, `BaseUIChangeEventDetails`, `BaseUIGenericEventDetails`, `BaseUIHighlightEventDetails`, `ComponentRenderFn`, `BaseUIComponentProps`, `NativeButtonProps`, etc.
- **Component modules (`src/<component>/` -> `@subf/ui/<component>`)**:
  - `index.parts.ts`: Exports short part names (`Root`, `Trigger`, `Popup`, ...).
  - `index.ts`: Exports `export * as <Component> from './index.parts'`, `export type *` from each part file, and `*DataAttributes` / `*CssVariables` namespaces (no flat runtime component exports).
  - `<part>/<Component><Part>.tsx`: One kebab-case folder per part, PascalCase file, merged `export namespace <Component><Part>` exposing `Props` / `State` / `Actions` / `ChangeEventReason` / `ChangeEventDetails`.

## 3. Base UI -> SolidJS 2.0 Mechanism Mapping

| Base UI (`@base-ui/react`)                      | `@subf/ui` (SolidJS 2.0)                                                                                                     | Notes & Intentional Boundaries                                                                                                                                                                                         |
| :---------------------------------------------- | :--------------------------------------------------------------------------------------------------------------------------- | :--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `Store` + `useStore` + selectors                | `createSignal`, `createMemo`, `createContextProvider`                                                                        | Fine-grained per-property tracking out of the box; no external subscription bridge.                                                                                                                                    |
| `useRenderElement` + `cloneElement`             | Direct Solid 2.0 JSX + shared `<Render defaultTag="..." render={props.render} state={state} />` (`src/internals/render.tsx`) | Zero `dynamic()` overhead on default tags; Solid's JSX compiler handles all reactive attribute getters automatically. React element cloning (`render={<a />}`) is omitted because Solid JSX eagerly creates DOM nodes. |
| `mergeProps` / `mergeClass` / `composeRefs`     | Solid 2 `omit()`, native `ref={[props.ref, internalRef]}`, native `class` (`ClassValue`), and explicit `composeHandlers()`   | Preserves per-property reactivity without wrapper proxies, `Object.keys` event scanning, or manual `get` descriptors.                                                                                                  |
| `useControlled`                                 | `createControllableValue` (`src/internals/controllable-value.ts`)                                                            | Supports Base UI's cancelable `eventDetails` (`details.isCanceled` aborts uncontrolled state commits).                                                                                                                 |
| `useTransitionStatus` + `useAnimationsFinished` | `createTransitionStatus` (`src/internals/transition-status.ts`)                                                              | Emits lazy `data-open`, `data-closed`, `data-starting-style`, `data-ending-style` and defers unmount until finite Web Animations (`element.getAnimations()`) settle.                                                   |
| `@floating-ui/react-dom` + popup hooks          | `@floating-ui/dom` + `src/internals/overlay/*`                                                                               | Shared positioning, overlay stack, focus containment, outside-press, scroll-lock, and `aria-hidden` management.                                                                                                        |

## 4. Internals Layer (`src/internals/`)

### 4.1 Native Solid 2.0 JSX Rendering Pattern

Each part component renders its default HTML tag directly with Solid 2.0 JSX primitives:

- `omit(props, ...)` strips component-specific and explicitly composed props (`render`, `class`, `style`, `ref`, handled events) before spreading `{...rest}` so user props override internal defaults.
- `ref={[props.ref, internalRef]}` leverages Solid 2.0's native nested ref array flattening.
- `class={typeof props.class === 'function' ? props.class(state()) : props.class}` supports both Solid 2.0 `ClassValue` (strings, conditional objects, nested arrays) and Base UI functional state styling without `mergeClass`.
- `style={typeof props.style === 'function' ? props.style(state()) : props.style}` supports CSS strings, kebab-case `JSX.CSSProperties`, and functional state styles.
- `state` is a lazy getter function (or shared `EMPTY_STATE` for stateless parts) so components that do not use `render` or functional `class`/`style` allocate zero extra memos.

### 4.2 Event Contract (`reasons.ts`, `event-details.ts`, `events.ts`)

1. **DOM-level interception (`event.preventBaseUIHandler()`)**: `composeHandlers(props.onClick, internalHandler)` invokes the user handler first and skips `internalHandler` if `baseUIHandlerPrevented` is `true` (and returns `internalHandler` directly with zero wrapper when `userHandler` is `undefined`).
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

1. **Element-style `render={<a />}`**: Omitted by design in SolidJS 2.0. Consumers use `render={(props, state) => <a {...props} />}`.
2. **Next Internal Primitives**: 2D Composite keyboard navigation, detached trigger handles (`createHandle`), and `Field` / `Form` context integration.
3. **Migration Waves**:
   - **Wave 1**: `Separator`, `Progress`, `Meter`, `Toggle`, `ToggleGroup`, `Switch`, `Checkbox`, `CheckboxGroup`, `Radio`, `RadioGroup`, `Collapsible`, `Accordion`, `Tabs`.
   - **Wave 2**: `AlertDialog`, `Popover`, `Tooltip`, `PreviewCard`, `Drawer`.
   - **Wave 3**: `Menu`, `ContextMenu`, `Menubar`, `Combobox`, `Autocomplete`, `NavigationMenu`, `NumberField`, `Slider`, `Toast`.
