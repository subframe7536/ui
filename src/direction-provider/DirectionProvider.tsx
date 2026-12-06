import type { JSX } from '@solidjs/web'

import { DirectionContextProvider } from '../internals/direction-context'
import type { TextDirection } from '../internals/direction-context'

export interface DirectionProviderState {}

export interface DirectionProviderProps {
  children?: JSX.Element
  /**
   * The reading direction of the text
   * @default 'ltr'
   */
  direction?: TextDirection | undefined
}

/**
 * Enables RTL behavior for Base UI components.
 *
 * Documentation: [Base UI Direction Provider](https://base-ui.com/react/utils/direction-provider)
 */
export function DirectionProvider(props: DirectionProvider.Props): JSX.Element {
  const direction = (): TextDirection => props.direction ?? 'ltr'

  return <DirectionContextProvider value={{ direction }}>{props.children}</DirectionContextProvider>
}

export namespace DirectionProvider {
  export type State = DirectionProviderState
  export type Props = DirectionProviderProps
}
