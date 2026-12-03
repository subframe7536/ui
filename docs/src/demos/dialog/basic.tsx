import type { JSX } from '@solidjs/web'
import { Dialog } from '@subf/ui/dialog'

export function BasicDialogDemo(): JSX.Element {
  return (
    <Dialog.Root>
      <Dialog.Trigger class="inline-flex h-9 cursor-pointer items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--bg-elevated)] px-3.5 text-sm font-medium text-[var(--fg)] shadow-[var(--shadow-sm)] transition-colors hover:bg-[var(--bg-hover)] focus-visible:(outline-2 outline-[var(--ring)] outline-offset-2)">
        View notifications
      </Dialog.Trigger>

      <Dialog.Portal>
        <Dialog.Backdrop class="fixed inset-0 z-40 bg-black/40 backdrop-blur-[2px] transition-opacity duration-150 data-[starting-style]:opacity-0 data-[ending-style]:opacity-0" />
        <Dialog.Viewport class="fixed inset-0 z-50 flex items-center justify-center p-4">
          <Dialog.Popup class="w-full max-w-md rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] p-6 text-[var(--fg)] shadow-[var(--shadow-md)] transition-all duration-150 data-[starting-style]:(scale-95 opacity-0) data-[ending-style]:(scale-95 opacity-0)">
            <Dialog.Title class="text-base font-semibold tracking-tight text-[var(--fg)]">
              Notifications
            </Dialog.Title>
            <Dialog.Description class="mt-2 text-sm leading-relaxed text-[var(--fg-muted)]">
              You are all caught up. Good job! New activity across your repositories will appear
              here.
            </Dialog.Description>
            <div class="mt-6 flex justify-end gap-2">
              <Dialog.Close class="inline-flex h-9 cursor-pointer items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--bg)] px-3.5 text-sm font-medium text-[var(--fg)] transition-colors hover:bg-[var(--bg-hover)] focus-visible:(outline-2 outline-[var(--ring)] outline-offset-2)">
                Close
              </Dialog.Close>
            </div>
          </Dialog.Popup>
        </Dialog.Viewport>
      </Dialog.Portal>
    </Dialog.Root>
  )
}
