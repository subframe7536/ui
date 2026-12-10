import type { JSX } from '@solidjs/web'
import { createEffect, omit, onSettled, untrack } from 'solid-js'

import { Render } from '../../internals/render'
import type { BaseUIComponentProps } from '../../internals/types'
import { createId } from '../../internals/utils'
import type { MeterRootState } from '../root/MeterRoot'
import { useMeterRootContext } from '../root/MeterRootContext'

export interface MeterLabelState extends MeterRootState {}

export interface MeterLabelProps extends BaseUIComponentProps<'span', MeterLabelState> {}

/**
 * An accessible label for the meter.
 * Renders a `<span>` element.
 *
 * Documentation: [Base UI Meter](https://base-ui.com/react/components/meter)
 */
export function MeterLabel(props: MeterLabelProps): JSX.Element {
  const ctx = useMeterRootContext()
  const id = createId(() => props.id, 'meter-label')
  let el: HTMLElement | undefined
  let registeredId: string | undefined

  const syncLabelId = () => {
    const domId = el?.getAttribute('id') || undefined
    if (registeredId && registeredId !== domId && untrack(ctx.labelId) === registeredId) {
      ctx.setLabelId(undefined)
    }
    registeredId = domId
    if (domId) {
      ctx.setLabelId(domId)
    }
  }

  onSettled(() => {
    syncLabelId()
    return () => {
      if (registeredId && untrack(ctx.labelId) === registeredId) {
        ctx.setLabelId(undefined)
      }
      registeredId = undefined
    }
  })

  createEffect(
    () => [id(), props.render] as const,
    () => {
      syncLabelId()
    },
    { defer: true },
  )

  const rest = omit(props, 'id', 'ref')

  return (
    <Render
      defaultTag="span"
      role="presentation"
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

export namespace MeterLabel {
  export type State = MeterLabelState
  export type Props = MeterLabelProps
}
