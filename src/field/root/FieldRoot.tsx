import { dynamic } from '@solidjs/web'
import type { JSX } from '@solidjs/web'
import { createEffect, createSignal, omit, onCleanup, untrack } from 'solid-js'

import { useFieldsetRootContext } from '../../fieldset/root/FieldsetRootContext'
import {
  DEFAULT_VALIDITY_STATE,
  FieldRootContextProvider,
} from '../../internals/field-root-context'
import type {
  FieldControlRegistration,
  FieldRootContextValue,
  FieldRootState as BaseFieldRootState,
  FieldValidityData,
} from '../../internals/field-root-context'
import { useFormContext } from '../../internals/form-context'
import type { FormValidationMode } from '../../internals/form-context'
import { LabelableProvider } from '../../internals/labelable-provider'
import type {
  BaseUIComponentProps,
  ElementPropsOf,
  IntrinsicElementTag,
  RenderElementProps,
} from '../../internals/types'
import { getCombinedFieldValidityData } from '../utils/getCombinedFieldValidityData'

import { useFieldValidation } from './useFieldValidation'

export type { FieldValidityData }
export interface FieldRootState extends BaseFieldRootState, Record<string, unknown> {}

export interface FieldRootActions {
  validate: () => void
}

export interface FieldRootProps extends BaseUIComponentProps<'div', FieldRootState> {
  /**
   * Whether the component should ignore user interaction.
   * @default false
   */
  disabled?: boolean | undefined
  /**
   * Identifies the field when a form is submitted.
   */
  name?: string | undefined
  /**
   * A function for custom validation. Return a string or an array of strings with the error message(s) if the value is invalid, or `null` if the value is valid.
   */
  validate?:
    | ((
        value: unknown,
        formValues: Record<string, unknown>,
      ) => string | Array<string> | null | void | Promise<string | Array<string> | null | void>)
    | undefined
  /**
   * Determines when the field should be validated.
   * This takes precedence over the `validationMode` prop on `<Form>`.
   */
  validationMode?: FormValidationMode | undefined
  /**
   * How long to wait between `validate` callbacks if `validationMode="onChange"` is used.
   * Specified in milliseconds.
   * @default 0
   */
  validationDebounceTime?: number | undefined
  /**
   * Whether the field is forcefully marked as invalid.
   */
  invalid?: boolean | undefined
  /**
   * Whether the field's value has been changed from its initial value.
   */
  dirty?: boolean | undefined
  /**
   * Whether the field has been touched.
   */
  touched?: boolean | undefined
  /**
   * A ref to imperative actions.
   */
  actionsRef?:
    | ((actions: FieldRootActions) => void)
    | { current: FieldRootActions | null }
    | undefined
}

