import type { JSX } from '@solidjs/web'
import { Toast } from '@subf/ui/toast'
import { createSignal, For } from 'solid-js'

const anchoredToastManager = Toast.createToastManager()

function CopyButton(): JSX.Element {
  const [copied, setCopied] = createSignal(false)
  let buttonEl: HTMLButtonElement | undefined

  function handleCopy() {
    setCopied(true)
    anchoredToastManager.add({
      description: 'Copied',
      positionerProps: {
        anchor: buttonEl,
        sideOffset: 10,
      },
      timeout: 1500,
      onClose() {
        setCopied(false)
      },
    })
  }

  return (
    <button
      ref={(el) => {
        buttonEl = el
      }}
      type="button"
      onClick={handleCopy}
      aria-label="Copy to clipboard"
      class="inline-flex size-9 cursor-pointer items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--bg-elevated)] text-[var(--fg)] shadow-[var(--shadow-sm)] transition-colors hover:bg-[var(--bg-hover)] focus-visible:(outline-2 outline-[var(--ring)] outline-offset-2)"
    >
      <span
        class={copied() ? 'i-lucide:check size-4 text-[var(--green-t1)]' : 'i-lucide:copy size-4'}
      />
    </button>
  )
}

function AnchoredToastList(): JSX.Element {
  const toastManager = Toast.useToastManager()

  return (
    <For each={toastManager.toasts}>
      {(toast) => (
        <Toast.Positioner toast={toast} class="z-[calc(1000-var(--toast-index))]">
          <Toast.Root
            toast={toast}
            class="w-max origin-[var(--transform-origin)] rounded-md border border-[var(--border)] bg-[var(--bg-elevated)] px-2.5 py-1 text-sm text-[var(--fg)] shadow-[var(--shadow-md)] transition-[scale,opacity] duration-150 ease-out data-[starting-style]:(scale-95 opacity-0) data-[ending-style]:(scale-95 opacity-0)"
          >
            <Toast.Arrow class="size-2 rotate-45 border-[var(--border)] bg-[var(--bg-elevated)] data-[side=top]:(-bottom-1 border-r border-b) data-[side=bottom]:(-top-1 border-l border-t)" />
            <Toast.Content>
              <Toast.Description />
            </Toast.Content>
          </Toast.Root>
        </Toast.Positioner>
      )}
    </For>
  )
}

export function AnchoredToastDemo(): JSX.Element {
  return (
    <Toast.Provider toastManager={anchoredToastManager}>
      <CopyButton />
      <Toast.Portal>
        <Toast.Viewport class="outline-none">
          <AnchoredToastList />
        </Toast.Viewport>
      </Toast.Portal>
    </Toast.Provider>
  )
}
