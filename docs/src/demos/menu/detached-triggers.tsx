import type { JSX } from '@solidjs/web'
import { Menu } from '@subf/ui/menu'
import { For } from 'solid-js'

interface MenuPayload {
  title: string
  actions: Array<string>
}

const menuHandle = Menu.createHandle<MenuPayload>()

export function DetachedTriggersMenuDemo(): JSX.Element {
  return (
    <div class="flex flex-wrap items-center gap-2">
      <Menu.Trigger
        handle={menuHandle}
        payload={{ title: 'Document', actions: ['Rename', 'Duplicate', 'Delete'] }}
        class="inline-flex h-9 cursor-pointer items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--bg-elevated)] px-3.5 text-sm font-medium text-[var(--fg)] shadow-[var(--shadow-sm)] hover:bg-[var(--bg-hover)]"
      >
        Document actions
      </Menu.Trigger>

      <Menu.Trigger
        handle={menuHandle}
        payload={{ title: 'Folder', actions: ['New file', 'Share folder', 'Archive'] }}
        class="inline-flex h-9 cursor-pointer items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--bg-elevated)] px-3.5 text-sm font-medium text-[var(--fg)] shadow-[var(--shadow-sm)] hover:bg-[var(--bg-hover)]"
      >
        Folder actions
      </Menu.Trigger>

      <Menu.Root handle={menuHandle}>
        {({ payload }) => (
          <Menu.Portal>
            <Menu.Positioner sideOffset={8} class="z-50 outline-none">
              <Menu.Popup class="min-w-44 rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] p-1 text-[var(--fg)] shadow-[var(--shadow-md)]">
                <div class="px-2.5 py-1 text-xs font-semibold text-[var(--fg-muted)]">
                  {payload?.title}
                </div>
                {
                  <For each={payload?.actions}>
                    {(action) => (
                      <Menu.Item class="flex cursor-default items-center rounded-lg px-2.5 py-1.5 text-sm outline-none select-none data-[highlighted]:bg-[var(--bg-hover)]">
                        {action}
                      </Menu.Item>
                    )}
                  </For>
                }
              </Menu.Popup>
            </Menu.Positioner>
          </Menu.Portal>
        )}
      </Menu.Root>
    </div>
  )
}
