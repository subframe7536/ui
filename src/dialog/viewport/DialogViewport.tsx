import { dynamic } from '@solidjs/web'
import type { JSX } from '@solidjs/web'
import { omit, untrack } from 'solid-js'

import type { TransitionStatus } from '../../internals/transition-status'
import type {
  BaseUIComponentProps,
  ElementPropsOf,
  IntrinsicElementTag,
  RenderElementProps,
} from '../../internals/types'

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

  const state = (): DialogViewportState => ({
    open: ctx.open(),
    transitionStatus: ctx.transitionStatus(),
    nested: ctx.nested(),
    nestedDialogOpen: ctx.nestedOpenDialogCount() > 0,
  })

  const rest = omit(props, 'render', 'class', 'style')

  const Render = (p: RenderElementProps<'div'>): JSX.Element => {
    if (typeof props.render === 'function') {
      return untrack(() =>
        (props.render as (p: Record<string, unknown>, s: DialogViewportState) => JSX.Element)(
          p as Record<string, unknown>,
          state(),
        ),
      )
    }
    if (typeof props.render === 'string') {
      const Tag = dynamic(() => props.render as IntrinsicElementTag)
      return <Tag {...(p as Record<string, unknown>)} />
    }
    return <div {...(p as ElementPropsOf<'div'>)} />
  }

  return (
    <Render
      role="presentation"
      hidden={!ctx.mounted() ? true : undefined}
      {...ctx.transition.dataAttrs}
      data-nested={ctx.nested() ? '' : undefined}
      data-nested-dialog-open={ctx.nestedOpenDialogCount() > 0 ? '' : undefined}
      {...rest}
      class={typeof props.class === 'function' ? props.class(state()) : props.class}
      style={typeof props.style === 'function' ? props.style(state()) : props.style}
    />
  )
}

export namespace DialogViewport {
  export type Props = DialogViewportProps
  export type State = DialogViewportState
}
