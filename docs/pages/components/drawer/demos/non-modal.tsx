import type { JSX } from '@solidjs/web'
import { Drawer } from '@subf/ui/drawer'

export function NonModalDrawerDemo(): JSX.Element {
  return (
    <Drawer.Root modal={false} swipeDirection="right">
      <Drawer.Trigger class="inline-flex h-9 cursor-pointer items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--bg-elevated)] px-3.5 text-sm font-medium text-[var(--fg)] shadow-[var(--shadow-sm)] transition-colors hover:bg-[var(--bg-hover)] focus-visible:(outline-2 outline-[var(--ring)] outline-offset-2)">
        Open non-modal drawer
      </Drawer.Trigger>

      <Drawer.Portal>
        <Drawer.Viewport class="pointer-events-none fixed inset-0 z-50 flex justify-end p-4">
          <Drawer.Popup class="pointer-events-auto h-full w-80 rounded-2xl border border-[var(--border)] bg-[var(--bg-elevated)] p-5 text-[var(--fg)] shadow-[var(--shadow-md)] transition-transform duration-200 [transform:translateX(var(--drawer-swipe-movement-x,0px))] data-[starting-style]:translate-x-full data-[ending-style]:translate-x-full">
            <Drawer.Content>
              <Drawer.Title class="text-base font-semibold tracking-tight text-[var(--fg)]">
                Live notes
              </Drawer.Title>
              <Drawer.Description class="mt-2 text-sm leading-relaxed text-[var(--fg-muted)]">
                With <code>modal=&#123;false&#125;</code>, you can keep scrolling and interacting
                with the page behind this panel.
              </Drawer.Description>
              <div class="mt-6 flex justify-end">
                <Drawer.Close class="inline-flex h-9 cursor-pointer items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--bg)] px-3.5 text-sm font-medium text-[var(--fg)] hover:bg-[var(--bg-hover)]">
                  Done
                </Drawer.Close>
              </div>
            </Drawer.Content>
          </Drawer.Popup>
        </Drawer.Viewport>
      </Drawer.Portal>
    </Drawer.Root>
  )
}
