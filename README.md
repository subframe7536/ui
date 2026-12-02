# @subf/ui

Unstyled, accessible SolidJS 2.0 UI primitives aligned with [Base UI](https://base-ui.com) component props, keyboard behavior, ARIA contracts, `data-*` DOM attributes, file structure (`src/` mirrors `packages/react/src/`), and export surface — powered directly by SolidJS 2.0's fine-grained reactivity.

## Documentation

- [Agent & Review Guidelines](./AGENTS.md)
- [Architecture & Base UI Mapping](./docs/architecture.md)

## Exports

- `@subf/ui` — Root barrel (`Dialog`, `Select`, and public types)
- `@subf/ui/dialog` — `Dialog` namespace (`Dialog.Root`, `Dialog.Trigger`, `Dialog.Portal`, `Dialog.Backdrop`, `Dialog.Viewport`, `Dialog.Popup`, `Dialog.Title`, `Dialog.Description`, `Dialog.Close`), types, `*DataAttributes`, and `DialogPopupCssVariables`
- `@subf/ui/select` — `Select` namespace (`Select.Root`, `Select.Label`, `Select.Trigger`, `Select.Value`, `Select.Icon`, `Select.Portal`, `Select.Backdrop`, `Select.Positioner`, `Select.Popup`, `Select.List`, `Select.Item`, `Select.ItemText`, `Select.ItemIndicator`, `Select.Group`, `Select.GroupLabel`, `Select.Separator`, `Select.Arrow`), types, `*DataAttributes`, and `SelectPositionerCssVariables`
- `@subf/ui/types` — Public shared types (`BaseUIEvent`, `BaseUIChangeEventDetails`, `ComponentRenderFn`, `BaseUIComponentProps`, etc.)

## Development

```bash
pnpm install
pnpm run test
pnpm run qa
pnpm run build
```
