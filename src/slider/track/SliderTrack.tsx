import { dynamic } from '@solidjs/web'
import type { JSX } from '@solidjs/web'
import { omit, untrack } from 'solid-js'

import type {
  BaseUIComponentProps,
  ElementPropsOf,
  IntrinsicElementTag,
  RenderElementProps,
} from '../../internals/types'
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

  const resolvedStyle = (): JSX.CSSProperties | string => {
    const userStyle = typeof props.style === 'function' ? props.style(state()) : props.style
    if (typeof userStyle === 'string') {
      return `position:relative;${userStyle}`
    }
    return {
      position: 'relative',
      ...userStyle,
    }
  }

  const rest = omit(props, 'render', 'class', 'style')

  const Render = (p: RenderElementProps<'div'>): JSX.Element => {
    if (typeof props.render === 'function') {
      return untrack(() =>
        (props.render as (p: Record<string, unknown>, s: SliderTrackState) => JSX.Element)(
          p as Record<string, unknown>,
          state(),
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
    <Render
      data-dragging={state().dragging ? '' : undefined}
      data-orientation={state().orientation}
      data-disabled={state().disabled ? '' : undefined}
      data-valid={state().valid === true ? '' : undefined}
      data-invalid={state().valid === false ? '' : undefined}
      data-touched={state().touched ? '' : undefined}
      data-dirty={state().dirty ? '' : undefined}
      data-focused={state().focused ? '' : undefined}
      {...rest}
      class={typeof props.class === 'function' ? props.class(state()) : props.class}
      style={resolvedStyle()}
    />
  )
}

export namespace SliderTrack {
  export type State = SliderTrackState
  export type Props = SliderTrackProps
}
