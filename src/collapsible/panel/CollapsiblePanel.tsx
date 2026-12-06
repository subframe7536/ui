import { dynamic } from '@solidjs/web'
import type { JSX } from '@solidjs/web'
import { Show, createEffect, createSignal, omit, untrack } from 'solid-js'
import type { Accessor } from 'solid-js'

import { createChangeEventDetails } from '../../internals/event-details'
import { REASONS } from '../../internals/reasons'
import type { TransitionStatus } from '../../internals/transition-status'
import type {
  BaseUIComponentProps,
  ElementPropsOf,
  IntrinsicElementTag,
  RenderElementProps,
  StyleProp,
} from '../../internals/types'
import type { CollapsibleRootState } from '../root/CollapsibleRoot'
import { useCollapsibleRootContext } from '../root/CollapsibleRootContext'
import type { CollapsibleRootContextValue } from '../root/CollapsibleRootContext'

import * as CollapsiblePanelCssVars from './CollapsiblePanelCssVars'

export interface CollapsiblePanelDimensions {
  height: number | undefined
  width: number | undefined
}

export interface CreateCollapsiblePanelOptions {
  context: CollapsibleRootContextValue
  id: Accessor<string | undefined>
  hiddenUntilFound: Accessor<boolean>
  keepMounted: Accessor<boolean>
}

export interface CollapsiblePanelController {
  panelId: Accessor<string>
  shouldRender: Accessor<boolean>
  isHidden: Accessor<boolean>
  persistStartingStyle: Accessor<boolean>
  dimensions: Accessor<CollapsiblePanelDimensions>
  setPanelEl: (el: HTMLElement | null) => void
}

function hasNonZeroDuration(duration: string | undefined): boolean {
  if (!duration) {
    return false
  }
  return duration.split(',').some((value) => {
    const parsed = Number.parseFloat(value.trim())
    return Number.isFinite(parsed) && parsed > 0
  })
}

function isCssKeyframeAnimation(element: HTMLElement): boolean {
  const win = element.ownerDocument.defaultView
  if (!win || typeof win.getComputedStyle !== 'function') {
    return false
  }
  const styles = win.getComputedStyle(element)
  if (hasNonZeroDuration(styles.transitionDuration)) {
    return false
  }
  const hasAnimationName = styles.animationName
    .split(',')
    .map((name) => name.trim())
    .some((name) => name !== '' && name !== 'none')
  return hasAnimationName && hasNonZeroDuration(styles.animationDuration)
}

function getDimensions(element: HTMLElement): CollapsiblePanelDimensions {
  return {
    height: element.scrollHeight,
    width: element.scrollWidth,
  }
}

/**
 * Temporarily resets inline alignment styles that can distort scroll-based
 * size measurements (e.g. `justify-content: flex-end` when height is 0),
 * then restores them on the next animation frame.
 */
function resetLayoutStyles(element: HTMLElement): () => void {
  const originalLayoutStyles = {
    'justify-content': element.style.justifyContent,
    'align-items': element.style.alignItems,
    'align-content': element.style.alignContent,
    'justify-items': element.style.justifyItems,
  }

  for (const key of Object.keys(originalLayoutStyles)) {
    element.style.setProperty(key, 'initial', 'important')
  }

  const restoreLayoutStyles = (): void => {
    for (const [key, value] of Object.entries(originalLayoutStyles)) {
      element.style.setProperty(key, value)
    }
  }

  if (typeof requestAnimationFrame !== 'function') {
    restoreLayoutStyles()
    return () => {}
  }

  const frame = requestAnimationFrame(restoreLayoutStyles)

  return () => {
    cancelAnimationFrame(frame)
    restoreLayoutStyles()
  }
}

/**
 * Shared panel behavior for `Collapsible.Panel` and `Accordion.Panel`:
 * panel ID registration, exit-animation element registration, scroll dimensions measurement,
 * `hidden="until-found"` DOM sync, and `beforematch` reveal handling.
 * @internal
 */
