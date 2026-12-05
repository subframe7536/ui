import type { JSX } from '@solidjs/web'
import { Dialog } from '@subf/ui/dialog'
import { For } from 'solid-js'

const SECTIONS = [
  '1. Acceptance of Terms — By accessing this service, you agree to the guidelines below.',
  '2. Privacy & Data Handling — We collect only the minimum telemetry required to operate.',
  '3. Keyboard Accessibility — All interactive primitives follow WAI-ARIA authoring practices.',
  '4. Licensing — Released under the MIT license for personal and commercial projects.',
  '5. Versioning — Semantic versioning is strictly followed across minor and patch releases.',
  '6. Contributions — Pull requests should include unit tests and documentation updates.',
  '7. Security — Report vulnerabilities privately before public disclosure.',
  '8. Contact — Reach out through the repository issue tracker for support.',
]

export function OutsideScrollDialogDemo(): JSX.Element {
  return (
    <Dialog.Root>
      <Dialog.Trigger class="inline-flex h-9 cursor-pointer items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--bg-elevated)] px-3.5 text-sm font-medium text-[var(--fg)] shadow-[var(--shadow-sm)] transition-colors hover:bg-[var(--bg-hover)] focus-visible:(outline-2 outline-[var(--ring)] outline-offset-2)">
        Read terms
      </Dialog.Trigger>

      <Dialog.Portal>
        <Dialog.Backdrop class="fixed inset-0 z-40 bg-black/40 backdrop-blur-[2px] transition-opacity duration-150 data-[starting-style]:opacity-0 data-[ending-style]:opacity-0" />
        <Dialog.Viewport class="fixed inset-0 z-50 overflow-y-auto p-4 sm:p-8">
          <div class="flex min-h-full items-start justify-center py-8">
            <Dialog.Popup class="w-full max-w-lg rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] p-6 text-[var(--fg)] shadow-[var(--shadow-md)] transition-all duration-150 data-[starting-style]:(scale-95 opacity-0) data-[ending-style]:(scale-95 opacity-0)">
              <Dialog.Title class="text-base font-semibold tracking-tight text-[var(--fg)]">
                Terms of Service
              </Dialog.Title>
              <Dialog.Description class="mt-1.5 text-sm text-[var(--fg-muted)]">
                The outer viewport scrolls smoothly when the popup exceeds screen height.
              </Dialog.Description>
              <div class="mt-4 space-y-4 text-sm leading-relaxed text-[var(--fg-muted)]">
                <For each={SECTIONS}>
                  {(section) => <p class="rounded-lg bg-[var(--bg)] p-3">{section}</p>}
                </For>
              </div>
              <div class="mt-6 flex justify-end">
                <Dialog.Close class="inline-flex h-9 cursor-pointer items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--bg)] px-3.5 text-sm font-medium text-[var(--fg)] hover:bg-[var(--bg-hover)]">
                  Close
                </Dialog.Close>
              </div>
            </Dialog.Popup>
          </div>
        </Dialog.Viewport>
      </Dialog.Portal>
    </Dialog.Root>
  )
}
