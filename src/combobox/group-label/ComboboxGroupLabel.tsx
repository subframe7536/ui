import { dynamic } from '@solidjs/web'
import type { JSX } from '@solidjs/web'
import { createEffect, omit, untrack } from 'solid-js'

import type {
  BaseUIComponentProps,
  ElementPropsOf,
  IntrinsicElementTag,
  RenderElementProps,
} from '../../internals/types'
import { createId, EMPTY_STATE } from '../../internals/utils'

import { useComboboxGroupContext } from '../group/ComboboxGroupContext'

export interface ComboboxGroupLabelState extends Record<string, unknown> {}

export interface ComboboxGroupLabelProps extends BaseUIComponentProps<
  'div',
  ComboboxGroupLabelState
> {}

/**
 * An accessible label that is automatically associated with its parent group.
 * Renders a `<div>` element.
 *
 * Documentation: [Base UI Combobox](https://base-ui.com/react/components/combobox)
 */
export function ComboboxGroupLabel(props: ComboboxGroupLabelProps): JSX.Element {
  const groupCtx = useComboboxGroupContext()
  const id = createId(() => props.id, 'combobox-group-label')

  createEffect(id, (labelId) => {
    groupCtx.setLabelId(labelId)
    return () => {
      if (untrack(groupCtx.labelId) === labelId) {
        groupCtx.setLabelId(undefined)
      }
    }
  })

  const rest = omit(props, 'render', 'id', 'class', 'style')

  const Render = (p: RenderElementProps<'div'>): JSX.Element => {
    if (typeof props.render === 'function') {
      return untrack(() =>
        (props.render as (p: Record<string, unknown>, s: ComboboxGroupLabelState) => JSX.Element)(
          p as Record<string, unknown>,
          EMPTY_STATE,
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
      id={id()}
      role="presentation"
      {...rest}
      class={typeof props.class === 'function' ? props.class(EMPTY_STATE) : props.class}
      style={typeof props.style === 'function' ? props.style(EMPTY_STATE) : props.style}
    />
  )
}

export namespace ComboboxGroupLabel {
  export type State = ComboboxGroupLabelState
  export type Props = ComboboxGroupLabelProps
}
