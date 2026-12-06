import type { JSX } from '@solidjs/web'

import type { BaseUIComponentProps } from '../../internals/types'
import { renderDialogLabelPart } from '../utils/createDialogLabelPart'

export interface DialogTitleState extends Record<string, unknown> {}

export interface DialogTitleProps extends BaseUIComponentProps<'h2', DialogTitleState> {}

/**
 * A heading that labels the dialog.
 * Renders an `<h2>` element.
 */
export function DialogTitle(props: DialogTitleProps): JSX.Element {
  return renderDialogLabelPart({
    defaultTag: 'h2',
    idPrefix: 'dialog-title',
    getContextId: (ctx) => ctx.titleId,
    setContextId: (ctx, value) => ctx.setTitleId(value),
    props,
  })
}

export namespace DialogTitle {
  export type Props = DialogTitleProps
  export type State = DialogTitleState
}
