import { dynamic } from '@solidjs/web'
import type { JSX } from '@solidjs/web'
import { createEffect, omit, onCleanup, untrack } from 'solid-js'

import { createButtonBehavior, resolveIsNativeButton } from '../../internals/button-behavior'
import { createChangeEventDetails, createGenericEventDetails } from '../../internals/event-details'
import { composeHandlers } from '../../internals/events'
import { createPressAndHold } from '../../internals/press-and-hold'
import type {
  BaseUIComponentProps,
  ElementPropsOf,
  IntrinsicElementTag,
  NativeButtonProps,
  RenderElementProps,
} from '../../internals/types'
import {
  CHANGE_VALUE_TICK_DELAY,
  NUMBER_FIELD_REASONS,
  START_AUTO_CHANGE_DELAY,
} from '../utils/constants'
import { parseNumber } from '../utils/parse'
import type { EventWithOptionalKeyState } from '../utils/types'

import type { NumberFieldRoot, NumberFieldRootState } from './NumberFieldRoot'
import { useNumberFieldRootContext } from './NumberFieldRootContext'

const SELECT_NONE_STYLE: JSX.CSSProperties = {
  '-webkit-user-select': 'none',
  'user-select': 'none',
}

function isTouchLikePointerType(pointerType: string | undefined): boolean {
  return pointerType === 'touch' || pointerType === 'pen'
}

export type StepperButtonProps = NativeButtonProps &
  BaseUIComponentProps<'button', NumberFieldRootState>

/**
 * Shared implementation for the increment and decrement stepper buttons. They differ only in the
 * direction they step and the boundary (`max` vs `min`) at which they become disabled.
 */
