import type { JSX } from '@solidjs/web'
import { Select } from '@subf/ui/select'
import { For } from 'solid-js'

const FRAMEWORKS = [
  { label: 'SolidJS', value: 'solid' },
  { label: 'React', value: 'react' },
  { label: 'Vue', value: 'vue' },
  { label: 'Svelte', value: 'svelte' },
  { label: 'Preact', value: 'preact' },
  { label: 'Qwik', value: 'qwik' },
  { label: 'Angular', value: 'angular' },
  { label: 'Lit', value: 'lit' },
] as const

export function FilterableSelectDemo(): JSX.Element {
  return (
    <Select.FilterProvider autoHighlight>
      <Select.Root items={FRAMEWORKS} defaultValue="solid">
        <div class="flex flex-col gap-1.5">
          <Select.Label class="text-xs font-medium text-[var(--fg-muted)]">Framework</Select.Label>
          <Select.Trigger class="inline-flex h-9 min-w-56 cursor-pointer items-center justify-between gap-3 rounded-lg border border-[var(--border)] bg-[var(--bg-elevated)] px-3 text-sm text-[var(--fg)] shadow-[var(--shadow-sm)] transition-colors hover:bg-[var(--bg-hover)] focus-visible:(outline-2 outline-[var(--ring)] outline-offset-2)">
            <Select.Value placeholder="Choose a framework" />
            <Select.Icon class="flex text-[var(--fg-muted)] transition-transform duration-150 data-[popup-open]:rotate-180">
              <span class="i-lucide:chevron-down size-4" />
            </Select.Icon>
          </Select.Trigger>
        </div>

        <Select.Portal>
          <Select.Positioner sideOffset={6} class="z-50 outline-none">
            <Select.Popup class="min-w-[var(--anchor-width)] origin-[var(--transform-origin)] overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] text-[var(--fg)] shadow-[var(--shadow-md)] transition-all duration-150 data-[starting-style]:(scale-95 opacity-0) data-[ending-style]:(scale-95 opacity-0)">
              <div class="relative flex items-center border-b border-[var(--border)] px-2.5">
                <span class="i-lucide:search size-3.5 shrink-0 text-[var(--fg-muted)]" />
                <Select.Input
                  aria-label="Filter frameworks"
                  placeholder="Search frameworks..."
                  class="h-9 w-full bg-transparent px-2 text-sm text-[var(--fg)] outline-none placeholder:text-[var(--fg-muted)]"
                />
                <Select.Clear class="flex size-5 shrink-0 cursor-pointer items-center justify-center rounded text-[var(--fg-muted)] hover:(bg-[var(--bg-hover)] text-[var(--fg)])">
                  <span class="i-lucide:x size-3.5" />
                </Select.Clear>
              </div>
              <Select.Empty class="px-3 py-4 text-center text-sm text-[var(--fg-muted)]">
                No frameworks found.
              </Select.Empty>
              <Select.List class="max-h-52 overflow-y-auto p-1 outline-none">
                <For each={FRAMEWORKS}>
                  {(item) => (
                    <Select.Item
                      value={item.value}
                      class="grid cursor-pointer grid-cols-[1rem_1fr] items-center gap-2 rounded-lg px-2.5 py-1.5 text-sm outline-none select-none data-[highlighted]:(bg-[var(--accent)] text-[var(--accent-fg)])"
                    >
                      <Select.ItemIndicator class="col-start-1 flex items-center justify-center">
                        <span class="i-lucide:check size-3.5" />
                      </Select.ItemIndicator>
                      <Select.ItemText class="col-start-2">{item.label}</Select.ItemText>
                    </Select.Item>
                  )}
                </For>
              </Select.List>
            </Select.Popup>
          </Select.Positioner>
        </Select.Portal>
      </Select.Root>
    </Select.FilterProvider>
  )
}
