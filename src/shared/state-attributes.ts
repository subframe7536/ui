export type TransitionStatus = 'starting' | 'idle' | 'ending'

export type StateAttributesMapping<State> = {
  [Property in keyof State]?: (value: State[Property]) => Record<string, string> | null
}

export function resolveStateAttributes<State extends Record<string, unknown>>(
  state: State,
  customMapping?: StateAttributesMapping<State>,
): Record<string, string | undefined> {
  const attrs: Record<string, string | undefined> = {}
  for (const key in state) {
    if (!Object.prototype.hasOwnProperty.call(state, key)) {
      continue
    }
    const value = state[key]
    if (customMapping && Object.prototype.hasOwnProperty.call(customMapping, key)) {
      const mapped = customMapping[key]?.(value)
      if (mapped) {
        Object.assign(attrs, mapped)
      }
      continue
    }
    const attrName = `data-${key.toLowerCase()}`
    if (value === true) {
      attrs[attrName] = ''
    } else if (value !== false && value !== undefined && value !== null && value !== '') {
      attrs[attrName] = String(value)
    }
  }
  return attrs
}

export const triggerOpenStateMapping: StateAttributesMapping<{ open: boolean }> = {
  open(value) {
    return value ? { 'data-popup-open': '' } : null
  },
}

export const popupTransitionStateMapping: StateAttributesMapping<{
  open: boolean
  transitionStatus: TransitionStatus
}> = {
  open(value) {
    return value ? { 'data-open': '' } : { 'data-closed': '' }
  },
  transitionStatus(value) {
    if (value === 'starting') {
      return { 'data-starting-style': '' }
    }
    if (value === 'ending') {
      return { 'data-ending-style': '' }
    }
    return null
  },
}