function FieldRootInner(props: FieldRootProps): JSX.Element {
  const { errors, formRef, validationMode: formMode, submitCountRef } = useFormContext()
  const [touchedState, setTouchedState] = createSignal(false)
  const [dirtyState, setDirtyState] = createSignal(false)
  const [filled, setFilled] = createSignal(false)
  const [focused, setFocused] = createSignal(false)
  const [regName, setRegName] = createSignal<string | undefined>(undefined)
  const [validityData, setValidityData] = createSignal<FieldValidityData>({
    state: DEFAULT_VALIDITY_STATE,
    error: '',
    errors: [],
    value: null,
    initialValue: null,
  })

  const focusOwnerRef: { current: unknown } = { current: undefined }
  const registeredFieldIdRef: { current: string | undefined } = { current: undefined }
  const fieldset = useFieldsetRootContext(true)
  const disabled = () => Boolean(fieldset?.disabled() || props.disabled)
  const dirty = () => props.dirty ?? dirtyState()
  const touched = () => props.touched ?? touchedState()
  const effectiveName = () => props.name ?? regName()
  const validationMode = (): FormValidationMode => props.validationMode ?? formMode()
  const validationDebounceTime = () => props.validationDebounceTime ?? 0

  const markedDirtyRef = { current: untrack(dirty) }
  createEffect(
    () => props.dirty,
    (d) => {
      if (d !== undefined) {
        markedDirtyRef.current = d
      }
    },
  )

  const setDirty: FieldRootContextValue['setDirty'] = (v) => {
    if (props.dirty !== undefined) {
      return
    }
    const next = typeof v === 'function' ? v(untrack(dirtyState)) : v
    if (next) {
      markedDirtyRef.current = true
    }
    setDirtyState(next)
  }
  const setTouched: FieldRootContextValue['setTouched'] = (v) => {
    if (props.touched === undefined) {
      setTouchedState(v)
    }
  }
  const shouldValidateOnChange = () => {
    const mode = untrack(validationMode)
    return mode === 'onChange' || (mode === 'onSubmit' && submitCountRef.current > 0)
  }
  const invalid = () => {
    if (props.invalid === true) {
      return true
    }
    const n = effectiveName()
    const errs = errors()
    const e = n && Object.hasOwn(errs, n) ? errs[n] : null
    return Boolean(Array.isArray(e) ? e.length : e)
  }
  const valid = (): boolean | null => !invalid() && (disabled() ? null : validityData().state.valid)
  const state = (): FieldRootState => ({
    disabled: disabled(),
    touched: touched(),
    dirty: dirty(),
    valid: valid(),
    filled: filled(),
    focused: focused(),
  })

  const validation = useFieldValidation({
    setValidityData,
    validate: (v, fv) => (props.validate ? props.validate(v, fv) : null),
    validityData,
    validationDebounceTime,
    invalid,
    markedDirtyRef,
    state,
    shouldValidateOnChange,
    validationMode,
    registeredFieldIdRef,
  })

  let activeSource: symbol | null = null
  let reg: FieldControlRegistration | null = null
  let capturedInit = false
  const getValueForForm = () => (!reg ? undefined : reg.getValue ? reg.getValue() : reg.value)
  const getRegValue = (r: FieldControlRegistration) =>
    r.value === undefined ? getValueForForm() : r.value
  const validateFieldControl = () => {
    markedDirtyRef.current = true
    void validation.commit(reg ? getRegValue(reg) : untrack(validityData).value)
  }
  const syncFormField = (nameOverride: string | undefined, vd: FieldValidityData, inv: boolean) => {
    if (!reg?.id) {
      return
    }
    formRef.current.fields.set(reg.id, {
      getValue: getValueForForm,
      name: nameOverride ?? reg.name,
      controlRef: reg.controlRef,
      validityData: getCombinedFieldValidityData(vd, inv),
      validate: validateFieldControl,
    })
  }
  const deleteReg = (id = reg?.id) => {
    if (id) {
      formRef.current.fields.delete(id)
    }
  }

  const registerFieldControl = (source: symbol, next: FieldControlRegistration | undefined) => {
    if (!next) {
      if (activeSource === source) {
        activeSource = null
        validation.change(undefined, true)
        deleteReg()
        reg = null
        setRegName(undefined)
        registeredFieldIdRef.current = undefined
      }
      return
    }
    const prevId = reg?.id
    if (activeSource && activeSource !== source) {
      validation.change(undefined, true)
    }
    activeSource = source
    reg = next
    const propName = untrack(() => props.name)
    if (!propName) {
      setRegName(next.name)
    }
    registeredFieldIdRef.current = next.id
    if (prevId && prevId !== next.id) {
      deleteReg(prevId)
    }
    if (!capturedInit) {
      capturedInit = true
      const init = getRegValue(next)
      setValidityData((p) => (p.initialValue === init ? p : { ...p, initialValue: init }))
    }
    syncFormField(propName, untrack(validityData), untrack(invalid))
  }

  createEffect(
    () => [props.name, validityData(), invalid()] as const,
    ([name, vd, inv]) => {
      if (!reg?.id) {
        return
      }
      setRegName(name ? undefined : reg.name)
      syncFormField(name, vd, inv)
    },
  )
  onCleanup(() => deleteReg())

  createEffect(
    () => props.actionsRef,
    (ref) => {
      if (!ref) {
        return
      }
      const actions: FieldRootActions = { validate: validateFieldControl }
      if (typeof ref === 'function') {
        ref(actions)
      } else {
        ref.current = actions
      }
      return () => {
        if (typeof ref !== 'function') {
          ref.current = null
        }
      }
    },
  )

  const contextValue: FieldRootContextValue = {
    invalid,
    name: effectiveName,
    validityData,
    setValidityData,
    disabled,
    valid,
    dirty,
    touched,
    filled,
    focused,
    setTouched,
    setDirty,
    setFilled,
    setFocused,
    focusOwnerRef,
    validationMode,
    shouldValidateOnChange,
    state,
    registerFieldControl,
    validation,
  }

  const rest = omit(
    props,
    'render',
    'class',
    'style',
    'validate',
    'validationDebounceTime',
    'validationMode',
    'name',
    'disabled',
    'invalid',
    'dirty',
    'touched',
    'actionsRef',
  )

  const Render = (p: RenderElementProps<'div'>): JSX.Element => {
    if (typeof props.render === 'function') {
      return untrack(() =>
        (props.render as (p: Record<string, unknown>, s: FieldRootState) => JSX.Element)(
          p as Record<string, unknown>,
          state(),
        ),
      )
    }
    if (typeof props.render === 'string') {
      const Tag = dynamic(() => props.render as IntrinsicElementTag)
      return <Tag {...(p as Record<string, unknown>)} />
    }
    return <div {...(p as ElementPropsOf<'div'>)} />
  }

  return (
    <FieldRootContextProvider value={contextValue}>
      <Render
        data-disabled={disabled() ? '' : undefined}
        data-touched={touched() ? '' : undefined}
        data-dirty={dirty() ? '' : undefined}
        data-valid={valid() === true ? '' : undefined}
        data-invalid={valid() === false ? '' : undefined}
        data-filled={filled() ? '' : undefined}
        data-focused={focused() ? '' : undefined}
        {...rest}
        class={typeof props.class === 'function' ? props.class(state()) : props.class}
        style={typeof props.style === 'function' ? props.style(state()) : props.style}
      />
    </FieldRootContextProvider>
  )
}

/**
 * Groups all parts of the field.
 * Renders a `<div>` element.
 *
 * Documentation: [Base UI Field](https://base-ui.com/react/components/field)
 */
export function FieldRoot(props: FieldRootProps): JSX.Element {
  return (
    <LabelableProvider>
      <FieldRootInner {...props} />
    </LabelableProvider>
  )
}

export namespace FieldRoot {
  export type State = FieldRootState
  export type Props = FieldRootProps
  export type Actions = FieldRootActions
}
