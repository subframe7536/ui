import type { JSX } from '@solidjs/web'
import { createMemo, createSignal, omit, untrack } from 'solid-js'

import { createDomCollection } from '../../internals/composite'
import { createControllableValue } from '../../internals/controllable-value'
import type { BaseUIChangeEventDetails } from '../../internals/event-details'
import type { REASONS } from '../../internals/reasons'
import { Render } from '../../internals/render'
import type { BaseUIComponentProps, Orientation as BaseOrientation } from '../../internals/types'

import { StepperRootContextProvider } from './StepperRootContext'
import type {
  StepperItemRegistration,
  StepperRootContextValue,
  StepperTriggerRegistration,
} from './StepperRootContext'
import * as StepperRootCssVars from './StepperRootCssVars'

export type StepperValue = number | string

export type StepperStatus = 'completed' | 'active' | 'incomplete'

export type StepperRootOrientation = BaseOrientation

export type StepperRootChangeEventReason =
  | typeof REASONS.triggerPress
  | typeof REASONS.keyboard
  | typeof REASONS.none

export type StepperRootChangeEventDetails = BaseUIChangeEventDetails<StepperRootChangeEventReason>

export interface StepperRootState extends Record<string, unknown> {
  /**
   * The component orientation.
   */
  orientation: StepperRootOrientation
  /**
   * Whether the component should ignore user interaction.
   */
  disabled: boolean
  /**
   * Whether the stepper prevents jumping ahead to uncompleted steps.
   */
  linear: boolean
  /**
   * The zero-based index of the currently active step, or `-1` if no step matches.
   */
  activeIndex: number
  /**
   * The total number of registered steps.
   */
  count: number
}

export interface StepperRootProps extends BaseUIComponentProps<'div', StepperRootState> {
  /**
   * The value of the currently active step. Use when the component is controlled.
   */
  value?: StepperValue | undefined
  /**
   * The default active step value. Use when the component is uncontrolled.
   * @default 0
   */
  defaultValue?: StepperValue | undefined
  /**
   * Callback invoked when the active step is about to change.
   * Call `eventDetails.cancel()` to prevent the transition (for example, when form validation fails).
   */
  onValueChange?:
    | ((value: StepperValue, eventDetails: StepperRootChangeEventDetails) => void)
    | undefined
  /**
   * Whether to prevent jumping ahead to uncompleted steps.
   * @default false
   */
  linear?: boolean | undefined
  /**
   * The component orientation (layout flow direction).
   * @default 'horizontal'
   */
  orientation?: StepperRootOrientation | undefined
  /**
   * Whether the stepper and all its interactive controls should ignore user interaction.
   * @default false
   */
  disabled?: boolean | undefined
  /**
   * Whether to loop keyboard focus back to the first or last step trigger
   * when the end of the list is reached while using the arrow keys.
   * @default true
   */
  loopFocus?: boolean | undefined
  /**
   * Whether to automatically activate a step when its trigger receives keyboard focus.
   * Otherwise, steps are activated using `Enter`, `Space`, or pointer click.
   * @default false
   */
  activateOnFocus?: boolean | undefined
}

/**
 * Groups the step list, step content panels, and navigation triggers.
 * Renders a `<div>` element.
 */
