import type { JSX } from '@solidjs/web'
import { createEffect, createMemo, omit } from 'solid-js'

import { composeHandlers } from '../../internals/events'
import { useLabelableContext } from '../../internals/labelable-provider'
import { Render } from '../../internals/render'
import type { BaseUIComponentProps } from '../../internals/types'
import type { RatingRoot } from '../root/RatingRoot'
import { useRatingRootContext } from '../root/RatingRootContext'

export type RatingLabelState = RatingRoot.State

export interface RatingLabelProps extends BaseUIComponentProps<'div', RatingLabelState> {}

const handleMouseDown = (
  event: MouseEvent & { currentTarget: HTMLDivElement; target: Element },
): void => {
  // Prevent text selection when double-clicking the label.
  if (!event.defaultPrevented && event.detail > 1) {
    event.preventDefault()
  }
}

/**
 * An accessible label that is automatically associated with the rating control.
 * Renders a `<div>` element.
 */
export function RatingLabel(props: RatingLabelProps): JSX.Element {
  const { state, rootId, setLabelId, focusActiveItem } = useRatingRootContext()
  const labelable = useLabelableContext()

  const resolvedId = createMemo<string>(() =>
    typeof props.id === 'string' && props.id
      ? props.id
      : (labelable.defaultLabelId ?? `${rootId()}-label`),
  )

  createEffect(
    () => resolvedId(),
    (id) => {
      setLabelId(id)
      labelable.setLabelId(id)
      return () => {
        setLabelId(undefined)
        labelable.setLabelId(undefined)
      }
    },
  )

  const handleClick = (): void => {
    focusActiveItem()
  }

  const rest = omit(props, 'id', 'onClick', 'onMouseDown')

  return (
    <Render
      defaultTag="div"
      state={state}
      id={resolvedId()}
      data-orientation={state.orientation}
      data-disabled={state.disabled}
      data-readonly={state.readOnly}
      data-required={state.required}
      data-valid={state.valid === true}
      data-invalid={state.valid === false}
      data-touched={state.touched}
      data-dirty={state.dirty}
      data-filled={state.filled}
      data-focused={state.focused}
      {...rest}
      onMouseDown={composeHandlers(props.onMouseDown, handleMouseDown)}
      onClick={composeHandlers(props.onClick, handleClick)}
    />
  )
}

export namespace RatingLabel {
  export type State = RatingLabelState
  export type Props = RatingLabelProps
}
