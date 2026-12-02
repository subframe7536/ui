import type { FlowComponent } from 'solid-js'
import { createContext, useContext } from 'solid-js'

export function createContextProvider<T>(
  name: string,
  defaultValue?: T,
): readonly [FlowComponent<{ value: T }>, () => T, () => T | undefined] {
  const context =
    defaultValue !== undefined
      ? createContext<T>(defaultValue, { name })
      : createContext<T>(undefined, { name })

  const useContextHook =
    defaultValue !== undefined
      ? () => useContext(context)
      : () => {
          try {
            return useContext(context)
          } catch (error) {
            if (error instanceof Error) {
              throw new TypeError(`use${name}Context must be used within <${name}Provider />`, {
                cause: error,
              })
            }
            throw error
          }
        }

  const useOptionalContextHook = (): T | undefined => {
    try {
      return useContext(context)
    } catch {
      return undefined
    }
  }

  return [context, useContextHook, useOptionalContextHook] as const
}
