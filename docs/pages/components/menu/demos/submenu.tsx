import type { JSX } from '@solidjs/web'
import { Menu } from '@subf/ui/menu'

export function SubmenuDemo(): JSX.Element {
  return (
    <Menu.Root>
      <Menu.Trigger class="inline-flex h-9 cursor-pointer items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--bg-elevated)] px-3.5 text-sm font-medium text-[var(--fg)] shadow-[var(--shadow-sm)] transition-colors hover:bg-[var(--bg-hover)] focus-visible:(outline-2 outline-[var(--ring)] outline-offset-2)">
        Share
      </Menu.Trigger>

      <Menu.Portal>
        <Menu.Positioner sideOffset={8} class="z-50 outline-none">
          <Menu.Popup class="min-w-44 rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] p-1 text-[var(--fg)] shadow-[var(--shadow-md)] transition-all duration-150 data-[starting-style]:(scale-95 opacity-0) data-[ending-style]:(scale-95 opacity-0)">
            <Menu.Item class="flex cursor-default items-center rounded-lg px-2.5 py-1.5 text-sm outline-none select-none data-[highlighted]:bg-[var(--bg-hover)]">
              Copy Link
            </Menu.Item>
            <Menu.SubmenuRoot>
              <Menu.SubmenuTrigger class="flex cursor-default items-center justify-between rounded-lg px-2.5 py-1.5 text-sm outline-none select-none data-[highlighted]:bg-[var(--bg-hover)] data-[popup-open]:bg-[var(--bg-hover)]">
                Export as
                <span class="i-lucide:chevron-right size-3.5 text-[var(--fg-muted)]" />
              </Menu.SubmenuTrigger>
              <Menu.Portal>
                <Menu.Positioner sideOffset={4} alignOffset={-4} class="z-50 outline-none">
                  <Menu.Popup class="min-w-36 rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] p-1 text-[var(--fg)] shadow-[var(--shadow-md)]">
                    <Menu.Item class="flex cursor-default items-center rounded-lg px-2.5 py-1.5 text-sm outline-none select-none data-[highlighted]:bg-[var(--bg-hover)]">
                      PDF
                    </Menu.Item>
                    <Menu.Item class="flex cursor-default items-center rounded-lg px-2.5 py-1.5 text-sm outline-none select-none data-[highlighted]:bg-[var(--bg-hover)]">
                      Markdown
                    </Menu.Item>
                    <Menu.Item class="flex cursor-default items-center rounded-lg px-2.5 py-1.5 text-sm outline-none select-none data-[highlighted]:bg-[var(--bg-hover)]">
                      PNG Image
                    </Menu.Item>
                  </Menu.Popup>
                </Menu.Positioner>
              </Menu.Portal>
            </Menu.SubmenuRoot>
          </Menu.Popup>
        </Menu.Positioner>
      </Menu.Portal>
    </Menu.Root>
  )
}
