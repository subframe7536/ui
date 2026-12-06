import type { JSX } from '@solidjs/web'

import type { BaseUIComponentProps } from '../../internals/types'
import { renderDialogLabelPart } from '../utils/createDialogLabelPart'

export interface DialogDescriptionState extends Record<string, unknown> {}

export interface DialogDescriptionProps extends BaseUIComponentProps<'p', DialogDescriptionState> {}

/**
 * A paragraph with additional information about the dialog.
 * Renders a `<p>` element.
 */
export function DialogDescription(props: DialogDescriptionProps): JSX.Element {
  return renderDialogLabelPart({
    defaultTag: 'p',
    idPrefix: 'dialog-description',
    getContextId: (ctx) => ctx.descriptionId,
    setContextId: (ctx, value) => ctx.setDescriptionId(value),
    props,
  })
}

export namespace DialogDescription {
  export type Props = DialogDescriptionProps
  export type State = DialogDescriptionState
}
