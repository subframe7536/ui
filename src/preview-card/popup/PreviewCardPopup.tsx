import { dynamic } from '@solidjs/web'
import type { JSX } from '@solidjs/web'
import { createEffect, createSignal, omit, untrack } from 'solid-js'

import type { TransitionStatus } from '../../internals/transition-status'
import type {
  Align,
  BaseUIComponentProps,
  ElementPropsOf,
  IntrinsicElementTag,
  RenderElementProps,
  Side,
} from '../../internals/types'

import { usePreviewCardPortalContext } from '../portal/PreviewCardPortalContext'
import { usePreviewCardPositionerContext } from '../positioner/PreviewCardPositionerContext'
import { usePreviewCardRootContext } from '../root/PreviewCardRootContext'
import type { PreviewCardInstantType } from '../root/PreviewCardRootContext'

export interface PreviewCardPopupState extends Record<string, unknown> {
  /**
   * Whether the preview card is currently open.
   */
  open: boolean
  /**
   * The side of the anchor the component is placed on.
   */
  side: Side
  /**
   * The alignment of the component relative to the anchor.
   */
  align: Align
  /**
   * Whether transitions should be skipped.
   */
  instant: PreviewCardInstantType
  /**
   * The transition status of the component.
   */
  transitionStatus: TransitionStatus
}

export interface PreviewCardPopupProps extends BaseUIComponentProps<'div', PreviewCardPopupState> {}

/**
 * A container for the preview card contents.
 * Renders a `<div>` element.
 *
 * Documentation: [Base UI Preview Card](https://base-ui.com/react/components/preview-card)
 */
export function PreviewCardPopup(props: PreviewCardPopupProps): JSX.Element {
  const ctx = usePreviewCardRootContext()
  const positioner = usePreviewCardPositionerContext()
  const keepMounted = usePreviewCardPortalContext()
  const [el, setEl] = createSignal<HTMLElement | undefined>(undefined)

  createEffect(el, (node) => {
    ctx.setPopupElement(node)
    if (!node) {
      return
    }
    const unregister = ctx.transition.registerElement(node)
    return () => {
      unregister()
      ctx.setPopupElement(undefined)
    }
  })

  const state = (): PreviewCardPopupState => ({
    open: ctx.open(),
    side: positioner.side(),
    align: positioner.align(),
    instant: ctx.instantType(),
    transitionStatus: ctx.transitionStatus(),
  })

  const rest = omit(props, 'render', 'class', 'style', 'ref')

  const reactiveState: PreviewCardPopupState = {
    get open() {
      return ctx.open()
    },
    get side() {
      return positioner.side()
    },
    get align() {
      return positioner.align()
    },
    get instant() {
      return ctx.instantType()
    },
    get transitionStatus() {
      return ctx.transitionStatus()
    },
  }

  const Render = (p: RenderElementProps<'div'>): JSX.Element => {
    if (typeof props.render === 'function') {
      return untrack(() =>
        (props.render as (p: Record<string, unknown>, s: PreviewCardPopupState) => JSX.Element)(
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
      tabindex={-1}
      hidden={keepMounted() && !ctx.mounted() ? true : undefined}
      {...ctx.transition.dataAttrs}
      data-side={positioner.side()}
      data-align={positioner.align()}
      data-instant={ctx.instantType()}
      {...rest}
      ref={[props.ref, (node) => setEl(node)]}
      class={typeof props.class === 'function' ? props.class(state()) : props.class}
      style={typeof props.style === 'function' ? props.style(state()) : props.style}
    />
  )
}

export namespace PreviewCardPopup {
  export type State = PreviewCardPopupState
  export type Props = PreviewCardPopupProps
}
