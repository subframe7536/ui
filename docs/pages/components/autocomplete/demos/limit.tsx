import type { JSX } from '@solidjs/web'
import { Autocomplete } from '@subf/ui/autocomplete'

const TAGS = [
  'accessibility',
  'animation',
  'aria',
  'combobox',
  'dialog',
  'drawer',
  'floating',
  'focus',
  'keyboard',
  'popover',
  'solidjs',
  'typescript',
]

export function LimitAutocompleteDemo(): JSX.Element {
  return (
    <Autocomplete.Root items={TAGS} limit={5}>
      <div class="flex flex-col gap-1.5">
        <label class="text-xs font-medium text-[var(--fg-muted)]">Tags (limited to 5)</label>
        <Autocomplete.Input
          placeholder="Filter tags..."
          class="h-9 w-64 rounded-lg border border-[var(--border)] bg-[var(--bg-elevated)] px-3 text-sm text-[var(--fg)] shadow-[var(--shadow-sm)] outline-none placeholder:text-[var(--fg-muted)] focus-visible:(outline-2 outline-[var(--ring)] outline-offset-2)"
        />
      </div>

      <Autocomplete.Portal>
        <Autocomplete.Positioner sideOffset={6} class="z-50 outline-none">
          <Autocomplete.Popup class="min-w-[var(--anchor-width)] origin-[var(--transform-origin)] rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] p-1 text-[var(--fg)] shadow-[var(--shadow-md)] transition-all duration-150 data-[starting-style]:(scale-95 opacity-0) data-[ending-style]:(scale-95 opacity-0)">
            <Autocomplete.Empty class="px-2.5 py-2 text-sm text-[var(--fg-muted)] empty:hidden">
              No tags found.
            </Autocomplete.Empty>
            <Autocomplete.List class="max-h-56 overflow-y-auto outline-none">
              {(item: string) => (
                <Autocomplete.Item
                  value={item}
                  class="flex cursor-pointer items-center rounded-lg px-2.5 py-1.5 text-sm outline-none select-none data-[highlighted]:(bg-[var(--accent)] text-[var(--accent-fg)])"
                >
                  #{item}
                </Autocomplete.Item>
              )}
            </Autocomplete.List>
          </Autocomplete.Popup>
        </Autocomplete.Positioner>
      </Autocomplete.Portal>
    </Autocomplete.Root>
  )
}
