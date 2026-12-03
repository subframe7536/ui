import type { JSX } from '@solidjs/web'

import { SelectScrollArrow } from '../scroll-arrow/SelectScrollArrow'
import type {
  SelectScrollArrowProps,
  SelectScrollArrowState,
} from '../scroll-arrow/SelectScrollArrow'

export type SelectScrollUpArrowState = SelectScrollArrowState
export type SelectScrollUpArrowProps = SelectScrollArrowProps

/**
 * An element that scrolls the select popup up when hovered.
 * Renders a `<div>` element.
 */
export function SelectScrollUpArrow(props: SelectScrollUpArrowProps): JSX.Element {
  return <SelectScrollArrow {...props} direction="up" />
}

export namespace SelectScrollUpArrow {
  export type Props = SelectScrollUpArrowProps
  export type State = SelectScrollUpArrowState
}
