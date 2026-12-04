# @subf/ui

Unstyled, accessible SolidJS 2.0 UI primitives aligned with [Base UI](https://base-ui.com) component props, keyboard behavior, ARIA contracts, `data-*` DOM attributes, file structure (`src/` mirrors `packages/react/src/`), and export surface — powered directly by SolidJS 2.0's fine-grained reactivity with zero styling in `src/` and only `@floating-ui/dom` as a runtime dependency.

## Coverage (41 / 41 Base UI Modules)

- **Providers (2)**: `CSPProvider`, `DirectionProvider`
- **Leaf & Display (5)**: `Avatar`, `Button`, `Meter`, `Progress`, `Separator`
- **Forms & Inputs (18)**: `Autocomplete`, `Checkbox`, `CheckboxGroup`, `Combobox`, `Field`, `Fieldset`, `Form`, `Input`, `NumberField`, `OTPField`, `PasswordField`, `Radio`, `RadioGroup`, `Select`, `Slider`, `Switch`, `Toggle`, `ToggleGroup`
- **Disclosure & Layout (5)**: `Accordion`, `Collapsible`, `ScrollArea`, `Tabs`, `Toolbar`
- **Overlays, Menus & Feedback (11)**: `AlertDialog`, `ContextMenu`, `Dialog`, `Drawer`, `Menu`, `Menubar`, `NavigationMenu`, `Popover`, `PreviewCard`, `Toast`, `Tooltip`

## Exports

- `@subf/ui` — Root barrel re-exporting all 41 public modules and shared public types
- `@subf/ui/<module>` — Dedicated subpath entry for every module (e.g. `@subf/ui/dialog`, `@subf/ui/select`, `@subf/ui/menu`, `@subf/ui/combobox`, `@subf/ui/slider`, `@subf/ui/toast`, `@subf/ui/direction-provider`, `@subf/ui/csp-provider`), shipping `.mjs`, `.jsx`, and `.d.mts` with `sideEffects: false`
- `@subf/ui/types` — Public shared types (`BaseUIEvent`, `BaseUIChangeEventDetails`, `ComponentRenderFn`, `BaseUIComponentProps`, etc.)

## Documentation

- [Agent & Review Guidelines](./AGENTS.md)
- [Architecture & Base UI Mapping](./docs/architecture.md)
- [Migration Status](./.agents/status.md)

## Development

```bash
pnpm install
pnpm run qa
pnpm run test
pnpm run build
pnpm run docs:build
pnpm run check:parity
```
