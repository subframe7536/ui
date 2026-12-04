import { Portal } from '@solidjs/web'
import type { JSX } from '@solidjs/web'
import { Show } from 'solid-js'

import { useMenuRootContext } from '../root/MenuRootContext'

import { MenuPortalProvider } from './MenuPortalContext'

export interface MenuPortalState {}

export interface MenuPortalProps {
  /**
   * A parent element to render the portal element into.
   */
  container?: Element | ShadowRoot | null | undefined
  /**
   * Whether to keep the portal mounted in the DOM while the popup is hidden.
   * @default false
   */
  keepMounted?: boolean | undefined
  children?: JSX.Element
}

/**
 * A portal element that moves the popup to a different part of the DOM.
 * By default, the portal element is appended to `<body>`.
 *
 * Documentation: [Base UI Menu](https://base-ui.com/react/components/menu)
 */
export function MenuPortal(props: MenuPortalProps): JSX.Element {
  const ctx = useMenuRootContext()
  const keepMounted = () => Boolean(props.keepMounted)
  const shouldRender = () => keepMounted() || ctx.mounted()

  return (
    <Show when={shouldRender()}>
      <MenuPortalProvider value={{ keepMounted }}>
        <Portal mount={props.container ?? undefined}>{props.children}</Portal>
      </MenuPortalProvider>
    </Show>
  )
}

export namespace MenuPortal {
  export type State = MenuPortalState
  export type Props = MenuPortalProps
}
