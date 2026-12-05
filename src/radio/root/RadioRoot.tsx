import { dynamic } from '@solidjs/web'
import type { JSX } from '@solidjs/web'
import { createEffect, createSignal, omit, onCleanup, untrack } from 'solid-js'

import { useFieldItemContext } from '../../field/item/FieldItemContext'
import { createButtonBehavior } from '../../internals/button-behavior'
import { createChangeEventDetails } from '../../internals/event-details'
import { composeHandlers } from '../../internals/events'
import { useFieldRootContext, useSetFieldFocused } from '../../internals/field-root-context'
import type { FieldRootState } from '../../internals/field-root-context'
import { HiddenInput } from '../../internals/hidden-input'
import {
  useAriaLabelledBy,
  useLabelableContext,
  useLabelableId,
} from '../../internals/labelable-provider'
import { REASONS } from '../../internals/reasons'
import type {
  BaseUIComponentProps,
  ElementPropsOf,
  IntrinsicElementTag,
  RenderElementProps,
} from '../../internals/types'
import { createId } from '../../internals/utils'
import { useRadioGroupContext } from '../../radio-group/RadioGroupContext'
import type { RadioCompositeItem } from '../../radio-group/RadioGroupContext'

import { RadioRootContextProvider } from './RadioRootContext'

function dispatchClickWithModifiers(input: HTMLInputElement, event: MouseEvent): void {
  if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) {
    input.dispatchEvent(
      new MouseEvent('click', {
        bubbles: true,
        cancelable: true,
        altKey: event.altKey,
        ctrlKey: event.ctrlKey,
        metaKey: event.metaKey,
        shiftKey: event.shiftKey,
      }),
    )
    return
  }

  input.click()
}

function serializeValue(value: unknown): string {
  return typeof value === 'string' ? value : String(value)
}

export interface RadioRootState extends FieldRootState, Record<string, unknown> {
  /**
   * Whether the radio button is currently selected.
   */
  checked: boolean
  /**
   * Whether the component should ignore user interaction.
   */
  disabled: boolean
  /**
   * Whether the user should be unable to select the radio button.
   */
  readOnly: boolean
  /**
   * Whether the user must choose a value before submitting a form.
   */
  required: boolean
}

export interface RadioRootProps<Value = any> extends Omit<
  BaseUIComponentProps<'span', RadioRootState>,
  'value'
> {
  /**
   * The unique identifying value of the radio in a group.
   */
  value: Value
  /**
   * Whether the component renders a native `<button>` element.
   * Set to `true` when rendering a native `<button>` via `render`.
   * @default false
   */
  nativeButton?: boolean | undefined
  /**
   * Whether the component should ignore user interaction.
   */
  disabled?: boolean | undefined
  /**
   * Whether the user must choose a value before submitting a form.
   */
  required?: boolean | undefined
  /**
   * Whether the user should be unable to select the radio button.
   */
  readOnly?: boolean | undefined
  /**
   * A ref to access the hidden input element.
   */
  inputRef?: JSX.Ref<HTMLInputElement> | undefined
}

const handleKeyDown = (event: KeyboardEvent & { preventBaseUIHandler?: () => void }): void => {
  if (event.key === 'Enter') {
    event.preventBaseUIHandler?.()
    event.preventDefault()
  }
}

/**
 * Represents the radio button itself.
 * Renders a `<span>` element and a hidden `<input>` beside.
 *
 * Documentation: [Base UI Radio](https://base-ui.com/react/components/radio-group)
 */
