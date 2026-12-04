import { dynamic, isServer } from '@solidjs/web'
import type { JSX } from '@solidjs/web'
import { createEffect, createSignal, omit, onCleanup, untrack } from 'solid-js'

import { createGenericEventDetails } from '../../internals/event-details'
import { attachEventListener } from '../../internals/event-listener'
import { composeHandlers } from '../../internals/events'
import { createTimeout } from '../../internals/timeout-manager'
import type {
  BaseUIComponentProps,
  ElementPropsOf,
  IntrinsicElementTag,
  RenderElementProps,
} from '../../internals/types'
import type { NumberFieldRootState } from '../root/NumberFieldRoot'
import { useNumberFieldRootContext } from '../root/NumberFieldRootContext'
import { NUMBER_FIELD_REASONS } from '../utils/constants'
import { getViewportRect } from '../utils/getViewportRect'

import { NumberFieldScrubAreaContextProvider } from './NumberFieldScrubAreaContext'
import type { NumberFieldScrubAreaContextValue } from './NumberFieldScrubAreaContext'

const SCRUB_AREA_STYLE: JSX.CSSProperties = {
  'touch-action': 'none',
  '-webkit-user-select': 'none',
  'user-select': 'none',
}

function isGeckoEngine(): boolean {
  if (isServer || typeof navigator === 'undefined') {
    return false
  }
  const ua = navigator.userAgent ?? ''
  return /Gecko\/\d/i.test(ua) && !/like Gecko/i.test(ua)
}

function isWebKitEngine(): boolean {
  if (isServer || typeof navigator === 'undefined') {
    return false
  }
  const ua = navigator.userAgent ?? ''
  return /AppleWebKit/i.test(ua) && !/Chrome|Chromium|Edg|OPR|jsdom/i.test(ua)
}

function getEventTarget(event: Event): EventTarget | null {
  if (typeof event.composedPath === 'function') {
    const path = event.composedPath()
    if (path.length > 0) {
      return path[0] ?? null
    }
  }
  return event.target
}

export interface NumberFieldScrubAreaState extends NumberFieldRootState {}

export interface NumberFieldScrubAreaProps extends BaseUIComponentProps<
  'span',
  NumberFieldScrubAreaState
> {
  /**
   * Cursor movement direction in the scrub area.
   * @default 'horizontal'
   */
  direction?: 'horizontal' | 'vertical' | undefined
  /**
   * Determines how many pixels the cursor must move before the value changes.
   * A higher value will make scrubbing less sensitive.
   * @default 2
   */
  pixelSensitivity?: number | undefined
  /**
   * If specified, determines the distance that the cursor may move from the center
   * of the scrub area before it will loop back around.
   */
  teleportDistance?: number | undefined
}

function updateCursorTransform(virtualCursor: HTMLSpanElement, x: number, y: number): void {
  const win = virtualCursor.ownerDocument?.defaultView ?? window
  const scale = win.visualViewport?.scale ?? 1
  virtualCursor.style.transform = `translate3d(${x}px,${y}px,0) scale(${1 / scale})`
}

const wrap = (coord: number, halfSize: number, low: number, high: number) => {
  if (coord + halfSize < low) {
    return high - halfSize
  }
  if (coord + halfSize > high) {
    return low - halfSize
  }
  return coord
}

const handleTouchStart = (event: TouchEvent) => {
  if (event.touches.length === 1) {
    event.preventDefault()
  }
}

/**
 * An interactive area where the user can click and drag to change the field value.
 * Renders a `<span>` element.
 *
 * Documentation: [Base UI Number Field](https://base-ui.com/react/components/number-field)
 */
