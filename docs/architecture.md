# @subf/ui Architecture

## 1. Design Philosophy

**@subf/ui** delivers unstyled, accessible SolidJS 2.0 UI primitives whose **external contract** (component parts, props, keyboard interactions, ARIA semantics, and `data-*` DOM attributes) aligns with [Base UI](https://base-ui.com), while its **internal runtime** is 100% native SolidJS 2.0 reactivity.

Base UI's React implementation (`@base-ui/react`) carries several internal abstractions specifically designed to work around React's component-rerender model:

- A custom pub/sub `Store` + `useSyncExternalStore` + memoized selectors to avoid Context fan-out rerenders.
- `useRenderElement` + `React.cloneElement` to inject props into user-supplied JSX elements.
- `mergeProps` to clone and combine prop objects on every render pass.

In SolidJS 2.0, components execute once and updates flow through fine-grained signals, memos, and lazy property getters. Replicating those React abstractions in Solid adds overhead and fights the reactive graph. Instead, **@subf/ui** builds on the headless SolidJS 2.0 infrastructure extracted from `subframe7536/moraine#176` (`feat/solid-2-migration`), stripped of all styling/recipe layers and adapted to Base UI's behavioral and DOM contracts.

## 2. Base UI -> SolidJS 2.0 Mechanism Mapping

| Base UI (`@base-ui/react`) | `@subf/ui` (SolidJS 2.0) | Notes & Intentional Boundaries |
| :--- | :--- | :--- |
| `Store` + `useStore` + selectors | `createSignal`, `createMemo`, `createStore`, `createContextProvider` | Fine-grained per-property tracking out of the box; no external subscription bridge. |
| `useRenderElement` + `cloneElement` | `renderBaseUIElement` (`src/shared/element.tsx`) + `@solidjs/web` `dynamic()` | Supports `render={(props, state) => ...}` and `as` tag/component. React-style element cloning (`render={<a />}`) is intentionally omitted because Solid JSX eagerly creates DOM nodes. |
| `mergeProps` | Solid 2 `merge` / `omit` + `composeBaseUIEventHandler` + `mergeClass` / `mergeStyle` | Preserves reactive getters across merged sources while chaining event handlers right-to-left with `event.preventBaseUIHandler()`. |
| `useControlled` | `createControllableValue` (`src/shared/controllable-value.ts`) | Supports Base UI's cancelable `eventDetails` (`details.isCanceled` aborts uncontrolled state commits). |
| `useTransitionStatus` + `useAnimationsFinished` | `createTransitionStatus` (`src/shared/transition-status.ts`) | Emits lazy `data-open`, `data-closed`, `data-starting-style`, `data-ending-style` and defers unmount until finite Web Animations (`element.getAnimations()`) settle. |
| `@floating-ui/react-dom` + popup hooks | `@floating-ui/dom` + `src/shared/overlay/*` | Shared positioning, overlay stack, focus containment, outside-press, scroll-lock, and `aria-hidden` management. |

## 3. Shared Layer Architecture (`src/shared/`)

### 3.1 Element Rendering Pipeline (`element.tsx`)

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

Key properties of this pipeline:
- **Zero eager prop spreading** of reactive values: ARIA and `data-*` attributes stay lazy getters so toggling `highlighted` updates only `data-highlighted` and `tabIndex` without re-evaluating sibling bindings.
- **Setup-safe `render` prop**: Wrapping `render(mergedProps, state())` in `untrack()` prevents setup-phase reads from subscribing an outer computation, while DOM bindings inside the returned JSX still track `mergedProps` getters normally.

### 3.2 Event Contract (`reasons.ts`, `event-details.ts`, `events.ts`)

Base UI exposes two complementary interception mechanisms, both preserved in `@subf/ui`:

1. **DOM-level interception (`event.preventBaseUIHandler()`)**:
   - `ensureBaseUIEvent(event)` lazily defines `preventBaseUIHandler()` and `baseUIHandlerPrevented` on the native DOM event.
   - `composeBaseUIEventHandler(userHandler, internalHandler)` invokes `userHandler` first (supporting both functions and Solid `[fn, data]` bound handlers) and skips `internalHandler` if `baseUIHandlerPrevented` is `true`.
2. **State-level interception (`eventDetails`)**:
   - State transitions (`onOpenChange`, `onValueChange`) receive `createChangeEventDetails(reason, nativeEvent, triggerEl)`.
   - Calling `details.cancel()` prevents uncontrolled state updates and downstream actions (such as closing a single-select popup on item press).
   - Calling `details.allowPropagation()` opts out of `event.stopPropagation()` on Escape dismissal.

### 3.3 Transition Lifecycle (`transition-status.ts`)

`createTransitionStatus({ open, onOpenChangeComplete })` drives mounting and CSS transition hooks:

```text
Closed (mounted: false, status: 'idle')
  │ open() -> true
  ▼
Mounting (mounted: true, status: 'starting')  ──► data-open="" + data-starting-style=""
  │ next requestAnimationFrame
  ▼
Open (mounted: true, status: 'idle')          ──► data-open=""
  │ open() -> false
  ▼
Closing (mounted: true, status: 'ending')     ──► data-closed="" + data-ending-style=""
  │ all finite element.getAnimations() finish (or immediately if none)
  ▼
Closed (mounted: false, status: 'idle')       ──► unmounts Portal children
```

### 3.4 Headless Overlay Engine (`src/shared/overlay/`)

Extracted from `moraine#176` with theme and locale dependencies removed:

- **`overlay-stack.ts`**: Per-document LIFO stack (`pushOverlayLayer`, `isTopOverlay`, `isInsideOverlayLayer`). Ensures nested overlays (e.g. a Select inside a Dialog, or nested Dialogs) dismiss strictly top-down on `Escape` and treat descendant overlay interactions as "inside".
- **`floating.ts`**: `@floating-ui/dom` `autoUpdate` + `computePosition` pipeline with `offset`, `flip`, `shift`, `size`, `hide`, and `transformOrigin`. Writes Base UI CSS custom properties (`--anchor-width`, `--anchor-height`, `--available-width`, `--available-height`, `--transform-origin`) directly to the popup/positioner element and flushes placement updates via `flush()`.
- **`focus.ts`**: Composed-tree (Shadow DOM / slot aware) focusable element discovery, `focusContent`, `focusTrigger`, and `containFocusInContainer` (`Tab` / `Shift+Tab` trap).
- **`outside-press.ts`**: Pointer-based outside dismissal that distinguishes coarse-pointer (touch/pen) scroll gestures from taps.
- **`aria-hide.ts` & `scroll-lock.ts`**: Reference-counted `aria-hidden="true"` on outside siblings (with `MutationObserver` for dynamically inserted nodes) and scrollbar-width-compensated scroll locking.

## 4. PoC Component Architectures

### 4.1 Dialog (`src/dialog/`)

- **Parts**: `Root`, `Trigger`, `Portal`, `Backdrop`, `Viewport`, `Popup`, `Title`, `Description`, `Close`.
- **State & Coordination**:
  - `DialogRoot` owns controllable `open`, `transition`, `popupId`, `titleId`, `descriptionId`, `triggerElement`, `popupElement`, and `nestedOpenDialogCount`.
  - Uses `useOptionalDialogContext()` to detect parent dialogs: nested dialogs automatically set `data-nested` on inner `Popup`/`Viewport`, increment the parent's `nestedOpenDialogCount` (`data-nested-dialog-open` + `--nested-dialogs` CSS variable), and coordinate `Escape` dismissal via `overlay-stack.ts`.
  - Modal modes: `modal={true}` (scroll lock + `aria-hide` + `aria-modal="true"` + Tab trap), `modal="trap-focus"` (Tab trap only), `modal={false}` (non-modal).

### 4.2 Select (`src/select/`)

- **Parts**: `Root`, `Label`, `Trigger`, `Value`, `Icon`, `Portal`, `Backdrop`, `Positioner`, `Popup`, `List`, `Item`, `ItemText`, `ItemIndicator`, `Group`, `GroupLabel`, `Separator`, `Arrow`.
- **State & Coordination**:
  - `SelectRoot` supports both single (`Value | null`) and multi-select (`Array<Value>`) modes, custom equality (`isItemEqualToValue`), static `items` label lookup (for rendering `Select.Value` before the popup mounts), and a visually hidden `<input>` (`HiddenInput`) for native form submission and `required` validation.
  - **DOM-ordered Item Registry**: Each `SelectItem` registers itself on mount; `SelectRoot` sorts registered items using `Node.compareDocumentPosition` so keyboard navigation (`ArrowDown`, `ArrowUp`, `Home`, `End`, Typeahead) always follows visual DOM order even with dynamic `<For>` lists.
  - **Dynamic `listbox` role delegation**: Following Base UI, if `Select.List` is rendered inside `Select.Popup`, `Select.List` owns `role="listbox"` and `Select.Popup` switches to `role="presentation"`; otherwise `Select.Popup` itself renders `role="listbox"`.
  - **Positioning**: `Select.Positioner` binds `useFloatingPosition` to the trigger (or custom `anchor`) and publishes live `side` / `align` to `data-side` and `data-align` on `Positioner`, `Popup`, and `Arrow`.

## 5. Known Boundaries & Roadmap

1. **Element-style `render={<a />}`**: Omitted by design in SolidJS 2.0. Consumers use `render={(props, state) => <a {...props} />}` or `as="a"`.
2. **Next Shared Primitives to Add**:
   - 2D Composite keyboard navigation (for `Toolbar`, `Menubar`, grid-based pickers).
   - Detached trigger handles (`createHandle`) for multi-trigger `Dialog` / `Popover` / `Tooltip`.
   - `Field` / `Form` context integration (`data-valid`, `data-invalid`, `data-dirty`, `data-touched`).
3. **Component Migration Order**:
   - **Wave 1 (Non-overlay)**: `Separator`, `Progress`, `Meter`, `Toggle`, `ToggleGroup`, `Switch`, `Checkbox`, `CheckboxGroup`, `Radio`, `RadioGroup`, `Collapsible`, `Accordion`, `Tabs`.
   - **Wave 2 (Core Overlays)**: `AlertDialog`, `Popover`, `Tooltip`, `PreviewCard`, `Drawer`.
   - **Wave 3 (Complex Interactive)**: `Menu`, `ContextMenu`, `Menubar`, `Combobox`, `Autocomplete`, `NavigationMenu`, `NumberField`, `Slider`, `Toast`.
