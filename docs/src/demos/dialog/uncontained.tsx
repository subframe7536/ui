import type { JSX } from '@solidjs/web'
import { Dialog } from '@subf/ui/dialog'

export function UncontainedDialogDemo(): JSX.Element {
  return (
    <Dialog.Root>
      <Dialog.Trigger class="inline-flex h-9 cursor-pointer items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--bg-elevated)] px-3.5 text-sm font-medium text-[var(--fg)] shadow-[var(--shadow-sm)] transition-colors hover:bg-[var(--bg-hover)] focus-visible:(outline-2 outline-[var(--ring)] outline-offset-2)">
        Open media preview
      </Dialog.Trigger>

      <Dialog.Portal>
        <Dialog.Backdrop class="fixed inset-0 z-40 bg-black/50 backdrop-blur-[2px] transition-opacity duration-150 data-[starting-style]:opacity-0 data-[ending-style]:opacity-0" />
        <Dialog.Viewport class="fixed inset-0 z-50 flex items-center justify-center p-4">
          <Dialog.Close
            aria-label="Close preview"
            class="fixed top-4 right-4 inline-flex size-9 cursor-pointer items-center justify-center rounded-full border border-white/20 bg-black/60 text-white transition-colors hover:bg-black/80"
          >
            <span class="i-lucide:x size-4" />
          </Dialog.Close>
          <Dialog.Popup class="w-full max-w-md rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] p-6 text-[var(--fg)] shadow-[var(--shadow-md)] transition-all duration-150 data-[starting-style]:(scale-95 opacity-0) data-[ending-style]:(scale-95 opacity-0)">
            <Dialog.Title class="text-base font-semibold tracking-tight text-[var(--fg)]">
              Uncontained controls
            </Dialog.Title>
            <Dialog.Description class="mt-2 text-sm leading-relaxed text-[var(--fg-muted)]">
              Elements rendered inside <code>Dialog.Viewport</code> remain interactive and
              accessible even when positioned outside <code>Dialog.Popup</code>, such as the
              top-right close button.
            </Dialog.Description>
          </Dialog.Popup>
        </Dialog.Viewport>
      </Dialog.Portal>
    </Dialog.Root>
  )
}
