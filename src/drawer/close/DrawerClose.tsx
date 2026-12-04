import type { JSX } from '@solidjs/web'

import { DialogClose } from '../../dialog/close/DialogClose'
import type { DialogCloseProps, DialogCloseState } from '../../dialog/close/DialogClose'

export type DrawerCloseState = DialogCloseState
export type DrawerCloseProps = DialogCloseProps

/**
 * A button that closes the drawer.
 * Renders a `<button>` element.
 *
 * Documentation: [Base UI Drawer](https://base-ui.com/react/components/drawer)
 */
export function DrawerClose(props: DrawerCloseProps): JSX.Element {
  return <DialogClose {...props} />
}

export namespace DrawerClose {
  export type Props = DrawerCloseProps
  export type State = DrawerCloseState
}
