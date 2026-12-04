import { dynamic } from '@solidjs/web'
import type { JSX } from '@solidjs/web'
import { createEffect, omit, untrack } from 'solid-js'

import { composeHandlers } from '../../internals/events'
import { useFieldRootContext } from '../../internals/field-root-context'
import type {
  BaseUIComponentProps,
  ElementPropsOf,
  IntrinsicElementTag,
  RenderElementProps,
} from '../../internals/types'
import { createId } from '../../internals/utils'
import { useComboboxRootContext } from '../root/ComboboxRootContext'

export interface ComboboxLabelState extends Record<string, unknown> {
  disabled: boolean
  valid: boolean | null
  touched: boolean
  dirty: boolean
  filled: boolean
  focused: boolean
}

export interface ComboboxLabelProps extends BaseUIComponentProps<'label', ComboboxLabelState> {}

/**
 * An accessible label that is automatically associated with the combobox input or trigger.
 * Renders a `<label>` element.
 *
 * Documentation: [Base UI Combobox](https://base-ui.com/react/components/combobox)
 */
export function ComboboxLabel(props: ComboboxLabelProps): JSX.Element {
  const ctx = useComboboxRootContext()
  const field = useFieldRootContext(true)
  const id = createId(() => props.id, 'combobox-label')
  const state = (): ComboboxLabelState => ({
    ...field.state(),
    disabled: ctx.disabled(),
  })

  createEffect(id, (labelId) => {
    ctx.setLabelId(labelId)
    return () => {
      if (untrack(ctx.labelId) === labelId) {
        ctx.setLabelId(undefined)
      }
    }
  })

  const rest = omit(props, 'render', 'id', 'class', 'style', 'onClick')

  const Render = (p: RenderElementProps<'label'>): JSX.Element => {
    if (typeof props.render === 'function') {
      return untrack(() =>
        (props.render as (p: Record<string, unknown>, s: ComboboxLabelState) => JSX.Element)(
          p as Record<string, unknown>,
          state(),
        ),
      )
    }
    if (typeof props.render === 'string') {
      const Tag = dynamic(() => props.render as IntrinsicElementTag)
      return <Tag {...(p as Record<string, unknown>)} />
    }
    return <label {...(p as ElementPropsOf<'label'>)} />
  }

  return (
    <Render
      id={id()}
      for={ctx.id()}
      {...rest}
      class={typeof props.class === 'function' ? props.class(state()) : props.class}
      style={typeof props.style === 'function' ? props.style(state()) : props.style}
      onClick={composeHandlers(props.onClick, () => {
        if (!untrack(ctx.disabled)) {
          const input = untrack(ctx.inputElement)
          if (input && !untrack(ctx.inputInsidePopup)) {
            input.focus()
          } else {
            untrack(ctx.triggerElement)?.focus()
          }
        }
      })}
    />
  )
}

export namespace ComboboxLabel {
  export type State = ComboboxLabelState
  export type Props = ComboboxLabelProps
}
