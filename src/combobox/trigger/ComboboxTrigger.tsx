import { dynamic } from '@solidjs/web'
import type { JSX } from '@solidjs/web'
import { createEffect, createMemo, createSignal, omit, untrack } from 'solid-js'

import { createButtonBehavior } from '../../internals/button-behavior'
import { createChangeEventDetails } from '../../internals/event-details'
import { composeHandlers } from '../../internals/events'
import { useFieldRootContext, useSetFieldFocused } from '../../internals/field-root-context'
import type { FieldRootState } from '../../internals/field-root-context'
import type {
  BaseUIComponentProps,
  ElementPropsOf,
  IntrinsicElementTag,
  NativeButtonProps,
  RenderElementProps,
  Side,
} from '../../internals/types'

import { useComboboxRootContext } from '../root/ComboboxRootContext'
import { useListEmpty, usePopupSide } from '../utils/parts'

export interface ComboboxTriggerState extends FieldRootState, Record<string, unknown> {
  /**
   * Whether the popup is open.
   */
  open: boolean
  /**
   * Whether the component should ignore user interaction.
   */
  disabled: boolean
  /**
   * Indicates which side the corresponding popup is positioned relative to its anchor.
   */
  popupSide: Side | null
  /**
   * Present when the corresponding items list is empty.
   */
  listEmpty: boolean
  /**
   * Whether the component should ignore user edits.
   */
  readOnly: boolean
  /**
   * Whether the combobox doesn't have a value.
   */
  placeholder: boolean
}

export interface ComboboxTriggerProps
  extends NativeButtonProps, BaseUIComponentProps<'button', ComboboxTriggerState> {
  /**
   * Whether the component should ignore user interaction.
   * @default false
   */
  disabled?: boolean | undefined
}

/**
 * A button that opens the popup.
 * Renders a `<button>` element.
 *
 * Documentation: [Base UI Combobox](https://base-ui.com/react/components/combobox)
 */
