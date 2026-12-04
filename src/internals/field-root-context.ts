import type { Accessor } from 'solid-js'
import { createEffect, untrack } from 'solid-js'

import { createContextProvider } from './create-context-provider'
import type { FormValidationMode } from './form-context'
import type { MaybeAccessor } from './types'

/**
 * Normalized snapshot of the browser `ValidityState` flags for a field,
 * with `valid` initialized to `null` prior to validation.
 */
export interface FieldValidityState {
  badInput: boolean
  customError: boolean
  patternMismatch: boolean
  rangeOverflow: boolean
  rangeUnderflow: boolean
  stepMismatch: boolean
  tooLong: boolean
  tooShort: boolean
  typeMismatch: boolean
  valueMissing: boolean
  valid: boolean | null
}

/**
 * Combined validity data tracked by `<Field.Root>`, including native constraint flags,
 * formatted error messages, current value, and captured initial value.
 */
export interface FieldValidityData {
  /**
   * Individual constraint validation flags and overall `valid` verdict (`null` before validation).
   */
  state: FieldValidityState
  /**
   * Primary error message for the field, or an empty string when valid.
   */
  error: string
  /**
   * All active error messages for the field.
   */
  errors: Array<string>
  /**
   * Latest committed control value.
   */
  value: unknown
  /**
   * Initial control value captured when the field first mounted, used for dirty detection.
   */
  initialValue: unknown
}

/**
 * Reactive state exposed by `<Field.Root>` and its subparts for `data-*` attributes
 * and functional `class`/`style` callbacks.
 */
export interface FieldRootState {
  /**
   * Whether the component should ignore user interaction.
   */
  disabled: boolean
  /**
   * Whether the field has been touched.
   */
  touched: boolean
  /**
   * Whether the field value has changed from its initial value.
   */
  dirty: boolean
  /**
   * Whether the field is valid.
   */
  valid: boolean | null
  /**
   * Whether the field has a value.
   */
  filled: boolean
  /**
   * Whether the field is focused.
   */
  focused: boolean
}

/**
 * State setter compatible with both SolidJS `createSignal` setters and no-op fallbacks.
 */
export type FieldStateSetter<T> = (value: T | ((prev: T) => T)) => void

/**
 * Registration metadata reported by a control inside `<Field.Root>` for form coordination
 * and initial-value baseline capture.
 */
export interface FieldControlRegistration {
  /**
   * Mutable reference to the control's focusable DOM element.
   */
  controlRef: { current: HTMLElement | null }
  /**
   * Unique identifier of the control within the surrounding form.
   */
  id: string | undefined
  /**
   * Control-level `name` attribute used as a fallback when `<Field.Root>` does not specify `name`.
   */
  name?: string | undefined
  /**
   * Optional lazy getter returning the current value for form submission.
   */
  getValue?: (() => unknown) | undefined
  /**
   * Current control value.
   */
  value: unknown
}

/**
 * Metadata recorded for each native `<input>` element registered with a field's validation controller.
 */
export interface FieldRegisteredInput {
  /**
   * Mutable reference to the visible focusable control associated with this native input.
   */
  controlRef: { current: HTMLElement | null }
  /**
   * String value represented by the input, if applicable.
   */
  value: string | undefined
}

/**
 * Map of native `<input>` elements currently registered with a field's validation controller.
 */
export type FieldRegisteredInputs = Map<HTMLInputElement, FieldRegisteredInput>

/**
 * Validation controller exposed on `FieldRootContextValue` for committing values,
 * registering native `<input>` elements, and computing validation attributes.
 */
export interface FieldValidation {
  /**
   * Returns merged validation-related DOM attributes (such as `aria-invalid` and `aria-describedby`)
   * for a control within the field.
   */
  getValidationProps: (
    disabled: boolean,
    props?: Record<string, unknown>,
  ) => Record<string, unknown>
  /**
   * Mutable reference to the primary native `<input>` element used for constraint validation.
   */
  inputRef: { current: HTMLInputElement | null }
  /**
   * Map of all native `<input>` elements registered in this field (for multi-input controls
   * such as checkbox or radio groups).
   */
  registeredInputs: FieldRegisteredInputs
  /**
   * Registers a native `<input>` element with the field validation controller and optionally
   * returns a cleanup function.
   */
  registerInput: (
    element: HTMLInputElement,
    registration: FieldRegisteredInput,
  ) => void | (() => void)
  /**
   * Returns the focusable control element corresponding to the representative native input, if any.
   */
  getInputControl: () => HTMLElement | null
  /**
   * Runs validation immediately for the provided value and updates `validityData`.
   */
  commit: (value: unknown) => Promise<void>
  /**
   * Schedules or cancels debounced on-change validation for the provided value.
   */
  change: (value: unknown, cancelPending?: boolean) => void
}

