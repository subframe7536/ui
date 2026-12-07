import type { Accessor } from 'solid-js'

import { createContextProvider } from './create-context-provider'

export type TextDirection = 'ltr' | 'rtl'

export interface DirectionContextValue {
  direction: Accessor<TextDirection>
}

const DEFAULT_DIRECTION: Accessor<TextDirection> = () => 'ltr'
const DEFAULT_DIRECTION_CONTEXT: DirectionContextValue = {
  direction: DEFAULT_DIRECTION,
}

export const [DirectionContextProvider, useDirectionContext] =
  createContextProvider<DirectionContextValue>('Direction', {
    defaultValue: DEFAULT_DIRECTION_CONTEXT,
  })

export function useOptionalDirectionContext(): DirectionContextValue | undefined {
  const context = useDirectionContext()
  return context === DEFAULT_DIRECTION_CONTEXT ? undefined : context
}

/**
 * Returns a reactive accessor for the text direction provided by the nearest `<DirectionProvider>`,
 * defaulting to `'ltr'` when rendered outside a provider.
 */
export function useDirection(): Accessor<TextDirection> {
  return useDirectionContext().direction
}
