import { dynamic } from '@solidjs/web'
import type { JSX } from '@solidjs/web'
import { Show, omit, untrack } from 'solid-js'

import type {
  BaseUIComponentProps,
  ElementPropsOf,
  IntrinsicElementTag,
  RenderElementProps,
} from '../../internals/types'
import { EMPTY_STATE } from '../../internals/utils'

import { useSelectFilterPart } from '../filter-provider/SelectFilterProviderContext'

export interface SelectEmptyState extends Record<string, unknown> {}

export interface SelectEmptyProps extends BaseUIComponentProps<'div', SelectEmptyState> {}

/**
 * A message shown when the select has no matching items.
 * Requires the select to be wrapped in `Select.FilterProvider`.
 * Renders a `<div>` element.
 *
 * Documentation: [Base UI Select](https://base-ui.com/react/components/select)
 */
export function SelectEmpty(props: SelectEmptyProps): JSX.Element {
  const filterCtx = useSelectFilterPart('Empty')

  const rest = omit(props, 'render', 'class', 'style')

  const Render = (p: RenderElementProps<'div'>): JSX.Element => {
    if (typeof props.render === 'function') {
      return untrack(() =>
        (props.render as (p: Record<string, unknown>, s: SelectEmptyState) => JSX.Element)(
          p as Record<string, unknown>,
          EMPTY_STATE,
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
    <Show when={filterCtx.isEmpty()}>
      <Render
        role="status"
        aria-live="polite"
        aria-atomic="true"
        {...rest}
        class={typeof props.class === 'function' ? props.class(EMPTY_STATE) : props.class}
        style={typeof props.style === 'function' ? props.style(EMPTY_STATE) : props.style}
      />
    </Show>
  )
}

export namespace SelectEmpty {
  export type Props = SelectEmptyProps
  export type State = SelectEmptyState
}