export function NumberFieldScrubArea(props: NumberFieldScrubAreaProps): JSX.Element {
  const root = useNumberFieldRootContext()

  const direction = () => props.direction ?? 'horizontal'
  const pixelSensitivity = () => props.pixelSensitivity ?? 2
  const teleportDistance = () => props.teleportDistance

  const [scrubAreaEl, setScrubAreaEl] = createSignal<HTMLSpanElement | null>(null)
  const scrubAreaRef: { current: HTMLSpanElement | null } = { current: null }
  const scrubAreaCursorRef: { current: HTMLSpanElement | null } = { current: null }

  const isScrubbingRef = { current: false }
  const didMoveRef = { current: false }
  const pointerDownTargetRef: { current: EventTarget | null } = { current: null }
  const nativeClickReceivedRef = { current: false }
  const virtualCursorCoords = { current: { x: 0, y: 0 } }

  const exitPointerLockTimeout = createTimeout()
  const syntheticClickTimeout = createTimeout()

  const [isTouchInput, setIsTouchInput] = createSignal(false)
  const [isPointerLockDenied, setIsPointerLockDenied] = createSignal(false)
  const [isScrubbing, setIsScrubbing] = createSignal(false)

  function onScrub({ movementX, movementY }: PointerEvent): void {
    const virtualCursor = scrubAreaCursorRef.current
    const el = scrubAreaRef.current
    if (!virtualCursor || !el) {
      return
    }

    const rect = getViewportRect(untrack(teleportDistance), el)
    const coords = virtualCursorCoords.current

    const newCoords = {
      x: wrap(
        Math.round(coords.x + movementX),
        virtualCursor.offsetWidth / 2,
        rect.left,
        rect.right,
      ),
      y: wrap(
        Math.round(coords.y + movementY),
        virtualCursor.offsetHeight / 2,
        rect.top,
        rect.bottom,
      ),
    }

    virtualCursorCoords.current = newCoords
    updateCursorTransform(virtualCursor, newCoords.x, newCoords.y)
  }

  function onScrubbingChange(scrubbingValue: boolean, { clientX, clientY }: PointerEvent): void {
    setIsScrubbing(scrubbingValue)
    root.setIsScrubbing(scrubbingValue)

    const virtualCursor = scrubAreaCursorRef.current
    if (!virtualCursor || !scrubbingValue) {
      return
    }

    const initialCoords = {
      x: clientX - virtualCursor.offsetWidth / 2,
      y: clientY - virtualCursor.offsetHeight / 2,
    }

    virtualCursorCoords.current = initialCoords
    updateCursorTransform(virtualCursor, initialCoords.x, initialCoords.y)
  }

  // Register global scrubbing pointer listeners while actively scrubbing.
  createEffect(
    () => [isScrubbing(), root.state().disabled, root.state().readOnly] as const,
    ([scrubbing, disabled, readOnly]) => {
      if (!root.inputRef.current || disabled || readOnly || !scrubbing) {
        return
      }

      let cumulativeDelta = 0

      const handleScrubPointerUp = (event: PointerEvent) => {
        const handler = () => {
          try {
            const doc = scrubAreaRef.current?.ownerDocument ?? document
            doc.exitPointerLock?.()
          } catch {
            // Ignore pointer lock errors.
          } finally {
            isScrubbingRef.current = false
            onScrubbingChange(false, event)
            root.onValueCommitted(
              root.lastChangedValueRef.current ?? root.valueRef.current,
              createGenericEventDetails(NUMBER_FIELD_REASONS.scrub, event as never),
            )

            const pointerDownTarget = pointerDownTargetRef.current
            const input = root.inputRef.current
            if (
              !didMoveRef.current &&
              pointerDownTarget !== undefined &&
              pointerDownTarget !== null &&
              input
            ) {
              const win = input.ownerDocument?.defaultView ?? window
              const MouseEventConstructor = win.MouseEvent
              syntheticClickTimeout.start(0, () => {
                if (nativeClickReceivedRef.current) {
                  return
                }
                pointerDownTarget.dispatchEvent(
                  new MouseEventConstructor('click', {
                    bubbles: true,
                    cancelable: true,
                  }),
                )
              })
            }

            didMoveRef.current = false
            pointerDownTargetRef.current = null
          }
        }

        if (isGeckoEngine()) {
          exitPointerLockTimeout.start(20, handler)
        } else {
          handler()
        }
      }

      const handleScrubPointerMove = (event: PointerEvent) => {
        if (!isScrubbingRef.current) {
          return
        }

        event.preventDefault()
        onScrub(event)

        const { movementX, movementY } = event
        const currentDir = untrack(direction)
        const sensitivity = untrack(pixelSensitivity)

        cumulativeDelta += currentDir === 'vertical' ? movementY : movementX

        if (Math.abs(cumulativeDelta) >= sensitivity) {
          cumulativeDelta = 0
          didMoveRef.current = true
          const dValue = currentDir === 'vertical' ? -movementY : movementX
          const stepAmount = root.getStepAmount(event)
          const rawAmount = dValue * stepAmount

          if (rawAmount !== 0) {
            root.allowInputSyncRef.current = true
            root.incrementValue(Math.abs(rawAmount), {
              direction: rawAmount >= 0 ? 1 : -1,
              event,
              reason: NUMBER_FIELD_REASONS.scrub,
            })
          }
        }
      }

      const win = root.inputRef.current.ownerDocument?.defaultView ?? window
      const unsubUp = attachEventListener(win, 'pointerup', handleScrubPointerUp, true)
      const unsubMove = attachEventListener(win, 'pointermove', handleScrubPointerMove, true)

      return () => {
        exitPointerLockTimeout.clear()
        unsubUp()
        unsubMove()
      }
    },
  )

  // Release pointer lock and clear root scrubbing state on unmount.
  onCleanup(() => {
    if (isScrubbingRef.current) {
      isScrubbingRef.current = false
      root.setIsScrubbing(false)
      try {
        const doc = scrubAreaRef.current?.ownerDocument ?? document
        doc.exitPointerLock?.()
      } catch {
        // Ignore errors.
      }
    }
  })

  // Prevent touch scrolling while scrubbing.
  createEffect(
    () => [scrubAreaEl(), root.state().disabled, root.state().readOnly] as const,
    ([el, disabled, readOnly]) => {
      if (!el || disabled || readOnly) {
        return
      }

      return attachEventListener(el, 'touchstart', handleTouchStart, { passive: false })
    },
  )

  // Track native clicks in capture phase to avoid synthesizing a duplicate click.
  createEffect(
    () => scrubAreaEl(),
    (el) => {
      if (!el) {
        return
      }
      return attachEventListener(
        el,
        'click',
        () => {
          nativeClickReceivedRef.current = true
        },
        true,
      )
    },
  )

  const assignRef = (el: HTMLSpanElement): void => {
    scrubAreaRef.current = el
    setScrubAreaEl(el)
  }

  const handlePointerDown = async (
    event: PointerEvent & { currentTarget: HTMLSpanElement; target: Element },
  ): Promise<void> => {
    const currentState = untrack(root.state)
    if (event.defaultPrevented || currentState.readOnly || event.button || currentState.disabled) {
      return
    }

    const isTouch = event.pointerType === 'touch'
    setIsTouchInput(isTouch)

    if (event.pointerType === 'mouse') {
      event.preventDefault()
      root.focusInput()
    }

    isScrubbingRef.current = true
    didMoveRef.current = false
    nativeClickReceivedRef.current = false
    syntheticClickTimeout.clear()
    pointerDownTargetRef.current = getEventTarget(event)
    onScrubbingChange(true, event)

    if (!isTouch && !isWebKitEngine()) {
      try {
        const doc = scrubAreaRef.current?.ownerDocument ?? document
        if (typeof doc.body?.requestPointerLock === 'function') {
          await doc.body.requestPointerLock()
          setIsPointerLockDenied(false)
        } else {
          setIsPointerLockDenied(true)
        }
      } catch {
        setIsPointerLockDenied(true)
      } finally {
        if (isScrubbingRef.current) {
          onScrubbingChange(true, event)
        }
      }
    }
  }

  const resolvedStyle = (): JSX.CSSProperties | string => {
    const userStyle = typeof props.style === 'function' ? props.style(root.state()) : props.style
    if (typeof userStyle === 'string') {
      return `touch-action:none;-webkit-user-select:none;user-select:none;${userStyle}`
    }
    return {
      ...SCRUB_AREA_STYLE,
      ...userStyle,
    }
  }

  const rest = omit(
    props,
    'render',
    'class',
    'style',
    'ref',
    'direction',
    'pixelSensitivity',
    'teleportDistance',
    'onPointerDown',
  )

  const Render = (p: RenderElementProps<'span'>): JSX.Element => {
    if (typeof props.render === 'function') {
      return untrack(() =>
        (props.render as (p: Record<string, unknown>, s: NumberFieldScrubAreaState) => JSX.Element)(
          p as Record<string, unknown>,
          root.state(),
        ),
      )
    }
    if (typeof props.render === 'string') {
      const Tag = dynamic(() => props.render as IntrinsicElementTag)
      return <Tag {...(p as Record<string, unknown>)} />
    }
    return <span {...(p as ElementPropsOf<'span'>)} />
  }

  const contextValue: NumberFieldScrubAreaContextValue = {
    isScrubbing,
    isTouchInput,
    isPointerLockDenied,
    scrubAreaCursorRef,
  }

  return (
    <NumberFieldScrubAreaContextProvider value={contextValue}>
      <Render
        role="presentation"
        data-scrubbing={root.state().scrubbing ? '' : undefined}
        data-disabled={root.state().disabled ? '' : undefined}
        data-readonly={root.state().readOnly ? '' : undefined}
        data-required={root.state().required ? '' : undefined}
        data-valid={root.state().valid === true ? '' : undefined}
        data-invalid={root.state().valid === false ? '' : undefined}
        data-touched={root.state().touched ? '' : undefined}
        data-dirty={root.state().dirty ? '' : undefined}
        data-filled={root.state().filled ? '' : undefined}
        data-focused={root.state().focused ? '' : undefined}
        {...rest}
        ref={[props.ref, assignRef]}
        class={typeof props.class === 'function' ? props.class(root.state()) : props.class}
        style={resolvedStyle()}
        onPointerDown={composeHandlers(props.onPointerDown, (e) => {
          void handlePointerDown(e)
        })}
      />
    </NumberFieldScrubAreaContextProvider>
  )
}

export namespace NumberFieldScrubArea {
  export type State = NumberFieldScrubAreaState
  export type Props = NumberFieldScrubAreaProps
}
