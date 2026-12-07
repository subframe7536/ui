# @subf/ui

Unstyled, accessible UI primitives built natively for **SolidJS 2.0**, inspired by [Base UI](https://base-ui.com) ergonomics.

- **Native SolidJS 2.0** — Direct Solid 2 JSX, fine-grained reactivity, `omit()` prop forwarding, and native ref arrays without React adapter overhead.
- **Zero shipped CSS** — Style with UnoCSS, Tailwind CSS, CSS Modules, or plain CSS via `data-*` state attributes, CSS variables, and functional `class`/`style` props.
- **Tree-shakeable** — Subpath entries for every module (`@subf/ui/<component>`) with `sideEffects: false` and only `@floating-ui/dom` as a runtime dependency.

## Quick Start

### Install

```bash
pnpm add @subf/ui solid-js @solidjs/web
```

### Usage

Import components from their subpath entry (recommended) or from `@subf/ui`:

```tsx
import { Dialog } from '@subf/ui/dialog'

export function App() {
  return (
    <Dialog.Root>
      <Dialog.Trigger class="rounded-lg border px-3.5 py-2 text-sm font-medium">
        Open dialog
      </Dialog.Trigger>

      <Dialog.Portal>
        <Dialog.Backdrop class="fixed inset-0 bg-black/40 transition-opacity data-[starting-style]:opacity-0 data-[ending-style]:opacity-0" />
        <Dialog.Viewport class="fixed inset-0 flex items-center justify-center p-4">
          <Dialog.Popup class="w-full max-w-md rounded-xl bg-white p-6 shadow-xl transition-all data-[starting-style]:(scale-95 opacity-0) data-[ending-style]:(scale-95 opacity-0)">
            <Dialog.Title class="text-base font-semibold">Notifications</Dialog.Title>
            <Dialog.Description class="mt-2 text-sm text-gray-600">
              You are all caught up.
            </Dialog.Description>
            <div class="mt-6 flex justify-end">
              <Dialog.Close class="rounded-lg border px-3 py-1.5 text-sm">Close</Dialog.Close>
            </div>
          </Dialog.Popup>
        </Dialog.Viewport>
      </Dialog.Portal>
    </Dialog.Root>
  )
}
```

## Documentation

Full component references, interactive demos, and guides are available at [subframe7536.github.io/ui](https://subframe7536.github.io/ui/).

## License

MIT
