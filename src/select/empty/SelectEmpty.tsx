import type { JSX } from '@solidjs/web'
import { Show } from 'solid-js'

import { Render } from '../../internals/render'
import type { BaseUIComponentProps } from '../../internals/types'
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

  return (
    <Show when={filterCtx.isEmpty()}>
      <Render defaultTag="div" role="status" aria-live="polite" aria-atomic="true" {...props} />
    </Show>
  )
}

export namespace SelectEmpty {
  export type Props = SelectEmptyProps
  export type State = SelectEmptyState
}
