import { dynamic } from '@solidjs/web'
import type { JSX } from '@solidjs/web'
import { createEffect, createMemo, createSignal, omit, untrack } from 'solid-js'

import { useDirection } from '../../internals/direction-context'
import { createChangeEventDetails } from '../../internals/event-details'
import { composeHandlers } from '../../internals/events'
import { useFieldRootContext, useSetFieldFocused } from '../../internals/field-root-context'
import type { FieldRootState } from '../../internals/field-root-context'
import { stringifyAsLabel } from '../../internals/item-equality'
import type {
  BaseUIComponentProps,
  ElementPropsOf,
  IntrinsicElementTag,
  RenderElementProps,
  Side,
} from '../../internals/types'
import { useComboboxChipsContext } from '../chips/ComboboxChipsContext'
import { useComboboxRootContext } from '../root/ComboboxRootContext'
import {
  clickHighlightedItem,
  getChipNavigationKeys,
  useListEmpty,
  usePopupSide,
} from '../utils/parts'

export interface ComboboxInputState extends FieldRootState, Record<string, unknown> {
  /**
   * Whether the corresponding popup is open.
   */
  open: boolean
  /**
   * Whether the component should ignore user interaction.
   */
  disabled: boolean
  /**
   * Whether the component should ignore user edits.
   */
  readOnly: boolean
  /**
   * Indicates which side the corresponding popup is positioned relative to its anchor.
   */
  popupSide: Side | null
  /**
   * Present when the corresponding items list is empty.
   */
  listEmpty: boolean
  /**
   * Whether the component is required.
   */
  required: boolean
}

export interface ComboboxInputProps extends BaseUIComponentProps<'input', ComboboxInputState> {
  /**
   * Whether the component should ignore user interaction.
   * @default false
   */
  disabled?: boolean | undefined
}

/**
 * A text input to search for items in the list.
 * Renders an `<input>` element.
 *
 * Documentation: [Base UI Combobox](https://base-ui.com/react/components/combobox)
 */
