import type { FlowComponent } from 'solid-js'
import { createContext, useContext } from 'solid-js'

const MISSING = Symbol('context-missing')

export interface UseContextHook<T> {
  (optional?: false): T
  (optional: true): T | undefined
  (optional?: boolean): T | undefined
}

export interface CreateContextProviderOptions<T> {
  defaultValue?: T
  missingMessage?: string
}

export function createContextProvider<T>(
  name: string,
  options: { defaultValue: T },
): readonly [FlowComponent<{ value: T }>, () => T]
export function createContextProvider<T>(
  name: string,
  options?: { defaultValue?: undefined; missingMessage?: string },
): readonly [FlowComponent<{ value: T }>, UseContextHook<T>]
export function createContextProvider<T>(
  name: string,
  options?: CreateContextProviderOptions<T>,
): readonly [FlowComponent<{ value: T }>, (() => T) | UseContextHook<T>] {
  const hasDefault =
    options !== undefined && 'defaultValue' in options && options.defaultValue !== undefined

  if (hasDefault) {
    const context = createContext<T>(options.defaultValue as T, { name })
    return [context, () => useContext(context)] as const
  }

  const context = createContext<T | typeof MISSING>(MISSING, { name })
  const message =
    options?.missingMessage ?? `use${name}Context must be used within <${name}Provider />`

  function useContextHook(optional?: false): T
  function useContextHook(optional: true): T | undefined
  function useContextHook(optional?: boolean): T | undefined
  function useContextHook(optional = false): T | undefined {
    const value = useContext(context)
    if (value === MISSING) {
      if (optional) {
        return undefined
      }
      throw new Error(message)
    }
    return value
  }

  return [context as FlowComponent<{ value: T }>, useContextHook] as const
}
