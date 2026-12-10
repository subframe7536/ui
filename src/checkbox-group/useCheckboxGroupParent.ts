import { createMemo, createSignal, untrack } from 'solid-js'
import type { Accessor } from 'solid-js'

import type { BaseUIChangeEventDetails } from '../internals/event-details'
import type { REASONS } from '../internals/reasons'

const EMPTY_ARRAY: Array<string> = []

export interface UseCheckboxGroupParentParameters {
  allValues?: Accessor<Array<string> | undefined> | undefined
  value: Accessor<Array<string>>
  onValueChange?:
    | ((value: Array<string>, eventDetails: BaseUIChangeEventDetails<typeof REASONS.none>) => void)
    | undefined
}

export interface UseCheckboxGroupParentReturnValue {
  disabledStates: Map<string, boolean>
  /**
   * Reports the `id` of the element a child checkbox exposes.
   */
  registerChildId: (value: string, id: string) => () => void
  getParentProps: () => {
    indeterminate: boolean
    checked: boolean
    'aria-controls': string | undefined
    onCheckedChange: (
      checked: boolean,
      eventDetails: BaseUIChangeEventDetails<typeof REASONS.none>,
    ) => void
  }
  getChildProps: (value: string) => {
    checked: boolean
    onCheckedChange: (
      checked: boolean,
      eventDetails: BaseUIChangeEventDetails<typeof REASONS.none>,
    ) => void
  }
}

export function useCheckboxGroupParent(
  params: UseCheckboxGroupParentParameters,
): UseCheckboxGroupParentReturnValue {
  const allValues = (): Array<string> => params.allValues?.() ?? EMPTY_ARRAY
  const disabledStates = new Map<string, boolean>()
  const childIds = new Map<string, ReadonlyArray<string>>()

  let uncontrolledState = untrack(params.value)
  let status: 'on' | 'off' | 'mixed' = 'mixed'
  let syncChildIdsVersion = 0
  const [childIdsVersion, setChildIdsVersion] = createSignal(0)

  const checked = createMemo(
    (): boolean => allValues().length > 0 && params.value().length === allValues().length,
  )
  const indeterminate = createMemo(
    (): boolean => params.value().length !== allValues().length && params.value().length > 0,
  )
  const valueSet = createMemo(() => new Set<string>(params.value()))
  const computeAriaControls = (): string | undefined =>
    allValues()
      .flatMap((v) => childIds.get(v) ?? EMPTY_ARRAY)
      .join(' ') || undefined
  const ariaControlsMemo = createMemo((): string | undefined => {
    childIdsVersion()
    return computeAriaControls()
  })
  const ariaControls = (): string | undefined => {
    const memoValue = ariaControlsMemo()
    return childIdsVersion() === syncChildIdsVersion ? memoValue : computeAriaControls()
  }

  const registerChildId = (childValue: string, childId: string): (() => void) => {
    childIds.set(childValue, (childIds.get(childValue) ?? EMPTY_ARRAY).concat(childId))
    syncChildIdsVersion += 1
    setChildIdsVersion(syncChildIdsVersion)

    return () => {
      const nextIds = (childIds.get(childValue) ?? EMPTY_ARRAY).filter((id) => id !== childId)
      if (nextIds.length === 0) {
        childIds.delete(childValue)
      } else {
        childIds.set(childValue, nextIds)
      }
      syncChildIdsVersion += 1
      setChildIdsVersion(syncChildIdsVersion)
    }
  }

  const getParentProps: UseCheckboxGroupParentReturnValue['getParentProps'] = () => ({
    indeterminate: indeterminate(),
    checked: checked(),
    'aria-controls': ariaControls(),
    onCheckedChange(_, eventDetails) {
      const allVals = untrack(allValues)
      const currentValue = untrack(params.value)
      const none = allVals.filter((v) => disabledStates.get(v) && uncontrolledState.includes(v))
      const all = allVals.filter((v) => !disabledStates.get(v) || uncontrolledState.includes(v))
      const allOnOrOff = uncontrolledState.length === all.length || uncontrolledState.length === 0

      if (allOnOrOff) {
        params.onValueChange?.(currentValue.length === all.length ? none : all, eventDetails)
        return
      }

      let nextStatus: 'on' | 'off' | 'mixed' = 'mixed'
      let nextValue = uncontrolledState

      if (status === 'mixed') {
        nextStatus = 'on'
        nextValue = all
      } else if (status === 'on') {
        nextStatus = 'off'
        nextValue = none
      }

      params.onValueChange?.(nextValue, eventDetails)

      if (!eventDetails.isCanceled) {
        status = nextStatus
      }
    },
  })

  const getChildProps: UseCheckboxGroupParentReturnValue['getChildProps'] = (
    childValue: string,
  ) => ({
    checked: valueSet().has(childValue),
    onCheckedChange(nextChecked, eventDetails) {
      const currentValue = untrack(params.value)
      const newValue = currentValue.slice()
      if (nextChecked) {
        if (!newValue.includes(childValue)) {
          newValue.push(childValue)
        }
      } else {
        const index = newValue.indexOf(childValue)
        if (index !== -1) {
          newValue.splice(index, 1)
        }
      }

      params.onValueChange?.(newValue, eventDetails)

      if (!eventDetails.isCanceled) {
        uncontrolledState = newValue
        status = 'mixed'
      }
    },
  })

  return {
    getParentProps,
    getChildProps,
    registerChildId,
    disabledStates,
  }
}
