import type { JSX } from '@solidjs/web'
import { Toast } from '@subf/ui/toast'
import { For } from 'solid-js'

function ToastTrigger(): JSX.Element {
  const toastManager = Toast.useToastManager()
  let count = 0

  function createToast() {
    count += 1
    toastManager.add({
      title: `Toast ${count} created`,
      description: 'This is a toast notification.',
    })
  }

  return (
    <button
      type="button"
      onClick={createToast}
      class="inline-flex h-9 cursor-pointer items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--bg-elevated)] px-3.5 text-sm font-medium text-[var(--fg)] shadow-[var(--shadow-sm)] transition-colors hover:bg-[var(--bg-hover)] focus-visible:(outline-2 outline-[var(--ring)] outline-offset-2)"
    >
      Create toast
    </button>
  )
}

function ToastList(): JSX.Element {
  const toastManager = Toast.useToastManager()

  return (
    <For each={toastManager.toasts}>
      {(toast) => (
        <Toast.Root
          toast={toast}
          class="pointer-events-auto relative w-72 rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] p-4 text-[var(--fg)] shadow-[var(--shadow-md)] transition-all duration-200 data-[starting-style]:(translate-y-2 opacity-0) data-[ending-style]:(translate-y-2 opacity-0) data-[limited]:(pointer-events-none opacity-0)"
        >
          <Toast.Content class="flex items-start justify-between gap-3">
            <div>
              <Toast.Title class="text-sm font-semibold tracking-tight text-[var(--fg)]" />
              <Toast.Description class="mt-0.5 text-sm leading-relaxed text-[var(--fg-muted)]" />
            </div>
            <Toast.Close
              aria-label="Close"
              class="inline-flex h-6 w-6 shrink-0 cursor-pointer items-center justify-center rounded-md text-xs text-[var(--fg-muted)] transition-colors hover:bg-[var(--bg-hover)] hover:text-[var(--fg)] focus-visible:(outline-2 outline-[var(--ring)] outline-offset-2)"
            >
              ×
            </Toast.Close>
          </Toast.Content>
        </Toast.Root>
      )}
    </For>
  )
}

export function BasicToastDemo(): JSX.Element {
  return (
    <Toast.Provider>
      <ToastTrigger />
      <Toast.Portal>
        <Toast.Viewport class="fixed right-4 bottom-4 z-50 flex flex-col gap-2 outline-none">
          <ToastList />
        </Toast.Viewport>
      </Toast.Portal>
    </Toast.Provider>
  )
}
