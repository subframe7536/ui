import { dynamic } from '@solidjs/web'
import type { JSX } from '@solidjs/web'
import { createEffect, createSignal, omit, onCleanup, untrack, Show } from 'solid-js'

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

import { SwitchRootContext } from './SwitchRootContext'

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

export interface SwitchRootState extends FieldRootState, Record<string, unknown> {
  /**
   * Whether the switch is currently active.
   */
  checked: boolean
  /**
   * Whether the component should ignore user interaction.
   */
  disabled: boolean
  /**
   * Whether the user should be unable to activate or deactivate the switch.
   */
  readOnly: boolean
  /**
   * Whether the user must activate the switch before submitting a form.
   */
  required: boolean
}

export type SwitchRootChangeEventReason = typeof REASONS.none

export type SwitchRootChangeEventDetails = BaseUIChangeEventDetails<SwitchRootChangeEventReason>

export interface SwitchRootProps extends Omit<
  BaseUIComponentProps<'span', SwitchRootState>,
  'onChange'
> {
  /**
   * Whether the component renders a native `<button>` element.
   * Set to `true` when rendering a native `<button>` via `render`.
   * @default false
   */
  nativeButton?: boolean | undefined
  /**
   * The id of the hidden input element.
   *
   * When `nativeButton` is `true`, the id is applied to the root element.
   */
  id?: string | undefined
  /**
   * Whether the switch is currently active.
   *
   * To render an uncontrolled switch, use the `defaultChecked` prop instead.
   */
  checked?: boolean | undefined
  /**
   * Whether the switch is initially active.
   *
   * To render a controlled switch, use the `checked` prop instead.
   * @default false
   */
  defaultChecked?: boolean | undefined
  /**
   * Whether the component should ignore user interaction.
   * @default false
   */
  disabled?: boolean | undefined
  /**
   * A ref to access the hidden `<input>` element.
   */
  inputRef?: JSX.Ref<HTMLInputElement> | undefined
  /**
   * Identifies the field when a form is submitted.
   */
  name?: string | undefined
  /**
   * Identifies the form that owns the hidden input.
   * Useful when the switch is rendered outside the form.
   */
  form?: string | undefined
  /**
   * Event handler called when the switch is activated or deactivated.
   */
  onCheckedChange?:
    | ((checked: boolean, eventDetails: SwitchRoot.ChangeEventDetails) => void)
    | undefined
  /**
   * Whether the user should be unable to activate or deactivate the switch.
   * @default false
   */
  readOnly?: boolean | undefined
  /**
   * Whether the user must activate the switch before submitting a form.
   * @default false
   */
  required?: boolean | undefined
  /**
   * The value submitted with the form when the switch is on.
   * By default, switch submits the "on" value, matching native checkbox behavior.
   */
  value?: string | undefined
  /**
   * The value submitted with the form when the switch is off.
   * By default, unchecked switches do not submit any value, matching native checkbox behavior.
   */
  uncheckedValue?: string | undefined
}

/**
 * Represents the switch itself.
 * Renders a `<span>` element and a hidden `<input>` beside.
 *
 * Documentation: [Base UI Switch](https://base-ui.com/react/components/switch)
 */
