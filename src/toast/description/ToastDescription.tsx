import type { JSX } from '@solidjs/web'

import type { BaseUIComponentProps } from '../../internals/types'
import { renderToastLabelPart } from '../utils/createToastLabelPart'

export interface ToastDescriptionState extends Record<string, unknown> {
  /**
   * The type of the toast.
   */
  type: string | undefined
}

export interface ToastDescriptionProps extends BaseUIComponentProps<'p', ToastDescriptionState> {}

/**
 * A description that describes the toast.
 * Can be used as the default message for the toast when no title is provided.
 * Renders a `<p>` element.
 *
 * Documentation: [Base UI Toast](https://base-ui.com/react/components/toast)
 */
export function ToastDescription(props: ToastDescriptionProps): JSX.Element {
  return renderToastLabelPart({
    defaultTag: 'p',
    idPrefix: 'toast-description',
    getDefaultContent: (ctx) => ctx.toast().description,
    getContextId: (ctx) => ctx.descriptionId,
    setContextId: (ctx, value) => ctx.setDescriptionId(value),
    props,
  })
}

export namespace ToastDescription {
  export type State = ToastDescriptionState
  export type Props = ToastDescriptionProps
}
