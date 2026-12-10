import type { JSX } from '@solidjs/web'
import { createEffect, omit, onSettled, untrack } from 'solid-js'

import { Render } from '../../internals/render'
import type { BaseUIComponentProps } from '../../internals/types'
import { createId } from '../../internals/utils'
import type { ProgressRootState } from '../root/ProgressRoot'
import { useProgressRootContext } from '../root/ProgressRootContext'

export interface ProgressLabelState extends ProgressRootState {}

export interface ProgressLabelProps extends BaseUIComponentProps<'span', ProgressLabelState> {}

/**
 * An accessible label for the progress bar.
 * Renders a `<span>` element.
 *
 * Documentation: [Base UI Progress](https://base-ui.com/react/components/progress)
 */
export function ProgressLabel(props: ProgressLabelProps): JSX.Element {
  const ctx = useProgressRootContext()
  const id = createId(() => props.id, 'progress-label')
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
      state={ctx.state}
      role="presentation"
      {...ctx.dataAttrs}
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

export namespace ProgressLabel {
  export type State = ProgressLabelState
  export type Props = ProgressLabelProps
}