/**
 * Default `FieldValidityState` before any validation has occurred.
 */
export const DEFAULT_VALIDITY_STATE: FieldValidityState = {
  badInput: false,
  customError: false,
  patternMismatch: false,
  rangeOverflow: false,
  rangeUnderflow: false,
  stepMismatch: false,
  tooLong: false,
  tooShort: false,
  typeMismatch: false,
  valid: null,
  valueMissing: false,
}

/**
 * Default non-disabled field state flags shared across field parts.
 */
export const DEFAULT_FIELD_STATE_ATTRIBUTES: Pick<
  FieldRootState,
  'valid' | 'touched' | 'dirty' | 'filled' | 'focused'
> = {
  valid: null,
  touched: false,
  dirty: false,
  filled: false,
  focused: false,
}

/**
 * Default `FieldRootState` when rendered outside `<Field.Root>` or prior to interaction.
 */
export const DEFAULT_FIELD_ROOT_STATE: FieldRootState = {
  disabled: false,
  ...DEFAULT_FIELD_STATE_ATTRIBUTES,
}

/**
 * Default `FieldValidityData` prior to validation or outside `<Field.Root>`.
 */
export const DEFAULT_FIELD_VALIDITY_DATA: FieldValidityData = {
  state: DEFAULT_VALIDITY_STATE,
  errors: [],
  error: '',
  value: '',
  initialValue: null,
}

/**
 * Reactive context value provided by `<Field.Root>` to all descendant field parts and form controls.
 */
export interface FieldRootContextValue {
  /**
   * Whether the field is explicitly marked invalid (via the `invalid` prop or external `<Form>` errors).
   */
  invalid: Accessor<boolean | undefined>
  /**
   * Effective field name used for form submission and `<Form>` error lookup.
   */
  name: Accessor<string | undefined>
  /**
   * Reactive accessor for the field's current `FieldValidityData`.
   */
  validityData: Accessor<FieldValidityData>
  /**
   * Updates the field's `validityData`.
   */
  setValidityData: FieldStateSetter<FieldValidityData>
  /**
   * Whether the field is disabled (including inherited `<Fieldset.Root disabled>` state).
   */
  disabled: Accessor<boolean | undefined>
  /**
   * Whether the field is valid (`true`), invalid (`false`), or not yet validated (`null`).
   */
  valid: Accessor<boolean | null>
  /**
   * Whether the field value has changed from its initial value.
   */
  dirty: Accessor<boolean>
  /**
   * Whether the field has been touched.
   */
  touched: Accessor<boolean>
  /**
   * Whether the field currently has a value.
   */
  filled: Accessor<boolean>
  /**
   * Whether a control inside the field is currently focused.
   */
  focused: Accessor<boolean>
  /**
   * Updates whether the field has been touched.
   */
  setTouched: FieldStateSetter<boolean>
  /**
   * Updates whether the field value is dirty.
   */
  setDirty: FieldStateSetter<boolean>
  /**
   * Updates whether the field has a value.
   */
  setFilled: FieldStateSetter<boolean>
  /**
   * Updates whether the field is focused.
   */
  setFocused: FieldStateSetter<boolean>
  /**
   * Identifies the control the focused state belongs to, so that disabling or unmounting a
   * different control in the same field can't clear it. Written through `useSetFieldFocused`.
   */
  focusOwnerRef: { current: unknown }
  /**
   * Determines when the field should be validated (`'onSubmit'`, `'onBlur'`, or `'onChange'`).
   */
  validationMode: Accessor<FormValidationMode>
  /**
   * Returns whether the field should validate on value change based on `validationMode`
   * and whether the parent form has already been submitted.
   */
  shouldValidateOnChange: () => boolean
  /**
   * Lazy accessor returning the combined `FieldRootState` object (`disabled`, `touched`,
   * `dirty`, `valid`, `filled`, `focused`).
   */
  state: Accessor<FieldRootState>
  /**
   * Registers or unregisters the active control inside this field.
   */
  registerFieldControl: (source: symbol, registration: FieldControlRegistration | undefined) => void
  /**
   * Validation controller for committing values, tracking native `<input>` elements,
   * and deriving validation attributes.
   */
  validation: FieldValidation
}

