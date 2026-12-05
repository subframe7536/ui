import type { JSX } from '@solidjs/web'
import { Dialog } from '@subf/ui/dialog'
import { createSignal } from 'solid-js'

export function ControlledDialogDemo(): JSX.Element {
  const [open, setOpen] = createSignal(false)
  const [preventOutside, setPreventOutside] = createSignal(true)
  const [lastReason, setLastReason] = createSignal<string>('none')

  return (
    <div class="flex flex-col items-center gap-4">
      <div class="flex flex-wrap items-center gap-3">
        <button
          type="button"
          onClick={() => setOpen(true)}
          class="inline-flex h-9 cursor-pointer items-center justify-center rounded-lg bg-[var(--accent)] px-3.5 text-sm font-medium text-[var(--accent-fg)] transition-opacity hover:opacity-90"
        >
          Open controlled dialog
        </button>

        <label class="inline-flex cursor-pointer items-center gap-2 text-xs text-[var(--fg-muted)]">
          <input
            type="checkbox"
            checked={preventOutside()}
            onChange={(e) => setPreventOutside(e.currentTarget.checked)}
            class="size-3.5 accent-[var(--accent)]"
          />
          <span>Cancel outside-press dismissal</span>
        </label>
      </div>

      <div class="font-mono text-xs text-[var(--fg-subtle)]">
        Last reason: <span class="text-[var(--fg)]">{lastReason()}</span>
      </div>

      <Dialog.Root
        open={open()}
        onOpenChange={(nextOpen, details) => {
          setLastReason(details.reason)
          if (!nextOpen && preventOutside() && details.reason === 'outside-press') {
            details.cancel()
            return
          }
          setOpen(nextOpen)
        }}
      >
        <Dialog.Portal>
          <Dialog.Backdrop class="fixed inset-0 z-40 bg-black/40 backdrop-blur-[2px] transition-opacity duration-150 data-[starting-style]:opacity-0 data-[ending-style]:opacity-0" />
          <Dialog.Viewport class="fixed inset-0 z-50 flex items-center justify-center p-4">
            <Dialog.Popup class="w-full max-w-md rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] p-6 text-[var(--fg)] shadow-[var(--shadow-md)] transition-all duration-150 data-[starting-style]:(scale-95 opacity-0) data-[ending-style]:(scale-95 opacity-0)">
              <Dialog.Title class="text-base font-semibold tracking-tight">
                Controlled state
              </Dialog.Title>
              <Dialog.Description class="mt-2 text-sm leading-relaxed text-[var(--fg-muted)]">
                Inspect <code class="docs-inline-code">details.reason</code> in{' '}
                <code class="docs-inline-code">onOpenChange</code> and call{' '}
                <code class="docs-inline-code">details.cancel()</code> to intercept specific
                dismissal sources.
              </Dialog.Description>
              <div class="mt-6 flex justify-end gap-2">
                <Dialog.Close class="inline-flex h-9 cursor-pointer items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--bg)] px-3.5 text-sm font-medium text-[var(--fg)] hover:bg-[var(--bg-hover)]">
                  Close
                </Dialog.Close>
              </div>
            </Dialog.Popup>
          </Dialog.Viewport>
        </Dialog.Portal>
      </Dialog.Root>
    </div>
  )
}
