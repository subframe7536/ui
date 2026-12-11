import type { JSX } from '@solidjs/web'
import { createEffect, createSignal, omit, untrack } from 'solid-js'

import { composeHandlers } from '../../internals/events'
import { preventLabelTextSelection } from '../../internals/labelable-provider'
import { Render } from '../../internals/render'
import type { BaseUIComponentProps } from '../../internals/types'
import { createId, mergeGetterState } from '../../internals/utils'
import { useSelectContext } from '../root/SelectRootContext'

export interface SelectLabelState extends Record<string, unknown> {
  disabled: boolean
  valid: boolean | null
  touched: boolean
  dirty: boolean
  filled: boolean
  focused: boolean
}

export interface SelectLabelProps extends BaseUIComponentProps<'div', SelectLabelState> {}

/**
 * An accessible label for the select trigger.
 * Renders a `<div>` element.
 */
export function SelectLabel(props: SelectLabelProps): JSX.Element {
  const ctx = useSelectContext()
  const id = createId(() => props.id, 'select-label')
  const [el, setEl] = createSignal<HTMLElement>()

  createEffect(
    () => ({ node: el(), propId: id() }),
    ({ node }) => {
      const domId = node?.getAttribute('id') || undefined
      if (domId) {
        ctx.setLabelId(domId)
      }
      return () => {
        if (domId && untrack(ctx.labelId) === domId) {
          ctx.setLabelId(undefined)
        }
      }
    },
  )

  const state: SelectLabelState = mergeGetterState(ctx.fieldState, {
    get disabled() {
      return ctx.disabled()
    },
  })

  const rest = omit(props, 'id', 'ref', 'onClick', 'onMouseDown')

  return (
    <Render
      defaultTag="div"
      state={state}
      data-disabled={state.disabled}
      data-valid={state.valid === true}
      data-invalid={state.valid === false}
      data-touched={state.touched}
      data-dirty={state.dirty}
      data-filled={state.filled}
      data-focused={state.focused}
      {...rest}
      id={id()}
      ref={[props.ref, (node) => setEl(node)]}
      onMouseDown={composeHandlers(props.onMouseDown, preventLabelTextSelection)}
      onClick={composeHandlers(props.onClick, () => {
        ctx.triggerElement()?.focus()
      })}
    />
  )
}

export namespace SelectLabel {
  export type Props = SelectLabelProps
  export type State = SelectLabelState
}
