import type { JSX } from '@solidjs/web'
import { AlertDialog } from '@subf/ui/alert-dialog'

export function BasicAlertDialogDemo(): JSX.Element {
  return (
    <AlertDialog.Root>
      <AlertDialog.Trigger class="inline-flex h-9 cursor-pointer items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--bg-elevated)] px-3.5 text-sm font-medium text-red-600 shadow-[var(--shadow-sm)] transition-colors hover:bg-[var(--bg-hover)] focus-visible:(outline-2 outline-[var(--ring)] outline-offset-2) dark:text-red-400">
        Discard draft
      </AlertDialog.Trigger>

      <AlertDialog.Portal>
        <AlertDialog.Backdrop class="fixed inset-0 z-40 bg-black/40 backdrop-blur-[2px] transition-opacity duration-150 data-[starting-style]:opacity-0 data-[ending-style]:opacity-0" />
        <AlertDialog.Viewport class="fixed inset-0 z-50 flex items-center justify-center p-4">
          <AlertDialog.Popup class="w-full max-w-md rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] p-6 text-[var(--fg)] shadow-[var(--shadow-md)] transition-all duration-150 data-[starting-style]:(scale-95 opacity-0) data-[ending-style]:(scale-95 opacity-0)">
            <AlertDialog.Title class="text-base font-semibold tracking-tight text-[var(--fg)]">
              Discard draft?
            </AlertDialog.Title>
            <AlertDialog.Description class="mt-2 text-sm leading-relaxed text-[var(--fg-muted)]">
              You can’t undo this action. Clicking outside this dialog will not dismiss it—choose an
              action or press Escape.
            </AlertDialog.Description>
            <div class="mt-6 flex justify-end gap-2">
              <AlertDialog.Close class="inline-flex h-9 cursor-pointer items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--bg)] px-3.5 text-sm font-medium text-[var(--fg)] transition-colors hover:bg-[var(--bg-hover)] focus-visible:(outline-2 outline-[var(--ring)] outline-offset-2)">
                Cancel
              </AlertDialog.Close>
              <AlertDialog.Close class="inline-flex h-9 cursor-pointer items-center justify-center rounded-lg bg-red-600 px-3.5 text-sm font-medium text-white transition-opacity hover:opacity-90 focus-visible:(outline-2 outline-[var(--ring)] outline-offset-2)">
                Discard
              </AlertDialog.Close>
            </div>
          </AlertDialog.Popup>
        </AlertDialog.Viewport>
      </AlertDialog.Portal>
    </AlertDialog.Root>
  )
}
