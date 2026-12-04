import type { JSX } from '@solidjs/web'
import { ContextMenu } from '@subf/ui/context-menu'

export function BasicContextMenuDemo(): JSX.Element {
  return (
    <ContextMenu.Root>
      <ContextMenu.Trigger class="flex h-36 w-64 select-none items-center justify-center rounded-xl border border-dashed border-[var(--border)] bg-[var(--bg-elevated)] text-sm text-[var(--fg-muted)]">
        Right click here
      </ContextMenu.Trigger>

      <ContextMenu.Portal>
        <ContextMenu.Positioner class="z-50 outline-none">
          <ContextMenu.Popup class="min-w-44 rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] p-1 text-[var(--fg)] shadow-[var(--shadow-md)] transition-all duration-150 origin-[var(--transform-origin)] data-[starting-style]:(scale-95 opacity-0) data-[ending-style]:(scale-95 opacity-0)">
            <ContextMenu.Item class="flex cursor-default select-none items-center rounded-lg px-2.5 py-1.5 text-sm outline-none data-[highlighted]:bg-[var(--bg-hover)]">
              Add to Library
            </ContextMenu.Item>
            <ContextMenu.Item class="flex cursor-default select-none items-center rounded-lg px-2.5 py-1.5 text-sm outline-none data-[highlighted]:bg-[var(--bg-hover)]">
              Add to Playlist
            </ContextMenu.Item>
            <ContextMenu.Separator class="my-1 h-px bg-[var(--border)]" />
            <ContextMenu.Item class="flex cursor-default select-none items-center rounded-lg px-2.5 py-1.5 text-sm outline-none data-[highlighted]:bg-[var(--bg-hover)]">
              Share
            </ContextMenu.Item>
          </ContextMenu.Popup>
        </ContextMenu.Positioner>
      </ContextMenu.Portal>
    </ContextMenu.Root>
  )
}