export function RadioRoot<Value = any>(props: RadioRootProps<Value>): JSX.Element {
  const groupContext = useRadioGroupContext()
  const field = useFieldRootContext(true)
  const fieldItem = useFieldItemContext()
  const labelable = useLabelableContext()

  const disabled = (): boolean =>
    Boolean(field.disabled() || fieldItem.disabled() || groupContext?.disabled() || props.disabled)
  const readOnly = (): boolean => Boolean(groupContext?.readOnly() || props.readOnly)
  const required = (): boolean => Boolean(groupContext?.required() || props.required)
  const form = (): string | undefined => groupContext?.form()
  const name = (): string | undefined => groupContext?.name()
  const isNativeButton = (): boolean => props.nativeButton ?? props.render === 'button'

  const checked = (): boolean =>
    groupContext ? Object.is(groupContext.checkedValue(), props.value) : props.value === ''

  const [radioElement, setRadioElement] = createSignal<HTMLElement | null>(null)
  const [inputElement, setInputElement] = createSignal<HTMLInputElement | null>(null)
  const radioRefObj: { current: HTMLElement | null } = { current: null }
  const inputRefObj: { current: HTMLInputElement | null } = { current: null }

  const setFieldFocused = useSetFieldFocused(disabled, radioElement)

  const id = createId(undefined, 'radio')
  const ownsControlId = groupContext?.registerControlId !== labelable.registerControlId
  const inputId = useLabelableId({
    id: () => (typeof props.id === 'string' && props.id ? props.id : undefined),
    enabled: () => ownsControlId,
  })
  const hiddenInputId = (): string | undefined => (isNativeButton() ? undefined : inputId())
  const rootId = (): string => (isNativeButton() ? inputId() : id())

  const compositeItem: RadioCompositeItem = {
    element: () => radioElement() ?? undefined,
    disabled: () => disabled() && !checked(),
    checked,
  }

  createEffect(radioElement, (el) => {
    if (!el || !groupContext) {
      return
    }
    return groupContext.registerItem(compositeItem)
  })

  const validation = groupContext?.validation ?? field.validation

  createEffect(inputElement, (el) => {
    if (!el) {
      return
    }
    const unregister = validation.registerInput(el, {
      controlRef: radioRefObj,
      value: undefined,
    })
    return () => {
      unregister?.()
    }
  })

  createEffect(
    () => [inputElement(), checked(), disabled()] as const,
    ([el, isChecked, isDisabled]) => {
      if (!el) {
        return
      }
      if (el.checked !== isChecked) {
        el.checked = isChecked
      }
      if (isChecked) {
        field.setFilled(true)
      }
      if (!groupContext) {
        return
      }
      if (isDisabled && isChecked) {
        groupContext.registerInputRef(null)
        return
      }
      const unregister = groupContext.registerInputRef(el)
      return () => {
        unregister?.()
      }
    },
  )

  onCleanup(() => {
    radioRefObj.current = null
    inputRefObj.current = null
  })

  const computedTabIndex = (): number | string | undefined => {
    if (typeof props.tabindex === 'number' || typeof props.tabindex === 'string') {
      return props.tabindex
    }
    if (groupContext) {
      if (groupContext.disabled()) {
        return -1
      }
      if (checked()) {
        return 0
      }
      return groupContext.getItemTabIndex(compositeItem)
    }
    return disabled() ? -1 : 0
  }

  const button = createButtonBehavior({
    disabled,
    focusableWhenDisabled: () => Boolean(checked() && !groupContext?.disabled()),
    nativeButton: isNativeButton,
    tabIndex: computedTabIndex,
  })

  const ariaLabelledBy = useAriaLabelledBy(
    () => (typeof props['aria-labelledby'] === 'string' ? props['aria-labelledby'] : undefined),
    labelable.labelId,
    inputElement,
    () => !isNativeButton(),
    hiddenInputId,
    () =>
      typeof props['aria-label'] === 'string'
        ? props['aria-label']
        : (radioRefObj.current?.getAttribute('aria-label') ?? undefined),
  )

  const state = (): RadioRootState => ({
    ...field.state(),
    checked: checked(),
    disabled: disabled(),
    readOnly: readOnly(),
    required: required(),
  })

  const assignRootRef = (el: HTMLElement): void => {
    radioRefObj.current = el
    setRadioElement(el)
  }

  const assignInputRef = (el: HTMLInputElement): void => {
    inputRefObj.current = el
    el.checked = untrack(checked)
    setInputElement(el)
  }

  const handleClick = (event: MouseEvent): void => {
    if (event.defaultPrevented || untrack(disabled) || untrack(readOnly)) {
      return
    }
    event.preventDefault()
    const input = inputRefObj.current
    if (!input) {
      return
    }
    dispatchClickWithModifiers(input, event)
  }

  const handleFocus = (event: FocusEvent): void => {
    setFieldFocused(true)
    if (groupContext) {
      groupContext.setActiveItem(compositeItem)
    }

    if (
      event.defaultPrevented ||
      untrack(disabled) ||
      untrack(readOnly) ||
      !groupContext ||
      !untrack(groupContext.touched)
    ) {
      return
    }

    inputRefObj.current?.click()
    groupContext.setTouched(false)
  }

  const handleBlur = (): void => {
    if (!groupContext) {
      setFieldFocused(false)
    }
  }

  const handleInputClick = (
    event: MouseEvent & { currentTarget: HTMLInputElement; target: Element },
  ): void => {
    if (untrack(readOnly) || untrack(disabled)) {
      event.preventDefault()
    }
    event.stopPropagation()
  }

  const handleInputChange = (
    event: Event & { currentTarget: HTMLInputElement; target: Element },
  ): void => {
    if (event.defaultPrevented) {
      return
    }
    if (untrack(disabled) || untrack(readOnly) || props.value === undefined) {
      event.preventDefault()
      event.currentTarget.checked = untrack(checked)
      return
    }

    const details = createChangeEventDetails(REASONS.none, event)
    groupContext?.setCheckedValue(props.value, details)

    if (details.isCanceled) {
      event.currentTarget.checked = untrack(checked)
      return
    }

    field.setTouched(true)
  }

  const externalAriaDescribedBy = (): string | undefined =>
    typeof props['aria-describedby'] === 'string' ? props['aria-describedby'] : undefined

  const validationProps = (): Record<string, unknown> =>
    validation.getValidationProps(disabled(), {
      'aria-invalid': props['aria-invalid'],
      'aria-describedby': labelable.getAriaDescribedBy(externalAriaDescribedBy()),
    })

  const ariaInvalid = (): ElementPropsOf<'span'>['aria-invalid'] => {
    const fromValidation = validationProps()['aria-invalid']
    if (fromValidation !== undefined) {
      return (
        fromValidation === true ? 'true' : fromValidation
      ) as ElementPropsOf<'span'>['aria-invalid']
    }
    if (props['aria-invalid'] !== undefined) {
      return props['aria-invalid']
    }
    return state().valid === false && !disabled() ? 'true' : undefined
  }

  const ariaDescribedBy = (): string | undefined => {
    const fromValidation = validationProps()['aria-describedby']
    if (typeof fromValidation === 'string' && fromValidation) {
      return fromValidation
    }
    return labelable.getAriaDescribedBy(externalAriaDescribedBy())
  }

  const rest = omit(
    props,
    'render',
    'class',
    'style',
    'ref',
    'nativeButton',
    'id',
    'value',
    'disabled',
    'readOnly',
    'required',
    'inputRef',
    'tabindex',
    'aria-labelledby',
    'aria-invalid',
    'aria-describedby',
    'onClick',
    'onFocus',
    'onBlur',
    'onKeyDown',
    'onKeyUp',
  )

  const Render = (p: RenderElementProps<'span'>): JSX.Element => {
    if (typeof props.render === 'function') {
      return untrack(() =>
        (props.render as (p: Record<string, unknown>, s: RadioRootState) => JSX.Element)(
          p as Record<string, unknown>,
          new Proxy({} as RadioRootState, {
            get: (_, key) => state()[key as keyof RadioRootState],
          }),
        ),
      )
    }
    if (typeof props.render === 'string') {
      const Tag = dynamic(() => props.render as IntrinsicElementTag)
      return <Tag {...(p as Record<string, unknown>)} />
    }
    return <span {...(p as ElementPropsOf<'span'>)} />
  }

  return (
    <RadioRootContextProvider value={state}>
      <Render
        id={rootId()}
        role="radio"
        {...(isNativeButton()
          ? ({ type: button.type(), disabled: button.disabled() } as Record<string, unknown>)
          : {})}
        tabindex={computedTabIndex()}
        aria-checked={checked() ? 'true' : 'false'}
        aria-disabled={button.ariaDisabled()}
        aria-readonly={readOnly() ? 'true' : undefined}
        aria-required={required() ? 'true' : undefined}
        aria-labelledby={ariaLabelledBy()}
        aria-invalid={ariaInvalid()}
        aria-describedby={ariaDescribedBy()}
        data-checked={checked() ? '' : undefined}
        data-unchecked={checked() ? undefined : ''}
        data-disabled={disabled() ? '' : undefined}
        data-readonly={readOnly() ? '' : undefined}
        data-required={required() ? '' : undefined}
        data-valid={state().valid === true ? '' : undefined}
        data-invalid={state().valid === false ? '' : undefined}
        data-dirty={state().dirty ? '' : undefined}
        data-touched={state().touched ? '' : undefined}
        data-filled={state().filled ? '' : undefined}
        data-focused={state().focused ? '' : undefined}
        {...rest}
        ref={[props.ref, assignRootRef]}
        class={typeof props.class === 'function' ? props.class(state()) : props.class}
        style={typeof props.style === 'function' ? props.style(state()) : props.style}
        onClick={composeHandlers(props.onClick, handleClick) as ElementPropsOf<'span'>['onClick']}
        onFocus={composeHandlers(props.onFocus, handleFocus) as ElementPropsOf<'span'>['onFocus']}
        onBlur={composeHandlers(props.onBlur, handleBlur) as ElementPropsOf<'span'>['onBlur']}
        onKeyDown={composeHandlers(
          props.onKeyDown,
          composeHandlers(handleKeyDown, button.handleKeyDown),
        )}
        onKeyUp={composeHandlers(props.onKeyUp, button.handleKeyUp)}
      />
      <HiddenInput
        type="radio"
        checked={checked()}
        disabled={disabled()}
        form={form()}
        id={hiddenInputId()}
        name={name()}
        required={required()}
        readonly={readOnly()}
        tabindex={-1}
        aria-hidden="true"
        aria-invalid={ariaInvalid()}
        aria-describedby={ariaDescribedBy()}
        {...(props.value !== undefined ? { value: serializeValue(props.value) } : {})}
        ref={[props.inputRef, assignInputRef]}
        onChange={handleInputChange}
        onClick={handleInputClick}
        onFocus={() => radioRefObj.current?.focus()}
        onInvalid={(event) => event.preventDefault()}
      />
    </RadioRootContextProvider>
  )
}

export namespace RadioRoot {
  export type State = RadioRootState
  export type Props<Value = any> = RadioRootProps<Value>
}
