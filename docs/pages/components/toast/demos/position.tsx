import type { JSX } from '@solidjs/web'
import { Toast } from '@subf/ui/toast'
import { For } from 'solid-js'

const STACKED_TOP_TOAST_CLASS =
  "[--gap:0.75rem] [--peek:0.75rem] [--scale:calc(max(0,1-(var(--toast-index)*0.1)))] [--shrink:calc(1-var(--scale))] [--height:var(--toast-frontmost-height,var(--toast-height))] [--offset-y:calc(var(--toast-offset-y)+(var(--toast-index)*var(--gap))+var(--toast-swipe-movement-y))] absolute top-0 right-0 left-0 z-[calc(1000-var(--toast-index))] mx-auto w-full origin-top [transform:translateX(var(--toast-swipe-movement-x))_translateY(calc(var(--toast-swipe-movement-y)+(var(--toast-index)*var(--peek))+(var(--shrink)*var(--height))))_scale(var(--scale))] rounded-lg border border-[var(--border)] bg-[var(--bg-elevated)] text-[var(--fg)] shadow-[var(--shadow-md)] select-none after:(absolute bottom-full left-0 h-[calc(var(--gap)+1px)] w-full content-['']) data-[ending-style]:opacity-0 data-[expanded]:[transform:translateX(var(--toast-swipe-movement-x))_translateY(calc(var(--offset-y)))] data-[limited]:opacity-0 data-[starting-style]:[transform:translateY(-150%)] [&[data-ending-style]:not([data-limited]):not([data-swipe-direction])]:[transform:translateY(-150%)] data-[ending-style]:data-[swipe-direction=down]:[transform:translateY(calc(var(--toast-swipe-movement-y)+150%))] data-[expanded]:data-[ending-style]:data-[swipe-direction=down]:[transform:translateY(calc(var(--toast-swipe-movement-y)+150%))] data-[ending-style]:data-[swipe-direction=left]:[transform:translateX(calc(var(--toast-swipe-movement-x)-150%))_translateY(var(--offset-y))] data-[expanded]:data-[ending-style]:data-[swipe-direction=left]:[transform:translateX(calc(var(--toast-swipe-movement-x)-150%))_translateY(var(--offset-y))] data-[ending-style]:data-[swipe-direction=right]:[transform:translateX(calc(var(--toast-swipe-movement-x)+150%))_translateY(var(--offset-y))] data-[expanded]:data-[ending-style]:data-[swipe-direction=right]:[transform:translateX(calc(var(--toast-swipe-movement-x)+150%))_translateY(var(--offset-y))] data-[ending-style]:data-[swipe-direction=up]:[transform:translateY(calc(var(--toast-swipe-movement-y)-150%))] data-[expanded]:data-[ending-style]:data-[swipe-direction=up]:[transform:translateY(calc(var(--toast-swipe-movement-y)-150%))] h-[var(--height)] data-[expanded]:h-[var(--toast-height)] [transition:transform_0.5s_cubic-bezier(0.22,1,0.36,1),opacity_0.5s,height_0.15s] focus-visible:(outline-2 outline-[var(--ring)] -outline-offset-1)"

function TopCenterTrigger(): JSX.Element {
  const toastManager = Toast.useToastManager()
  let count = 0

  function notify() {
    count += 1
    toastManager.add({
      title: `Toast ${count} created`,
      description: 'Positioned at the top center of the viewport.',
    })
  }

  return (
    <button
      type="button"
      onClick={notify}
      class="inline-flex h-9 cursor-pointer items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--bg-elevated)] px-3.5 text-sm font-medium text-[var(--fg)] shadow-[var(--shadow-sm)] transition-colors hover:bg-[var(--bg-hover)] focus-visible:(outline-2 outline-[var(--ring)] outline-offset-2)"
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
        <Toast.Root toast={toast} swipeDirection="up" class={STACKED_TOP_TOAST_CLASS}>
          <Toast.Content class="flex items-center gap-4 overflow-hidden p-3.5 transition-opacity duration-250 ease-[cubic-bezier(0.22,1,0.36,1)] data-[behind]:opacity-0 data-[expanded]:opacity-100">
            <div class="flex min-w-0 flex-1 flex-col gap-0.5">
              <Toast.Title class="text-sm font-semibold tracking-tight text-[var(--fg)]" />
              <Toast.Description class="text-sm text-[var(--fg-muted)]" />
            </div>
            <Toast.Close
              aria-label="Close"
              class="inline-flex h-8 shrink-0 cursor-pointer items-center justify-center rounded-md border border-[var(--border)] bg-[var(--bg)] px-2.5 text-xs font-medium text-[var(--fg)] transition-colors hover:bg-[var(--bg-hover)] focus-visible:(outline-2 outline-[var(--ring)] outline-offset-1)"
            >
              Dismiss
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
        <Toast.Viewport class="fixed top-4 right-0 bottom-auto left-0 z-50 mx-auto w-[calc(100vw-2rem)] max-w-[22.5rem] outline-none">
          <TopCenterList />
        </Toast.Viewport>
      </Toast.Portal>
    </Toast.Provider>
  )
}
