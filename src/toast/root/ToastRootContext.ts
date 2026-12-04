import type { Accessor } from 'solid-js'

import { createContextProvider } from '../../internals/create-context-provider'

import type { ToastObject } from '../useToastManager'

export interface ToastRootContextValue {
  readonly toast: Accessor<ToastObject<any>>
  readonly titleId: Accessor<string | undefined>
  readonly setTitleId: (id: string | undefined) => void
  readonly descriptionId: Accessor<string | undefined>
  readonly setDescriptionId: (id: string | undefined) => void
  readonly visibleIndex: Accessor<number>
  readonly expanded: Accessor<boolean>
  readonly recalculateHeight: () => void
}

const [ToastRootContext, , useOptionalToastRootContext] =
  createContextProvider<ToastRootContextValue>('ToastRoot')

export { ToastRootContext }

export function useToastRootContext(): ToastRootContextValue {
  const context = useOptionalToastRootContext()
  if (!context) {
    throw new Error(
      'Base UI: ToastRootContext is missing. Toast parts must be used within <Toast.Root>.',
    )
  }
  return context
}
