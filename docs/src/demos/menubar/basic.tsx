import type { JSX } from '@solidjs/web'
import { Menu } from '@subf/ui/menu'
import { Menubar } from '@subf/ui/menubar'

export function BasicMenubarDemo(): JSX.Element {
  return (
    <Menubar class="inline-flex items-center gap-1 rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] p-1 shadow-[var(--shadow-sm)]">
      <Menu.Root>
        <Menu.Trigger class="inline-flex h-8 cursor-pointer items-center rounded-lg px-3 text-sm font-medium text-[var(--fg)] outline-none hover:bg-[var(--bg-hover)] data-[popup-open]:bg-[var(--bg-hover)]">
          File
        </Menu.Trigger>
        <Menu.Portal>
          <Menu.Positioner sideOffset={6} align="start" class="z-50 outline-none">
            <Menu.Popup class="min-w-40 rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] p-1 text-[var(--fg)] shadow-[var(--shadow-md)]">
              <Menu.Item class="flex cursor-default select-none items-center rounded-lg px-2.5 py-1.5 text-sm outline-none data-[highlighted]:bg-[var(--bg-hover)]">
                New
              </Menu.Item>
              <Menu.Item class="flex cursor-default select-none items-center rounded-lg px-2.5 py-1.5 text-sm outline-none data-[highlighted]:bg-[var(--bg-hover)]">
                Open
              </Menu.Item>
              <Menu.Item class="flex cursor-default select-none items-center rounded-lg px-2.5 py-1.5 text-sm outline-none data-[highlighted]:bg-[var(--bg-hover)]">
                Save
              </Menu.Item>
            </Menu.Popup>
          </Menu.Positioner>
        </Menu.Portal>
      </Menu.Root>

      <Menu.Root>
        <Menu.Trigger class="inline-flex h-8 cursor-pointer items-center rounded-lg px-3 text-sm font-medium text-[var(--fg)] outline-none hover:bg-[var(--bg-hover)] data-[popup-open]:bg-[var(--bg-hover)]">
          Edit
        </Menu.Trigger>
        <Menu.Portal>
          <Menu.Positioner sideOffset={6} align="start" class="z-50 outline-none">
            <Menu.Popup class="min-w-40 rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] p-1 text-[var(--fg)] shadow-[var(--shadow-md)]">
              <Menu.Item class="flex cursor-default select-none items-center rounded-lg px-2.5 py-1.5 text-sm outline-none data-[highlighted]:bg-[var(--bg-hover)]">
                Undo
              </Menu.Item>
              <Menu.Item class="flex cursor-default select-none items-center rounded-lg px-2.5 py-1.5 text-sm outline-none data-[highlighted]:bg-[var(--bg-hover)]">
                Redo
              </Menu.Item>
            </Menu.Popup>
          </Menu.Positioner>
        </Menu.Portal>
      </Menu.Root>
    </Menubar>
  )
}
