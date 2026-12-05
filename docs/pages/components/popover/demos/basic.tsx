import type { JSX } from '@solidjs/web'
import { Popover } from '@subf/ui/popover'

export function BasicPopoverDemo(): JSX.Element {
  return (
    <Popover.Root>
      <Popover.Trigger class="inline-flex h-9 cursor-pointer items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--bg-elevated)] px-3.5 text-sm font-medium text-[var(--fg)] shadow-[var(--shadow-sm)] transition-colors hover:bg-[var(--bg-hover)] focus-visible:(outline-2 outline-[var(--ring)] outline-offset-2)">
        Notifications
      </Popover.Trigger>

      <Popover.Portal>
        <Popover.Positioner sideOffset={8} class="z-50 outline-none">
          <Popover.Popup class="w-72 rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] p-4 text-[var(--fg)] shadow-[var(--shadow-md)] transition-all duration-150 origin-[var(--transform-origin)] data-[starting-style]:(scale-95 opacity-0) data-[ending-style]:(scale-95 opacity-0)">
            <Popover.Arrow class="size-2 rotate-45 border-[var(--border)] bg-[var(--bg-elevated)] data-[side=bottom]:(-top-1 border-l border-t) data-[side=top]:(-bottom-1 border-r border-b) data-[side=left]:(-right-1 border-t border-r) data-[side=right]:(-left-1 border-b border-l)" />
            <Popover.Title class="text-sm font-semibold tracking-tight text-[var(--fg)]">
              Notifications
            </Popover.Title>
            <Popover.Description class="mt-1 text-sm leading-relaxed text-[var(--fg-muted)]">
              You are all caught up. Good job!
            </Popover.Description>
            <div class="mt-3 flex justify-end">
              <Popover.Close class="inline-flex h-8 cursor-pointer items-center justify-center rounded-md border border-[var(--border)] bg-[var(--bg)] px-3 text-xs font-medium text-[var(--fg)] transition-colors hover:bg-[var(--bg-hover)] focus-visible:(outline-2 outline-[var(--ring)] outline-offset-2)">
                Dismiss
              </Popover.Close>
            </div>
          </Popover.Popup>
        </Popover.Positioner>
      </Popover.Portal>
    </Popover.Root>
  )
}
