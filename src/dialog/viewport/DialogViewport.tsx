import type { JSX } from '@solidjs/web'
import { omit } from 'solid-js'

import { Render } from '../../internals/render'
import type { TransitionStatus } from '../../internals/transition-status'
import type { BaseUIComponentProps } from '../../internals/types'
import { useDialogPortalContext } from '../portal/DialogPortalContext'
import { useDialogContext } from '../root/DialogRootContext'

export interface DialogViewportState extends Record<string, unknown> {
  /**
   * Whether the dialog is currently open.
   */
  open: boolean
  /**
   * The transition status of the component.
   */
  transitionStatus: TransitionStatus
  /**
   * Whether the dialog is nested within a parent dialog.
   */
  nested: boolean
  /**
   * Whether the dialog has nested dialogs open.
   */
  nestedDialogOpen: boolean
}

export interface DialogViewportProps extends BaseUIComponentProps<'div', DialogViewportState> {}

/**
 * A positioning container for the dialog popup that can be made scrollable.
 * Renders a `<div>` element.
 */
export function DialogViewport(props: DialogViewportProps): JSX.Element {
  const ctx = useDialogContext()
  useDialogPortalContext()

  const state: DialogViewportState = {
    get open() {
      return ctx.open()
    },
    get transitionStatus() {
      return ctx.transitionStatus()
    },
    get nested() {
      return ctx.nested()
    },
    get nestedDialogOpen() {
      return ctx.nestedOpenDialogCount() > 0
    },
  }

  const rest = omit(props, 'render', 'class', 'style')

  return (
    <Render
      defaultTag="div"
      render={props.render}
      state={state}
      role="presentation"
      hidden={!ctx.mounted() ? true : undefined}
      {...ctx.transition.dataAttrs}
      data-nested={ctx.nested() ? '' : undefined}
      data-nested-dialog-open={ctx.nestedOpenDialogCount() > 0 ? '' : undefined}
      {...rest}
      class={typeof props.class === 'function' ? props.class(state) : props.class}
      style={typeof props.style === 'function' ? props.style(state) : props.style}
    />
  )
}

export namespace DialogViewport {
  export type Props = DialogViewportProps
  export type State = DialogViewportState
}
