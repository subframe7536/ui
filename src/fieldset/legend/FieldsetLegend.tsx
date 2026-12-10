import type { JSX } from '@solidjs/web'
import { createEffect, omit, onSettled, untrack } from 'solid-js'

import { Render } from '../../internals/render'
import type { BaseUIComponentProps } from '../../internals/types'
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
  let el: HTMLElement | undefined
  let registeredId: string | undefined

  const syncLegendId = () => {
    const domId = el?.getAttribute('id') || undefined
    if (registeredId && registeredId !== domId && untrack(legendId) === registeredId) {
      setLegendId(undefined)
    }
    registeredId = domId
    if (domId) {
      setLegendId(domId)
    }
  }

  onSettled(() => {
    syncLegendId()
    return () => {
      if (registeredId && untrack(legendId) === registeredId) {
        setLegendId(undefined)
      }
      registeredId = undefined
    }
  })

  createEffect(
    () => [id(), props.render] as const,
    () => {
      syncLegendId()
    },
    { defer: true },
  )

  const state: FieldsetLegendState = {
    get disabled() {
      return disabled()
    },
  }

  const rest = omit(props, 'id', 'ref')

  return (
    <Render
      defaultTag="div"
      state={state}
      data-disabled={disabled()}
      {...rest}
      id={id()}
      ref={[
        props.ref,
        (node) => {
          el = node
        },
      ]}
    />
  )
}

export namespace FieldsetLegend {
  export type State = FieldsetLegendState
  export type Props = FieldsetLegendProps
}
