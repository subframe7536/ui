import type { JSX } from '@solidjs/web'
import { Toast } from '@subf/ui/toast'
import { For } from 'solid-js'

function AnchoredTrigger(): JSX.Element {
  const toastManager = Toast.useToastManager()
  let buttonRef: HTMLButtonElement | undefined

  function copyLink() {
    toastManager.add({
      title: 'Link copied',
      timeout: 2000,
      positionerProps: {
        anchor: buttonRef,
        sideOffset: 8,
      },
    })
  }

  return (
    <button
      ref={buttonRef}
      type="button"
      onClick={copyLink}
      class="inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-lg border border-[var(--border)] bg-[var(--bg-elevated)] px-3.5 text-sm font-medium text-[var(--fg)] shadow-[var(--shadow-sm)] transition-colors hover:bg-[var(--bg-hover)]"
    >
      <span class="i-lucide:link size-3.5" />
      Copy link
    </button>
  )
}

function AnchoredToastList(): JSX.Element {
  const toastManager = Toast.useToastManager()

  return (
    <For each={toastManager.toasts}>
      {(toast) => (
        <Toast.Positioner toast={toast} class="z-50">
          <Toast.Root
            toast={toast}
            class="rounded-lg border border-[var(--border)] bg-[var(--bg-elevated)] px-3 py-1.5 text-xs font-medium text-[var(--fg)] shadow-[var(--shadow-md)] transition-all duration-150 data-[starting-style]:(scale-95 opacity-0) data-[ending-style]:(scale-95 opacity-0)"
          >
            <Toast.Arrow class="size-2 rotate-45 border-r border-b border-[var(--border)] bg-[var(--bg-elevated)]" />
            <Toast.Content>
              <Toast.Title />
            </Toast.Content>
          </Toast.Root>
        </Toast.Positioner>
      )}
    </For>
  )
}

export function AnchoredToastDemo(): JSX.Element {
  return (
    <Toast.Provider>
      <AnchoredTrigger />
      <Toast.Portal>
        <Toast.Viewport>
          <AnchoredToastList />
        </Toast.Viewport>
      </Toast.Portal>
    </Toast.Provider>
  )
}
