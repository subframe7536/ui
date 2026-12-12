import { Portal } from '@solidjs/web'
import type { JSX } from '@solidjs/web'
import { Show, createEffect, createMemo, omit } from 'solid-js'

import { resolvePortalMount } from '../../internals/overlay/dom'
import { Render } from '../../internals/render'
import type { BaseUIComponentProps } from '../../internals/types'
import { useMenuRootContext } from '../root/MenuRootContext'

import { MenuPortalProvider } from './MenuPortalContext'

export interface MenuPortalState extends Record<string, unknown> {}

export interface MenuPortalProps extends BaseUIComponentProps<'div', MenuPortalState> {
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
 *
 * Documentation: [Base UI Menu](https://base-ui.com/react/components/menu)
 */
export function MenuPortal(props: MenuPortalProps): JSX.Element {
  const ctx = useMenuRootContext()
  const keepMounted = () => Boolean(props.keepMounted)
  const shouldRender = () => keepMounted() || ctx.mounted()
  const rest = omit(props, 'container', 'keepMounted', 'ref')
  const mount = createMemo(() => resolvePortalMount(props.container, ctx.triggerElement()))

  createEffect(mount, (target) => {
    ctx.setPortalContainer(target)
    return () => {
      ctx.setPortalContainer(undefined)
    }
  })

  return (
    <Show when={shouldRender()}>
      <MenuPortalProvider value={{ keepMounted }}>
        <Portal mount={mount()}>
          <Render defaultTag="div" {...rest} ref={props.ref} />
        </Portal>
      </MenuPortalProvider>
    </Show>
  )
}

export namespace MenuPortal {
  export type State = MenuPortalState
  export type Props = MenuPortalProps
}
