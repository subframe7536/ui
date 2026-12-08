import type { JSX } from '@solidjs/web'
import { Show, createEffect, createSignal, omit, untrack } from 'solid-js'
import type { Accessor } from 'solid-js'

import { createChangeEventDetails } from '../../internals/event-details'
import { REASONS } from '../../internals/reasons'
import { Render } from '../../internals/render'
import type { TransitionStatus } from '../../internals/transition-status'
import type { BaseUIComponentProps } from '../../internals/types'
import type { CollapsibleRootState } from '../root/CollapsibleRoot'
import { useCollapsibleRootContext, useManagedIdRegistration } from '../root/CollapsibleRootContext'
import type { CollapsibleRootContextValue } from '../root/CollapsibleRootContext'

import * as CollapsiblePanelCssVars from './CollapsiblePanelCssVars'

export interface CollapsiblePanelDimensions {
  height: number | undefined
  width: number | undefined
}

export interface CreateCollapsiblePanelOptions {
  context: CollapsibleRootContextValue
  id: Accessor<string | JSX.RemoveAttribute>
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

  const [panelEl, setPanelElSignal] = createSignal<HTMLElement | null>(null)
  const transitionRef = context.createPanelElementRef()
  const setPanelEl = (el: HTMLElement | null): void => {
    if (el) {
      transitionRef(el)
    }
    setPanelElSignal(el)
  }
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

  const panelId = useManagedIdRegistration(idProp, context.defaultPanelId, context.setPanelId)

  const shouldRender = (): boolean =>
    Boolean(keepMounted() || hiddenUntilFound() || context.mounted() || context.open())
  const activePanelEl = (): HTMLElement | null => (shouldRender() ? panelEl() : null)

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
      if (!open && mounted) {
        const nextDimensions = getDimensions(el)
        if (
          (nextDimensions.height ?? 0) > 0 ||
          (nextDimensions.width ?? 0) > 0 ||
          untrack(dimensions).height === undefined
        ) {
          setDimensions(nextDimensions)
        }
      }
    },
  )

  createEffect(shouldRender, (rendered) => {
    if (!rendered) {
      setPanelEl(null)
    }
  })

  createEffect(
    () => ({
      el: activePanelEl(),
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

  createEffect(activePanelEl, (el) => {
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
 * Returns panel CSS custom-property styles for height and width dimensions.
 * @internal
 */
export function getPanelDimensionsStyle(
  heightVar: string,
  widthVar: string,
  dims: CollapsiblePanelDimensions,
): JSX.CSSProperties {
  return {
    [heightVar]: dims.height === undefined ? 'auto' : `${dims.height}px`,
    [widthVar]: dims.width === undefined ? 'auto' : `${dims.width}px`,
  }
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
    id: () => props.id,
    hiddenUntilFound,
    keepMounted,
  })

  const rest = omit(props, 'ref', 'id', 'hiddenUntilFound', 'keepMounted')

  return (
    <Show when={panel.shouldRender()}>
      <Render
        defaultTag="div"
        state={context.state}
        id={panel.panelId()}
        hidden={panel.isHidden() ? (hiddenUntilFound() ? 'until-found' : true) : undefined}
        data-open={context.open()}
        data-closed={!context.open()}
        data-disabled={context.disabled()}
        data-starting-style={
          context.transitionStatus() === 'starting' || panel.persistStartingStyle()
        }
        data-ending-style={context.transitionStatus() === 'ending'}
        {...rest}
        ref={[props.ref, (el) => panel.setPanelEl(el as HTMLElement)]}
        baseStyle={getPanelDimensionsStyle(
          CollapsiblePanelCssVars.collapsiblePanelHeight,
          CollapsiblePanelCssVars.collapsiblePanelWidth,
          panel.dimensions(),
        )}
      />
    </Show>
  )
}

export namespace CollapsiblePanel {
  export type State = CollapsiblePanelState
  export type Props = CollapsiblePanelProps
}
