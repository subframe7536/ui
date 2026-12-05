import type { JSX } from '@solidjs/web'
import { Select } from '@subf/ui/select'
import { For, createSignal } from 'solid-js'

const LANGUAGES = [
  { label: 'TypeScript', value: 'ts' },
  { label: 'Rust', value: 'rs' },
  { label: 'Go', value: 'go' },
  { label: 'Zig', value: 'zig' },
] as const

const LABELS: Record<string, string> = Object.fromEntries(
  LANGUAGES.map((item) => [item.value, item.label]),
)

export function MultipleSelectDemo(): JSX.Element {
  const [selected, setSelected] = createSignal<Array<string>>(['ts', 'rs'])

  return (
    <Select.Root
      multiple
      items={LANGUAGES}
      value={selected()}
      onValueChange={(next) => setSelected(next)}
    >
      <Select.Trigger class="inline-flex h-9 min-w-56 cursor-pointer items-center justify-between gap-3 rounded-lg border border-[var(--border)] bg-[var(--bg-elevated)] px-3 text-sm text-[var(--fg)] shadow-[var(--shadow-sm)] transition-colors hover:bg-[var(--bg-hover)] focus-visible:(outline-2 outline-[var(--ring)] outline-offset-2)">
        <Select.Value placeholder="Select languages">
          {(value) => {
            const list = Array.isArray(value) ? (value as Array<string>) : []
            if (list.length === 0) {
              return <span class="text-[var(--fg-subtle)]">Select languages</span>
            }
            if (list.length <= 2) {
              return list.map((v) => LABELS[v] ?? v).join(', ')
            }
            return `${LABELS[list[0]!] ?? list[0]} (+${list.length - 1} more)`
          }}
        </Select.Value>
        <Select.Icon class="flex text-[var(--fg-muted)]">
          <span class="i-lucide:chevron-down size-4" />
        </Select.Icon>
      </Select.Trigger>

      <Select.Portal>
        <Select.Positioner sideOffset={6} class="z-50 outline-none">
          <Select.Popup class="min-w-[var(--anchor-width)] data-[side=none]:min-w-[calc(var(--anchor-width)+1.75rem)] origin-[var(--transform-origin)] rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] p-1 text-[var(--fg)] shadow-[var(--shadow-md)] transition-all duration-150 data-[starting-style]:(scale-95 opacity-0) data-[ending-style]:(scale-95 opacity-0) data-[side=none]:data-[starting-style]:(scale-100 opacity-100) data-[side=none]:transition-none">
            <Select.List class="outline-none">
              <For each={LANGUAGES}>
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
  )
}
