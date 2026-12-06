import { Portal, dynamic } from '@solidjs/web'
import type { JSX } from '@solidjs/web'
import { Show, omit, untrack } from 'solid-js'

import type {
  BaseUIComponentProps,
  ElementPropsOf,
  IntrinsicElementTag,
  RenderElementProps,
} from '../../internals/types'
import { EMPTY_STATE } from '../../internals/utils'
import { useTooltipRootContext } from '../root/TooltipRootContext'

import { TooltipPortalProvider } from './TooltipPortalContext'

export interface TooltipPortalState extends Record<string, unknown> {}

export interface TooltipPortalProps extends BaseUIComponentProps<'div', TooltipPortalState> {
  /**
   * Whether to keep the portal mounted in the DOM while the popup is hidden.
   * @default false
   */
  keepMounted?: boolean | undefined
  /**
   * A parent element to render the portal element into.
   */
  container?: Element | ShadowRoot | null | undefined
}

/**
 * A portal element that moves the popup to a different part of the DOM.
 * By default, the portal element is appended to `<body>`.
 * Renders a `<div>` element.
 *
 * Documentation: [Base UI Tooltip](https://base-ui.com/react/components/tooltip)
 */
export function TooltipPortal(props: TooltipPortalProps): JSX.Element {
  const ctx = useTooltipRootContext()
  const keepMounted = () => Boolean(props.keepMounted)
  const shouldRender = () => keepMounted() || ctx.mounted()
  const rest = omit(props, 'container', 'keepMounted', 'render', 'class', 'style', 'ref')

  const Render = (p: RenderElementProps<'div'>): JSX.Element => {
    if (typeof props.render === 'function') {
      return untrack(() =>
        (props.render as (p: Record<string, unknown>, s: TooltipPortalState) => JSX.Element)(
          p as Record<string, unknown>,
          EMPTY_STATE,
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
    <Show when={shouldRender()}>
      <TooltipPortalProvider value={keepMounted}>
        <Portal mount={props.container ?? undefined}>
          <Render
            {...rest}
            ref={props.ref}
            class={typeof props.class === 'function' ? props.class(EMPTY_STATE) : props.class}
            style={typeof props.style === 'function' ? props.style(EMPTY_STATE) : props.style}
          />
        </Portal>
      </TooltipPortalProvider>
    </Show>
  )
}

export namespace TooltipPortal {
  export type State = TooltipPortalState
  export type Props = TooltipPortalProps
}
