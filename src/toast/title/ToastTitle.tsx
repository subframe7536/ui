import type { JSX } from '@solidjs/web'

import type { BaseUIComponentProps } from '../../internals/types'
import { renderToastLabelPart } from '../utils/createToastLabelPart'

export interface ToastTitleState extends Record<string, unknown> {
  /**
   * The type of the toast.
   */
  type: string | undefined
}

export interface ToastTitleProps extends BaseUIComponentProps<'h2', ToastTitleState> {}

/**
 * A title that labels the toast.
 * Renders an `<h2>` element.
 *
 * Documentation: [Base UI Toast](https://base-ui.com/react/components/toast)
 */
export function ToastTitle(props: ToastTitleProps): JSX.Element {
  return renderToastLabelPart({
    defaultTag: 'h2',
    idPrefix: 'toast-title',
    getDefaultContent: (ctx) => ctx.toast().title,
    getContextId: (ctx) => ctx.titleId,
    setContextId: (ctx, value) => ctx.setTitleId(value),
    props,
  })
}

export namespace ToastTitle {
  export type State = ToastTitleState
  export type Props = ToastTitleProps
}
