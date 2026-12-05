import { dynamic } from '@solidjs/web'
import type { JSX } from '@solidjs/web'
import { createEffect, createSignal, omit, onCleanup, untrack, Show } from 'solid-js'

import { useCheckboxGroupContext } from '../../checkbox-group/CheckboxGroupContext'
import { useFieldItemContext } from '../../field/item/FieldItemContext'
import { createButtonBehavior } from '../../internals/button-behavior'
import { createControllableValue } from '../../internals/controllable-value'
import { createChangeEventDetails } from '../../internals/event-details'
import type { BaseUIChangeEventDetails } from '../../internals/event-details'
import { composeHandlers } from '../../internals/events'
import { useFieldRootContext, useSetFieldFocused } from '../../internals/field-root-context'
import type { FieldRootState } from '../../internals/field-root-context'
import { useFormContext } from '../../internals/form-context'
import { createFormResetListener } from '../../internals/form-reset'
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

import { CheckboxRootContextProvider } from './CheckboxRootContext'

export const PARENT_CHECKBOX = 'data-parent'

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

function getDefaultFormSubmitter(form: HTMLFormElement | null): HTMLElement | null {
  if (!form) {
    return null
  }
  const elements = form.elements
  for (let i = 0; i < elements.length; i += 1) {
    const el = elements[i]
    if (
      el instanceof HTMLElement &&
      !el.matches(':disabled') &&
      ((el instanceof HTMLButtonElement && el.type === 'submit') ||
        (el instanceof HTMLInputElement && (el.type === 'submit' || el.type === 'image')))
    ) {
      return el
    }
  }
  return null
}

export interface CheckboxRootState extends FieldRootState, Record<string, unknown> {
  /**
   * Whether the checkbox is currently ticked.
   */
  checked: boolean
  /**
   * Whether the component should ignore user interaction.
   */
  disabled: boolean
  /**
   * Whether the user should be unable to tick or untick the checkbox.
   */
  readOnly: boolean
  /**
   * Whether the user must tick the checkbox before submitting a form.
   */
  required: boolean
  /**
   * Whether the checkbox is in a mixed state: neither ticked, nor unticked.
   */
  indeterminate: boolean
}

export type CheckboxRootChangeEventReason = typeof REASONS.none

export type CheckboxRootChangeEventDetails = BaseUIChangeEventDetails<CheckboxRootChangeEventReason>

export interface CheckboxRootProps extends Omit<
  BaseUIComponentProps<'span', CheckboxRootState>,
  'onChange' | 'value'
> {
  /**
   * Whether the component renders a native `<button>` element.
   * Set to `true` when rendering a native `<button>` via `render`.
   * @default false
   */
  nativeButton?: boolean | undefined
  /**
   * The id of the input element.
   */
  id?: string | undefined
  /**
   * Identifies the field when a form is submitted.
   */
  name?: string | undefined
  /**
   * Identifies the form that owns the hidden input.
   * Useful when the checkbox is rendered outside the form.
   */
  form?: string | undefined
  /**
   * Whether the checkbox is currently ticked.
   * To render an uncontrolled checkbox, use the `defaultChecked` prop instead.
   */
  checked?: boolean | undefined
  /**
   * Whether the checkbox is initially ticked.
   * To render a controlled checkbox, use the `checked` prop instead.
   * @default false
   */
  defaultChecked?: boolean | undefined
  /**
   * Whether the component should ignore user interaction.
   * @default false
   */
  disabled?: boolean | undefined
  /**
   * Event handler called when the checkbox is ticked or unticked.
   */
  onCheckedChange?:
    | ((checked: boolean, eventDetails: CheckboxRootChangeEventDetails) => void)
    | undefined
  /**
   * Whether the user should be unable to tick or untick the checkbox.
   * @default false
   */
  readOnly?: boolean | undefined
  /**
   * Whether the user must tick the checkbox before submitting a form.
   * @default false
   */
  required?: boolean | undefined
  /**
   * Whether the checkbox is in a mixed state: neither ticked, nor unticked.
   * @default false
   */
  indeterminate?: boolean | undefined
  /**
   * A ref to access the hidden `<input>` element.
   */
  inputRef?: JSX.Ref<HTMLInputElement> | undefined
  /**
   * Whether the checkbox controls a group of child checkboxes.
   * Must be used in a CheckboxGroup.
   * @default false
   */
  parent?: boolean | undefined
  /**
   * The value submitted with the form when the checkbox is unchecked.
   * By default, unchecked checkboxes do not submit any value, matching native checkbox behavior.
   */
  uncheckedValue?: string | undefined
  /**
   * The checkbox's value. Identifies it within a CheckboxGroup, falling back to `name` when omitted.
   * When submitting a form, a checked box submits `value`; with no `value`, it submits the native "on".
   */
  value?: string | undefined
}

