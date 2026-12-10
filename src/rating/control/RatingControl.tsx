import type { JSX } from '@solidjs/web'
import { omit, untrack } from 'solid-js'

import { useFieldsetRootContext } from '../../fieldset/root/FieldsetRootContext'
import { useDirection } from '../../internals/direction-context'
import { invokeHandlers } from '../../internals/events'
import { resolveFieldAriaProps } from '../../internals/field-root-context'
import { useLabelableContext } from '../../internals/labelable-provider'
import { REASONS } from '../../internals/reasons'
import { Render } from '../../internals/render'
import type { BaseUIComponentProps } from '../../internals/types'
import { clamp } from '../../internals/utils'
import type { RatingRoot } from '../root/RatingRoot'
import { useRatingRootContext } from '../root/RatingRootContext'

export type RatingControlState = RatingRoot.State

export interface RatingControlProps extends BaseUIComponentProps<'div', RatingControlState> {}

/**
 * The interactive radiogroup container for rating items, managing pointer hover preview
 * and keyboard navigation.
 * Renders a `<div>` element.
 */
export function RatingControl(props: RatingControlProps): JSX.Element {
  const {
    state,
    labelId,
    value,
    count,
    allowHalf,
    allowClear,
    orientation,
    disabled,
    readOnly,
    required,
    setHoverValue,
    setFocusedIndex,
    selectValue,
    clearValue,
    focusItemByIndex,
    field,
  } = useRatingRootContext()
  const labelable = useLabelableContext()
  const fieldset = useFieldsetRootContext(true)
  const direction = useDirection()

  const { ariaInvalid, ariaDescribedBy } = resolveFieldAriaProps({
    validation: field.validation,
    disabled,
    stateInvalid: () => state.valid === false,
    externalAriaInvalid: () => props['aria-invalid'],
    externalAriaDescribedBy: () => props['aria-describedby'],
    getAriaDescribedBy: labelable.getAriaDescribedBy,
  })

  const handlePointerLeave = (): void => {
    if (untrack(disabled) || untrack(readOnly)) {
      return
    }
    setHoverValue(null)
  }

  const handleFocusIn = (): void => {
    if (!untrack(disabled)) {
      field.setFocused(true)
    }
  }

  const handleFocusOut = (
    event: FocusEvent & { currentTarget: HTMLDivElement; target: Element },
  ): void => {
    if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
      setFocusedIndex(null)
      field.setFocused(false)
      field.setTouched(true)
      if (untrack(field.validationMode) === 'onBlur') {
        void field.validation.commit(untrack(value))
      }
    }
  }

  const handleKeyDown = (
    event: KeyboardEvent & { currentTarget: HTMLDivElement; target: Element },
  ): void => {
    if (event.defaultPrevented || untrack(disabled) || untrack(readOnly)) {
      return
    }

    const current = untrack(value)
    const maxCount = untrack(count)
    const half = untrack(allowHalf)
    const clearable = untrack(allowClear)
    const step = half ? 0.5 : 1
    const minSelectable = clearable ? 0 : step
    const isRtl = untrack(direction) === 'rtl'

    let nextValue: number

    switch (event.key) {
      case 'ArrowRight': {
        const delta = isRtl ? -step : step
        nextValue = clamp(current + delta, minSelectable, maxCount)
        break
      }
      case 'ArrowLeft': {
        const delta = isRtl ? step : -step
        nextValue = clamp(current + delta, minSelectable, maxCount)
        break
      }
      case 'ArrowUp':
        nextValue = clamp(current + step, minSelectable, maxCount)
        break

      case 'ArrowDown':
        nextValue = clamp(current - step, minSelectable, maxCount)
        break

      case 'Home':
        nextValue = step
        break

      case 'End':
        nextValue = maxCount
        break

      case 'Backspace':
      case 'Delete':
      case '0':
        if (clearable) {
          event.preventDefault()
          clearValue(event, event.target)
          focusItemByIndex(1)
        }
        return

      default:
        return
    }

    event.preventDefault()
    if (nextValue !== current) {
      selectValue(nextValue, REASONS.keyboard, event, event.target)
    }
    focusItemByIndex(nextValue > 0 ? Math.ceil(nextValue) : 1)
  }

  const onPointerLeave = (
    event: PointerEvent & { currentTarget: HTMLDivElement; target: Element },
  ): void => {
    invokeHandlers(event, props.onPointerLeave as any, handlePointerLeave)
  }

  const onFocusIn = (
    event: FocusEvent & { currentTarget: HTMLDivElement; target: Element },
  ): void => {
    invokeHandlers(event, props.onFocusIn as any, handleFocusIn)
  }

  const onFocusOut = (
    event: FocusEvent & { currentTarget: HTMLDivElement; target: Element },
  ): void => {
    invokeHandlers(event, props.onFocusOut as any, handleFocusOut)
  }

  const onKeyDown = (
    event: KeyboardEvent & { currentTarget: HTMLDivElement; target: Element },
  ): void => {
    invokeHandlers(event, props.onKeyDown as any, handleKeyDown)
  }

  const rest = omit(
    props,
    'aria-labelledby',
    'aria-describedby',
    'aria-invalid',
    'onPointerLeave',
    'onFocusIn',
    'onFocusOut',
    'onKeyDown',
  )

  return (
    <Render
      defaultTag="div"
      state={state}
      role="radiogroup"
      aria-orientation={orientation()}
      aria-disabled={disabled() ? 'true' : undefined}
      aria-readonly={readOnly() ? 'true' : undefined}
      aria-required={required() ? 'true' : undefined}
      aria-labelledby={
        props['aria-labelledby'] ?? labelId() ?? labelable.labelId() ?? fieldset?.legendId()
      }
      aria-describedby={ariaDescribedBy()}
      aria-invalid={ariaInvalid()}
      data-orientation={orientation()}
      data-disabled={disabled()}
      data-readonly={readOnly()}
      data-required={required()}
      data-valid={state.valid === true}
      data-invalid={state.valid === false}
      data-touched={state.touched}
      data-dirty={state.dirty}
      data-filled={state.filled}
      data-focused={state.focused}
      {...rest}
      onPointerLeave={onPointerLeave}
      onFocusIn={onFocusIn}
      onFocusOut={onFocusOut}
      onKeyDown={onKeyDown}
    />
  )
}

export namespace RatingControl {
  export type State = RatingControlState
  export type Props = RatingControlProps
}
