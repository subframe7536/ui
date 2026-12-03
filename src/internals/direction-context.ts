import type { Accessor } from 'solid-js'

import { createContextProvider } from './create-context-provider'

export type TextDirection = 'ltr' | 'rtl'

export interface DirectionContextValue {
  direction: Accessor<TextDirection>
}

const DEFAULT_DIRECTION: Accessor<TextDirection> = () => 'ltr'

export const [DirectionContextProvider, , useOptionalDirectionContext] =
  createContextProvider<DirectionContextValue>('Direction')

/**
 * Returns a reactive accessor for the text direction provided by the nearest `<DirectionProvider>`,
 * defaulting to `'ltr'` when rendered outside a provider.
 */
export function useDirection(): Accessor<TextDirection> {
  const context = useOptionalDirectionContext()
  return context ? context.direction : DEFAULT_DIRECTION
}