export function ComboboxInput(props: ComboboxInputProps): JSX.Element {
  const ctx = useComboboxRootContext()
  const fieldCtx = useFieldRootContext()
  const chipsCtx = useComboboxChipsContext()
  const direction = useDirection()

  const [el, setEl] = createSignal<HTMLInputElement>()
  const [pressed, setPressed] = createSignal(false)
  const [composingValue, setComposingValue] = createSignal<string | null>(null)
  let isComposing = false

  const disabled = createMemo(() => ctx.disabled() || Boolean(props.disabled))
  const readOnly = createMemo(() => ctx.readOnly() || Boolean(props.readonly))
  const required = createMemo(() => ctx.required() || Boolean(props.required))
  const popupSide = createMemo(() => usePopupSide(ctx))
  const listEmpty = createMemo(() => useListEmpty())

  const setFieldFocused = useSetFieldFocused(disabled, el, (focused) => {
    ctx.setInputFocused(focused)
  })

  createEffect(el, (node) => {
    ctx.setInputElement(node)
    if (node) {
      const popup = untrack(ctx.popupElement)
      ctx.setInputInsidePopup(Boolean(popup && popup.contains(node)))
    }
    return () => {
      if (untrack(ctx.inputElement) === node) {
        ctx.setInputElement(undefined)
      }
    }
  })

  function commitInput(nextValue: string, nativeEvent: Event) {
    if (untrack(disabled) || untrack(readOnly)) {
      return
    }
    const reason = nextValue === '' ? 'input-clear' : 'input-change'
    const details = createChangeEventDetails(reason, nativeEvent)
    ctx.setInputValue(nextValue, details)

    if (!details.isCanceled) {
      if (nextValue === '' && untrack(ctx.selectionMode) === 'single') {
        ctx.setSelectedValue(null, createChangeEventDetails('input-clear', nativeEvent))
      }
      if (!untrack(ctx.open) && !untrack(ctx.inline)) {
        ctx.setOpen(true, createChangeEventDetails(reason, nativeEvent))
      }
    }
  }

  const state = (): ComboboxInputState => ({
    ...fieldCtx.state(),
    open: ctx.open(),
    disabled: disabled(),
    readOnly: readOnly(),
    popupSide: popupSide(),
    listEmpty: listEmpty(),
    required: required(),
  })

  const rest = omit(
    props,
    'render',
    'class',
    'style',
    'ref',
    'disabled',
    'readonly',
    'required',
    'id',
    'value',
    'name',
    'form',
    'aria-invalid',
    'aria-describedby',
    'onInput',
    'onChange',
    'onCompositionStart',
    'onCompositionEnd',
    'onKeyDown',
    'onPointerDown',
    'onPointerUp',
    'onClick',
    'onFocus',
    'onBlur',
  )

  const Render = (p: RenderElementProps<'input'>): JSX.Element => {
    if (typeof props.render === 'function') {
      return untrack(() =>
        (props.render as (p: Record<string, unknown>, s: ComboboxInputState) => JSX.Element)(
          p as Record<string, unknown>,
          state(),
        ),
      )
    }
    if (typeof props.render === 'string') {
      const Tag = dynamic(() => props.render as IntrinsicElementTag)
      return <Tag {...(p as Record<string, unknown>)} />
    }
    return <input {...(p as ElementPropsOf<'input'>)} />
  }

  const ariaInvalid = () => {
    const vp = fieldCtx.validation.getValidationProps(disabled(), {
      'aria-invalid': props['aria-invalid'],
    })
    return vp['aria-invalid'] as JSX.InputHTMLAttributes<HTMLInputElement>['aria-invalid']
  }

  const ariaDescribedBy = () => {
    const vp = fieldCtx.validation.getValidationProps(disabled(), {
      'aria-describedby': props['aria-describedby'],
    })
    return vp['aria-describedby'] as string | undefined
  }

  return (
    <Render
      id={props.id ?? ctx.id()}
      type={props.type ?? 'text'}
      role="combobox"
      autocomplete={ctx.formAutoComplete() ?? 'off'}
      spellcheck={false}
      autocorrect="off"
      autocapitalize="none"
      aria-autocomplete={ctx.autoComplete()}
      aria-expanded={ctx.open() ? 'true' : 'false'}
      aria-controls={ctx.open() ? ctx.listId() : undefined}
      aria-activedescendant={ctx.open() ? ctx.highlightedId() : undefined}
      aria-haspopup={ctx.grid() ? 'grid' : 'listbox'}
      aria-labelledby={ctx.labelId()}
      aria-readonly={readOnly() ? 'true' : undefined}
      aria-required={required() ? 'true' : undefined}
      aria-invalid={ariaInvalid()}
      aria-describedby={ariaDescribedBy()}
      disabled={disabled()}
      readonly={readOnly()}
      required={required()}
      name={ctx.selectionMode() === 'none' ? (props.name ?? ctx.name()) : props.name}
      form={ctx.selectionMode() === 'none' ? (props.form ?? ctx.form()) : props.form}
      value={composingValue() ?? props.value ?? ctx.inputValue()}
      data-popup-open={ctx.open() ? '' : undefined}
      data-pressed={pressed() ? '' : undefined}
      data-disabled={disabled() ? '' : undefined}
      data-readonly={readOnly() ? '' : undefined}
      data-popup-side={popupSide() ?? undefined}
      data-required={required() ? '' : undefined}
      data-valid={fieldCtx.valid() === true ? '' : undefined}
      data-invalid={fieldCtx.valid() === false ? '' : undefined}
      data-touched={fieldCtx.touched() ? '' : undefined}
      data-dirty={fieldCtx.dirty() ? '' : undefined}
      data-filled={fieldCtx.filled() ? '' : undefined}
      data-focused={ctx.inputFocused() || fieldCtx.focused() ? '' : undefined}
      data-list-empty={listEmpty() ? '' : undefined}
      {...rest}
      ref={[props.ref, (node) => setEl(node)]}
      class={typeof props.class === 'function' ? props.class(state()) : props.class}
      style={typeof props.style === 'function' ? props.style(state()) : props.style}
      onCompositionStart={composeHandlers(props.onCompositionStart, (event) => {
        isComposing = true
        setComposingValue(event.currentTarget.value)
      })}
      onCompositionEnd={composeHandlers(props.onCompositionEnd, (event) => {
        if (!isComposing) {
          return
        }
        isComposing = false
        setComposingValue(null)
        commitInput(event.currentTarget.value, event)
      })}
      onInput={composeHandlers(
        props.onInput as JSX.EventHandlerUnion<HTMLInputElement, InputEvent> | undefined,
        (event) => {
          if (isComposing) {
            setComposingValue(event.currentTarget.value)
            return
          }
          commitInput(event.currentTarget.value, event)
          const synced = untrack(() => props.value ?? ctx.inputValue())
          if (synced !== undefined && event.currentTarget.value !== String(synced)) {
            event.currentTarget.value = String(synced)
          }
        },
      )}
      onChange={composeHandlers(
        props.onChange as JSX.EventHandlerUnion<HTMLInputElement, Event> | undefined,
        (event) => {
          if (isComposing) {
            setComposingValue(event.currentTarget.value)
            return
          }
          if (event.currentTarget.value !== untrack(ctx.inputValue)) {
            commitInput(event.currentTarget.value, event)
          }
        },
      )}
      onPointerDown={composeHandlers(props.onPointerDown, () => {
        setPressed(true)
      })}
      onPointerUp={composeHandlers(props.onPointerUp, () => {
        setPressed(false)
      })}
      onClick={composeHandlers(props.onClick, (event) => {
        if (untrack(disabled) || untrack(readOnly)) {
          return
        }
        if (untrack(ctx.openOnInputClick) && !untrack(ctx.open)) {
          ctx.setOpen(true, createChangeEventDetails('input-press', event))
        }
      })}
      onKeyDown={composeHandlers(props.onKeyDown, (event) => {
        if (untrack(disabled)) {
          return
        }
        if (event.isComposing || event.keyCode === 229) {
          return
        }

        const isOpen = untrack(ctx.open)

        if (event.key === 'ArrowDown') {
          event.preventDefault()
          if (!isOpen) {
            ctx.setOpen(true, createChangeEventDetails('list-navigation', event))
          } else {
            ctx.navigateList('next', event)
          }
          return
        }

        if (event.key === 'ArrowUp') {
          event.preventDefault()
          if (!isOpen) {
            ctx.setOpen(true, createChangeEventDetails('list-navigation', event))
          } else {
            ctx.navigateList('prev', event)
          }
          return
        }

        if (event.key === 'Enter') {
          if (isOpen) {
            const activeIdx = untrack(ctx.activeIndex)
            if (activeIdx !== undefined && activeIdx !== null) {
              event.preventDefault()
              event.stopPropagation()
              clickHighlightedItem(ctx, activeIdx, event)
            }
          }
          return
        }

        if (event.key === 'Escape') {
          if (isOpen && !untrack(ctx.inline)) {
            const details = createChangeEventDetails('escape-key', event)
            ctx.setOpen(false, details)
            if (!details.isCanceled && !details.isPropagationAllowed) {
              event.stopPropagation()
            }
          }
          return
        }

        if (event.key === 'Home' || event.key === 'End') {
          if (isOpen && untrack(ctx.inputValue) === '') {
            event.preventDefault()
            ctx.navigateList(event.key === 'Home' ? 'first' : 'last', event)
          }
          return
        }

        // Chip navigation from input when multiple & chips are rendered
        if (chipsCtx && untrack(ctx.multiple) && !untrack(readOnly)) {
          const [previousChipKey] = getChipNavigationKeys(direction())
          const inputEl = event.currentTarget
          const atStart = inputEl.selectionStart === 0 && inputEl.selectionEnd === 0
          const chips = chipsCtx.chipsRef.current

          if (event.key === previousChipKey && atStart && chips.length > 0) {
            event.preventDefault()
            chips.at(-1)?.focus()
            return
          }

          if (event.key === 'Backspace' && inputEl.value === '' && chips.length > 0) {
            const currentSelected = untrack(ctx.selectedValue)
            if (Array.isArray(currentSelected) && currentSelected.length > 0) {
              event.preventDefault()
              ctx.setSelectedValue(
                currentSelected.slice(0, -1),
                createChangeEventDetails('none', event),
              )
            }
          }
        }
      })}
      onFocus={composeHandlers(
        props.onFocus as JSX.EventHandlerUnion<HTMLInputElement, FocusEvent> | undefined,
        () => {
          setFieldFocused(true)
        },
      )}
      onBlur={composeHandlers(
        props.onBlur as JSX.EventHandlerUnion<HTMLInputElement, FocusEvent> | undefined,
        (event) => {
          setPressed(false)
          setFieldFocused(false)
          fieldCtx.setTouched(true)

          const relatedTarget = event.relatedTarget as Node | null
          const popup = untrack(ctx.popupElement)
          const clearEl = untrack(ctx.clearElement)
          const triggerEl = untrack(ctx.triggerElement)
          const insidePopup = Boolean(
            relatedTarget &&
            (popup?.contains(relatedTarget) ||
              clearEl?.contains(relatedTarget) ||
              triggerEl?.contains(relatedTarget)),
          )

          if (!insidePopup) {
            if (untrack(ctx.open) && !untrack(ctx.inline)) {
              ctx.setOpen(false, createChangeEventDetails('focus-out', event))
            }
            if (untrack(ctx.selectionMode) === 'single') {
              const sel = untrack(ctx.selectedValue)
              const expectedLabel =
                sel !== undefined && sel !== null
                  ? stringifyAsLabel(sel, untrack(ctx.itemToStringLabel))
                  : ''
              if (untrack(ctx.inputValue) !== expectedLabel) {
                ctx.setInputValue(expectedLabel, createChangeEventDetails('none', event))
              }
            }
            if (fieldCtx.validationMode() === 'onBlur') {
              void fieldCtx.validation.commit(
                untrack(ctx.selectionMode) === 'none'
                  ? untrack(ctx.inputValue)
                  : untrack(ctx.selectedValue),
              )
            }
          }
        },
      )}
    />
  )
}

export namespace ComboboxInput {
  export type State = ComboboxInputState
  export type Props = ComboboxInputProps
}
