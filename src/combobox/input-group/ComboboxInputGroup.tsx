import { dynamic } from '@solidjs/web'
import type { JSX } from '@solidjs/web'
import { createEffect, createMemo, createSignal, omit, untrack } from 'solid-js'

import { composeHandlers } from '../../internals/events'
import { useFieldRootContext } from '../../internals/field-root-context'
import type { FieldRootState } from '../../internals/field-root-context'
import type {
  BaseUIComponentProps,
  ElementPropsOf,
  IntrinsicElementTag,
  RenderElementProps,
  Side,
} from '../../internals/types'

import { useComboboxRootContext } from '../root/ComboboxRootContext'
import { handleInputPress } from '../utils/handleInputPress'
import { useListEmpty, usePopupSide } from '../utils/parts'

export interface ComboboxInputGroupState extends FieldRootState, Record<string, unknown> {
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
   * Whether the combobox doesn't have a value.
   */
  placeholder: boolean
}

export interface ComboboxInputGroupProps extends BaseUIComponentProps<
  'div',
  ComboboxInputGroupState
> {}

/**
 * A wrapper for the input and its associated controls.
 * Renders a `<div>` element.
 *
 * Documentation: [Base UI Combobox](https://base-ui.com/react/components/combobox)
 */
export function ComboboxInputGroup(props: ComboboxInputGroupProps): JSX.Element {
  const ctx = useComboboxRootContext()
  const fieldCtx = useFieldRootContext()
  const [el, setEl] = createSignal<HTMLElement>()
  const [pressed, setPressed] = createSignal(false)

  const popupSide = createMemo(() => usePopupSide(ctx))
  const listEmpty = createMemo(() => useListEmpty())
  const placeholder = createMemo(() => !ctx.hasSelectedValue())

  createEffect(el, (node) => {
    ctx.setInputGroupElement(node)
    return () => {
      if (untrack(ctx.inputGroupElement) === node) {
        ctx.setInputGroupElement(undefined)
      }
    }
  })

  const state = (): ComboboxInputGroupState => ({
    ...fieldCtx.state(),
    open: ctx.open(),
    disabled: ctx.disabled(),
    readOnly: ctx.readOnly(),
    popupSide: popupSide(),
    listEmpty: listEmpty(),
    placeholder: placeholder(),
  })

  const rest = omit(props, 'render', 'class', 'style', 'ref', 'onMouseDown', 'onMouseUp')

  const Render = (p: RenderElementProps<'div'>): JSX.Element => {
    if (typeof props.render === 'function') {
      return untrack(() =>
        (props.render as (p: Record<string, unknown>, s: ComboboxInputGroupState) => JSX.Element)(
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
    <Render
      data-popup-open={ctx.open() ? '' : undefined}
      data-pressed={pressed() ? '' : undefined}
      data-disabled={ctx.disabled() ? '' : undefined}
      data-readonly={ctx.readOnly() ? '' : undefined}
      data-popup-side={popupSide() ?? undefined}
      data-valid={fieldCtx.valid() === true ? '' : undefined}
      data-invalid={fieldCtx.valid() === false ? '' : undefined}
      data-touched={fieldCtx.touched() ? '' : undefined}
      data-dirty={fieldCtx.dirty() ? '' : undefined}
      data-filled={fieldCtx.filled() ? '' : undefined}
      data-focused={ctx.inputFocused() || fieldCtx.focused() ? '' : undefined}
      data-list-empty={listEmpty() ? '' : undefined}
      data-placeholder={ctx.selectionMode() !== 'none' && placeholder() ? '' : undefined}
      {...rest}
      ref={[props.ref, (node) => setEl(node)]}
      class={typeof props.class === 'function' ? props.class(state()) : props.class}
      style={typeof props.style === 'function' ? props.style(state()) : props.style}
      onMouseDown={composeHandlers(props.onMouseDown, (event) => {
        setPressed(true)
        handleInputPress(event, ctx, untrack(ctx.disabled))
      })}
      onMouseUp={composeHandlers(props.onMouseUp, () => {
        setPressed(false)
      })}
    />
  )
}

export namespace ComboboxInputGroup {
  export type State = ComboboxInputGroupState
  export type Props = ComboboxInputGroupProps
}
