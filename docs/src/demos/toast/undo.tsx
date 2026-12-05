import type { JSX } from '@solidjs/web'
import { Toast } from '@subf/ui/toast'
import { createSignal, For } from 'solid-js'

function UndoTrigger(): JSX.Element {
  const toastManager = Toast.useToastManager()
  const [archived, setArchived] = createSignal(false)

  function archiveMessage() {
    setArchived(true)
    const id = toastManager.add({
      title: 'Message archived',
      description: 'Moved to your Archive folder.',
      actionProps: {
        children: 'Undo',
        onClick: () => {
          setArchived(false)
          toastManager.close(id)
        },
      },
    })
  }

  return (
    <div class="flex items-center gap-3">
      <button
        type="button"
        onClick={archiveMessage}
        class="inline-flex h-9 cursor-pointer items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--bg-elevated)] px-3.5 text-sm font-medium text-[var(--fg)] shadow-[var(--shadow-sm)] transition-colors hover:bg-[var(--bg-hover)]"
      >
        Archive message
      </button>
      <span class="text-xs text-[var(--fg-muted)]">
        Status: {archived() ? 'Archived' : 'In inbox'}
      </span>
    </div>
  )
}

function UndoToastList(): JSX.Element {
  const toastManager = Toast.useToastManager()

  return (
    <For each={toastManager.toasts}>
      {(toast) => (
        <Toast.Root
          toast={toast}
          class="pointer-events-auto relative w-80 rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] p-4 text-[var(--fg)] shadow-[var(--shadow-md)] transition-all duration-200 data-[starting-style]:(translate-y-2 opacity-0) data-[ending-style]:(translate-y-2 opacity-0)"
        >
          <Toast.Content class="flex items-center justify-between gap-3">
            <div>
              <Toast.Title class="text-sm font-semibold text-[var(--fg)]" />
              <Toast.Description class="mt-0.5 text-xs text-[var(--fg-muted)]" />
            </div>
            <Toast.Action class="inline-flex h-7 shrink-0 cursor-pointer items-center rounded-md bg-[var(--accent)] px-2.5 text-xs font-medium text-[var(--accent-fg)]" />
          </Toast.Content>
        </Toast.Root>
      )}
    </For>
  )
}

export function UndoToastDemo(): JSX.Element {
  return (
    <Toast.Provider>
      <UndoTrigger />
      <Toast.Portal>
        <Toast.Viewport class="fixed right-4 bottom-4 z-50 flex flex-col gap-2 outline-none">
          <UndoToastList />
        </Toast.Viewport>
      </Toast.Portal>
    </Toast.Provider>
  )
}
