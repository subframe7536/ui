import type { JSX } from '@solidjs/web'
import { omit } from 'solid-js'

import { Render } from '../../internals/render'
import type { BaseUIComponentProps } from '../../internals/types'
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

  return (
    <ToolbarGroupContextProvider value={contextValue}>
      <Render
        defaultTag="div"
        render={props.render}
        state={state}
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
