import type { JSX } from '@solidjs/web'
import { Show, createEffect, createSignal, omit } from 'solid-js'

import { useDialogContext } from '../../dialog/root/DialogRootContext'
import { Render } from '../../internals/render'
import type { TransitionStatus } from '../../internals/transition-status'
import type { BaseUIComponentProps } from '../../internals/types'
import * as DrawerPopupCssVars from '../popup/DrawerPopupCssVars'
import { useDrawerRootContext } from '../root/DrawerRootContext'

import * as DrawerBackdropCssVars from './DrawerBackdropCssVars'

export interface DrawerBackdropState extends Record<string, unknown> {
  /**
   * Whether the drawer is currently open.
   */
  open: boolean
  /**
   * The transition status of the component.
   */
  transitionStatus: TransitionStatus
}

export interface DrawerBackdropProps extends BaseUIComponentProps<'div', DrawerBackdropState> {
  /**
   * Whether the backdrop is forced to render even when nested.
   * @default false
   */
  forceRender?: boolean | undefined
}

/**
 * An overlay displayed beneath the popup.
 * Renders a `<div>` element.
 *
 * Documentation: [Base UI Drawer](https://base-ui.com/react/components/drawer)
 */
export function DrawerBackdrop(props: DrawerBackdropProps): JSX.Element {
  const ctx = useDialogContext()
  const drawerCtx = useDrawerRootContext()
  const [el, setEl] = createSignal<HTMLElement>()

  const shouldRender = () => Boolean(props.forceRender) || !ctx.nested()

  createEffect(el, (node) => {
    drawerCtx.setBackdropElement(node)
    if (!node) {
      return
    }
    const releaseTransition = ctx.transition.registerElement(node)
    return () => {
      releaseTransition()
      drawerCtx.setBackdropElement(undefined)
    }
  })

  const state: DrawerBackdropState = {
    get open() {
      return ctx.open()
    },
    get transitionStatus() {
      return ctx.transitionStatus()
    },
  }

  const rest = omit(props, 'render', 'forceRender', 'class', 'style', 'ref')

  const resolvedStyle = (): JSX.CSSProperties | string => {
    const base: JSX.CSSProperties = {
      'pointer-events': !ctx.open() ? 'none' : undefined,
      'user-select': 'none',
      '-webkit-user-select': 'none',
      [DrawerBackdropCssVars.swipeProgress]: '0',
      [DrawerPopupCssVars.swipeStrength]: '1',
    } as JSX.CSSProperties

    const userStyle = typeof props.style === 'function' ? props.style(state) : props.style
    if (typeof userStyle === 'string') {
      const pe = !ctx.open() ? 'pointer-events: none; ' : ''
      return `${pe}user-select: none; -webkit-user-select: none; ${DrawerBackdropCssVars.swipeProgress}: 0; ${DrawerPopupCssVars.swipeStrength}: 1; ${userStyle}`
    }
    return {
      ...base,
      ...userStyle,
    }
  }

  return (
    <Show when={shouldRender()}>
      <Render
        defaultTag="div"
        render={props.render}
        state={state}
        role="presentation"
        hidden={!ctx.mounted() ? true : undefined}
        {...ctx.transition.dataAttrs}
        {...rest}
        ref={[props.ref, (node) => setEl(node)]}
        class={typeof props.class === 'function' ? props.class(state) : props.class}
        style={resolvedStyle()}
      />
    </Show>
  )
}

export namespace DrawerBackdrop {
  export type Props = DrawerBackdropProps
  export type State = DrawerBackdropState
}
