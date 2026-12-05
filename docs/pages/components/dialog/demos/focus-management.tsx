import type { JSX } from '@solidjs/web'
import { Dialog } from '@subf/ui/dialog'

export function FocusManagementDialogDemo(): JSX.Element {
  let inputRef: HTMLInputElement | undefined
  let returnFocusRef: HTMLButtonElement | undefined

  return (
    <div class="flex flex-wrap items-center gap-2">
      <Dialog.Root>
        <Dialog.Trigger class="inline-flex h-9 cursor-pointer items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--bg-elevated)] px-3.5 text-sm font-medium text-[var(--fg)] shadow-[var(--shadow-sm)] transition-colors hover:bg-[var(--bg-hover)] focus-visible:(outline-2 outline-[var(--ring)] outline-offset-2)">
          Rename project
        </Dialog.Trigger>

        <Dialog.Portal>
          <Dialog.Backdrop class="fixed inset-0 z-40 bg-black/40 backdrop-blur-[2px] transition-opacity duration-150 data-[starting-style]:opacity-0 data-[ending-style]:opacity-0" />
          <Dialog.Viewport class="fixed inset-0 z-50 flex items-center justify-center p-4">
            <Dialog.Popup
              initialFocus={() => inputRef ?? null}
              finalFocus={() => returnFocusRef ?? null}
              class="w-full max-w-md rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] p-6 text-[var(--fg)] shadow-[var(--shadow-md)] transition-all duration-150 data-[starting-style]:(scale-95 opacity-0) data-[ending-style]:(scale-95 opacity-0)"
            >
              <Dialog.Title class="text-base font-semibold tracking-tight text-[var(--fg)]">
                Rename project
              </Dialog.Title>
              <Dialog.Description class="mt-1.5 text-sm text-[var(--fg-muted)]">
                Opening focuses the input directly; closing returns focus to the status button.
              </Dialog.Description>
              <div class="mt-4">
                <label
                  for="focus-dialog-name"
                  class="block text-xs font-medium text-[var(--fg-muted)]"
                >
                  Project name
                </label>
                <input
                  id="focus-dialog-name"
                  ref={inputRef}
                  type="text"
                  value="subf-ui"
                  class="mt-1.5 h-9 w-full rounded-lg border border-[var(--border)] bg-[var(--bg)] px-3 text-sm text-[var(--fg)] outline-none focus-visible:(outline-2 outline-[var(--ring)] outline-offset-2)"
                />
              </div>
              <div class="mt-6 flex justify-end gap-2">
                <Dialog.Close class="inline-flex h-9 cursor-pointer items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--bg)] px-3.5 text-sm font-medium text-[var(--fg)] hover:bg-[var(--bg-hover)]">
                  Done
                </Dialog.Close>
              </div>
            </Dialog.Popup>
          </Dialog.Viewport>
        </Dialog.Portal>
      </Dialog.Root>

      <button
        ref={returnFocusRef}
        type="button"
        class="inline-flex h-9 cursor-pointer items-center justify-center rounded-lg border border-dashed border-[var(--border)] px-3 text-xs text-[var(--fg-muted)] focus-visible:(outline-2 outline-[var(--ring)] outline-offset-2)"
      >
        Focus returns here
      </button>
    </div>
  )
}