export function SwitchRoot(props: SwitchRootProps): JSX.Element {
  const field = useFieldRootContext(true)
  const form = useFormContext()
  const labelable = useLabelableContext()

  const disabled = (): boolean => Boolean(field.disabled() || props.disabled)
  const readOnly = (): boolean => Boolean(props.readOnly)
  const required = (): boolean => Boolean(props.required)
  const isNativeButton = (): boolean => props.nativeButton ?? props.render === 'button'
  const propName = (): string | undefined => props.name
  const name = (): string | undefined => field.name() ?? propName()

  const id = createId(undefined, 'switch')
  const controlId = useLabelableId({ id: () => props.id })
  const hiddenInputId = (): string | undefined => (isNativeButton() ? undefined : controlId())
  const rootId = (): string => (isNativeButton() ? controlId() : id())

  const [checked, setCheckedState] = createControllableValue<boolean, SwitchRootChangeEventDetails>(
    {
      value: () => props.checked,
      defaultValue: () => Boolean(props.defaultChecked),
      onChange: (nextChecked, details) => props.onCheckedChange?.(nextChecked, details),
    },
  )

  const [switchElement, setSwitchElement] = createSignal<HTMLElement | null>(null)
  const [inputElement, setInputElement] = createSignal<HTMLInputElement | null>(null)
  const switchRefObj: { current: HTMLElement | null } = { current: null }
  const inputRefObj: { current: HTMLInputElement | null } = { current: null }
  const controlSource = Symbol('switch-control')

  const setFocused = useSetFieldFocused(disabled, switchElement)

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

  const state = (): SwitchRootState => ({
    ...field.state(),
    checked: checked(),
    disabled: disabled(),
    readOnly: readOnly(),
    required: required(),
  })

  createEffect(
    () => ({
      enabled: !disabled(),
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
        controlRef: switchRefObj,
        id: currentId,
        name: currentPropName,
        getValue: () => untrack(checked),
        value: currentChecked,
      })
    },
  )

  onCleanup(() => {
    field.registerFieldControl(controlSource, undefined)
    if (inputRefObj.current && field.validation.inputRef.current === inputRefObj.current) {
      field.validation.inputRef.current = null
    }
    switchRefObj.current = null
    inputRefObj.current = null
  })

  createEffect(
    () => checked(),
    (isChecked) => {
      field.setFilled(isChecked)
    },
  )

  createEffect(
    () => [checked(), inputElement()] as const,
    ([isChecked, el]) => {
      if (el && el.checked !== isChecked) {
        el.checked = isChecked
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
      form.clearErrors(untrack(name))
      field.setDirty(nextChecked !== Boolean(untrack(field.validityData).initialValue))
      field.validation.change(nextChecked)
    },
  )

  createFormResetListener(inputElement, (event) => {
    if (untrack(() => props.checked) !== undefined) {
      return
    }
    const defaultVal = Boolean(untrack(() => props.defaultChecked))
    const details = createChangeEventDetails(REASONS.none, event)
    setCheckedState(defaultVal, details)
    if (details.isCanceled) {
      event.preventDefault()
      return
    }
    const el = untrack(inputElement)
    if (el) {
      el.checked = untrack(checked)
    }
  })

  const assignRootRef = (el: HTMLElement): void => {
    switchRefObj.current = el
    setSwitchElement(el)
  }

  const assignInputRef = (el: HTMLInputElement): void => {
    inputRefObj.current = el
    field.validation.inputRef.current = el
    el.defaultChecked = Boolean(untrack(() => props.defaultChecked))
    el.checked = untrack(checked)
    setInputElement(el)
  }

  const handleFocus = (): void => {
    setFocused(true)
  }

  const handleBlur = (): void => {
    const el = inputRefObj.current
    if (!el || untrack(disabled)) {
      return
    }
    field.setTouched(true)
    setFocused(false)
    if (untrack(field.validationMode) === 'onBlur') {
      void field.validation.commit(el.checked)
    }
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
      event.currentTarget.checked = untrack(checked)
      return
    }

    const nextChecked = event.currentTarget.checked
    const eventDetails = createChangeEventDetails(REASONS.none, event)
    setCheckedState(nextChecked, eventDetails)

    if (event.currentTarget.checked !== untrack(checked)) {
      event.currentTarget.checked = untrack(checked)
    }
  }

  const externalAriaDescribedBy = (): string | undefined =>
    typeof props['aria-describedby'] === 'string' ? props['aria-describedby'] : undefined

  const validationProps = (): Record<string, unknown> =>
    field.validation.getValidationProps(disabled(), {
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
    'checked',
    'defaultChecked',
    'disabled',
    'inputRef',
    'name',
    'form',
    'onCheckedChange',
    'readOnly',
    'required',
    'value',
    'uncheckedValue',
    'tabindex',
    'role',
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
        (props.render as (p: Record<string, unknown>, s: SwitchRootState) => JSX.Element)(
          p as Record<string, unknown>,
          new Proxy({} as SwitchRootState, {
            get: (_, key) => state()[key as keyof SwitchRootState],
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
    <SwitchRootContext value={{ state }}>
      <Render
        id={rootId()}
        role={props.role ?? 'switch'}
        {...(isNativeButton()
          ? ({ type: button.type(), disabled: button.disabled() } as Record<string, unknown>)
          : {})}
        tabindex={button.tabIndex()}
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
        onClick={
          ((event: MouseEvent) => {
            if (untrack(disabled)) {
              event.preventDefault()
              return
            }
            composeHandlers(props.onClick, handleClick)(event as never)
          }) as ElementPropsOf<'span'>['onClick']
        }
        onFocus={composeHandlers(props.onFocus, handleFocus) as ElementPropsOf<'span'>['onFocus']}
        onBlur={composeHandlers(props.onBlur, handleBlur) as ElementPropsOf<'span'>['onBlur']}
        onKeyDown={composeHandlers(props.onKeyDown, button.handleKeyDown)}
        onKeyUp={composeHandlers(props.onKeyUp, button.handleKeyUp)}
      />
      <Show when={!checked() && name() && props.uncheckedValue !== undefined} fallback={null}>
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
        checked={checked()}
        disabled={disabled()}
        form={props.form}
        id={hiddenInputId()}
        name={name()}
        required={required()}
        tabindex={-1}
        aria-hidden="true"
        aria-invalid={ariaInvalid()}
        aria-describedby={ariaDescribedBy()}
        {...(props.value !== undefined ? { value: props.value } : {})}
        ref={[props.inputRef, assignInputRef]}
        onChange={handleInputChange}
        onClick={handleInputClick}
        onFocus={() => switchRefObj.current?.focus()}
        onInvalid={(event) => event.preventDefault()}
      />
    </SwitchRootContext>
  )
}

export namespace SwitchRoot {
  export type State = SwitchRootState
  export type Props = SwitchRootProps
  export type ChangeEventReason = SwitchRootChangeEventReason
  export type ChangeEventDetails = SwitchRootChangeEventDetails
}
