import { isServer } from '@solidjs/web'
import type { JSX } from '@solidjs/web'
import { createEffect, omit, onSettled } from 'solid-js'

import { composeHandlers } from '../../internals/events'
import { Render } from '../../internals/render'
import type { BaseUIComponentProps } from '../../internals/types'
import type { SliderRoot } from '../root/SliderRoot'
import { useSliderRootContext } from '../root/SliderRootContext'

export type SliderLabelState = SliderRoot.State

export interface SliderLabelProps extends Omit<
  BaseUIComponentProps<'div', SliderLabelState>,
  'id'
> {}

const handleMouseDown = (
  event: MouseEvent & { currentTarget: HTMLDivElement; target: Element },
): void => {
  // Prevent text selection when double-clicking the label.
  if (!event.defaultPrevented && event.detail > 1) {
    event.preventDefault()
  }
}

/**
 * An accessible label that is automatically associated with the slider thumbs.
 * Renders a `<div>` element.
 *
 * Documentation: [Base UI Slider](https://base-ui.com/react/components/slider)
 */
export function SliderLabel(props: SliderLabelProps): JSX.Element {
  const { state, setLabelId, controlRef, rootLabelId } = useSliderRootContext()

  createEffect(
    () => rootLabelId(),
    (id) => {
      setLabelId(id)
    },
  )

  onSettled(() => () => {
    if (!isServer) {
      setLabelId(undefined)
    }
  })

  const handleClick = (): void => {
    const inputs = controlRef.current?.querySelectorAll('input[type="range"]')
    const singleInput = inputs?.length === 1 ? inputs[0] : null
    if (singleInput instanceof HTMLElement) {
      singleInput.focus()
    }
  }

  const rest = omit(props, 'onClick', 'onMouseDown', 'id' as never)

  return (
    <Render
      defaultTag="div"
      state={state}
      id={rootLabelId()}
      data-dragging={state.dragging}
      data-orientation={state.orientation}
      data-disabled={state.disabled}
      data-valid={state.valid === true}
      data-invalid={state.valid === false}
      data-touched={state.touched}
      data-dirty={state.dirty}
      data-focused={state.focused}
      {...rest}
      onMouseDown={composeHandlers(props.onMouseDown, handleMouseDown)}
      onClick={composeHandlers(props.onClick, handleClick)}
    />
  )
}

export namespace SliderLabel {
  export type State = SliderLabelState
  export type Props = SliderLabelProps
}
