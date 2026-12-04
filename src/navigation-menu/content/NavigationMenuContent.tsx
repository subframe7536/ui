import { Portal, dynamic } from '@solidjs/web'
import type { JSX } from '@solidjs/web'
import { Show, createEffect, createSignal, omit, untrack } from 'solid-js'

import { createCompositeNavigation } from '../../internals/composite'
import { useDirection } from '../../internals/direction-context'
import { composeHandlers } from '../../internals/events'
import { containsComposed, isElement, isNode } from '../../internals/overlay/dom'
import { createTransitionStatus } from '../../internals/transition-status'
import type { TransitionStatus } from '../../internals/transition-status'
import type {
  BaseUIComponentProps,
  ElementPropsOf,
  IntrinsicElementTag,
  RenderElementProps,
} from '../../internals/types'
import { useNavigationMenuItemContext } from '../item/NavigationMenuItemContext'
import { useNavigationMenuRootContext } from '../root/NavigationMenuRootContext'
import type { NavigationMenuActivationDirection } from '../root/NavigationMenuRootContext'
import { NavigationMenuCompositeProvider } from '../utils/compositeContext'
import { FOCUS_GUARD_ATTR } from '../utils/focusGuards'

export interface NavigationMenuContentState extends Record<string, unknown> {
  /**
   * If `true`, the component is open.
   */
  open: boolean
  /**
   * The transition status of the component.
   */
  transitionStatus: TransitionStatus
  /**
   * The direction of the activation.
   */
  activationDirection: NavigationMenuActivationDirection
}

export interface NavigationMenuContentProps extends BaseUIComponentProps<
  'div',
  NavigationMenuContentState
> {
  /**
   * Whether to keep the content mounted in the DOM while the popup is closed.
   * Ensures the content is present during server-side rendering for web crawlers.
   * @default false
   */
  keepMounted?: boolean | undefined
}

/**
 * A container for the content of the navigation menu item that is moved into the popup
 * when the item is active.
 * Renders a `<div>` element.
 *
 * Documentation: [Base UI Navigation Menu](https://base-ui.com/react/components/navigation-menu)
 */
export function NavigationMenuContent(props: NavigationMenuContentProps): JSX.Element {
  const root = useNavigationMenuRootContext()
  const item = useNavigationMenuItemContext()
  const direction = useDirection()

  const keepMounted = () => Boolean(props.keepMounted)
  const open = () => root.mounted() && root.value() === item.value()

  const [el, setEl] = createSignal<HTMLDivElement>()
  const [hasMountedInPortal, setHasMountedInPortal] = createSignal(false)
  const [focusInside, setFocusInside] = createSignal(false)

  const contentTransition = createTransitionStatus({ open })

  const mounted = () => contentTransition.mounted() && root.mounted()

  createEffect(el, (node) => {
    if (!node) {
      return
    }
    return contentTransition.registerElement(node)
  })

  createEffect(
    () => ({ isOpen: open(), node: el() }),
    ({ isOpen, node }) => {
      if (isOpen && node) {
        root.setCurrentContentElement(node)
      }
    },
  )

  const portalContainer = () => root.viewportTargetElement() ?? root.viewportElement()

  createEffect(
    () => ({ km: keepMounted(), container: portalContainer() }),
    ({ km, container }) => {
      if (km && container && !untrack(hasMountedInPortal)) {
        setHasMountedInPortal(true)
      }
    },
  )

  const composite = createCompositeNavigation({
    orientation: () => 'both',
    direction,
    loop: () => false,
    manageFocus: () => true,
  })

  const state = (): NavigationMenuContentState => ({
    open: open(),
    transitionStatus: contentTransition.transitionStatus(),
    activationDirection: root.activationDirection(),
  })

  const handleFocus = (event: FocusEvent): void => {
    const target = event.target
    if (isElement(target) && target.hasAttribute(FOCUS_GUARD_ATTR)) {
      return
    }
    setFocusInside(true)
  }

  const handleBlur = (event: FocusEvent): void => {
    const currentTarget = event.currentTarget as HTMLElement
    const relatedTarget = event.relatedTarget
    if (!isNode(relatedTarget) || !containsComposed(currentTarget, relatedTarget)) {
      setFocusInside(false)
    }
  }

  const handleKeyDown = (event: KeyboardEvent): void => {
    if (event.defaultPrevented) {
      return
    }
    composite.handleKeyDown(event)
  }

  const resolvedStyle = (): JSX.CSSProperties | string | undefined => {
    const isExiting = !open() && mounted()
    const userStyle = typeof props.style === 'function' ? props.style(state()) : props.style
    if (!isExiting) {
      return userStyle
    }
    if (typeof userStyle === 'string') {
      return `position:absolute;top:0;left:0;${userStyle}`
    }
    return {
      position: 'absolute',
      top: '0',
      left: '0',
      ...userStyle,
    }
  }

  const rest = omit(
    props,
    'keepMounted',
    'render',
    'class',
    'style',
    'ref',
    'onFocus',
    'onBlur',
    'onKeyDown',
  )

  const Render = (p: RenderElementProps<'div'>): JSX.Element => {
    if (typeof props.render === 'function') {
      return untrack(() =>
        (
          props.render as (p: Record<string, unknown>, s: NavigationMenuContentState) => JSX.Element
        )(p as Record<string, unknown>, state()),
      )
    }
    if (typeof props.render === 'string') {
      const Tag = dynamic(() => props.render as IntrinsicElementTag)
      return <Tag {...(p as Record<string, unknown>)} />
    }
    return <div {...(p as ElementPropsOf<'div'>)} />
  }

  const renderContent = (isHidden: boolean): JSX.Element => (
    <NavigationMenuCompositeProvider value={composite}>
      <Render
        hidden={isHidden ? true : undefined}
        inert={!open() && mounted() && !focusInside() ? true : undefined}
        data-open={open() ? '' : undefined}
        data-closed={open() ? undefined : ''}
        data-starting-style={contentTransition.transitionStatus() === 'starting' ? '' : undefined}
        data-ending-style={contentTransition.transitionStatus() === 'ending' ? '' : undefined}
        data-activation-direction={root.activationDirection() ?? undefined}
        {...rest}
        ref={[props.ref, (node) => setEl(node as HTMLDivElement)]}
        class={typeof props.class === 'function' ? props.class(state()) : props.class}
        style={resolvedStyle()}
        onFocus={composeHandlers(props.onFocus, handleFocus) as ElementPropsOf<'div'>['onFocus']}
        onBlur={composeHandlers(props.onBlur, handleBlur) as ElementPropsOf<'div'>['onBlur']}
        onKeyDown={
          composeHandlers(props.onKeyDown, handleKeyDown) as ElementPropsOf<'div'>['onKeyDown']
        }
      />
    </NavigationMenuCompositeProvider>
  )

  const shouldRenderInline = () => keepMounted() && !portalContainer() && !hasMountedInPortal()

  const shouldRenderInPortal = () => Boolean(portalContainer()) && (mounted() || keepMounted())

  return (
    <>
      <Show when={shouldRenderInline()}>{renderContent(true)}</Show>
      <Show when={shouldRenderInPortal()}>
        <Portal mount={portalContainer()}>{renderContent(keepMounted() && !mounted())}</Portal>
      </Show>
    </>
  )
}

export namespace NavigationMenuContent {
  export type State = NavigationMenuContentState
  export type Props = NavigationMenuContentProps
}
