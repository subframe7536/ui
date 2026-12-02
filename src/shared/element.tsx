import { dynamic } from '@solidjs/web'
import type { JSX } from '@solidjs/web'
import { createMemo, merge, omit, untrack } from 'solid-js'

import { composeBaseUIEventHandler } from './events'
import { mergeClass, mergeStyle, resolveClass, resolveStyle } from './resolve-props'
import type {
  ClassNameProp,
  ComponentRenderFn,
  IntrinsicElementTag,
  StyleProp,
  ValidComponent,
} from './types'

function composeRefs<T>(
  ...refs: Array<((el: T) => void) | undefined>
): (el: T) => void {
  return (el: T) => {
    for (const ref of refs) {
      if (typeof ref === 'function') {
        ref(el)
      }
    }
  }
}

export interface RenderBaseUIElementOptions<
  State extends Record<string, unknown>,
  Tag extends IntrinsicElementTag,
> {
  defaultTag: Tag
  userProps: Record<string, unknown> & {
    as?: ValidComponent | undefined
    render?: ComponentRenderFn<Record<string, unknown>, State> | undefined
    class?: ClassNameProp<State>
    className?: ClassNameProp<State>
    style?: StyleProp<State>
    ref?: unknown
    children?: JSX.Element
  }
  state: () => State
  internalProps?: Record<string, unknown>
  dataAttrs?: Record<string, string | undefined>
  internalRef?: ((el: HTMLElement) => void) | undefined
}

const RESERVED_KEYS = ['as', 'render', 'class', 'className', 'style', 'ref'] as const

function isEventProp(key: string): boolean {
  return key.length > 2 && key.startsWith('on') && key.charCodeAt(2) >= 65 && key.charCodeAt(2) <= 90
}

export function renderBaseUIElement<
  State extends Record<string, unknown>,
  Tag extends IntrinsicElementTag,
>(options: RenderBaseUIElementOptions<State, Tag>): JSX.Element {
  const { defaultTag, userProps, state, internalProps, dataAttrs, internalRef } = options

  const restUserProps = omit(userProps, ...RESERVED_KEYS)

  const resolvedClass = createMemo(() => {
    const currentState = state()
    const baseCls =
      typeof internalProps?.class === 'string' ? internalProps.class : undefined
    const userCls = resolveClass(userProps.class, currentState)
    const userClassName = resolveClass(userProps.className, currentState)
    return mergeClass(baseCls, userCls, userClassName)
  })

  const resolvedStyle = createMemo(() => {
    const currentState = state()
    const baseStyle =
      typeof internalProps?.style === 'object' && internalProps.style !== null
        ? (internalProps.style as JSX.CSSProperties)
        : undefined
    const userStyle = resolveStyle(userProps.style, currentState)
    return mergeStyle(baseStyle, userStyle)
  })

  const eventOverrides: Record<string, unknown> = {}
  if (internalProps) {
    for (const key of Object.keys(internalProps)) {
      if (!isEventProp(key)) {
        continue
      }
      Object.defineProperty(eventOverrides, key, {
        enumerable: true,
        configurable: true,
        get() {
          const internalHandler = internalProps[key] as
            | JSX.EventHandlerUnion<HTMLElement, Event>
            | undefined
          const userHandler = userProps[key] as
            | JSX.EventHandlerUnion<HTMLElement, Event>
            | undefined
          return composeBaseUIEventHandler(userHandler, internalHandler)
        },
      })
    }
  }

  const refHandler = (el: HTMLElement) => {
    composeRefs(internalRef, userProps.ref as ((node: HTMLElement) => void) | undefined)(el)
  }

  const mergedProps = merge(
    internalProps ?? {},
    dataAttrs ?? {},
    restUserProps,
    eventOverrides,
    {
      get class() {
        return resolvedClass()
      },
      get style() {
        return resolvedStyle()
      },
      ref: refHandler,
    },
  ) as Record<string, unknown>

  const renderFn = userProps.render
  if (typeof renderFn === 'function') {
    return untrack(() => renderFn(mergedProps, state()))
  }

  return dynamic(
    () => userProps.as ?? defaultTag,
    mergedProps,
  )
}