export function createCollapsiblePanel(
  options: CreateCollapsiblePanelOptions,
): CollapsiblePanelController {
  const { context, id: idProp, hiddenUntilFound, keepMounted } = options

  const [panelEl, setPanelEl] = createSignal<HTMLElement | null>(null)
  const [isKeyframeAnim, setIsKeyframeAnim] = createSignal(false)
  const [dimensions, setDimensions] = createSignal<CollapsiblePanelDimensions>(
    {
      height: undefined,
      width: undefined,
    },
    {
      equals: (prev, next) => prev.height === next.height && prev.width === next.width,
    },
  )

  const registeredId = (): string | undefined => idProp() || undefined
  const panelId = (): string => registeredId() ?? context.defaultPanelId()

  createEffect(registeredId, (regId) => {
    context.setPanelId((currentId) => regId ?? (currentId === null ? undefined : currentId))
    return () => {
      context.setPanelId((currentId) => (currentId === regId ? null : currentId))
    }
  })

  const shouldRender = (): boolean =>
    Boolean(keepMounted() || hiddenUntilFound() || context.mounted() || context.open())
  const activePanelEl = (): HTMLElement | null => (shouldRender() ? panelEl() : null)

  createEffect(activePanelEl, (el) => {
    if (!el) {
      return
    }
    return context.registerPanelElement(el)
  })

  const isHidden = (): boolean => !context.open() && !context.mounted()
  const persistStartingStyle = (): boolean =>
    Boolean(hiddenUntilFound() && isHidden() && !isKeyframeAnim())

  createEffect(
    () => ({
      el: activePanelEl(),
      open: context.open(),
      mounted: context.mounted(),
      status: context.transitionStatus(),
    }),
    ({ el, open, mounted, status }) => {
      if (!el) {
        return
      }
      setIsKeyframeAnim(isCssKeyframeAnimation(el))
      if (open && status === 'starting') {
        const restoreLayoutStyles = resetLayoutStyles(el)
        setDimensions(getDimensions(el))
        return restoreLayoutStyles
      }
      if (open || mounted || status !== 'idle') {
        setDimensions(getDimensions(el))
      }
    },
  )

  createEffect(
    () => ({
      el: panelEl(),
      hidden: isHidden(),
      untilFound: hiddenUntilFound(),
    }),
    ({ el, hidden, untilFound }) => {
      if (!el) {
        return
      }
      if (hidden) {
        if (untilFound) {
          el.setAttribute('hidden', 'until-found')
        } else {
          el.setAttribute('hidden', '')
        }
      } else {
        el.removeAttribute('hidden')
      }
    },
  )

  createEffect(panelEl, (el) => {
    if (!el) {
      return
    }

    let revertTimeoutId: ReturnType<typeof setTimeout> | undefined

    const handleBeforeMatch = (event: Event): void => {
      if (untrack(context.disabled)) {
        if (untrack(hiddenUntilFound)) {
          el.setAttribute('hidden', 'until-found')
        }
        return
      }
      const hadStartingStyle = el.hasAttribute('data-starting-style')
      const eventDetails = createChangeEventDetails(REASONS.none, event)
      context.setOpen(true, eventDetails)

      if (!eventDetails.isCanceled && hadStartingStyle) {
        el.removeAttribute('data-starting-style')
      }

      if (eventDetails.isCanceled || !untrack(context.open)) {
        if (revertTimeoutId !== undefined) {
          clearTimeout(revertTimeoutId)
        }
        revertTimeoutId = setTimeout(() => {
          revertTimeoutId = undefined
          if (!untrack(context.open) && untrack(hiddenUntilFound)) {
            if (hadStartingStyle) {
              el.setAttribute('data-starting-style', '')
            }
            el.setAttribute('hidden', 'until-found')
          }
        }, 0)
      }
    }

    el.addEventListener('beforematch', handleBeforeMatch)
    return () => {
      if (revertTimeoutId !== undefined) {
        clearTimeout(revertTimeoutId)
      }
      el.removeEventListener('beforematch', handleBeforeMatch)
    }
  })

  return {
    panelId,
    shouldRender,
    isHidden,
    persistStartingStyle,
    dimensions,
    setPanelEl,
  }
}

/**
 * Merges panel CSS variable styles with a user-supplied `style` prop (object, string, or function).
 * @internal
 */
