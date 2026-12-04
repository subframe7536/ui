import type { JSX } from '@solidjs/web'
import { Toast } from '@subf/ui/toast'
import { For } from 'solid-js'

function TopCenterTrigger(): JSX.Element {
  const toastManager = Toast.useToastManager()

  function notify() {
    toastManager.add({
      title: 'Saved changes',
      description: 'Positioned at the top center of the viewport.',
    })
  }

  return (
    <button
      type="button"
      onClick={notify}
      class="inline-flex h-9 cursor-pointer items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--bg-elevated)] px-3.5 text-sm font-medium text-[var(--fg)] shadow-[var(--shadow-sm)] transition-colors hover:bg-[var(--bg-hover)]"
    >
      Show top-center toast
    </button>
  )
}

function TopCenterList(): JSX.Element {
  const toastManager = Toast.useToastManager()

  return (
    <For each={toastManager.toasts}>
      {(toast) => (
        <Toast.Root
          toast={toast}
          swipeDirection="up"
          class="pointer-events-auto relative w-72 rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] p-3.5 text-[var(--fg)] shadow-[var(--shadow-md)] transition-all duration-200 data-[starting-style]:(-translate-y-2 opacity-0) data-[ending-style]:(-translate-y-2 opacity-0)"
        >
          <Toast.Content class="flex items-start justify-between gap-3">
            <div>
              <Toast.Title class="text-sm font-semibold text-[var(--fg)]" />
              <Toast.Description class="mt-0.5 text-xs text-[var(--fg-muted)]" />
            </div>
            <Toast.Close
              aria-label="Close"
              class="inline-flex size-6 shrink-0 cursor-pointer items-center justify-center rounded-md text-xs text-[var(--fg-muted)] hover:bg-[var(--bg-hover)]"
            >
              ×
            </Toast.Close>
          </Toast.Content>
        </Toast.Root>
      )}
    </For>
  )
}

export function PositionToastDemo(): JSX.Element {
  return (
    <Toast.Provider>
      <TopCenterTrigger />
      <Toast.Portal>
        <Toast.Viewport class="fixed top-4 left-1/2 z-50 flex -translate-x-1/2 flex-col gap-2 outline-none">
          <TopCenterList />
        </Toast.Viewport>
      </Toast.Portal>
    </Toast.Provider>
  )
}
