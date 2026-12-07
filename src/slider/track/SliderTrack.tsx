import type { JSX } from '@solidjs/web'

import { Render } from '../../internals/render'
import type { BaseUIComponentProps } from '../../internals/types'
import type { SliderRootState } from '../root/SliderRoot'
import { useSliderRootContext } from '../root/SliderRootContext'

export interface SliderTrackState extends SliderRootState {}

export interface SliderTrackProps extends BaseUIComponentProps<'div', SliderTrackState> {}

/**
 * Contains the slider indicator and represents the entire range of the slider.
 * Renders a `<div>` element.
 *
 * Documentation: [Base UI Slider](https://base-ui.com/react/components/slider)
 */
export function SliderTrack(props: SliderTrackProps): JSX.Element {
  const { state } = useSliderRootContext()

  return (
    <Render
      defaultTag="div"
      state={state}
      data-dragging={state.dragging}
      data-orientation={state.orientation}
      data-disabled={state.disabled}
      data-valid={state.valid === true}
      data-invalid={state.valid === false}
      data-touched={state.touched}
      data-dirty={state.dirty}
      data-focused={state.focused}
      {...props}
      baseStyle={{ position: 'relative' }}
    />
  )
}

export namespace SliderTrack {
  export type State = SliderTrackState
  export type Props = SliderTrackProps
}