const NOOP = () => {}
const EMPTY_OBJECT: Record<string, unknown> = Object.freeze({})

/**
 * Default fallback context value used when `useFieldRootContext()` is called outside `<Field.Root>`.
 */
export const DEFAULT_FIELD_ROOT_CONTEXT: FieldRootContextValue = {
  invalid: () => undefined,
  name: () => undefined,
  validityData: () => DEFAULT_FIELD_VALIDITY_DATA,
  setValidityData: NOOP,
  disabled: () => undefined,
  valid: () => null,
  dirty: () => false,
  touched: () => false,
  filled: () => false,
  focused: () => false,
  setTouched: NOOP,
  setDirty: NOOP,
  setFilled: NOOP,
  setFocused: NOOP,
  focusOwnerRef: { current: undefined },
  validationMode: () => 'onSubmit',
  shouldValidateOnChange: () => false,
  state: () => DEFAULT_FIELD_ROOT_STATE,
  registerFieldControl: NOOP,
  validation: {
    getValidationProps: (_disabled: boolean, props: Record<string, unknown> = EMPTY_OBJECT) =>
      props,
    inputRef: { current: null },
    registeredInputs: new Map(),
    registerInput: NOOP,
    getInputControl: () => null,
    commit: async () => {},
    change: NOOP,
  },
}

export const [FieldRootContextProvider, , useOptionalFieldRootContext] =
  createContextProvider<FieldRootContextValue>('FieldRoot')

/**
 * Alias for `FieldRootContextProvider` matching upstream Base UI context naming.
 */
export const FieldRootContext = FieldRootContextProvider

/**
 * Returns the nearest `<Field.Root>` context.
 *
 * When `optional` is `true` (the default), returns `DEFAULT_FIELD_ROOT_CONTEXT` outside a
 * `<Field.Root>`. When `optional` is `false`, throws an error if no `<Field.Root>` ancestor exists.
 */
export function useFieldRootContext(optional = true): FieldRootContextValue {
  const context = useOptionalFieldRootContext()

  if (!context) {
    if (!optional) {
      throw new Error(
        '@subf/ui: FieldRootContext is missing. Field parts must be placed within <Field.Root>.',
      )
    }
    return DEFAULT_FIELD_ROOT_CONTEXT
  }

  return context
}

/**
 * Returns the field's `setFocused` wrapper, recording which control the focused state belongs to.
 *
 * Disabling or unmounting a focused control moves focus away without firing `blur`, so the focused
 * state would otherwise stay latched. A field can have several focus targets, so a control only
 * clears the shared state when focus last landed on itself. The returned callback doubles as that
 * identity.
 */
export function useSetFieldFocused(
  disabled: MaybeAccessor<boolean | undefined>,
  focusTarget: Accessor<Element | null | undefined> | { current: Element | null },
  onFocusedChange?: ((focused: boolean) => void) | undefined,
): (focused: boolean) => void {
  const { setFocused, focusOwnerRef } = useFieldRootContext()

  const readDisabled = (): boolean =>
    Boolean(typeof disabled === 'function' ? disabled() : disabled)

  const readFocusTarget = (): Element | null =>
    (typeof focusTarget === 'function' ? focusTarget() : focusTarget.current) ?? null

  const setFieldFocused = (focused: boolean) => {
    // A disabled target can still be focused (`aria-disabled` elements stay programmatically
    // focusable), but must not publish the field's focused styling.
    const isDisabled = untrack(readDisabled)
    if (focused ? !isDisabled : focusOwnerRef.current === setFieldFocused) {
      focusOwnerRef.current = focused ? setFieldFocused : undefined
      untrack(() => {
        onFocusedChange?.(focused)
        setFocused(focused)
      })
    }
  }

  // Re-run when `disabled` or the focus target changes so a focused control releases the field
  // even when the browser does not fire `blur`. The setup reclaims focus that no focus event
  // reported: effects re-running after a mount-time focus, a control focused before hydration,
  // or an `aria-disabled` control re-enabled while it kept focus.
  createEffect(
    () => [readDisabled(), readFocusTarget()] as const,
    ([, el]) => {
      const root = el?.getRootNode() as Document | ShadowRoot | undefined
      if (el && root?.activeElement === el) {
        setFieldFocused(true)
      }
      return () => {
        setFieldFocused(false)
      }
    },
  )

  return setFieldFocused
}