export function StepperRoot(props: StepperRootProps): JSX.Element {
  const initialDefaultValue: StepperValue = untrack(() =>
    props.defaultValue !== undefined ? props.defaultValue : 0,
  )

  const orientation = (): StepperRootOrientation => props.orientation ?? 'horizontal'
  const disabled = (): boolean => Boolean(props.disabled)
  const linear = (): boolean => Boolean(props.linear)
  const loopFocus = (): boolean => props.loopFocus ?? true
  const activateOnFocus = (): boolean => Boolean(props.activateOnFocus)

  const [value, setValue] = createControllableValue<StepperValue, StepperRootChangeEventDetails>({
    value: () => props.value,
    defaultValue: () => initialDefaultValue,
  })

  const itemsCollection = createDomCollection<StepperItemRegistration>()
  const triggersCollection = createDomCollection<StepperTriggerRegistration>()

  const [mountedContents, setMountedContents] = createSignal<Map<StepperValue, string>>(new Map())

  const activeIndex = createMemo(() => {
    const currentValue = value()
    return itemsCollection.items().findIndex((item) => Object.is(item.value(), currentValue))
  })

  const count = (): number => itemsCollection.items().length

  const progress = (): number => {
    const total = count()
    const current = activeIndex()
    if (total <= 1) {
      return total === 1 && current >= 0 ? 1 : 0
    }
    if (current < 0) {
      return 0
    }
    return Math.max(0, Math.min(1, current / (total - 1)))
  }

  const triggerByValueMap = createMemo(() => {
    const map = new Map<StepperValue, StepperTriggerRegistration>()
    for (const trigger of triggersCollection.items()) {
      const val = trigger.value()
      if (!map.has(val)) {
        map.set(val, trigger)
      }
    }
    return map
  })

  const requestValueChange = (
    nextValue: StepperValue,
    eventDetails: StepperRootChangeEventDetails,
  ): void => {
    if (untrack(disabled)) {
      return
    }

    if (Object.is(untrack(value), nextValue)) {
      return
    }

    untrack(() => props.onValueChange?.(nextValue, eventDetails))

    if (eventDetails.isCanceled) {
      return
    }

    setValue(() => nextValue)
  }

  const getItemIndex = (item: StepperItemRegistration): number =>
    itemsCollection.items().indexOf(item)

  const getStatusByValue = (stepValue: StepperValue): StepperStatus => {
    if (Object.is(stepValue, value())) {
      return 'active'
    }
    const items = itemsCollection.items()
    const idx = items.findIndex((item) => Object.is(item.value(), stepValue))
    if (idx < 0) {
      return 'incomplete'
    }
    const explicitCompleted = items[idx]?.completed()
    if (explicitCompleted !== undefined) {
      return explicitCompleted ? 'completed' : 'incomplete'
    }
    const currentActive = activeIndex()
    return currentActive >= 0 && idx < currentActive ? 'completed' : 'incomplete'
  }

  const registerMountedContent = (stepValue: StepperValue, contentId: string): (() => void) => {
    setMountedContents((prev) => {
      const next = new Map(prev)
      next.set(stepValue, contentId)
      return next
    })

    return () => {
      setMountedContents((prev) => {
        if (prev.get(stepValue) !== contentId) {
          return prev
        }
        const next = new Map(prev)
        next.delete(stepValue)
        return next
      })
    }
  }

  const getContentIdByValue = (stepValue: StepperValue): string | undefined =>
    mountedContents().get(stepValue)

  const getTriggerIdByValue = (stepValue: StepperValue): string | undefined =>
    triggerByValueMap().get(stepValue)?.id()

  const contextValue: StepperRootContextValue = {
    value,
    requestValueChange,
    orientation,
    disabled,
    linear,
    loopFocus,
    activateOnFocus,
    items: itemsCollection.items,
    registerItem: itemsCollection.registerItem,
    getItemIndex,
    activeIndex,
    count,
    triggersCollection,
    getStatusByValue,
    getContentIdByValue,
    registerMountedContent,
    getTriggerIdByValue,
  }

  const state: StepperRootState = {
    get orientation() {
      return orientation()
    },
    get disabled() {
      return disabled()
    },
    get linear() {
      return linear()
    },
    get activeIndex() {
      return activeIndex()
    },
    get count() {
      return count()
    },
  }

  const rest = omit(
    props,
    'value',
    'defaultValue',
    'onValueChange',
    'linear',
    'orientation',
    'disabled',
    'loopFocus',
    'activateOnFocus',
    'ref',
  )

  return (
    <StepperRootContextProvider value={contextValue}>
      <Render
        defaultTag="div"
        state={state}
        data-orientation={orientation()}
        data-disabled={disabled()}
        data-linear={linear()}
        baseStyle={{
          [StepperRootCssVars.stepperIndex]: String(Math.max(0, activeIndex())),
          [StepperRootCssVars.stepperCount]: String(count()),
          [StepperRootCssVars.stepperProgress]: String(progress()),
        }}
        {...rest}
        ref={props.ref}
      />
    </StepperRootContextProvider>
  )
}

export namespace StepperRoot {
  export type Value = StepperValue
  export type Status = StepperStatus
  export type Orientation = StepperRootOrientation
  export type ChangeEventReason = StepperRootChangeEventReason
  export type ChangeEventDetails = StepperRootChangeEventDetails
  export type State = StepperRootState
  export type Props = StepperRootProps
}
