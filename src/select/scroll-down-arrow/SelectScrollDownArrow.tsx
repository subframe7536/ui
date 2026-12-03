import type { JSX } from '@solidjs/web'

import { SelectScrollArrow } from '../scroll-arrow/SelectScrollArrow'
import type {
  SelectScrollArrowProps,
  SelectScrollArrowState,
} from '../scroll-arrow/SelectScrollArrow'

export type SelectScrollDownArrowState = SelectScrollArrowState
export type SelectScrollDownArrowProps = SelectScrollArrowProps

/**
 * An element that scrolls the select popup down when hovered.
 * Renders a `<div>` element.
 */
export function SelectScrollDownArrow(props: SelectScrollDownArrowProps): JSX.Element {
  return <SelectScrollArrow {...props} direction="down" />
}

export namespace SelectScrollDownArrow {
  export type Props = SelectScrollDownArrowProps
  export type State = SelectScrollDownArrowState
}
