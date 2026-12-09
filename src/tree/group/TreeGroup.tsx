import type { JSX } from '@solidjs/web'
import { createEffect, createSignal, For, omit, Show, untrack } from 'solid-js'

import { attachEventListener } from '../../internals/event-listener'
import { Render } from '../../internals/render'
import { createTransitionStatus } from '../../internals/transition-status'
import type { TransitionStatus } from '../../internals/transition-status'
import type { BaseUIComponentProps } from '../../internals/types'
import { useTreeItemContext } from '../item/TreeItemContext'
import { useTreeRootContext } from '../root/TreeRootContext'

import * as TreeGroupCssVars from './TreeGroupCssVars'

interface TreeGroupDimensions {
  height: number | undefined
  width: number | undefined
}

function getDimensions(element: HTMLElement): TreeGroupDimensions {
  return {
    height: element.scrollHeight,
    width: element.scrollWidth,
  }
}

export interface TreeGroupState extends Record<string, unknown> {
  /**
   * Whether the owning branch item is open.
   */
  open: boolean
  /**
   * Whether the owning branch item is disabled.
   */
  disabled: boolean
  /**
   * The transition status of the group.
   */
  transitionStatus: TransitionStatus
}

export interface TreeGroupProps extends BaseUIComponentProps<'div', TreeGroup.State> {
  /**
   * Whether to keep the nested child group mounted in the DOM while closed.
   * Overrides `keepMounted` on `Tree.Root`.
   */
  keepMounted?: boolean | undefined
  /**
   * Allows the browser's built-in page search to find and expand closed branch contents
   * using `hidden="until-found"`. Overrides `hiddenUntilFound` on `Tree.Root`.
   */
  hiddenUntilFound?: boolean | undefined
}

/**
 * Renders the nested `role="group"` child list of a `Tree.Item`.
 * Optional: when omitted inside `Tree.Item`, a default `role="group"` list is rendered automatically.
 * Renders a `<div>` element.
 */
export function TreeGroup(props: TreeGroupProps): JSX.Element {
  const rootContext = useTreeRootContext()
  const itemContext = useTreeItemContext()
  const [groupElement, setGroupElement] = createSignal<HTMLElement | null>(null)
  const [dimensions, setDimensions] = createSignal<TreeGroupDimensions>(
    { height: undefined, width: undefined },
    { equals: (prev, next) => prev.height === next.height && prev.width === next.width },
  )

  itemContext.markGroupRendered()

  const hiddenUntilFound = (): boolean => props.hiddenUntilFound ?? rootContext.hiddenUntilFound()
  const keepMounted = (): boolean => props.keepMounted ?? rootContext.keepMounted()

  const transition = createTransitionStatus({
    open: () => itemContext.item.open,
  })
  const transitionRef = transition.createElementRef()

  const setGroupEl = (el: HTMLElement | null): void => {
    if (el) {
      transitionRef(el)
    }
    setGroupElement(el)
  }

  const shouldRender = (): boolean =>
    itemContext.item.hasChildren &&
    Boolean(keepMounted() || hiddenUntilFound() || transition.mounted() || itemContext.item.open)

  const activeGroupEl = (): HTMLElement | null => (shouldRender() ? groupElement() : null)
  const isHidden = (): boolean => !itemContext.item.open && !transition.mounted()

  createEffect(shouldRender, (rendered) => {
    if (!rendered) {
      setGroupEl(null)
    }
  })

  createEffect(
    () => ({
      el: activeGroupEl(),
      open: itemContext.item.open,
      mounted: transition.mounted(),
      status: transition.transitionStatus(),
    }),
    ({ el, open, mounted, status }) => {
      if (!el) {
        return
      }
      if (open && status === 'starting') {
        setDimensions(getDimensions(el))
        return
      }
      if (open && status === 'idle') {
        if (untrack(dimensions).height === undefined) {
          return
        }
        let canceled = false
        const clearDimensions = (): void => {
          if (!canceled) {
            setDimensions({ height: undefined, width: undefined })
          }
        }
        const settleToAuto = (): void => {
          if (canceled) {
            return
          }
          const animations =
            typeof el.getAnimations === 'function'
              ? el.getAnimations().filter((a) => {
                  const timing = a.effect?.getComputedTiming()
                  return timing ? Number.isFinite(timing.duration) : true
                })
              : []
          if (animations.length === 0) {
            clearDimensions()
            return
          }
          void Promise.all(animations.map((a) => a.finished)).then(clearDimensions, clearDimensions)
        }
        if (typeof requestAnimationFrame === 'function') {
          const rafId = requestAnimationFrame(settleToAuto)
          return () => {
            canceled = true
            cancelAnimationFrame(rafId)
          }
        }
        settleToAuto()
        return () => {
          canceled = true
        }
      }
      if (!open && mounted) {
        const nextDimensions = getDimensions(el)
        const wasAuto = untrack(dimensions).height === undefined
        if ((nextDimensions.height ?? 0) > 0 || (nextDimensions.width ?? 0) > 0 || wasAuto) {
          setDimensions(nextDimensions)
          if (wasAuto && nextDimensions.height !== undefined) {
            el.style.setProperty(TreeGroupCssVars.treeGroupHeight, `${nextDimensions.height}px`)
            if (el.hasAttribute('data-ending-style')) {
              el.removeAttribute('data-ending-style')
              void el.offsetHeight
              el.setAttribute('data-ending-style', '')
            }
          }
        }
      }
    },
  )

  createEffect(
    () => ({
      el: activeGroupEl(),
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

  createEffect(
    () => [activeGroupEl(), hiddenUntilFound()] as const,
    ([element, enabled]) => {
      if (!element || !enabled) {
        return
      }
      return attachEventListener(element, 'beforematch', () => {
        if (!itemContext.item.open && !itemContext.item.disabled) {
          element.removeAttribute('data-starting-style')
          itemContext.item.expand()
        }
      })
    },
  )

  const state: TreeGroupState = {
    get open() {
      return itemContext.item.open
    },
    get disabled() {
      return itemContext.item.disabled
    },
    get transitionStatus() {
      return transition.transitionStatus()
    },
  }

  const elementProps = omit(props, 'keepMounted', 'hiddenUntilFound', 'ref', 'children')

  return (
    <Show when={shouldRender()}>
      <Render
        defaultTag="div"
        state={state}
        role="group"
        hidden={isHidden() ? (hiddenUntilFound() ? 'until-found' : true) : undefined}
        {...elementProps}
        baseStyle={{
          [TreeGroupCssVars.treeGroupHeight]:
            dimensions().height === undefined ? 'auto' : `${dimensions().height}px`,
          [TreeGroupCssVars.treeGroupWidth]:
            dimensions().width === undefined ? 'auto' : `${dimensions().width}px`,
        }}
        data-open={itemContext.item.open ? '' : undefined}
        data-closed={!itemContext.item.open ? '' : undefined}
        data-disabled={itemContext.item.disabled ? '' : undefined}
        data-starting-style={transition.transitionStatus() === 'starting' ? '' : undefined}
        data-ending-style={transition.transitionStatus() === 'ending' ? '' : undefined}
        ref={[props.ref, (el) => setGroupEl(el as HTMLElement)]}
      >
        <For each={itemContext.item.children}>{(child) => rootContext.renderItem(child)}</For>
        {props.children}
      </Render>
    </Show>
  )
}

export namespace TreeGroup {
  export type Props = TreeGroupProps
  export type State = TreeGroupState
}
