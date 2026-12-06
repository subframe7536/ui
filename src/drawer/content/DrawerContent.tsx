import type { JSX } from '@solidjs/web'

import { useDialogContext } from '../../dialog/root/DialogRootContext'
import { Render } from '../../internals/render'
import type { BaseUIComponentProps } from '../../internals/types'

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

  return <Render defaultTag="div" {...{ [DRAWER_CONTENT_ATTRIBUTE]: '' }} {...props} />
}

export namespace DrawerContent {
  export type Props = DrawerContentProps
  export type State = DrawerContentState
}
