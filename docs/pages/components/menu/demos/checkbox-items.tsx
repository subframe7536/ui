import type { JSX } from '@solidjs/web'
import { Menu } from '@subf/ui/menu'
import { createSignal } from 'solid-js'

export function CheckboxItemsMenuDemo(): JSX.Element {
  const [showMinimap, setShowMinimap] = createSignal(true)
  const [wordWrap, setWordWrap] = createSignal(false)

  return (
    <Menu.Root>
      <Menu.Trigger class="inline-flex h-9 cursor-pointer items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--bg-elevated)] px-3.5 text-sm font-medium text-[var(--fg)] shadow-[var(--shadow-sm)] transition-colors hover:bg-[var(--bg-hover)] focus-visible:(outline-2 outline-[var(--ring)] outline-offset-2)">
        View options
      </Menu.Trigger>

      <Menu.Portal>
        <Menu.Positioner sideOffset={8} class="z-50 outline-none">
          <Menu.Popup class="min-w-48 rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] p-1 text-[var(--fg)] shadow-[var(--shadow-md)] transition-all duration-150 data-[starting-style]:(scale-95 opacity-0) data-[ending-style]:(scale-95 opacity-0)">
            <Menu.CheckboxItem
              checked={showMinimap()}
              onCheckedChange={setShowMinimap}
              class="grid cursor-default grid-cols-[1rem_1fr] items-center gap-2 rounded-lg px-2.5 py-1.5 text-sm outline-none select-none data-[highlighted]:bg-[var(--bg-hover)]"
            >
              <Menu.CheckboxItemIndicator class="col-start-1 flex items-center justify-center">
                <span class="i-lucide:check size-3.5" />
              </Menu.CheckboxItemIndicator>
              <span class="col-start-2">Show Minimap</span>
            </Menu.CheckboxItem>
            <Menu.CheckboxItem
              checked={wordWrap()}
              onCheckedChange={setWordWrap}
              class="grid cursor-default grid-cols-[1rem_1fr] items-center gap-2 rounded-lg px-2.5 py-1.5 text-sm outline-none select-none data-[highlighted]:bg-[var(--bg-hover)]"
            >
              <Menu.CheckboxItemIndicator class="col-start-1 flex items-center justify-center">
                <span class="i-lucide:check size-3.5" />
              </Menu.CheckboxItemIndicator>
              <span class="col-start-2">Word Wrap</span>
            </Menu.CheckboxItem>
          </Menu.Popup>
        </Menu.Positioner>
      </Menu.Portal>
    </Menu.Root>
  )
}
