import { dynamic } from '@solidjs/web'
import type { JSX } from '@solidjs/web'
import { omit, untrack } from 'solid-js'

import type {
  BaseUIComponentProps,
  ElementPropsOf,
  IntrinsicElementTag,
  RenderElementProps,
} from '../../internals/types'
import type { ToolbarRootState } from '../root/ToolbarRoot'
import { useToolbarRootContext } from '../root/ToolbarRootContext'

import { ToolbarGroupContextProvider } from './ToolbarGroupContext'
import type { ToolbarGroupContextValue } from './ToolbarGroupContext'

export interface ToolbarGroupState extends ToolbarRootState {}

export interface ToolbarGroupProps extends BaseUIComponentProps<'div', ToolbarGroupState> {
  /**
   * When `true` all toolbar items in the group are disabled.
   * @default false
   */
  disabled?: boolean | undefined
}

/**
 * Groups several toolbar items or toggles.
 * Renders a `<div>` element.
 *
 * Documentation: [Base UI Toolbar](https://base-ui.com/react/components/toolbar)
 */
export function ToolbarGroup(props: ToolbarGroupProps): JSX.Element {
  const rootContext = useToolbarRootContext()

  const disabled = (): boolean => Boolean(rootContext.disabled() || props.disabled)
  const orientation = () => rootContext.orientation()

  const contextValue: ToolbarGroupContextValue = {
    disabled,
  }

  const state = (): ToolbarGroupState => ({
    get disabled() {
      return disabled()
    },
    get orientation() {
      return orientation()
    },
  })

  const rest = omit(props, 'disabled', 'render', 'class', 'style')

  const Render = (p: RenderElementProps<'div'>): JSX.Element => {
    if (typeof props.render === 'function') {
      return untrack(() =>
        (props.render as (p: Record<string, unknown>, s: ToolbarGroupState) => JSX.Element)(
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
    <ToolbarGroupContextProvider value={contextValue}>
      <Render
        role="group"
        data-disabled={disabled() ? '' : undefined}
        data-orientation={orientation()}
        {...rest}
        class={typeof props.class === 'function' ? props.class(state()) : props.class}
        style={typeof props.style === 'function' ? props.style(state()) : props.style}
      />
    </ToolbarGroupContextProvider>
  )
}

export namespace ToolbarGroup {
  export type State = ToolbarGroupState
  export type Props = ToolbarGroupProps
}
