import type { JSX } from '@solidjs/web'
import { createEffect, createMemo, createSignal, omit, untrack } from 'solid-js'

import { composeHandlers } from '../../internals/events'
import { useFieldRootContext } from '../../internals/field-root-context'
import type { FieldRootState } from '../../internals/field-root-context'
import { Render } from '../../internals/render'
import type { BaseUIComponentProps, Side } from '../../internals/types'
import { mergeGetterState } from '../../internals/utils'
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

  const state: ComboboxInputGroupState = mergeGetterState(fieldCtx.state, {
    get open() {
      return ctx.open()
    },
    get disabled() {
      return ctx.disabled()
    },
    get readOnly() {
      return ctx.readOnly()
    },
    get popupSide() {
      return popupSide()
    },
    get listEmpty() {
      return listEmpty()
    },
    get placeholder() {
      return placeholder()
    },
  })

  const rest = omit(props, 'ref', 'onMouseDown', 'onMouseUp')

  return (
    <Render
      defaultTag="div"
      state={state}
      data-popup-open={ctx.open() ? '' : undefined}
      data-pressed={pressed() ? '' : undefined}
      data-disabled={ctx.disabled() ? '' : undefined}
      data-readonly={ctx.readOnly() ? '' : undefined}
      data-popup-side={popupSide() ?? undefined}
      data-valid={fieldCtx.state.valid === true ? '' : undefined}
      data-invalid={fieldCtx.state.valid === false ? '' : undefined}
      data-touched={fieldCtx.state.touched ? '' : undefined}
      data-dirty={fieldCtx.state.dirty ? '' : undefined}
      data-filled={fieldCtx.state.filled ? '' : undefined}
      data-focused={ctx.inputFocused() || fieldCtx.state.focused ? '' : undefined}
      data-list-empty={listEmpty() ? '' : undefined}
      data-placeholder={ctx.selectionMode() !== 'none' && placeholder() ? '' : undefined}
      {...rest}
      ref={[props.ref, (node) => setEl(node)]}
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
