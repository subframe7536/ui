import type { JSX } from '@solidjs/web'
import { Combobox } from '@subf/ui/combobox'
import { For } from 'solid-js'

const LANGUAGES = ['TypeScript', 'JavaScript', 'Rust', 'Go', 'Python', 'Swift', 'Kotlin', 'Zig']

export function MultipleComboboxDemo(): JSX.Element {
  return (
    <Combobox.Root items={LANGUAGES} multiple defaultValue={['TypeScript', 'Rust']}>
      <div class="flex w-72 flex-col gap-1.5">
        <Combobox.Label class="text-xs font-medium text-[var(--fg-muted)]">
          Programming languages
        </Combobox.Label>
        <Combobox.Chips class="flex min-h-9 flex-wrap items-center gap-1 rounded-lg border border-[var(--border)] bg-[var(--bg-elevated)] px-2 py-1 shadow-[var(--shadow-sm)] focus-within:(outline-2 outline-[var(--ring)] outline-offset-2)">
          <Combobox.Value>
            {(selected: Array<string>) => (
              <For each={selected}>
                {(lang) => (
                  <Combobox.Chip class="inline-flex items-center gap-1 rounded-md bg-[var(--bg-hover)] px-2 py-0.5 text-xs font-medium text-[var(--fg)]">
                    {lang}
                    <Combobox.ChipRemove
                      aria-label={`Remove ${lang}`}
                      class="inline-flex size-4 cursor-pointer items-center justify-center rounded hover:bg-[var(--border)]"
                    >
                      <span class="i-lucide:x size-3" />
                    </Combobox.ChipRemove>
                  </Combobox.Chip>
                )}
              </For>
            )}
          </Combobox.Value>
          <Combobox.Input
            placeholder="Add language..."
            class="min-w-20 flex-1 bg-transparent px-1 py-0.5 text-sm text-[var(--fg)] outline-none placeholder:text-[var(--fg-muted)]"
          />
        </Combobox.Chips>
      </div>

      <Combobox.Portal>
        <Combobox.Positioner sideOffset={6} class="z-50 outline-none">
          <Combobox.Popup class="min-w-[var(--anchor-width)] origin-[var(--transform-origin)] rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] p-1 text-[var(--fg)] shadow-[var(--shadow-md)] transition-all duration-150 data-[starting-style]:(scale-95 opacity-0) data-[ending-style]:(scale-95 opacity-0)">
            <Combobox.Empty class="px-2.5 py-2 text-sm text-[var(--fg-muted)] empty:hidden">
              No languages found.
            </Combobox.Empty>
            <Combobox.List class="max-h-56 overflow-y-auto outline-none">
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