/**
 * Represents the checkbox itself.
 * Renders a `<span>` element and a hidden `<input>` beside.
 *
 * Documentation: [Base UI Checkbox](https://base-ui.com/react/components/checkbox)
 */
export function CheckboxRoot(props: CheckboxRootProps): JSX.Element {
  const field = useFieldRootContext(true)
  const fieldItem = useFieldItemContext()
  const form = useFormContext()
  const labelable = useLabelableContext()
  const groupContext = useCheckboxGroupContext()

  const parentContext = () =>
    groupContext?.allValues() === undefined ? undefined : groupContext.parent
  const isGroupedWithParent = () => parentContext() !== undefined

  const disabled = (): boolean =>
    Boolean(field.disabled() || fieldItem.disabled() || groupContext?.disabled() || props.disabled)
  const readOnly = (): boolean => Boolean(props.readOnly)
  const required = (): boolean => Boolean(props.required)
  const isParent = (): boolean => Boolean(props.parent)
  const isNativeButton = (): boolean => props.nativeButton ?? props.render === 'button'
  const propName = (): string | undefined => props.name
  const name = (): string | undefined => field.name() ?? propName()
  const value = (): string | undefined => props.value ?? name()

  const id = createId(undefined, 'checkbox')
  const ownsControlId = groupContext?.registerControlId !== labelable.registerControlId
  const controlId = useLabelableId({
    id: () => props.id || undefined,
    enabled: () => ownsControlId,
  })
  const hiddenInputId = (): string | undefined => (isNativeButton() ? undefined : controlId())
  const rootId = (): string => {
    if (isNativeButton()) {
      return controlId()
    }
    return props.id || id()
  }

  const groupProps = () => {
    const pCtx = parentContext()
    if (!pCtx) {
      return undefined
    }
    if (isParent()) {
      return pCtx.getParentProps()
    }
    const v = value()
    if (v !== undefined) {
      return pCtx.getChildProps(v)
    }
    return undefined
  }

  const controlledChecked = (): boolean | undefined => {
    const gp = groupProps()
    if (gp !== undefined) {
      return gp.checked
    }
    const v = value()
    if (v !== undefined && groupContext !== undefined && !isParent()) {
      return groupContext.value().includes(v)
    }
    return props.checked
  }

  const [checked, setCheckedState] = createControllableValue<
    boolean,
    CheckboxRootChangeEventDetails
  >({
    value: controlledChecked,
    defaultValue: () => Boolean(props.defaultChecked),
  })

  const computedChecked = (): boolean => {
    const gp = groupProps()
    return gp !== undefined ? Boolean(gp.checked) : checked()
  }

  const computedIndeterminate = (): boolean => {
    const gp = groupProps()
    const groupIndeterminate =
      gp !== undefined && 'indeterminate' in gp ? Boolean(gp.indeterminate) : false
    return Boolean(groupIndeterminate || props.indeterminate)
  }

  const validation = groupContext?.validation ?? field.validation

  const [controlElement, setControlElement] = createSignal<HTMLElement | null>(null)
  const [inputElement, setInputElement] = createSignal<HTMLInputElement | null>(null)
  const controlRefObj: { current: HTMLElement | null } = { current: null }
  const inputRefObj: { current: HTMLInputElement | null } = { current: null }
  const controlSource = Symbol('checkbox-control')

  const setFocused = useSetFieldFocused(disabled, controlElement)

  const button = createButtonBehavior({
    disabled,
    nativeButton: isNativeButton,
    tabIndex: () =>
      typeof props.tabindex === 'number' || typeof props.tabindex === 'string'
        ? props.tabindex
        : undefined,
  })

  const ariaLabelledBy = useAriaLabelledBy(
    () => (typeof props['aria-labelledby'] === 'string' ? props['aria-labelledby'] : undefined),
    labelable.labelId,
    inputElement,
    () => !isNativeButton(),
    hiddenInputId,
    () => (typeof props['aria-label'] === 'string' ? props['aria-label'] : undefined),
  )

  const state = (): CheckboxRootState => ({
    ...field.state(),
    checked: computedChecked(),
    disabled: disabled(),
    readOnly: readOnly(),
    required: required(),
    indeterminate: computedIndeterminate(),
  })

  createEffect(
    () => ({
      enabled: !groupContext && !disabled(),
      id: rootId(),
      name: propName(),
      value: checked(),
    }),
    ({ enabled, id: currentId, name: currentPropName, value: currentChecked }) => {
      if (!enabled) {
        field.registerFieldControl(controlSource, undefined)
        return
      }

      field.registerFieldControl(controlSource, {
        controlRef: controlRefObj,
        id: currentId,
        name: currentPropName,
        getValue: () => untrack(checked),
        value: currentChecked,
      })
    },
  )

  createEffect(
    () => [inputElement(), isParent(), value()] as const,
    ([el, parentFlag, val]) => {
      if (!el || parentFlag) {
        return
      }
      const unregister = validation.registerInput(el, {
        controlRef: controlRefObj,
        value: groupContext ? val : undefined,
      })
      return () => {
        unregister?.()
      }
    },
  )

  createEffect(
    () => [parentContext(), disabled(), value()] as const,
    ([pCtx, isDisabled, val]) => {
      if (!pCtx || val === undefined) {
        return
      }
      const disabledStates = pCtx.disabledStatesRef.current
      disabledStates.set(val, isDisabled)
      return () => {
        disabledStates.delete(val)
      }
    },
  )

  createEffect(
    () => [parentContext(), isParent(), value(), rootId()] as const,
    ([pCtx, parentFlag, val, currentId]) => {
      if (!pCtx || parentFlag || val === undefined || !currentId) {
        return
      }
      return pCtx.registerChildId(val, currentId)
    },
  )

  let initializedInput: HTMLInputElement | null = null
  createEffect(
    () => [computedChecked(), computedIndeterminate(), inputElement()] as const,
    ([isChecked, isIndeterminate, el]) => {
      if (el) {
        if (initializedInput !== el) {
          initializedInput = el
          el.defaultChecked = groupContext
            ? isChecked
            : Boolean(untrack(() => props.defaultChecked))
        }
        if (el.checked !== isChecked) {
          el.checked = isChecked
        }
        el.indeterminate = isIndeterminate
      }
      if (!groupContext) {
        field.setFilled(isChecked)
      }
    },
  )

  let previousChecked = untrack(checked)
  createEffect(
    () => checked(),
    (nextChecked) => {
      if (nextChecked === previousChecked) {
        return
      }
      previousChecked = nextChecked
      if (groupContext) {
        return
      }
      form.clearErrors(untrack(name))
      field.setDirty(nextChecked !== Boolean(untrack(field.validityData).initialValue))
      validation.change(nextChecked)
    },
  )

  createFormResetListener(inputElement, (event) => {
    if (groupContext || untrack(() => props.checked) !== undefined) {
      return
    }
    const defaultVal = Boolean(untrack(() => props.defaultChecked))
    const details = createChangeEventDetails(REASONS.none, event)
    props.onCheckedChange?.(defaultVal, details)
    if (details.isCanceled) {
      event.preventDefault()
      return
    }
    setCheckedState(defaultVal, details)
    const el = untrack(inputElement)
    if (el) {
      el.checked = untrack(checked)
    }
  })

  onCleanup(() => {
    field.registerFieldControl(controlSource, undefined)
    controlRefObj.current = null
    inputRefObj.current = null
  })

  const assignRootRef = (el: HTMLElement): void => {
    controlRefObj.current = el
    setControlElement(el)
  }

  const assignInputRef = (el: HTMLInputElement): void => {
    inputRefObj.current = el
    setInputElement(el)
  }

  const handleFocus = (): void => {
    setFocused(true)
  }

  const handleBlur = (): void => {
    const inputEl = inputRefObj.current
    if (!inputEl) {
      return
    }
    field.setTouched(true)
    setFocused(false)
    if (untrack(field.validationMode) === 'onBlur') {
      void validation.commit(groupContext ? untrack(groupContext.value) : inputEl.checked)
    }
  }

  const handleKeyDown = (
    event: KeyboardEvent & {
      currentTarget: HTMLSpanElement
      target: Element
      preventBaseUIHandler?: () => void
    },
  ): void => {
    if (event.key !== 'Enter') {
      return
    }

    event.preventBaseUIHandler?.()

    if (event.defaultPrevented) {
      return
    }

    const formToSubmit = inputRefObj.current?.form ?? null
    event.preventDefault()
    queueMicrotask(() => {
      getDefaultFormSubmitter(formToSubmit)?.click()
    })
  }

  const handleClick = (event: MouseEvent): void => {
    if (untrack(readOnly) || untrack(disabled)) {
      return
    }
    event.preventDefault()
    const input = inputRefObj.current
    if (!input) {
      return
    }
    dispatchClickWithModifiers(input, event)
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
    if (untrack(readOnly) || untrack(disabled)) {
      event.preventDefault()
      event.currentTarget.checked = untrack(computedChecked)
      return
    }

    const nextChecked = event.currentTarget.checked
    const details = createChangeEventDetails(REASONS.none, event)

    props.onCheckedChange?.(nextChecked, details)
    if (details.isCanceled) {
      event.currentTarget.checked = untrack(computedChecked)
      return
    }

    const gp = untrack(groupProps)
    gp?.onCheckedChange(nextChecked, details)
    if (details.isCanceled) {
      event.currentTarget.checked = untrack(computedChecked)
      return
    }

    setCheckedState(nextChecked, details)

    const currentVal = untrack(value)
    if (
      currentVal !== undefined &&
      groupContext !== undefined &&
      !untrack(isParent) &&
      !untrack(isGroupedWithParent)
    ) {
      const currentGroupVal = untrack(groupContext.value)
      const nextGroupValue = nextChecked
        ? [...currentGroupVal, currentVal]
        : currentGroupVal.filter((item) => item !== currentVal)
      groupContext.setValue(nextGroupValue, details)
    }

    if (event.currentTarget.checked !== untrack(computedChecked)) {
      event.currentTarget.checked = untrack(computedChecked)
    }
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

  const ariaControls = (): string | undefined => {
    const gp = groupProps()
    if (gp !== undefined && 'aria-controls' in gp && typeof gp['aria-controls'] === 'string') {
      return gp['aria-controls']
    }
    return typeof props['aria-controls'] === 'string' ? props['aria-controls'] : undefined
  }

  const rest = omit(
    props,
    'render',
    'class',
    'style',
    'ref',
    'nativeButton',
    'id',
    'name',
    'form',
    'checked',
    'defaultChecked',
    'disabled',
    'onCheckedChange',
    'readOnly',
    'required',
    'indeterminate',
    'inputRef',
    'parent',
    'uncheckedValue',
    'value',
    'tabindex',
    'aria-labelledby',
    'aria-invalid',
    'aria-describedby',
    'aria-controls',
    'onClick',
    'onFocus',
    'onBlur',
    'onKeyDown',
    'onKeyUp',
  )

  const Render = (p: RenderElementProps<'span'>): JSX.Element => {
    if (typeof props.render === 'function') {
      return untrack(() =>
        (props.render as (p: Record<string, unknown>, s: CheckboxRootState) => JSX.Element)(
          p as Record<string, unknown>,
          state(),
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
    <CheckboxRootContextProvider value={state}>
      <Render
        id={rootId()}
        role="checkbox"
        {...(isNativeButton()
          ? ({ type: button.type(), disabled: button.disabled() } as Record<string, unknown>)
          : {})}
        tabindex={button.tabIndex()}
        aria-checked={computedIndeterminate() ? 'mixed' : computedChecked() ? 'true' : 'false'}
        aria-disabled={button.ariaDisabled()}
        aria-readonly={readOnly() ? 'true' : undefined}
        aria-required={required() ? 'true' : undefined}
        aria-labelledby={ariaLabelledBy()}
        aria-invalid={ariaInvalid()}
        aria-describedby={ariaDescribedBy()}
        aria-controls={ariaControls()}
        data-parent={isParent() ? '' : undefined}
        data-checked={computedChecked() && !computedIndeterminate() ? '' : undefined}
        data-unchecked={!computedChecked() && !computedIndeterminate() ? '' : undefined}
        data-indeterminate={computedIndeterminate() ? '' : undefined}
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
      <Show
        when={
          !computedChecked() &&
          !groupContext &&
          name() &&
          !isParent() &&
          props.uncheckedValue !== undefined
        }
        fallback={null}
      >
        <input
          type="hidden"
          form={props.form}
          name={name()}
          value={props.uncheckedValue}
          disabled={disabled()}
        />
      </Show>
      <HiddenInput
        type="checkbox"
        checked={computedChecked()}
        disabled={disabled()}
        form={props.form}
        id={hiddenInputId()}
        name={isParent() ? undefined : name()}
        required={required()}
        tabindex={-1}
        aria-hidden="true"
        aria-invalid={ariaInvalid()}
        aria-describedby={ariaDescribedBy()}
        {...(props.value !== undefined
          ? { value: (groupContext ? computedChecked() && props.value : props.value) || '' }
          : {})}
        ref={[props.inputRef, assignInputRef]}
        onChange={handleInputChange}
        onClick={handleInputClick}
        onFocus={() => controlRefObj.current?.focus()}
        onInvalid={(event) => event.preventDefault()}
      />
    </CheckboxRootContextProvider>
  )
}

export namespace CheckboxRoot {
  export type State = CheckboxRootState
  export type Props = CheckboxRootProps
  export type ChangeEventReason = CheckboxRootChangeEventReason
  export type ChangeEventDetails = CheckboxRootChangeEventDetails
}
