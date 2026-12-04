import { dynamic } from '@solidjs/web'
import type { JSX } from '@solidjs/web'
import { createEffect, createSignal, omit, untrack } from 'solid-js'

import type {
  BaseUIComponentProps,
  ElementPropsOf,
  IntrinsicElementTag,
  RenderElementProps,
} from '../../internals/types'

import * as DrawerBackdropCssVars from '../backdrop/DrawerBackdropCssVars'
import * as DrawerPopupCssVars from '../popup/DrawerPopupCssVars'
import { useDrawerProviderContext } from '../provider/DrawerProviderContext'

export interface DrawerIndentState extends Record<string, unknown> {
  /**
   * Whether any drawer within the nearest `<Drawer.Provider>` is open.
   */
  active: boolean
}

export interface DrawerIndentProps extends BaseUIComponentProps<'div', DrawerIndentState> {}

/**
 * A wrapper element intended to contain your app's main UI.
 * Applies `data-active` when any drawer within the nearest `<Drawer.Provider>` is open.
 * Renders a `<div>` element.
 *
 * Documentation: [Base UI Drawer](https://base-ui.com/react/components/drawer)
 */
export function DrawerIndent(props: DrawerIndentProps): JSX.Element {
  const providerContext = useDrawerProviderContext()
  const [el, setEl] = createSignal<HTMLElement>()

  const active = () => providerContext?.active() ?? false

  createEffect(
    () => ({ node: el(), store: providerContext?.visualStateStore }),
    ({ node, store }) => {
      if (!node || !store) {
        return
      }

      const syncVisualState = () => {
        const { swipeProgress, frontmostHeight } = store.getSnapshot()
        if (swipeProgress <= 0) {
          node.style.setProperty(DrawerBackdropCssVars.swipeProgress, '0')
        } else {
          node.style.setProperty(DrawerBackdropCssVars.swipeProgress, `${swipeProgress}`)
        }

        if (frontmostHeight <= 0) {
          node.style.removeProperty(DrawerPopupCssVars.height)
        } else {
          node.style.setProperty(DrawerPopupCssVars.height, `${frontmostHeight}px`)
        }
      }

      syncVisualState()
      const unsubscribe = store.subscribe(syncVisualState)
      return () => {
        unsubscribe()
        node.style.setProperty(DrawerBackdropCssVars.swipeProgress, '0')
        node.style.removeProperty(DrawerPopupCssVars.height)
      }
    },
  )

  const state: DrawerIndentState = {
    get active() {
      return active()
    },
  }

  const rest = omit(props, 'render', 'class', 'style', 'ref')

  const Render = (p: RenderElementProps<'div'>): JSX.Element => {
    if (typeof props.render === 'function') {
      return untrack(() =>
        (props.render as (p: Record<string, unknown>, s: DrawerIndentState) => JSX.Element)(
          p as Record<string, unknown>,
          state,
        ),
      )
    }
    if (typeof props.render === 'string') {
      const Tag = dynamic(() => props.render as IntrinsicElementTag)
      return <Tag {...(p as Record<string, unknown>)} />
    }
    return <div {...(p as ElementPropsOf<'div'>)} />
  }

  const resolvedStyle = (): JSX.CSSProperties | string => {
    const userStyle = typeof props.style === 'function' ? props.style(state) : props.style
    if (typeof userStyle === 'string') {
      return `${DrawerBackdropCssVars.swipeProgress}: 0; ${userStyle}`
    }
    return {
      [DrawerBackdropCssVars.swipeProgress]: '0',
      ...userStyle,
    } as JSX.CSSProperties
  }

  return (
    <Render
      data-active={active() ? '' : undefined}
      data-inactive={!active() ? '' : undefined}
      {...rest}
      ref={[props.ref, (node) => setEl(node)]}
      class={typeof props.class === 'function' ? props.class(state) : props.class}
      style={resolvedStyle()}
    />
  )
}

export namespace DrawerIndent {
  export type State = DrawerIndentState
  export type Props = DrawerIndentProps
}
