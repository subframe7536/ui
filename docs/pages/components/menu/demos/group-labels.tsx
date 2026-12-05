import type { JSX } from '@solidjs/web'
import { Menu } from '@subf/ui/menu'

export function GroupLabelsMenuDemo(): JSX.Element {
  return (
    <Menu.Root>
      <Menu.Trigger class="inline-flex h-9 cursor-pointer items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--bg-elevated)] px-3.5 text-sm font-medium text-[var(--fg)] shadow-[var(--shadow-sm)] transition-colors hover:bg-[var(--bg-hover)] focus-visible:(outline-2 outline-[var(--ring)] outline-offset-2)">
        Playback
      </Menu.Trigger>

      <Menu.Portal>
        <Menu.Positioner sideOffset={8} class="z-50 outline-none">
          <Menu.Popup class="min-w-44 rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] p-1 text-[var(--fg)] shadow-[var(--shadow-md)] transition-all duration-150 data-[starting-style]:(scale-95 opacity-0) data-[ending-style]:(scale-95 opacity-0)">
            <Menu.Group>
              <Menu.GroupLabel class="px-2.5 py-1 text-xs font-semibold tracking-wider text-[var(--fg-muted)] uppercase">
                Queue
              </Menu.GroupLabel>
              <Menu.Item class="flex cursor-default items-center rounded-lg px-2.5 py-1.5 text-sm outline-none select-none data-[highlighted]:bg-[var(--bg-hover)]">
                Play Next
              </Menu.Item>
              <Menu.Item class="flex cursor-default items-center rounded-lg px-2.5 py-1.5 text-sm outline-none select-none data-[highlighted]:bg-[var(--bg-hover)]">
                Play Last
              </Menu.Item>
            </Menu.Group>
            <Menu.Separator class="my-1 h-px bg-[var(--border)]" />
            <Menu.Group>
              <Menu.GroupLabel class="px-2.5 py-1 text-xs font-semibold tracking-wider text-[var(--fg-muted)] uppercase">
                Library
              </Menu.GroupLabel>
              <Menu.Item class="flex cursor-default items-center rounded-lg px-2.5 py-1.5 text-sm outline-none select-none data-[highlighted]:bg-[var(--bg-hover)]">
                Favorite
              </Menu.Item>
              <Menu.Item class="flex cursor-default items-center rounded-lg px-2.5 py-1.5 text-sm outline-none select-none data-[highlighted]:bg-[var(--bg-hover)]">
                Download
              </Menu.Item>
            </Menu.Group>
          </Menu.Popup>
        </Menu.Positioner>
      </Menu.Portal>
    </Menu.Root>
  )
}
