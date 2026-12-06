import type { JSX } from '@solidjs/web'
import { createEffect, createSignal, omit, untrack } from 'solid-js'

import { composeHandlers } from '../../internals/events'
import { Render } from '../../internals/render'
import type { BaseUIComponentProps } from '../../internals/types'
import { createGetterState, createId } from '../../internals/utils'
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

  const state = (): SelectLabelState => ({
    ...ctx.fieldState(),
    disabled: ctx.disabled(),
  })

  const rest = omit(props, 'render', 'class', 'style', 'id', 'ref', 'onClick')

  return (
    <Render
      defaultTag="div"
      render={props.render}
      state={createGetterState(state, [
        'disabled',
        'touched',
        'dirty',
        'valid',
        'filled',
        'focused',
      ])}
      data-disabled={ctx.disabled() ? '' : undefined}
      {...rest}
      id={id()}
      ref={[props.ref, (node) => setEl(node)]}
      class={typeof props.class === 'function' ? props.class(state()) : props.class}
      style={typeof props.style === 'function' ? props.style(state()) : props.style}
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