export function ComboboxTrigger(props: ComboboxTriggerProps): JSX.Element {
  const ctx = useComboboxRootContext()
  const fieldCtx = useFieldRootContext()

  const [el, setEl] = createSignal<HTMLElement>()
  const [pressed, setPressed] = createSignal(false)

  const disabled = createMemo(() => ctx.disabled() || Boolean(props.disabled))
  const popupSide = createMemo(() => usePopupSide(ctx))
  const listEmpty = createMemo(() => useListEmpty())
  const placeholder = createMemo(() => !ctx.hasSelectedValue())

  const setFieldFocused = useSetFieldFocused(disabled, el)

  createEffect(el, (node) => {
    ctx.setTriggerElement(node)
    return () => {
      if (untrack(ctx.triggerElement) === node) {
        ctx.setTriggerElement(undefined)
      }
    }
  })

  const buttonBehavior = createButtonBehavior({
    nativeButton: () =>
      props.nativeButton ?? (props.render === undefined || props.render === 'button'),
    disabled: () => disabled(),
    focusableWhenDisabled: () => false,
    tabIndex: () =>
      (typeof props.tabindex === 'boolean' ? undefined : props.tabindex) ??
      (ctx.inputElement() && !ctx.inputInsidePopup() ? -1 : 0),
    type: () =>
      props.type === 'submit' || props.type === 'reset' || props.type === 'button'
        ? props.type
        : undefined,
  })

  const state = (): ComboboxTriggerState => ({
    ...fieldCtx.state(),
    open: ctx.open(),
    disabled: disabled(),
    popupSide: popupSide(),
    listEmpty: listEmpty(),
    readOnly: ctx.readOnly(),
    placeholder: placeholder(),
  })

  const rest = omit(
    props,
    'render',
    'nativeButton',
    'disabled',
    'class',
    'style',
    'ref',
    'onClick',
    'onMouseDown',
    'onMouseUp',
    'onKeyDown',
    'onKeyUp',
    'onFocus',
    'onBlur',
  )

  const Render = (p: RenderElementProps<'button'>): JSX.Element => {
    if (typeof props.render === 'function') {
      return untrack(() =>
        (props.render as (p: Record<string, unknown>, s: ComboboxTriggerState) => JSX.Element)(
          p as Record<string, unknown>,
          state(),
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
      disabled={buttonBehavior.disabled()}
      aria-disabled={buttonBehavior.ariaDisabled()}
      role={buttonBehavior.role()}
      tabindex={buttonBehavior.tabIndex()}
      aria-haspopup={ctx.inputInsidePopup() ? 'dialog' : ctx.grid() ? 'grid' : 'listbox'}
      aria-expanded={ctx.open() ? 'true' : 'false'}
      aria-controls={
        ctx.open() ? (ctx.inputInsidePopup() ? ctx.popupId() : ctx.listId()) : undefined
      }
      aria-labelledby={ctx.labelId()}
      aria-readonly={ctx.readOnly() ? 'true' : undefined}
      data-popup-open={ctx.open() ? '' : undefined}
      data-pressed={pressed() ? '' : undefined}
      data-disabled={disabled() ? '' : undefined}
      data-readonly={ctx.readOnly() ? '' : undefined}
      data-popup-side={popupSide() ?? undefined}
      data-required={ctx.required() ? '' : undefined}
      data-valid={fieldCtx.valid() === true ? '' : undefined}
      data-invalid={fieldCtx.valid() === false ? '' : undefined}
      data-touched={fieldCtx.touched() ? '' : undefined}
      data-dirty={fieldCtx.dirty() ? '' : undefined}
      data-filled={fieldCtx.filled() ? '' : undefined}
      data-focused={fieldCtx.focused() ? '' : undefined}
      data-list-empty={listEmpty() ? '' : undefined}
      data-placeholder={ctx.selectionMode() !== 'none' && placeholder() ? '' : undefined}
      {...rest}
      ref={[props.ref, (node) => setEl(node)]}
      class={typeof props.class === 'function' ? props.class(state()) : props.class}
      style={typeof props.style === 'function' ? props.style(state()) : props.style}
      onMouseDown={composeHandlers(props.onMouseDown, (event) => {
        setPressed(true)
        if (!untrack(ctx.inputInsidePopup)) {
          event.preventDefault()
        }
      })}
      onMouseUp={composeHandlers(props.onMouseUp, () => {
        setPressed(false)
      })}
      onClick={composeHandlers(props.onClick, (event) => {
        buttonBehavior.handleClick(event, (ev) => {
          if (untrack(disabled) || untrack(ctx.readOnly)) {
            return
          }
          const nextOpen = !untrack(ctx.open)
          ctx.setOpen(
            nextOpen,
            createChangeEventDetails('trigger-press', ev, ev.currentTarget as Element),
          )
          if (nextOpen && !untrack(ctx.inputInsidePopup)) {
            untrack(ctx.inputElement)?.focus()
          }
        })
      })}
      onKeyDown={composeHandlers(props.onKeyDown, (event) => {
        buttonBehavior.handleKeyDown(event)
        if (untrack(disabled) || untrack(ctx.readOnly)) {
          return
        }
        if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
          event.preventDefault()
          ctx.setOpen(true, createChangeEventDetails('list-navigation', event, event.currentTarget))
        }
      })}
      onKeyUp={composeHandlers(props.onKeyUp, (event) => {
        buttonBehavior.handleKeyUp(event)
      })}
      onFocus={composeHandlers(
        props.onFocus as JSX.EventHandlerUnion<HTMLButtonElement, FocusEvent> | undefined,
        () => {
          setFieldFocused(true)
        },
      )}
      onBlur={composeHandlers(
        props.onBlur as JSX.EventHandlerUnion<HTMLButtonElement, FocusEvent> | undefined,
        () => {
          setPressed(false)
          setFieldFocused(false)
        },
      )}
    />
  )
}

export namespace ComboboxTrigger {
  export type State = ComboboxTriggerState
  export type Props = ComboboxTriggerProps
}
