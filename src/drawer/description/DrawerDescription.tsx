import type { JSX } from '@solidjs/web'

import { DialogDescription } from '../../dialog/description/DialogDescription'
import type {
  DialogDescriptionProps,
  DialogDescriptionState,
} from '../../dialog/description/DialogDescription'

export type DrawerDescriptionState = DialogDescriptionState
export type DrawerDescriptionProps = DialogDescriptionProps

/**
 * A paragraph with additional information about the drawer.
 * Renders a `<p>` element.
 *
 * Documentation: [Base UI Drawer](https://base-ui.com/react/components/drawer)
 */
export function DrawerDescription(props: DrawerDescriptionProps): JSX.Element {
  return <DialogDescription {...props} />
}

export namespace DrawerDescription {
  export type Props = DrawerDescriptionProps
  export type State = DrawerDescriptionState
}
