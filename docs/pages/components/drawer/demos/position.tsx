import type { JSX } from '@solidjs/web'
import { Drawer } from '@subf/ui/drawer'

export function PositionDrawerDemo(): JSX.Element {
  return (
    <Drawer.Root swipeDirection="right">
      <Drawer.Trigger class="inline-flex h-9 cursor-pointer items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--bg-elevated)] px-3.5 text-sm font-medium text-[var(--fg)] shadow-[var(--shadow-sm)] transition-colors hover:bg-[var(--bg-hover)] focus-visible:(outline-2 outline-[var(--ring)] outline-offset-2)">
        Open side drawer
      </Drawer.Trigger>

      <Drawer.Portal>
        <Drawer.Backdrop class="fixed inset-0 z-40 bg-black/40 backdrop-blur-[2px] transition-opacity duration-200 data-[starting-style]:opacity-0 data-[ending-style]:opacity-0" />
        <Drawer.Viewport class="fixed inset-0 z-50 flex justify-end">
          <Drawer.Popup class="h-full w-full max-w-sm border-l border-[var(--border)] bg-[var(--bg-elevated)] p-6 text-[var(--fg)] shadow-[var(--shadow-md)] transition-transform duration-200 [transform:translateX(var(--drawer-swipe-movement-x,0px))] data-[starting-style]:translate-x-full data-[ending-style]:translate-x-full">
            <Drawer.Content>
              <Drawer.Title class="text-base font-semibold tracking-tight text-[var(--fg)]">
                Inspector
              </Drawer.Title>
              <Drawer.Description class="mt-2 text-sm leading-relaxed text-[var(--fg-muted)]">
                Swipe right or press Escape to dismiss this right-anchored side drawer.
              </Drawer.Description>
              <div class="mt-6 flex justify-end">
                <Drawer.Close class="inline-flex h-9 cursor-pointer items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--bg)] px-3.5 text-sm font-medium text-[var(--fg)] hover:bg-[var(--bg-hover)]">
                  Close
                </Drawer.Close>
              </div>
            </Drawer.Content>
          </Drawer.Popup>
        </Drawer.Viewport>
      </Drawer.Portal>
    </Drawer.Root>
  )
}
