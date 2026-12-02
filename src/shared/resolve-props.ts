import type { JSX } from '@solidjs/web'

import type { ClassNameProp, StyleProp } from './types'

export function resolveClass<State>(
  classProp: ClassNameProp<State>,
  state: State,
): string | undefined {
  if (typeof classProp === 'function') {
    return classProp(state)
  }
  return classProp
}

export function mergeClass(...classes: Array<string | undefined | false | null>): string | undefined {
  let result = ''
  for (const cls of classes) {
    if (!cls) {
      continue
    }
    result = result ? `${result} ${cls}` : cls
  }
  return result || undefined
}

export function resolveStyle<State>(
  styleProp: StyleProp<State>,
  state: State,
): JSX.CSSProperties | undefined {
  if (typeof styleProp === 'function') {
    return styleProp(state)
  }
  return styleProp
}

export function mergeStyle(
  base: JSX.CSSProperties | undefined,
  override: JSX.CSSProperties | undefined,
): JSX.CSSProperties | undefined {
  if (!base) {
    return override
  }
  if (!override) {
    return base
  }
  return { ...base, ...override }
}
