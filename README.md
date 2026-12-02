# @subf/ui

Unstyled, accessible SolidJS 2.0 UI primitives aligned with [Base UI](https://base-ui.com) component props, keyboard behavior, ARIA contracts, and `data-*` DOM attributes — powered directly by SolidJS 2.0's fine-grained reactivity (no custom `Store`, `useRender`, or `mergeProps` runtime).

## Documentation

- [Architecture & Base UI Mapping](./docs/architecture.md)
- [Agent & Contributor Guidelines](./AGENTS.md)

## Overview

- **SolidJS 2.0 Native Reactivity**: Built on `createSignal`, `createMemo`, `createEffect(compute, apply)`, `merge`, `omit`, and `@solidjs/web` `dynamic()`.
- **Shared Headless Layer (`@subf/ui/shared`)**: Extracted and adapted from `subframe7536/moraine#176` (`feat/solid-2-migration`), stripped of styling recipes and extended with:
  - Base UI `REASONS` & cancelable `eventDetails` (`createChangeEventDetails`, `createGenericEventDetails`)
  - Right-to-left event handler chaining with `event.preventBaseUIHandler()`
  - `createTransitionStatus` (`data-open`, `data-closed`, `data-starting-style`, `data-ending-style` + Web Animations exit unmount)
  - `renderBaseUIElement` supporting `render={(props, state) => ...}`, `as`, and function `class`/`className`/`style`
  - `@floating-ui/dom` positioning, overlay stack, focus containment, aria-hide, scroll-lock, and typeahead primitives
- **PoC Components**:
  - `@subf/ui/dialog`: `Dialog.Root`, `Trigger`, `Portal`, `Backdrop`, `Viewport`, `Popup`, `Title`, `Description`, `Close`
  - `@subf/ui/select`: `Select.Root`, `Label`, `Trigger`, `Value`, `Icon`, `Portal`, `Backdrop`, `Positioner`, `Popup`, `List`, `Item`, `ItemText`, `ItemIndicator`, `Group`, `GroupLabel`, `Separator`, `Arrow`

## Development

```bash
pnpm install
pnpm run test
pnpm run qa
pnpm run build
```
