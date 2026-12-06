import type { JSX } from '@solidjs/web'
import { createEffect, omit, untrack } from 'solid-js'

import { Render } from '../../internals/render'
import type { BaseUIComponentProps } from '../../internals/types'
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

  return (
    <Render
      defaultTag="div"
      render={props.render}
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
