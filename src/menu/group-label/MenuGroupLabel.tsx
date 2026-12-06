import type { JSX } from '@solidjs/web'
import { createEffect, omit, untrack } from 'solid-js'

import { Render } from '../../internals/render'
import type { BaseUIComponentProps } from '../../internals/types'
import { createId } from '../../internals/utils'
import { useMenuGroupContext } from '../group/MenuGroupContext'

export interface MenuGroupLabelState extends Record<string, unknown> {}

export interface MenuGroupLabelProps extends BaseUIComponentProps<'div', MenuGroupLabelState> {}

/**
 * An accessible label that is automatically associated with its parent group.
 * Renders a `<div>` element.
 *
 * Documentation: [Base UI Menu](https://base-ui.com/react/components/menu)
 */
export function MenuGroupLabel(props: MenuGroupLabelProps): JSX.Element {
  const groupCtx = useMenuGroupContext()
  const id = createId(() => props.id, 'menu-group-label')

  createEffect(id, (nextId) => {
    groupCtx.setLabelId(nextId)
    return () => {
      if (untrack(groupCtx.labelId) === nextId) {
        groupCtx.setLabelId(undefined)
      }
    }
  })

  const rest = omit(props, 'id')

  return <Render defaultTag="div" id={id()} aria-hidden="true" {...rest} />
}

export namespace MenuGroupLabel {
  export type Props = MenuGroupLabelProps
  export type State = MenuGroupLabelState
}
