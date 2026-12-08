import type { JSX } from '@solidjs/web'
import { createEffect, onCleanup, untrack } from 'solid-js'

import type { ToastManager } from '../createToastManager'

import { ToastProviderContextProvider, createToastProviderState } from './ToastProviderContext'

export interface ToastProviderState extends Record<string, unknown> {}

export interface ToastProviderProps {
  children?: JSX.Element
  /**
   * The default amount of time (in ms) before a toast is auto dismissed.
   * A value of `0` will prevent the toast from being dismissed automatically.
   * @default 5000
   */
  timeout?: number | undefined
  /**
   * The maximum number of toasts that can be displayed at once.
   * When the limit is exceeded, the oldest toasts are marked as `limited` (via the `data-limited`
   * attribute) rather than removed, so they can be hidden or animated out.
   * @default 3
   */
  limit?: number | undefined
  /**
   * A global manager for toasts to use outside of a component.
   */
  toastManager?: ToastManager | undefined
}

/**
 * Provides a context for creating and managing toasts.
 *
 * Documentation: [Base UI Toast](https://base-ui.com/react/components/toast)
 */
export function ToastProvider(props: ToastProviderProps): JSX.Element {
  const state = createToastProviderState(
    untrack(() => props.timeout ?? 5000),
    untrack(() => props.limit ?? 3),
  )

  onCleanup(() => {
    state.disposeTimers()
  })

  createEffect(
    () => [props.timeout ?? 5000, props.limit ?? 3] as const,
    ([timeout, limit]) => {
      state.syncProviderProps(timeout, limit)
    },
  )

  createEffect(
    () => props.toastManager,
    (toastManager) => {
      if (!toastManager) {
        return
      }

      const unsubscribe = toastManager[' subscribe'](({ action, options }) => {
        const id = options?.id as string | undefined

        if (action === 'promise' && options?.promise) {
          void state.promiseToast(options.promise, options)
        } else if (action === 'update' && id) {
          state.updateToast(id, options.updates)
        } else if (action === 'close') {
          state.closeToast(id)
        } else {
          state.addToast(options)
        }
      })

      return unsubscribe
    },
  )

  return <ToastProviderContextProvider value={state}>{props.children}</ToastProviderContextProvider>
}

export namespace ToastProvider {
  export type State = ToastProviderState
  export type Props = ToastProviderProps
}
