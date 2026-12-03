import { dynamic } from '@solidjs/web'
import type { JSX } from '@solidjs/web'
import { createEffect, createSignal, omit, untrack } from 'solid-js'

import type {
  BaseUIComponentProps,
  ElementPropsOf,
  IntrinsicElementTag,
  RenderElementProps,
} from '../../internals/types'
import { createId } from '../../internals/utils'

import { useFieldsetRootContext } from '../root/FieldsetRootContext'

export interface FieldsetLegendState extends Record<string, unknown> {
  /**
   * Whether the parent fieldset is disabled.
   */
  disabled: boolean
}

export interface FieldsetLegendProps extends BaseUIComponentProps<'div', FieldsetLegendState> {}

/**
 * An accessible label that is automatically associated with the fieldset.
 * Renders a `<div>` element.
 *
 * Documentation: [Base UI Fieldset](https://base-ui.com/react/components/fieldset)
 */
export function FieldsetLegend(props: FieldsetLegendProps): JSX.Element {
  const { setLegendId, legendId, disabled } = useFieldsetRootContext(false)
  const id = createId(() => props.id, 'fieldset-legend')
  const [el, setEl] = createSignal<HTMLElement>()

  createEffect(
    () => ({ node: el(), id: id(), render: props.render }),
    ({ node }) => {
      const domId = node?.getAttribute('id') || undefined
      if (domId) {
        setLegendId(domId)
      }
      return () => {
        if (domId && untrack(legendId) === domId) {
          setLegendId(undefined)
        }
      }
    },
  )

  const state = (): FieldsetLegendState => ({
    disabled: disabled(),
  })

  const rest = omit(props, 'render', 'class', 'style', 'id', 'ref')

  const Render = (p: RenderElementProps<'div'>): JSX.Element => {
    if (typeof props.render === 'function') {
      return untrack(() =>
        (props.render as (p: Record<string, unknown>, s: FieldsetLegendState) => JSX.Element)(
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
      data-disabled={disabled() ? '' : undefined}
      {...rest}
      id={id()}
      ref={[props.ref, (node) => setEl(node)]}
      class={typeof props.class === 'function' ? props.class(state()) : props.class}
      style={typeof props.style === 'function' ? props.style(state()) : props.style}
    />
  )
}

export namespace FieldsetLegend {
  export type State = FieldsetLegendState
  export type Props = FieldsetLegendProps
}
