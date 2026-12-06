import { Portal } from '@solidjs/web'
import type { JSX } from '@solidjs/web'
import { Show, omit } from 'solid-js'

import { Render } from '../../internals/render'
import type { BaseUIComponentProps } from '../../internals/types'
import { EMPTY_STATE } from '../../internals/utils'
import { usePopoverContext } from '../root/PopoverRootContext'

import { PopoverPortalProvider } from './PopoverPortalContext'

export interface PopoverPortalState extends Record<string, unknown> {}

export interface PopoverPortalProps extends BaseUIComponentProps<'div', PopoverPortalState> {
  /**
   * A parent element to render the portal element into.
   */
  container?: Element | ShadowRoot | null | undefined
  /**
   * Whether to keep the portal mounted in the DOM while the popup is hidden.
   * @default false
   */
  keepMounted?: boolean | undefined
}

/**
 * A portal element that moves the popup to a different part of the DOM.
 * By default, the portal element is appended to `<body>`.
 * Renders a `<div>` element.
 */
export function PopoverPortal(props: PopoverPortalProps): JSX.Element {
  const ctx = usePopoverContext()
  const keepMounted = () => Boolean(props.keepMounted)
  const shouldRender = () => keepMounted() || ctx.mounted()
  const rest = omit(props, 'container', 'keepMounted', 'render', 'class', 'style', 'ref')

  return (
    <Show when={shouldRender()}>
      <PopoverPortalProvider value={{ keepMounted }}>
        <Portal mount={props.container ?? undefined}>
          <Render
            defaultTag="div"
            render={props.render}
            {...rest}
            ref={props.ref}
            class={typeof props.class === 'function' ? props.class(EMPTY_STATE) : props.class}
            style={typeof props.style === 'function' ? props.style(EMPTY_STATE) : props.style}
          />
        </Portal>
      </PopoverPortalProvider>
    </Show>
  )
}

export namespace PopoverPortal {
  export type State = PopoverPortalState
  export type Props = PopoverPortalProps
}
