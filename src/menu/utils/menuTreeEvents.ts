import type { REASONS } from '../../internals/reasons'

import type { MenuRootChangeEventReason } from '../root/MenuRootContext'

export interface MenuNodeOpenChangeDetails {
  open: boolean
  reason: MenuRootChangeEventReason | null
  nodeId: string | undefined
  parentNodeId: string | null
}

/**
 * The events the menus of one popup tree share.
 */
export interface MenuTreeEventMap {
  /**
   * A menu opened or closed.
   */
  nodeOpenChange: MenuNodeOpenChangeDetails
  /**
   * An item inside the menu `nodeId` was hovered, so submenus of its other items can close.
   * `target` is the hovered item.
   */
  nodeItemHover: { nodeId: string | undefined; target: Element | null }
  /**
   * A menu item was pressed, or a press that opened a menu was cancelled, so the open menus close.
   */
  treeClose: {
    domEvent: Event | undefined
    reason: typeof REASONS.itemPress | typeof REASONS.cancelOpen
  }
}

export interface MenuTreeEvents {
  on: <K extends keyof MenuTreeEventMap>(
    event: K,
    listener: (payload: MenuTreeEventMap[K]) => void,
  ) => void
  off: <K extends keyof MenuTreeEventMap>(
    event: K,
    listener: (payload: MenuTreeEventMap[K]) => void,
  ) => void
  emit: <K extends keyof MenuTreeEventMap>(event: K, payload: MenuTreeEventMap[K]) => void
}

export function createMenuTreeEvents(): MenuTreeEvents {
  const listeners = new Map<keyof MenuTreeEventMap, Set<(payload: never) => void>>()

  return {
    on(event, listener) {
      let set = listeners.get(event)
      if (!set) {
        set = new Set()
        listeners.set(event, set)
      }
      set.add(listener as (payload: never) => void)
    },
    off(event, listener) {
      listeners.get(event)?.delete(listener as (payload: never) => void)
    },
    emit(event, payload) {
      const set = listeners.get(event)
      if (!set) {
        return
      }
      for (const listener of Array.from(set)) {
        ;(listener as (data: typeof payload) => void)(payload)
      }
    },
  }
}

const menuTreeEvents = new WeakMap<object, MenuTreeEvents>()

/**
 * Returns the events the menus in the given popup tree share.
 */
export function getMenuTreeEvents(tree: object): MenuTreeEvents {
  let events = menuTreeEvents.get(tree)
  if (!events) {
    events = createMenuTreeEvents()
    menuTreeEvents.set(tree, events)
  }
  return events
}
