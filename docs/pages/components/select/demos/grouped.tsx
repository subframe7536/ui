import type { JSX } from '@solidjs/web'
import { Select } from '@subf/ui/select'

const FRAMEWORKS = {
  solid: 'SolidJS 2.0',
  svelte: 'Svelte 5',
  react: 'React',
  legacy: 'Legacy (Disabled)',
} as const

export function GroupedSelectDemo(): JSX.Element {
  return (
    <Select.Root items={FRAMEWORKS} defaultValue="solid">
      <Select.Trigger class="inline-flex h-9 min-w-52 cursor-pointer items-center justify-between gap-3 rounded-lg border border-[var(--border)] bg-[var(--bg-elevated)] px-3 text-sm text-[var(--fg)] shadow-[var(--shadow-sm)] transition-colors hover:bg-[var(--bg-hover)] focus-visible:(outline-2 outline-[var(--ring)] outline-offset-2)">
        <Select.Value placeholder="Select a framework" />
        <Select.Icon class="flex text-[var(--fg-muted)]">
          <span class="i-lucide:chevrons-up-down size-4" />
        </Select.Icon>
      </Select.Trigger>

      <Select.Portal>
        <Select.Positioner sideOffset={6} class="z-50 outline-none">
          <Select.Popup class="min-w-[var(--anchor-width)] data-[side=none]:min-w-[calc(var(--anchor-width)+1.75rem)] origin-[var(--transform-origin)] rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] p-1 text-[var(--fg)] shadow-[var(--shadow-md)] transition-all duration-150 data-[starting-style]:(scale-95 opacity-0) data-[ending-style]:(scale-95 opacity-0) data-[side=none]:data-[starting-style]:(scale-100 opacity-100) data-[side=none]:transition-none">
            <Select.List class="outline-none">
              <Select.Group>
                <Select.GroupLabel class="px-2.5 py-1.5 text-[11px] font-semibold uppercase tracking-wider text-[var(--fg-subtle)]">
                  Fine-grained
                </Select.GroupLabel>
                <Select.Item
                  value="solid"
                  class="grid cursor-pointer grid-cols-[1rem_1fr] items-center gap-2 rounded-lg px-2.5 py-1.5 text-sm outline-none select-none data-[highlighted]:(bg-[var(--accent)] text-[var(--accent-fg)])"
                >
                  <Select.ItemIndicator class="col-start-1 flex items-center justify-center">
                    <span class="i-lucide:check size-3.5" />
                  </Select.ItemIndicator>
                  <Select.ItemText class="col-start-2">{FRAMEWORKS.solid}</Select.ItemText>
                </Select.Item>
                <Select.Item
                  value="svelte"
                  class="grid cursor-pointer grid-cols-[1rem_1fr] items-center gap-2 rounded-lg px-2.5 py-1.5 text-sm outline-none select-none data-[highlighted]:(bg-[var(--accent)] text-[var(--accent-fg)])"
                >
                  <Select.ItemIndicator class="col-start-1 flex items-center justify-center">
                    <span class="i-lucide:check size-3.5" />
                  </Select.ItemIndicator>
                  <Select.ItemText class="col-start-2">{FRAMEWORKS.svelte}</Select.ItemText>
                </Select.Item>
              </Select.Group>

              <Select.Separator class="my-1 h-px bg-[var(--border)]" />

              <Select.Group>
                <Select.GroupLabel class="px-2.5 py-1.5 text-[11px] font-semibold uppercase tracking-wider text-[var(--fg-subtle)]">
                  Virtual DOM
                </Select.GroupLabel>
                <Select.Item
                  value="react"
                  class="grid cursor-pointer grid-cols-[1rem_1fr] items-center gap-2 rounded-lg px-2.5 py-1.5 text-sm outline-none select-none data-[highlighted]:(bg-[var(--accent)] text-[var(--accent-fg)])"
                >
                  <Select.ItemIndicator class="col-start-1 flex items-center justify-center">
                    <span class="i-lucide:check size-3.5" />
                  </Select.ItemIndicator>
                  <Select.ItemText class="col-start-2">{FRAMEWORKS.react}</Select.ItemText>
                </Select.Item>
                <Select.Item
                  value="legacy"
                  disabled
                  class="grid cursor-not-allowed grid-cols-[1rem_1fr] items-center gap-2 rounded-lg px-2.5 py-1.5 text-sm opacity-45 outline-none select-none"
                >
                  <Select.ItemText class="col-start-2">{FRAMEWORKS.legacy}</Select.ItemText>
                </Select.Item>
              </Select.Group>
            </Select.List>
          </Select.Popup>
        </Select.Positioner>
      </Select.Portal>
    </Select.Root>
  )
}
