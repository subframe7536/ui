import type { JSX } from '@solidjs/web'
import { Dialog } from '@subf/ui/dialog'

export function NestedDialogDemo(): JSX.Element {
  return (
    <Dialog.Root>
      <Dialog.Trigger class="inline-flex h-9 cursor-pointer items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--bg-elevated)] px-3.5 text-sm font-medium text-[var(--fg)] shadow-[var(--shadow-sm)] transition-colors hover:bg-[var(--bg-hover)] focus-visible:(outline-2 outline-[var(--ring)] outline-offset-2)">
        Open parent dialog
      </Dialog.Trigger>

      <Dialog.Portal>
        <Dialog.Backdrop class="fixed inset-0 z-40 bg-black/40 backdrop-blur-[2px] transition-opacity duration-150 data-[starting-style]:opacity-0 data-[ending-style]:opacity-0" />
        <Dialog.Viewport class="fixed inset-0 z-50 flex items-center justify-center p-4">
          <Dialog.Popup
            style="transform: translateY(calc(-1.25rem * var(--nested-dialogs, 0))) scale(calc(1 - 0.06 * var(--nested-dialogs, 0)))"
            class="w-full max-w-md rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] p-6 text-[var(--fg)] shadow-[var(--shadow-md)] transition-all duration-200 data-[nested-dialog-open]:opacity-85 data-[starting-style]:(scale-95 opacity-0) data-[ending-style]:(scale-95 opacity-0)"
          >
            <Dialog.Title class="text-base font-semibold tracking-tight">
              Manage account
            </Dialog.Title>
            <Dialog.Description class="mt-2 text-sm leading-relaxed text-[var(--fg-muted)]">
              Nested dialogs automatically coordinate Escape key handling, focus return, and expose
              the <code class="docs-inline-code">--nested-dialogs</code> CSS variable.
            </Dialog.Description>

            <div class="mt-6 flex items-center justify-between gap-2">
              <Dialog.Root>
                <Dialog.Trigger class="inline-flex h-9 cursor-pointer items-center justify-center rounded-lg bg-[var(--accent)] px-3.5 text-sm font-medium text-[var(--accent-fg)] transition-opacity hover:opacity-90">
                  Delete workspace…
                </Dialog.Trigger>
                <Dialog.Portal>
                  <Dialog.Viewport class="fixed inset-0 z-50 flex items-center justify-center p-4">
                    <Dialog.Popup class="w-full max-w-sm rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] p-6 text-[var(--fg)] shadow-[var(--shadow-md)] transition-all duration-150 data-[starting-style]:(scale-95 opacity-0) data-[ending-style]:(scale-95 opacity-0)">
                      <Dialog.Title class="text-base font-semibold tracking-tight">
                        Confirm deletion
                      </Dialog.Title>
                      <Dialog.Description class="mt-2 text-sm leading-relaxed text-[var(--fg-muted)]">
                        Pressing Escape closes only this inner dialog while keeping the parent open.
                      </Dialog.Description>
                      <div class="mt-5 flex justify-end gap-2">
                        <Dialog.Close class="inline-flex h-8 cursor-pointer items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--bg)] px-3 text-sm font-medium text-[var(--fg)] hover:bg-[var(--bg-hover)]">
                          Cancel
                        </Dialog.Close>
                        <Dialog.Close class="inline-flex h-8 cursor-pointer items-center justify-center rounded-lg bg-rose-600 px-3 text-sm font-medium text-white hover:bg-rose-700">
                          Confirm
                        </Dialog.Close>
                      </div>
                    </Dialog.Popup>
                  </Dialog.Viewport>
                </Dialog.Portal>
              </Dialog.Root>

              <Dialog.Close class="inline-flex h-9 cursor-pointer items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--bg)] px-3.5 text-sm font-medium text-[var(--fg)] hover:bg-[var(--bg-hover)]">
                Done
              </Dialog.Close>
            </div>
          </Dialog.Popup>
        </Dialog.Viewport>
      </Dialog.Portal>
    </Dialog.Root>
  )
}
