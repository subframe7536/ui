import type { JSX } from '@solidjs/web'
import { Portal } from '@solidjs/web'
import { Show } from 'solid-js'

import { useComboboxRootContext } from '../root/ComboboxRootContext'

import { ComboboxPortalContextProvider } from './ComboboxPortalContext'

export interface ComboboxPortalState {}

export interface ComboboxPortalProps {
  children?: JSX.Element
  /**
   * A parent element to render the portal element into.
   */
  container?: HTMLElement | null | undefined
  /**
   * Whether to keep the portal mounted in the DOM while the popup is hidden.
   * @default false
   */
  keepMounted?: boolean | undefined
}

/**
 * A portal element that moves the popup to a different part of the DOM.
 * By default, the portal element is appended to `<body>`.
 *
 * Documentation: [Base UI Combobox](https://base-ui.com/react/components/combobox)
 */
export function ComboboxPortal(props: ComboboxPortalProps): JSX.Element {
  const ctx = useComboboxRootContext()
  const keepMounted = () => Boolean(props.keepMounted)

  return (
    <Show when={keepMounted() || ctx.mounted()}>
      <ComboboxPortalContextProvider value={keepMounted}>
        <Portal mount={props.container ?? undefined}>{props.children}</Portal>
      </ComboboxPortalContextProvider>
    </Show>
  )
}

export namespace ComboboxPortal {
  export type State = ComboboxPortalState
  export type Props = ComboboxPortalProps
}
