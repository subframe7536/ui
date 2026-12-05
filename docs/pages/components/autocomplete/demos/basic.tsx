import type { JSX } from '@solidjs/web'
import { Autocomplete } from '@subf/ui/autocomplete'

const FRAMEWORKS = [
  'SolidJS',
  'TypeScript',
  'Vite',
  'Vitest',
  'Floating UI',
  'UnoCSS',
  'Oxlint',
  'Oxfmt',
]

export function BasicAutocompleteDemo(): JSX.Element {
  return (
    <Autocomplete.Root items={FRAMEWORKS}>
      <div class="flex flex-col gap-1.5">
        <label class="text-xs font-medium text-[var(--fg-muted)]">Search ecosystem</label>
        <Autocomplete.InputGroup class="relative inline-flex h-9 w-64 items-center rounded-lg border border-[var(--border)] bg-[var(--bg-elevated)] shadow-[var(--shadow-sm)] focus-within:(outline-2 outline-[var(--ring)] outline-offset-2)">
          <Autocomplete.Input
            placeholder="e.g. SolidJS"
            class="h-full w-full bg-transparent px-3 pr-8 text-sm text-[var(--fg)] outline-none placeholder:text-[var(--fg-muted)]"
          />
          <Autocomplete.Clear
            aria-label="Clear search"
            class="absolute right-1.5 inline-flex size-6 cursor-pointer items-center justify-center rounded text-[var(--fg-muted)] hover:bg-[var(--bg-hover)] hover:text-[var(--fg)]"
          >
            <span class="i-lucide:x size-3.5" />
          </Autocomplete.Clear>
        </Autocomplete.InputGroup>
      </div>

      <Autocomplete.Portal>
        <Autocomplete.Positioner sideOffset={6} class="z-50 outline-none">
          <Autocomplete.Popup class="min-w-[var(--anchor-width)] origin-[var(--transform-origin)] rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] p-1 text-[var(--fg)] shadow-[var(--shadow-md)] transition-all duration-150 data-[starting-style]:(scale-95 opacity-0) data-[ending-style]:(scale-95 opacity-0)">
            <Autocomplete.Empty class="px-2.5 py-2 text-sm text-[var(--fg-muted)] empty:hidden">
              No matching suggestions.
            </Autocomplete.Empty>
            <Autocomplete.List class="max-h-60 overflow-y-auto outline-none">
              {(item: string) => (
                <Autocomplete.Item
                  value={item}
                  class="flex cursor-pointer items-center rounded-lg px-2.5 py-1.5 text-sm outline-none select-none data-[highlighted]:(bg-[var(--accent)] text-[var(--accent-fg)])"
                >
                  {item}
                </Autocomplete.Item>
              )}
            </Autocomplete.List>
          </Autocomplete.Popup>
        </Autocomplete.Positioner>
      </Autocomplete.Portal>
    </Autocomplete.Root>
  )
}
