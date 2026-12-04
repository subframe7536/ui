import { dynamic } from '@solidjs/web'
import type { JSX } from '@solidjs/web'
import { createEffect, createSignal, omit, untrack } from 'solid-js'

import type { TransitionStatus } from '../../internals/transition-status'
import type {
  BaseUIComponentProps,
  ElementPropsOf,
  IntrinsicElementTag,
  RenderElementProps,
} from '../../internals/types'

import { usePreviewCardRootContext } from '../root/PreviewCardRootContext'

export interface PreviewCardBackdropState extends Record<string, unknown> {
  /**
   * Whether the preview card is currently open.
   */
  open: boolean
  /**
   * The transition status of the component.
   */
  transitionStatus: TransitionStatus
}

export interface PreviewCardBackdropProps extends BaseUIComponentProps<
  'div',
  PreviewCardBackdropState
> {}

/**
 * A presentational overlay displayed beneath the popup.
 * Renders a `<div>` element.
 *
 * Documentation: [Base UI Preview Card](https://base-ui.com/react/components/preview-card)
 */
export function PreviewCardBackdrop(props: PreviewCardBackdropProps): JSX.Element {
  const ctx = usePreviewCardRootContext()
  const [el, setEl] = createSignal<HTMLElement | undefined>(undefined)

  createEffect(el, (node) => {
    if (!node) {
      return
    }
    return ctx.transition.registerElement(node)
  })

  const state = (): PreviewCardBackdropState => ({
    open: ctx.open(),
    transitionStatus: ctx.transitionStatus(),
  })

  const resolvedStyle = (): JSX.CSSProperties | string => {
    const baseStyle: JSX.CSSProperties = {
      'pointer-events': 'none',
      'user-select': 'none',
      '-webkit-user-select': 'none',
    }
    const userStyle = typeof props.style === 'function' ? props.style(state()) : props.style
    if (typeof userStyle === 'string') {
      return `pointer-events:none;user-select:none;-webkit-user-select:none;${userStyle}`
    }
    return {
      ...baseStyle,
      ...userStyle,
    }
  }

  const rest = omit(props, 'render', 'class', 'style', 'ref')

  const reactiveState: PreviewCardBackdropState = {
    get open() {
      return ctx.open()
    },
    get transitionStatus() {
      return ctx.transitionStatus()
    },
  }

  const Render = (p: RenderElementProps<'div'>): JSX.Element => {
    if (typeof props.render === 'function') {
      return untrack(() =>
        (props.render as (p: Record<string, unknown>, s: PreviewCardBackdropState) => JSX.Element)(
          p as Record<string, unknown>,
          reactiveState,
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
    <Render
      role="presentation"
      hidden={!ctx.mounted() ? true : undefined}
      {...ctx.transition.dataAttrs}
      {...rest}
      ref={[props.ref, (node) => setEl(node)]}
      class={typeof props.class === 'function' ? props.class(state()) : props.class}
      style={resolvedStyle()}
    />
  )
}

export namespace PreviewCardBackdrop {
  export type State = PreviewCardBackdropState
  export type Props = PreviewCardBackdropProps
}
