import type { JSX } from '@solidjs/web'
import { createMemo, createSignal, omit } from 'solid-js'

import { Render } from '../../internals/render'
import type { BaseUIComponentProps } from '../../internals/types'
import { EMPTY_STATE } from '../../internals/utils'
import { useOptionalSelectFilterContext } from '../filter-provider/SelectFilterProviderContext'
import { SelectGroupProvider } from '../root/SelectRootContext'

export interface SelectGroupState extends Record<string, unknown> {}

export interface SelectGroupProps extends BaseUIComponentProps<'div', SelectGroupState> {}

/**
 * Groups related select items with the corresponding label.
 * Renders a `<div>` element.
 */
export function SelectGroup(props: SelectGroupProps): JSX.Element {
  const filterCtx = useOptionalSelectFilterContext() ?? null
  const [labelId, setLabelId] = createSignal<string | undefined>(undefined)
  const [visibleItemCount, setVisibleItemCount] = createSignal(0)

  function registerVisibleItem(): () => void {
    setVisibleItemCount((count) => count + 1)
    return () => {
      setVisibleItemCount((count) => Math.max(0, count - 1))
    }
  }

  const hiddenByFilter = createMemo(
    () =>
      filterCtx !== null && filterCtx.effectiveQuery().trim() !== '' && visibleItemCount() === 0,
  )

  const rest = omit(props, 'render', 'class', 'style', 'hidden')

  return (
    <SelectGroupProvider value={{ labelId, setLabelId, registerVisibleItem }}>
      <Render
        defaultTag="div"
        render={props.render}
        role="group"
        aria-labelledby={props['aria-labelledby'] ?? labelId()}
        hidden={hiddenByFilter() || props.hidden || undefined}
        {...rest}
        class={typeof props.class === 'function' ? props.class(EMPTY_STATE) : props.class}
        style={typeof props.style === 'function' ? props.style(EMPTY_STATE) : props.style}
      />
    </SelectGroupProvider>
  )
}

export namespace SelectGroup {
  export type Props = SelectGroupProps
  export type State = SelectGroupState
}
