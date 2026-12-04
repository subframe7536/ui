import { dynamic } from '@solidjs/web'
import type { JSX } from '@solidjs/web'
import { createEffect, omit, untrack } from 'solid-js'

import { composeHandlers } from '../../internals/events'
import type {
  BaseUIComponentProps,
  ElementPropsOf,
  IntrinsicElementTag,
  RenderElementProps,
} from '../../internals/types'
import { createId, EMPTY_STATE } from '../../internals/utils'

import { useComboboxRootContext } from '../root/ComboboxRootContext'

export interface ComboboxLabelState extends Record<string, unknown> {}

export interface ComboboxLabelProps extends BaseUIComponentProps<'label', ComboboxLabelState> {}

/**
 * An accessible label that is automatically associated with the combobox input or trigger.
 * Renders a `<label>` element.
 *
 * Documentation: [Base UI Combobox](https://base-ui.com/react/components/combobox)
 */
export function ComboboxLabel(props: ComboboxLabelProps): JSX.Element {
  const ctx = useComboboxRootContext()
  const id = createId(() => props.id, 'combobox-label')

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
          EMPTY_STATE,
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
      class={typeof props.class === 'function' ? props.class(EMPTY_STATE) : props.class}
      style={typeof props.style === 'function' ? props.style(EMPTY_STATE) : props.style}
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
