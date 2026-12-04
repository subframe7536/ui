import type { JSX } from '@solidjs/web'
import { Toast } from '@subf/ui/toast'
import { For } from 'solid-js'

function PromiseTrigger(): JSX.Element {
  const toastManager = Toast.useToastManager()

  function runUpload() {
    const task = new Promise<string>((resolve) => {
      setTimeout(() => {
        resolve('report.pdf')
      }, 900)
    })

    void toastManager.promise(task, {
      loading: {
        title: 'Uploading file...',
        description: 'Please keep this tab open.',
      },
      success: (file) => ({
        title: 'Upload complete',
        description: `${file} is ready to share.`,
      }),
      error: {
        title: 'Upload failed',
        description: 'Could not reach the server.',
      },
    })
  }

  return (
    <button
      type="button"
      onClick={runUpload}
      class="inline-flex h-9 cursor-pointer items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--bg-elevated)] px-3.5 text-sm font-medium text-[var(--fg)] shadow-[var(--shadow-sm)] transition-colors hover:bg-[var(--bg-hover)]"
    >
      Run promise toast
    </button>
  )
}

function PromiseToastList(): JSX.Element {
  const toastManager = Toast.useToastManager()

  return (
    <For each={toastManager.toasts}>
      {(toast) => (
        <Toast.Root
          toast={toast}
          class="pointer-events-auto relative w-72 rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] p-4 text-[var(--fg)] shadow-[var(--shadow-md)] transition-all duration-200 data-[starting-style]:(translate-y-2 opacity-0) data-[ending-style]:(translate-y-2 opacity-0)"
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

export function PromiseToastDemo(): JSX.Element {
  return (
    <Toast.Provider>
      <PromiseTrigger />
      <Toast.Portal>
        <Toast.Viewport class="fixed right-4 bottom-4 z-50 flex flex-col gap-2 outline-none">
          <PromiseToastList />
        </Toast.Viewport>
      </Toast.Portal>
    </Toast.Provider>
  )
}
