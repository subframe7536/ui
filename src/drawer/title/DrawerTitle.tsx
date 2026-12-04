import type { JSX } from '@solidjs/web'

import { DialogTitle } from '../../dialog/title/DialogTitle'
import type { DialogTitleProps, DialogTitleState } from '../../dialog/title/DialogTitle'

export type DrawerTitleState = DialogTitleState
export type DrawerTitleProps = DialogTitleProps

/**
 * A heading that labels the drawer.
 * Renders an `<h2>` element.
 *
 * Documentation: [Base UI Drawer](https://base-ui.com/react/components/drawer)
 */
export function DrawerTitle(props: DrawerTitleProps): JSX.Element {
  return <DialogTitle {...props} />
}

export namespace DrawerTitle {
  export type Props = DrawerTitleProps
  export type State = DrawerTitleState
}
