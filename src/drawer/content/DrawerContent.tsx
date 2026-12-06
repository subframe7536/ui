import type { JSX } from '@solidjs/web'
import { omit } from 'solid-js'

import { useDialogContext } from '../../dialog/root/DialogRootContext'
import { Render } from '../../internals/render'
import type { BaseUIComponentProps } from '../../internals/types'
import { EMPTY_STATE } from '../../internals/utils'

import { DRAWER_CONTENT_ATTRIBUTE } from './drawerContentAttribute'

export interface DrawerContentState extends Record<string, unknown> {}

export interface DrawerContentProps extends BaseUIComponentProps<'div', DrawerContentState> {}

/**
 * A container for the drawer contents.
 * Renders a `<div>` element.
 *
 * Documentation: [Base UI Drawer](https://base-ui.com/react/components/drawer)
 */
export function DrawerContent(props: DrawerContentProps): JSX.Element {
  useDialogContext()

  const rest = omit(props, 'render', 'class', 'style')

  return (
    <Render
      defaultTag="div"
      render={props.render}
      {...{ [DRAWER_CONTENT_ATTRIBUTE]: '' }}
      {...rest}
      class={typeof props.class === 'function' ? props.class(EMPTY_STATE) : props.class}
      style={typeof props.style === 'function' ? props.style(EMPTY_STATE) : props.style}
    />
  )
}

export namespace DrawerContent {
  export type Props = DrawerContentProps
  export type State = DrawerContentState
}