export function mergePanelStyle<State>(
  heightVar: string,
  widthVar: string,
  dims: CollapsiblePanelDimensions,
  userStyleProp: StyleProp<State>,
  state: State,
): JSX.CSSProperties | string {
  const heightValue = dims.height === undefined ? 'auto' : `${dims.height}px`
  const widthValue = dims.width === undefined ? 'auto' : `${dims.width}px`
  const baseStyle: JSX.CSSProperties = {
    [heightVar]: heightValue,
    [widthVar]: widthValue,
  }

  const userStyle = typeof userStyleProp === 'function' ? userStyleProp(state) : userStyleProp
  if (typeof userStyle === 'string') {
    return `${heightVar}: ${heightValue}; ${widthVar}: ${widthValue}; ${userStyle}`
  }
  return userStyle ? { ...baseStyle, ...userStyle } : baseStyle
}

export interface CollapsiblePanelState extends CollapsibleRootState {
  /**
   * The transition status of the component.
   */
  transitionStatus: TransitionStatus
}

export interface CollapsiblePanelProps extends BaseUIComponentProps<'div', CollapsiblePanelState> {
  /**
   * Allows the browser's built-in page search to find and expand the panel contents.
   *
   * Overrides the `keepMounted` prop and uses `hidden="until-found"`
   * to hide the element without removing it from the DOM.
   *
   * @default false
   */
  hiddenUntilFound?: boolean | undefined
  /**
   * Whether to keep the element in the DOM while the panel is hidden.
   * This prop is ignored when `hiddenUntilFound` is used.
   * @default false
   */
  keepMounted?: boolean | undefined
}

/**
 * A panel with the collapsible contents.
 * Renders a `<div>` element.
 *
 * Documentation: [Base UI Collapsible](https://base-ui.com/react/components/collapsible)
 */
export function CollapsiblePanel(props: CollapsiblePanelProps): JSX.Element {
  const context = useCollapsibleRootContext()

  const hiddenUntilFound = (): boolean => Boolean(props.hiddenUntilFound)
  const keepMounted = (): boolean => Boolean(props.keepMounted)

  const panel = createCollapsiblePanel({
    context,
    id: () => (typeof props.id === 'string' ? props.id : undefined),
    hiddenUntilFound,
    keepMounted,
  })

  const state = (): CollapsiblePanelState => ({
    ...context.state(),
    transitionStatus: context.transitionStatus(),
  })

  const mergedStyle = (): JSX.CSSProperties | string =>
    mergePanelStyle(
      CollapsiblePanelCssVars.collapsiblePanelHeight,
      CollapsiblePanelCssVars.collapsiblePanelWidth,
      panel.dimensions(),
      props.style,
      state(),
    )

  const rest = omit(
    props,
    'render',
    'class',
    'style',
    'ref',
    'id',
    'hiddenUntilFound',
    'keepMounted',
  )

  const Render = (p: RenderElementProps<'div'>): JSX.Element => {
    if (typeof props.render === 'function') {
      return untrack(() =>
        (props.render as (p: Record<string, unknown>, s: CollapsiblePanelState) => JSX.Element)(
          p as Record<string, unknown>,
          new Proxy({} as CollapsiblePanelState, {
            get: (_, key) => state()[key as keyof CollapsiblePanelState],
          }),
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
    <Show when={panel.shouldRender()}>
      <Render
        id={panel.panelId()}
        hidden={panel.isHidden() ? (hiddenUntilFound() ? 'until-found' : true) : undefined}
        data-open={context.open() ? '' : undefined}
        data-closed={context.open() ? undefined : ''}
        data-disabled={context.disabled() ? '' : undefined}
        data-starting-style={
          context.transitionStatus() === 'starting' || panel.persistStartingStyle() ? '' : undefined
        }
        data-ending-style={context.transitionStatus() === 'ending' ? '' : undefined}
        {...rest}
        ref={[props.ref, (el) => panel.setPanelEl(el as HTMLElement)]}
        class={typeof props.class === 'function' ? props.class(state()) : props.class}
        style={mergedStyle()}
      />
    </Show>
  )
}

export namespace CollapsiblePanel {
  export type State = CollapsiblePanelState
  export type Props = CollapsiblePanelProps
}
