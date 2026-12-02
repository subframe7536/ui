import type { ReferenceElement } from '@floating-ui/dom'
import type { JSX } from '@solidjs/web'
import { createEffect, createMemo, createSignal, omit, untrack } from 'solid-js'

import { useFloatingPosition } from '../../internals/overlay/floating'
import { parseFloatingPlacement, resolveFloatingPlacement } from '../../internals/overlay/placement'
import type { TransitionStatus } from '../../internals/transition-status'
import type { Align, BaseUIComponentProps, Side } from '../../internals/types'

import { useSelectContext } from '../root/SelectRootContext'

export interface SelectPositionerState extends Record<string, unknown> {
  open: boolean
  side: Side
  align: Align
  transitionStatus: TransitionStatus
}

export interface SelectPositionerProps extends BaseUIComponentProps<'div', SelectPositionerState> {
  side?: Side | undefined
  align?: Align | undefined
  sideOffset?: number | undefined
  alignOffset?: number | undefined
  collisionPadding?: number | undefined
  anchor?: ReferenceElement | (() => ReferenceElement | undefined) | undefined
}

export function SelectPositioner(props: SelectPositionerProps): JSX.Element {
  const ctx = useSelectContext()
  const [el, setEl] = createSignal<HTMLElement>()

  createEffect(el, (node) => {
    ctx.setPositionerElement(node)
    return () => {
      ctx.setPositionerElement(undefined)
    }
  })

  const requestedSide = createMemo<Side>(() => props.side ?? 'bottom')
  const requestedAlign = createMemo<Align>(() => props.align ?? 'center')

  createEffect(
    () => ({ s: requestedSide(), a: requestedAlign() }),
    ({ s, a }) => {
      ctx.setSide(s)
      ctx.setAlign(a)
    },
  )

  useFloatingPosition({
    open: ctx.open,
    floatingElement: el,
    contentElement: ctx.popupElement,
    getReferenceElement: () => {
      if (typeof props.anchor === 'function') {
        return props.anchor()
      }
      return props.anchor ?? ctx.triggerElement()
    },
    placement: () => resolveFloatingPlacement(requestedSide(), requestedAlign()),
    gutter: () => props.sideOffset ?? 0,
    shift: () => props.alignOffset ?? 0,
    overflowPadding: () => props.collisionPadding ?? 5,
    flip: () => true,
    slide: () => true,
    sameWidth: () => false,
    onPlacementChange(actualPlacement) {
      const parsed = parseFloatingPlacement(actualPlacement)
      ctx.setSide(parsed.side)
      ctx.setAlign(parsed.align)
    },
    onPositionedChange() {},
  })

  const state = (): SelectPositionerState => ({
    open: ctx.open(),
    side: ctx.side(),
    align: ctx.align(),
    transitionStatus: ctx.transitionStatus(),
  })

  const resolvedStyle = (): JSX.CSSProperties | string => {
    const userStyle = typeof props.style === 'function' ? props.style(state()) : props.style
    if (typeof userStyle === 'string') {
      return `position:fixed;top:0;left:0;${userStyle}`
    }
    return {
      position: 'fixed',
      top: '0',
      left: '0',
      ...userStyle,
    }
  }

  const rest = omit(
    props,
    'render',
    'side',
    'align',
    'sideOffset',
    'alignOffset',
    'collisionPadding',
    'anchor',
    'class',
    'style',
    'ref',
  )

  const Render = (p: JSX.HTMLAttributes<HTMLDivElement>) =>
    props.render ? untrack(() => props.render!(p as Record<string, unknown>, state())) : <div {...p} />

  return (
    <Render
      role="presentation"
      {...ctx.transition.dataAttrs}
      data-side={ctx.side()}
      data-align={ctx.align()}
      {...rest}
      ref={[props.ref, (node) => setEl(node)]}
      class={typeof props.class === 'function' ? props.class(state()) : props.class}
      style={resolvedStyle()}
    />
  )
}

export namespace SelectPositioner {
  export type Props = SelectPositionerProps
  export type State = SelectPositionerState
}
