import type { JSX } from '@solidjs/web'
import { Drawer } from '@subf/ui/drawer'

export function NestedDrawerDemo(): JSX.Element {
  return (
    <Drawer.Root>
      <Drawer.Trigger class="inline-flex h-9 cursor-pointer items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--bg-elevated)] px-3.5 text-sm font-medium text-[var(--fg)] shadow-[var(--shadow-sm)] transition-colors hover:bg-[var(--bg-hover)] focus-visible:(outline-2 outline-[var(--ring)] outline-offset-2)">
        Open parent drawer
      </Drawer.Trigger>

      <Drawer.Portal>
        <Drawer.Backdrop class="fixed inset-0 z-40 bg-black/40 backdrop-blur-[2px] transition-opacity duration-200 data-[starting-style]:opacity-0 data-[ending-style]:opacity-0" />
        <Drawer.Viewport class="fixed inset-0 z-50 flex items-end justify-center">
          <Drawer.Popup class="w-full max-w-lg rounded-t-2xl border border-b-0 border-[var(--border)] bg-[var(--bg-elevated)] p-6 text-[var(--fg)] shadow-[var(--shadow-md)] transition-all duration-200 data-[nested-drawer-open]:scale-95 data-[starting-style]:translate-y-full data-[ending-style]:translate-y-full">
            <div class="mx-auto mb-4 h-1.5 w-12 rounded-full bg-[var(--border)]" />
            <Drawer.Content>
              <Drawer.Title class="text-base font-semibold tracking-tight text-[var(--fg)]">
                Account settings
              </Drawer.Title>
              <Drawer.Description class="mt-2 text-sm text-[var(--fg-muted)]">
                Nested drawers automatically coordinate backdrop and stacking attributes.
              </Drawer.Description>
              <div class="mt-6 flex items-center justify-between gap-2">
                <Drawer.Root>
                  <Drawer.Trigger class="inline-flex h-9 cursor-pointer items-center justify-center rounded-lg bg-[var(--accent)] px-3.5 text-sm font-medium text-[var(--accent-fg)]">
                    Security details
                  </Drawer.Trigger>
                  <Drawer.Portal>
                    <Drawer.Viewport class="fixed inset-0 z-50 flex items-end justify-center">
                      <Drawer.Popup class="w-full max-w-md rounded-t-2xl border border-b-0 border-[var(--border)] bg-[var(--bg-elevated)] p-6 text-[var(--fg)] shadow-[var(--shadow-md)] transition-transform duration-200 data-[starting-style]:translate-y-full data-[ending-style]:translate-y-full">
                        <div class="mx-auto mb-4 h-1.5 w-12 rounded-full bg-[var(--border)]" />
                        <Drawer.Content>
                          <Drawer.Title class="text-base font-semibold tracking-tight text-[var(--fg)]">
                            Two-factor authentication
                          </Drawer.Title>
                          <Drawer.Description class="mt-2 text-sm text-[var(--fg-muted)]">
                            Dismissing this child drawer returns focus to the parent drawer.
                          </Drawer.Description>
                          <div class="mt-6 flex justify-end">
                            <Drawer.Close class="inline-flex h-9 cursor-pointer items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--bg)] px-3.5 text-sm font-medium text-[var(--fg)] hover:bg-[var(--bg-hover)]">
                              Back
                            </Drawer.Close>
                          </div>
                        </Drawer.Content>
                      </Drawer.Popup>
                    </Drawer.Viewport>
                  </Drawer.Portal>
                </Drawer.Root>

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
