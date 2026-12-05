import type { JSX } from '@solidjs/web'
import { Combobox } from '@subf/ui/combobox'

interface ProduceGroup {
  value: string
  items: Array<string>
}

const PRODUCE_GROUPS: Array<ProduceGroup> = [
  { value: 'Fruits', items: ['Apple', 'Banana', 'Mango', 'Strawberry'] },
  { value: 'Vegetables', items: ['Broccoli', 'Carrot', 'Spinach', 'Tomato'] },
]

export function GroupedComboboxDemo(): JSX.Element {
  return (
    <Combobox.Root items={PRODUCE_GROUPS}>
      <div class="flex flex-col gap-1.5">
        <Combobox.Label class="text-xs font-medium text-[var(--fg-muted)]">Produce</Combobox.Label>
        <Combobox.InputGroup class="relative inline-flex h-9 w-64 items-center rounded-lg border border-[var(--border)] bg-[var(--bg-elevated)] shadow-[var(--shadow-sm)] focus-within:(outline-2 outline-[var(--ring)] outline-offset-2)">
          <Combobox.Input
            placeholder="Search produce..."
            class="h-full w-full bg-transparent px-3 pr-9 text-sm text-[var(--fg)] outline-none placeholder:text-[var(--fg-muted)]"
          />
          <Combobox.Trigger
            aria-label="Open popup"
            class="absolute right-1.5 inline-flex size-6 cursor-pointer items-center justify-center rounded text-[var(--fg-muted)] hover:bg-[var(--bg-hover)] hover:text-[var(--fg)]"
          >
            <span class="i-lucide:chevron-down size-4" />
          </Combobox.Trigger>
        </Combobox.InputGroup>
      </div>

      <Combobox.Portal>
        <Combobox.Positioner sideOffset={6} class="z-50 outline-none">
          <Combobox.Popup class="min-w-[var(--anchor-width)] origin-[var(--transform-origin)] rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] p-1 text-[var(--fg)] shadow-[var(--shadow-md)] transition-all duration-150 data-[starting-style]:(scale-95 opacity-0) data-[ending-style]:(scale-95 opacity-0)">
            <Combobox.Empty class="px-2.5 py-2 text-sm text-[var(--fg-muted)] empty:hidden">
              No produce found.
            </Combobox.Empty>
            <Combobox.List class="max-h-60 overflow-y-auto outline-none">
              {(group: ProduceGroup) => (
                <Combobox.Group items={group.items} class="py-1 first:pt-0 last:pb-0">
                  <Combobox.GroupLabel class="px-2.5 py-1 text-xs font-semibold tracking-wider text-[var(--fg-muted)] uppercase">
                    {group.value}
                  </Combobox.GroupLabel>
                  <Combobox.Collection>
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
                  </Combobox.Collection>
                </Combobox.Group>
              )}
            </Combobox.List>
          </Combobox.Popup>
        </Combobox.Positioner>
      </Combobox.Portal>
    </Combobox.Root>
  )
}
