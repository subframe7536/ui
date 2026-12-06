import type { JSX } from '@solidjs/web'
import { omit } from 'solid-js'

import { Render } from '../../internals/render'
import type { BaseUIComponentProps } from '../../internals/types'
import { useDrawerProviderContext } from '../provider/DrawerProviderContext'

export interface DrawerIndentBackgroundState extends Record<string, unknown> {
  /**
   * Whether any drawer within the nearest `<Drawer.Provider>` is open.
   */
  active: boolean
}

export interface DrawerIndentBackgroundProps extends BaseUIComponentProps<
  'div',
  DrawerIndentBackgroundState
> {}

/**
 * An element placed before `<Drawer.Indent>` to render a background layer that can be styled based on whether any drawer is open.
 * Renders a `<div>` element.
 *
 * Documentation: [Base UI Drawer](https://base-ui.com/react/components/drawer)
 */
export function DrawerIndentBackground(props: DrawerIndentBackgroundProps): JSX.Element {
  const providerContext = useDrawerProviderContext()
  const active = () => providerContext?.active() ?? false

  const state: DrawerIndentBackgroundState = {
    get active() {
      return active()
    },
  }

  const rest = omit(props, 'render', 'class', 'style')

  return (
    <Render
      defaultTag="div"
      render={props.render}
      state={state}
      data-active={active() ? '' : undefined}
      data-inactive={!active() ? '' : undefined}
      {...rest}
      class={typeof props.class === 'function' ? props.class(state) : props.class}
      style={typeof props.style === 'function' ? props.style(state) : props.style}
    />
  )
}

export namespace DrawerIndentBackground {
  export type State = DrawerIndentBackgroundState
  export type Props = DrawerIndentBackgroundProps
}
