import type { JSX } from '@solidjs/web'
import { Toast } from '@subf/ui/toast'
import { createSignal, For } from 'solid-js'

const STACKED_BOTTOM_TOAST_CLASS =
  "[--gap:0.75rem] [--peek:0.75rem] [--scale:calc(max(0,1-(var(--toast-index)*0.1)))] [--shrink:calc(1-var(--scale))] [--height:var(--toast-frontmost-height,var(--toast-height))] [--offset-y:calc(var(--toast-offset-y)*-1+calc(var(--toast-index)*var(--gap)*-1)+var(--toast-swipe-movement-y))] absolute right-0 bottom-0 left-auto z-[calc(1000-var(--toast-index))] mr-0 w-full origin-bottom [transform:translateX(var(--toast-swipe-movement-x))_translateY(calc(var(--toast-swipe-movement-y)-(var(--toast-index)*var(--peek))-(var(--shrink)*var(--height))))_scale(var(--scale))] rounded-lg border border-[var(--border)] bg-[var(--bg-elevated)] text-[var(--fg)] shadow-[var(--shadow-md)] select-none after:(absolute top-full left-0 h-[calc(var(--gap)+1px)] w-full content-['']) data-[ending-style]:opacity-0 data-[expanded]:[transform:translateX(var(--toast-swipe-movement-x))_translateY(calc(var(--offset-y)))] data-[limited]:opacity-0 data-[starting-style]:[transform:translateY(150%)] [&[data-ending-style]:not([data-limited]):not([data-swipe-direction])]:[transform:translateY(150%)] data-[ending-style]:data-[swipe-direction=down]:[transform:translateY(calc(var(--toast-swipe-movement-y)+150%))] data-[expanded]:data-[ending-style]:data-[swipe-direction=down]:[transform:translateY(calc(var(--toast-swipe-movement-y)+150%))] data-[ending-style]:data-[swipe-direction=left]:[transform:translateX(calc(var(--toast-swipe-movement-x)-150%))_translateY(var(--offset-y))] data-[expanded]:data-[ending-style]:data-[swipe-direction=left]:[transform:translateX(calc(var(--toast-swipe-movement-x)-150%))_translateY(var(--offset-y))] data-[ending-style]:data-[swipe-direction=right]:[transform:translateX(calc(var(--toast-swipe-movement-x)+150%))_translateY(var(--offset-y))] data-[expanded]:data-[ending-style]:data-[swipe-direction=right]:[transform:translateX(calc(var(--toast-swipe-movement-x)+150%))_translateY(var(--offset-y))] data-[ending-style]:data-[swipe-direction=up]:[transform:translateY(calc(var(--toast-swipe-movement-y)-150%))] data-[expanded]:data-[ending-style]:data-[swipe-direction=up]:[transform:translateY(calc(var(--toast-swipe-movement-y)-150%))] h-[var(--height)] data-[expanded]:h-[var(--toast-height)] [transition:transform_0.5s_cubic-bezier(0.22,1,0.36,1),opacity_0.5s,height_0.15s] focus-visible:(outline-2 outline-[var(--ring)] -outline-offset-1)"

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
        class="inline-flex h-9 cursor-pointer items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--bg-elevated)] px-3.5 text-sm font-medium text-[var(--fg)] shadow-[var(--shadow-sm)] transition-colors hover:bg-[var(--bg-hover)] focus-visible:(outline-2 outline-[var(--ring)] outline-offset-2)"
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
        <Toast.Root toast={toast} class={STACKED_BOTTOM_TOAST_CLASS}>
          <Toast.Content class="flex items-center gap-4 overflow-hidden p-3.5 transition-opacity duration-250 ease-[cubic-bezier(0.22,1,0.36,1)] data-[behind]:opacity-0 data-[expanded]:opacity-100">
            <div class="flex min-w-0 flex-1 flex-col gap-0.5">
              <Toast.Title class="text-sm font-semibold tracking-tight text-[var(--fg)]" />
              <Toast.Description class="text-sm text-[var(--fg-muted)]" />
            </div>
            <Toast.Action class="inline-flex h-8 shrink-0 cursor-pointer items-center rounded-md bg-[var(--accent)] px-3 text-xs font-medium text-[var(--accent-fg)] transition-opacity hover:opacity-90 focus-visible:(outline-2 outline-[var(--ring)] outline-offset-1)" />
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
        <Toast.Viewport class="fixed top-auto right-4 bottom-4 z-50 mx-auto w-[calc(100vw-2rem)] outline-none sm:(right-8 bottom-8 w-[22.5rem])">
          <UndoToastList />
        </Toast.Viewport>
      </Toast.Portal>
    </Toast.Provider>
  )
}