export function useNumberFieldStepperButton(
  props: StepperButtonProps,
  isIncrement: boolean,
): JSX.Element {
  const root = useNumberFieldRootContext()

  const isAtBoundary = (): boolean => {
    const val = root.state().value
    if (val === undefined || val === null) {
      return false
    }
    return isIncrement ? val >= root.maxWithDefault() : val <= root.minWithDefault()
  }

  const disabled = (): boolean => Boolean(props.disabled || root.state().disabled || isAtBoundary())
  const readOnly = (): boolean => root.state().readOnly
  const isNative = (): boolean => resolveIsNativeButton(props.nativeButton, props.render)

  const pressReason: NumberFieldRoot.ChangeEventReason = isIncrement
    ? NUMBER_FIELD_REASONS.incrementPress
    : NUMBER_FIELD_REASONS.decrementPress

  const buttonBehavior = createButtonBehavior({
    disabled: () => disabled() || readOnly(),
    focusableWhenDisabled: () => true,
    nativeButton: isNative,
    tabIndex: () => (typeof props.tabindex === 'boolean' ? -1 : (props.tabindex ?? -1)),
    type: () => (props.type as 'button' | 'submit' | 'reset' | undefined) ?? 'button',
  })

  let lastTriggerEvent: PointerEvent | MouseEvent | undefined
  let skipNextClick = false
  let attachedReleaseWindow: Window | undefined
  let isHolding = false
  let isPaused = false
  let resumeTimer: ReturnType<typeof setInterval> | undefined

  const clearResumeTimer = (): void => {
    if (resumeTimer !== undefined) {
      clearInterval(resumeTimer)
      resumeTimer = undefined
    }
  }

  const performStep = (): void => {
    const triggerEvent = lastTriggerEvent
    const amount = root.getStepAmount(triggerEvent as EventWithOptionalKeyState)
    root.incrementValue(amount, {
      direction: isIncrement ? 1 : -1,
      event: triggerEvent,
      reason: pressReason,
    })
  }

  function commitValue(nativeEvent: MouseEvent): void {
    const shouldCommitInputValue = !root.allowInputSyncRef.current
    root.allowInputSyncRef.current = true

    if (!shouldCommitInputValue) {
      root.lastChangedValueRef.current = root.valueRef.current
      return
    }

    const parsedValue = parseNumber(
      untrack(() => root.state().inputValue),
      untrack(root.locale),
      root.formatOptionsRef.current,
    )

    if (parsedValue !== null) {
      const details = createChangeEventDetails(pressReason, nativeEvent as never)
      root.setValue(parsedValue, details)

      if (!details.isCanceled) {
        root.valueRef.current = parsedValue
      }
    }
  }

  const pressAndHold = createPressAndHold({
    initialDelayMs: START_AUTO_CHANGE_DELAY,
    repeatIntervalMs: CHANGE_VALUE_TICK_DELAY,
    isDisabled: () => untrack(disabled) || untrack(readOnly),
    onStep: performStep,
  })

  const detachReleaseListeners = (): void => {
    if (!attachedReleaseWindow) {
      return
    }
    attachedReleaseWindow.removeEventListener('pointerup', handlePointerRelease, true)
    attachedReleaseWindow.removeEventListener('pointercancel', handlePointerRelease, true)
    attachedReleaseWindow = undefined
  }

  const cancelHold = (): void => {
    isHolding = false
    isPaused = false
    clearResumeTimer()
    detachReleaseListeners()
    pressAndHold.stop()
  }

  const handlePointerRelease = (nativeEvent: PointerEvent): void => {
    cancelHold()
    const committed = root.lastChangedValueRef.current ?? root.valueRef.current
    root.onValueCommitted(committed, createGenericEventDetails(pressReason, nativeEvent as never))
  }

  createEffect(
    () => Boolean(props.disabled || root.state().disabled || readOnly()),
    (isInactive) => {
      if (isInactive && isHolding) {
        cancelHold()
      }
    },
  )

  onCleanup(cancelHold)

  const handlePointerDown = (
    event: PointerEvent & { currentTarget: HTMLButtonElement; target: Element },
  ): void => {
    if (event.defaultPrevented || untrack(readOnly) || event.button !== 0 || untrack(disabled)) {
      return
    }

    // Touch clicks arrive via `onClick` so scrolling isn't hijacked by pointerdown.
    if (isTouchLikePointerType(event.pointerType)) {
      skipNextClick = false
      return
    }

    commitValue(event)
    root.lastChangedValueRef.current = null
    root.focusInput()

    lastTriggerEvent = event
    skipNextClick = true
    isHolding = true
    isPaused = false
    clearResumeTimer()

    const win = event.currentTarget.ownerDocument?.defaultView ?? window
    detachReleaseListeners()
    attachedReleaseWindow = win
    win.addEventListener('pointerup', handlePointerRelease, true)
    win.addEventListener('pointercancel', handlePointerRelease, true)

    pressAndHold.start(event)
  }

  const handleMouseLeave = (): void => {
    if (!isHolding) {
      return
    }
    isPaused = true
    clearResumeTimer()
    pressAndHold.stop()
  }

  const handleMouseEnter = (): void => {
    if (!isHolding || !isPaused || untrack(disabled) || untrack(readOnly)) {
      return
    }
    isPaused = false
    clearResumeTimer()
    resumeTimer = setInterval(() => {
      if (!isHolding || isPaused || untrack(disabled) || untrack(readOnly)) {
        clearResumeTimer()
        return
      }
      performStep()
    }, CHANGE_VALUE_TICK_DELAY)
  }

  const handleClick = (
    event: MouseEvent & { currentTarget: HTMLButtonElement; target: Element },
  ): void => {
    const shouldSkip = skipNextClick
    skipNextClick = false

    const isDisabled = untrack(disabled) || untrack(readOnly)
    if (event.defaultPrevented || isDisabled || shouldSkip) {
      return
    }

    commitValue(event)

    const amount = root.getStepAmount(event)
    const prev = root.valueRef.current

    root.incrementValue(amount, {
      direction: isIncrement ? 1 : -1,
      event,
      reason: pressReason,
    })

    const committed = root.lastChangedValueRef.current ?? root.valueRef.current
    if (committed !== prev) {
      root.onValueCommitted(committed, createGenericEventDetails(pressReason, event as never))
    }
  }

  const buttonState = (): NumberFieldRootState => ({
    ...root.state(),
    disabled: disabled(),
  })

  const resolvedStyle = (): JSX.CSSProperties | string => {
    const userStyle = typeof props.style === 'function' ? props.style(buttonState()) : props.style
    if (typeof userStyle === 'string') {
      return `user-select:none;-webkit-user-select:none;${userStyle}`
    }
    return {
      ...SELECT_NONE_STYLE,
      ...userStyle,
    }
  }

  const rest = omit(
    props,
    'render',
    'class',
    'style',
    'disabled',
    'nativeButton',
    'tabindex',
    'type',
    'onClick',
    'onPointerDown',
    'onMouseLeave',
    'onMouseEnter',
    'onKeyDown',
    'onKeyUp',
  )

  const Render = (p: RenderElementProps<'button'>): JSX.Element => {
    if (typeof props.render === 'function') {
      return untrack(() =>
        (props.render as (p: Record<string, unknown>, s: NumberFieldRootState) => JSX.Element)(
          p as Record<string, unknown>,
          buttonState(),
        ),
      )
    }
    if (typeof props.render === 'string') {
      const Tag = dynamic(() => props.render as IntrinsicElementTag)
      return <Tag {...(p as Record<string, unknown>)} />
    }
    return <button {...(p as ElementPropsOf<'button'>)} />
  }

  return (
    <Render
      type={buttonBehavior.type()}
      role={buttonBehavior.role()}
      disabled={isNative() ? disabled() || readOnly() : undefined}
      aria-disabled={buttonBehavior.ariaDisabled()}
      aria-label={props['aria-label'] ?? (isIncrement ? 'Increase' : 'Decrease')}
      aria-controls={root.id()}
      tabindex={props.tabindex ?? -1}
      data-scrubbing={buttonState().scrubbing ? '' : undefined}
      data-disabled={disabled() ? '' : undefined}
      data-readonly={readOnly() ? '' : undefined}
      data-required={buttonState().required ? '' : undefined}
      data-valid={buttonState().valid === true ? '' : undefined}
      data-invalid={buttonState().valid === false ? '' : undefined}
      data-touched={buttonState().touched ? '' : undefined}
      data-dirty={buttonState().dirty ? '' : undefined}
      data-filled={buttonState().filled ? '' : undefined}
      data-focused={buttonState().focused ? '' : undefined}
      {...rest}
      class={typeof props.class === 'function' ? props.class(buttonState()) : props.class}
      style={resolvedStyle()}
      onPointerDown={composeHandlers(props.onPointerDown, handlePointerDown)}
      onMouseLeave={composeHandlers(props.onMouseLeave, handleMouseLeave)}
      onMouseEnter={composeHandlers(props.onMouseEnter, handleMouseEnter)}
      onClick={composeHandlers(props.onClick, handleClick)}
      onKeyDown={composeHandlers(props.onKeyDown, buttonBehavior.handleKeyDown)}
      onKeyUp={composeHandlers(props.onKeyUp, buttonBehavior.handleKeyUp)}
    />
  )
}
