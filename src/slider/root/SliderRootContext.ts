import type { Accessor, Setter } from 'solid-js'

import { createContextProvider } from '../../internals/create-context-provider'
import type { FieldValidation } from '../../internals/field-root-context'
import type { Orientation } from '../../internals/types'
import type { ThumbCollisionBehavior } from '../utils/resolveThumbCollision'

import type { SliderRoot, SliderRootState } from './SliderRoot'

export interface RegisteredThumb {
  id: symbol
  element: HTMLElement | null
  inputId: string | undefined
}

export interface SliderRootContextValue {
  /**
   * The index of the active thumb.
   */
  active: Accessor<number>
  /**
   * The index of the most recently interacted thumb.
   */
  lastUsedThumbIndex: Accessor<number>
  controlRef: { current: HTMLElement | null }
  dragging: Accessor<boolean>
  disabled: Accessor<boolean>
  validation: FieldValidation
  /**
   * Options to format the value.
   */
  format: Accessor<Intl.NumberFormatOptions | undefined>
  handleInputChange: (valueInput: number, index: number, event: KeyboardEvent | Event) => void
  indicatorPosition: Accessor<Array<number | undefined>>
  inset: Accessor<boolean>
  /**
   * Whether the slider value is an array, including single-thumb arrays.
   */
  isArrayValue: Accessor<boolean>
  labelId: Accessor<string | undefined>
  rootLabelId: Accessor<string | undefined>
  /**
   * The large step value of the slider when incrementing or decrementing while the shift key is held,
   * or when using Page-Up or Page-Down keys.
   * @default 10
   */
  largeStep: Accessor<number>
  lastChangeReasonRef: { current: SliderRoot.ChangeEventReason }
  /**
   * The locale used by `Intl.NumberFormat` when formatting the value.
   */
  locale: Accessor<Intl.LocalesArgument | undefined>
  /**
   * The maximum allowed value of the slider.
   */
  max: Accessor<number>
  /**
   * The minimum allowed value of the slider.
   */
  min: Accessor<number>
  /**
   * The minimum steps between values in a range slider.
   */
  minStepsBetweenValues: Accessor<number>
  form: Accessor<string | undefined>
  name: Accessor<string | undefined>
  /**
   * Function to be called when drag ends and the pointer is released.
   */
  onValueCommitted: (
    newValue: number | ReadonlyArray<number>,
    data: SliderRoot.CommitEventDetails,
  ) => void
  /**
   * The component orientation.
   * @default 'horizontal'
   */
  orientation: Accessor<Orientation>
  pressedThumbCenterOffsetRef: { current: number | null }
  pressedThumbIndexRef: { current: number }
  pressedValuesRef: { current: ReadonlyArray<number> | null }
  registerFieldControlRef: (element: HTMLElement | null) => void
  setActive: (index: number) => void
  setDragging: Setter<boolean>
  setIndicatorPosition: Setter<Array<number | undefined>>
  setLabelId: Setter<string | undefined>
  /**
   * Applies a new value through `onValueChange` for keyboard, input, track-press,
   * and drag interactions.
   */
  setValue: (newValue: number | Array<number>, details: SliderRoot.ChangeEventDetails) => boolean
  state: Accessor<SliderRootState>
  /**
   * The step increment of the slider.
   * @default 1
   */
  step: Accessor<number>
  thumbCollisionBehavior: Accessor<ThumbCollisionBehavior>
  thumbEntries: Accessor<Array<RegisteredThumb>>
  registerThumb: (entry: RegisteredThumb) => void
  unregisterThumb: (id: symbol) => void
  thumbRefs: { current: Array<HTMLElement | null> }
  /**
   * The value(s) of the slider.
   */
  values: Accessor<ReadonlyArray<number>>
}

export const [SliderRootContextProvider, useSliderRootContext] =
  createContextProvider<SliderRootContextValue>('SliderRoot')
