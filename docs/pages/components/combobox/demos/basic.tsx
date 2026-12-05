import type { JSX } from '@solidjs/web'
import { Combobox } from '@subf/ui/combobox'

const FRUITS = ['Apple', 'Banana', 'Blueberry', 'Cherry', 'Grape', 'Mango', 'Orange', 'Peach']

export function BasicComboboxDemo(): JSX.Element {
  return (
    <Combobox.Root items={FRUITS}>
      <div class="flex flex-col gap-1.5">
        <Combobox.Label class="text-xs font-medium text-[var(--fg-muted)]">
          Choose a fruit
        </Combobox.Label>
        <Combobox.InputGroup class="relative inline-flex h-9 w-64 items-center rounded-lg border border-[var(--border)] bg-[var(--bg-elevated)] shadow-[var(--shadow-sm)] focus-within:(outline-2 outline-[var(--ring)] outline-offset-2)">
          <Combobox.Input
            placeholder="e.g. Apple"
            class="h-full w-full bg-transparent px-3 pr-14 text-sm text-[var(--fg)] outline-none placeholder:text-[var(--fg-muted)]"
          />
          <div class="absolute right-1.5 flex items-center gap-0.5">
            <Combobox.Clear
              aria-label="Clear selection"
              class="inline-flex size-6 cursor-pointer items-center justify-center rounded text-[var(--fg-muted)] hover:bg-[var(--bg-hover)] hover:text-[var(--fg)]"
            >
              <span class="i-lucide:x size-3.5" />
            </Combobox.Clear>
            <Combobox.Trigger
              aria-label="Open popup"
              class="inline-flex size-6 cursor-pointer items-center justify-center rounded text-[var(--fg-muted)] hover:bg-[var(--bg-hover)] hover:text-[var(--fg)]"
            >
              <Combobox.Icon class="flex transition-transform duration-150 data-[popup-open]:rotate-180">
                <span class="i-lucide:chevron-down size-4" />
              </Combobox.Icon>
            </Combobox.Trigger>
          </div>
        </Combobox.InputGroup>
      </div>

      <Combobox.Portal>
        <Combobox.Positioner sideOffset={6} class="z-50 outline-none">
          <Combobox.Popup class="min-w-[var(--anchor-width)] origin-[var(--transform-origin)] rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] p-1 text-[var(--fg)] shadow-[var(--shadow-md)] transition-all duration-150 data-[starting-style]:(scale-95 opacity-0) data-[ending-style]:(scale-95 opacity-0)">
            <Combobox.Empty class="px-2.5 py-2 text-sm text-[var(--fg-muted)] empty:hidden">
              No fruits found.
            </Combobox.Empty>
            <Combobox.List class="max-h-60 overflow-y-auto outline-none">
              {(item: string) => (
                <Combobox.Item
                  value={item}
                  class="grid cursor-pointer grid-cols-[1rem_1fr] items-center gap-2 rounded-lg px-2.5 py-1.5 text-sm outline-none select-none data-[highlighted]:(bg-[var(--accent)] text-[var(--accent-fg)])"
                >
                  <Combobox.ItemIndicator class="col-start-1 flex items-center justify-center">
                    <span class="i-lucide:check size-3.5" />
                  </Combobox.ItemIndicator>
                  <span class="col-start-2">{item}</span>
                </Combobox.Item>
              )}
            </Combobox.List>
          </Combobox.Popup>
        </Combobox.Positioner>
      </Combobox.Portal>
    </Combobox.Root>
  )
}
