import type { JSX } from '@solidjs/web'
import { Drawer } from '@subf/ui/drawer'

export function BasicDrawerDemo(): JSX.Element {
  return (
    <Drawer.Root>
      <Drawer.Trigger class="inline-flex h-9 cursor-pointer items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--bg-elevated)] px-3.5 text-sm font-medium text-[var(--fg)] shadow-[var(--shadow-sm)] transition-colors hover:bg-[var(--bg-hover)] focus-visible:(outline-2 outline-[var(--ring)] outline-offset-2)">
        Open drawer
      </Drawer.Trigger>

      <Drawer.Portal>
        <Drawer.Backdrop class="fixed inset-0 z-40 bg-black/40 backdrop-blur-[2px] transition-opacity duration-200 data-[starting-style]:opacity-0 data-[ending-style]:opacity-0" />
        <Drawer.Viewport class="fixed inset-0 z-50 flex items-end justify-center">
          <Drawer.Popup class="w-full max-w-lg rounded-t-2xl border border-b-0 border-[var(--border)] bg-[var(--bg-elevated)] p-6 text-[var(--fg)] shadow-[var(--shadow-md)] transition-transform duration-200 [transform:translateY(calc(var(--drawer-snap-point-offset,0px)+var(--drawer-swipe-movement-y,0px)))] data-[starting-style]:translate-y-full data-[ending-style]:translate-y-full">
            <div class="mx-auto mb-4 h-1.5 w-12 rounded-full bg-[var(--border)]" />
            <Drawer.Content>
              <Drawer.Title class="text-base font-semibold tracking-tight text-[var(--fg)]">
                Notifications
              </Drawer.Title>
              <Drawer.Description class="mt-2 text-sm leading-relaxed text-[var(--fg-muted)]">
                Swipe down or press Escape to dismiss this drawer. New activity across your
                repositories will appear here.
              </Drawer.Description>
              <div class="mt-6 flex justify-end gap-2">
                <Drawer.Close class="inline-flex h-9 cursor-pointer items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--bg)] px-3.5 text-sm font-medium text-[var(--fg)] transition-colors hover:bg-[var(--bg-hover)] focus-visible:(outline-2 outline-[var(--ring)] outline-offset-2)">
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
