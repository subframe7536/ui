import type { JSX } from '@solidjs/web'

import { DialogPortal } from '../../dialog/portal/DialogPortal'
import type { DialogPortalProps, DialogPortalState } from '../../dialog/portal/DialogPortal'

export type DrawerPortalState = DialogPortalState
export type DrawerPortalProps = DialogPortalProps

/**
 * A portal element that moves the popup to a different part of the DOM.
 * By default, the portal element is appended to `<body>`.
 *
 * Documentation: [Base UI Drawer](https://base-ui.com/react/components/drawer)
 */
export function DrawerPortal(props: DrawerPortalProps): JSX.Element {
  return <DialogPortal {...props} />
}

export namespace DrawerPortal {
  export type Props = DrawerPortalProps
  export type State = DrawerPortalState
}
