import type { JSX } from '@solidjs/web'

import { Render } from '../../internals/render'
import type { BaseUIComponentProps } from '../../internals/types'
import type { RatingItemState } from '../item/RatingItem'
import { useRatingItemContext } from '../item/RatingItemContext'

export type RatingItemIndicatorState = RatingItemState

export interface RatingItemIndicatorProps extends BaseUIComponentProps<
  'span',
  RatingItemIndicatorState
> {}

/**
 * Renders the visual indicator for a rating item, reflecting its filled, half,
 * highlighted, and checked states via data attributes.
 * Renders a `<span>` element.
 */
export function RatingItemIndicator(props: RatingItemIndicatorProps): JSX.Element {
  const { state } = useRatingItemContext()

  return (
    <Render
      defaultTag="span"
      state={state}
      aria-hidden="true"
      data-filled={state.filled}
      data-half={state.half}
      data-highlighted={state.highlighted}
      data-checked={state.checked}
      data-disabled={state.disabled}
      data-readonly={state.readOnly}
      data-required={state.required}
      data-orientation={state.orientation}
      {...props}
    />
  )
}

export namespace RatingItemIndicator {
  export type State = RatingItemIndicatorState
  export type Props = RatingItemIndicatorProps
}
