import { dynamic, isServer } from '@solidjs/web'
import type { JSX } from '@solidjs/web'
import { createEffect, omit, onCleanup, untrack } from 'solid-js'

import { composeHandlers } from '../../internals/events'
import type {
  BaseUIComponentProps,
  ElementPropsOf,
  IntrinsicElementTag,
  RenderElementProps,
} from '../../internals/types'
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

  onCleanup(() => {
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

  const rest = omit(props, 'render', 'class', 'style', 'onClick', 'onMouseDown', 'id' as never)

  const Render = (p: RenderElementProps<'div'>): JSX.Element => {
    if (typeof props.render === 'function') {
      return untrack(() =>
        (props.render as (p: Record<string, unknown>, s: SliderLabelState) => JSX.Element)(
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
      id={rootLabelId()}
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
      style={typeof props.style === 'function' ? props.style(state()) : props.style}
      onMouseDown={composeHandlers(props.onMouseDown, handleMouseDown)}
      onClick={composeHandlers(props.onClick, handleClick)}
    />
  )
}

export namespace SliderLabel {
  export type State = SliderLabelState
  export type Props = SliderLabelProps
}
