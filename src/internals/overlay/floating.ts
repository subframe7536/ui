import {
  arrow,
  autoUpdate,
  computePosition,
  flip,
  hide,
  inline,
  offset,
  platform,
  shift,
  size,
} from '@floating-ui/dom'
import type { Coords, Middleware, Padding, Placement, ReferenceElement } from '@floating-ui/dom'
import type { Accessor } from 'solid-js'
import {
  createEffect,
  createRoot,
  flush,
  getOwner,
  onCleanup,
  runWithOwner,
  untrack,
} from 'solid-js'

import { useOptionalDirectionContext } from '../direction-context'
import type { CollisionAvoidance, CollisionBoundary, PositionMethod } from '../types'

import { resolveDirection } from './direction'
import { getTransformOrigin } from './transform-origin'

function setStyleProperty(element: HTMLElement, property: string, value: string): void {
  if (element.style.getPropertyValue(property) !== value) {
    element.style.setProperty(property, value)
  }
}

export interface FloatingArrowData {
  x?: number | undefined
  y?: number | undefined
  centerOffset: number
}

export function getFloatingArrowStyles(data: FloatingArrowData | undefined): {
  position: 'absolute'
  left?: string
  top?: string
} {
  return {
    position: 'absolute',
    ...(data?.x !== undefined ? { left: `${data.x}px` } : {}),
    ...(data?.y !== undefined ? { top: `${data.y}px` } : {}),
  }
}

export interface FloatingPositionOptions {
  arrowElement?: Accessor<HTMLElement | undefined>
  arrowPadding?: Accessor<number | undefined>
  collisionAvoidance?: Accessor<CollisionAvoidance | undefined>
  collisionBoundary?: Accessor<CollisionBoundary | undefined>
  contentElement?: Accessor<HTMLElement | undefined>
  disableAnchorTracking?: Accessor<boolean>
  detachedPadding?: Accessor<number>
  deferPositioned?: boolean
  fitViewport?: Accessor<boolean>
  floatingElement: Accessor<HTMLElement | undefined>
  flip?: Accessor<boolean | Array<Placement>>
  getReferenceElement: () => ReferenceElement | undefined
  gutter: Accessor<number>
  hideWhenDetached?: Accessor<boolean>
  initialPosition?: Accessor<Coords | undefined>
  inline?: Accessor<Coords | undefined>
  onArrowPositionChange?: (data: FloatingArrowData | undefined) => void
  onPlacementChange: (placement: Placement) => void
  onPositionedChange: (positioned: boolean) => void
  open: Accessor<boolean>
  overlap?: Accessor<boolean>
  overflowPadding: Accessor<Padding>
  placement: Accessor<Placement>
  positionMethod?: Accessor<PositionMethod | undefined>
  sameWidth?: Accessor<boolean>
  shift?: Accessor<number>
  skipTransform?: Accessor<boolean>
  useOffsetPosition?: Accessor<boolean>
  slide?: Accessor<boolean>
  sticky?: Accessor<boolean>
}

export function useFloatingPosition(options: FloatingPositionOptions): void {
  const directionContext = useOptionalDirectionContext()
  const providerDirection = () => directionContext?.direction()
  let positioned: boolean | undefined
  let consumedInitialPosition: Coords | undefined
  const publishPositioned = (value: boolean): void => {
    if (positioned !== value) {
      positioned = value
      options.onPositionedChange(value)
    }
  }

  const owner = getOwner()
  createEffect(
    () =>
      [
        options.open(),
        options.floatingElement(),
        options.getReferenceElement(),
        providerDirection(),
      ] as const,
    ([open, floating, reference, direction]) => {
      publishPositioned(false)
      if (!open || !floating || !reference) {
        return
      }
      return runWithOwner(owner, () =>
        createRoot((dispose) => {
          let active = true
          let requestVersion = 0
          let positionedFrame: number | undefined
          let positionedTimeout: ReturnType<typeof setTimeout> | undefined
          let cleanupAutoUpdate: (() => void) | undefined
          let updatePosition: () => Promise<void>
          let committed: (() => boolean) | undefined
          let pendingTransform: string | undefined
          const ownerWindow = floating.ownerDocument.defaultView
          const ownedStyles = new Map<
            string,
            { element: HTMLElement; value: string; priority: string; applied: string }
          >()
          const restoreStyle = (property: string): void => {
            const saved = ownedStyles.get(property)
            if (!saved) {
              return
            }
            if (
              saved.element.style.getPropertyValue(property) === saved.applied &&
              saved.element.style.getPropertyPriority(property) === ''
            ) {
              saved.element.style.setProperty(property, saved.value, saved.priority)
            }
            ownedStyles.delete(property)
          }
          const writeStyle = (element: HTMLElement, property: string, value: string): void => {
            let entry = ownedStyles.get(property)
            if (!entry) {
              entry = {
                element,
                value: element.style.getPropertyValue(property),
                priority: element.style.getPropertyPriority(property),
                applied: value,
              }
              ownedStyles.set(property, entry)
            }
            if (element.style.getPropertyValue(property) !== value) {
              element.style.setProperty(property, value)
            }
            entry.applied = element.style.getPropertyValue(property)
          }
          const cancelPositioned = (): void => {
            if (positionedFrame !== undefined) {
              ownerWindow?.cancelAnimationFrame(positionedFrame)
            }
            if (positionedTimeout !== undefined) {
              clearTimeout(positionedTimeout)
            }
            positionedFrame = undefined
            positionedTimeout = undefined
          }
          const markPositioned = (): void => {
            cancelPositioned()
            if (committed?.()) {
              floating.getBoundingClientRect()
              publishPositioned(true)
              if (pendingTransform !== undefined && committed?.()) {
                floating.getBoundingClientRect()
                floating.style.transform = pendingTransform
                pendingTransform = undefined
              }
            }
          }

          if (!untrack(() => options.useOffsetPosition?.())) {
            Object.assign(floating.style, { position: 'absolute', left: '0', top: '0' })
          } else {
            if (!floating.style.position) {
              floating.style.position = 'absolute'
            }
            if (!floating.style.left) {
              floating.style.left = '0'
            }
            if (!floating.style.top) {
              floating.style.top = '0'
            }
          }
          onCleanup(() => {
            active = false
            committed = undefined
            cleanupAutoUpdate?.()
            cancelPositioned()
            for (const property of ownedStyles.keys()) {
              restoreStyle(property)
            }
            if (!untrack(options.open)) {
              floating.style.visibility = 'hidden'
            }
            publishPositioned(false)
          })

          createEffect(
            () =>
              [
                options.arrowElement?.(),
                options.arrowPadding?.(),
                options.collisionAvoidance?.(),
                options.collisionBoundary?.(),
                options.contentElement?.(),
                options.detachedPadding?.(),
                options.disableAnchorTracking?.(),
                options.fitViewport?.(),
                options.flip?.(),
                options.gutter(),
                options.hideWhenDetached?.(),
                options.inline?.(),
                options.overflowPadding(),
                options.overlap?.(),
                options.placement(),
                options.positionMethod?.(),
                options.sameWidth?.(),
                options.shift?.(),
                options.skipTransform?.(),
                options.useOffsetPosition?.(),
                options.slide?.(),
                options.sticky?.(),
              ] as const,
            ([
              arrowElement,
              arrowPadding,
              collisionAvoidance,
              collisionBoundary,
              contentElement,
              detachedPadding,
              disableAnchorTracking,
              fitViewport,
              flipValue,
              gutter,
              hideWhenDetached,
              inlineCoords,
              overflowPadding,
              overlapValue,
              placement,
              positionMethod,
              sameWidth,
              shiftValue,
              skipTransform,
              useOffsetPosition,
              slideValue,
              sticky,
            ]) => {
              const avoidSide = collisionAvoidance?.side
              const avoidAlign = collisionAvoidance?.align
              const flipOption =
                avoidSide === 'none' && avoidAlign !== 'flip' ? false : (flipValue ?? true)
              const overlap = sticky ?? overlapValue ?? true
              const crossAxisOffset = shiftValue ?? 0
              const slide = avoidAlign === 'none' ? false : (slideValue ?? true)
              const strategy = positionMethod ?? 'absolute'
              if (floating.style.position !== strategy) {
                floating.style.position = strategy
              }
              const boundary =
                collisionBoundary === 'clipping-ancestors' ? 'clippingAncestors' : collisionBoundary
              const fallbackPlacements = Array.isArray(flipOption) ? flipOption : undefined
              const styleElement = contentElement ?? floating
              const textDirection = resolveDirection(floating, direction)
              const referenceContext =
                'contextElement' in reference ? reference.contextElement : undefined
              const dpr = floating.ownerDocument.defaultView?.devicePixelRatio || 1
              const round = (value: number): number => Math.round(value * dpr) / dpr
              let activeVersion = 0
              const isVersionCurrent = (version: number): boolean =>
                active &&
                version === requestVersion &&
                floating.isConnected &&
                (!('isConnected' in reference) || reference.isConnected) &&
                (!referenceContext || referenceContext.isConnected)

              const middleware: Array<Middleware> = [
                offset({
                  mainAxis: gutter,
                  crossAxis: crossAxisOffset,
                  alignmentAxis: crossAxisOffset,
                }),
              ]

              if (inlineCoords) {
                middleware.push(inline({ x: inlineCoords.x, y: inlineCoords.y }))
              }

              if (flipOption !== false) {
                middleware.push(
                  flip({
                    boundary,
                    fallbackPlacements,
                    padding: overflowPadding,
                  }),
                )
              }

              if (slide || overlap) {
                middleware.push(
                  shift({
                    boundary,
                    crossAxis: overlap,
                    mainAxis: slide,
                    padding: overflowPadding,
                  }),
                )
              }

              middleware.push(
                size({
                  padding: overflowPadding,
                  apply({ availableHeight, availableWidth, rects }) {
                    if (!isVersionCurrent(activeVersion)) {
                      return
                    }

                    const referenceWidth = round(rects.reference.width)
                    const referenceHeight = round(rects.reference.height)
                    const width = Math.max(0, Math.floor(availableWidth))
                    const height = Math.max(0, Math.floor(availableHeight))

                    setStyleProperty(styleElement, '--anchor-width', `${referenceWidth}px`)
                    setStyleProperty(styleElement, '--anchor-height', `${referenceHeight}px`)
                    setStyleProperty(styleElement, '--available-width', `${width}px`)
                    setStyleProperty(styleElement, '--available-height', `${height}px`)
                    if (styleElement !== floating) {
                      setStyleProperty(floating, '--anchor-width', `${referenceWidth}px`)
                      setStyleProperty(floating, '--anchor-height', `${referenceHeight}px`)
                      setStyleProperty(floating, '--available-width', `${width}px`)
                      setStyleProperty(floating, '--available-height', `${height}px`)
                    }
                    if (sameWidth) {
                      writeStyle(styleElement, 'width', `${referenceWidth}px`)
                    }

                    if (fitViewport) {
                      writeStyle(styleElement, 'max-width', `${width}px`)
                      writeStyle(styleElement, 'max-height', `${height}px`)
                    }
                  },
                }),
              )

              if (arrowElement) {
                middleware.push(
                  arrow({
                    element: arrowElement,
                    padding: arrowPadding ?? 5,
                  }),
                )
              }

              if (hideWhenDetached) {
                middleware.push(hide({ padding: detachedPadding }))
              }

              middleware.push({
                name: 'subfTransformOrigin',
                fn(state) {
                  return {
                    data: {
                      value: getTransformOrigin(state.placement, textDirection, {
                        gutter,
                        overlap,
                        reference: state.rects.reference,
                        shift: state.middlewareData.shift,
                        x: state.x,
                        y: state.y,
                      }),
                    },
                  }
                },
              })

              const floatingPlatform = {
                ...platform,
                isRTL: () => textDirection === 'rtl',
                // When an arrow is nested inside an animating content/popup element
                // (e.g. NavigationMenu.Popup) whose size transitions while the
                // positioner already holds the target size, use the positioner as
                // the arrow's offsetParent so arrow coordinates target the final
                // layout immediately without bouncing mid-transition.
                getOffsetParent:
                  arrowElement && contentElement && contentElement !== floating
                    ? (element: Element) =>
                        element === arrowElement ? floating : platform.getOffsetParent(element)
                    : platform.getOffsetParent,
              }

              updatePosition = async () => {
                if (!active) {
                  return
                }
                const version = ++requestVersion
                activeVersion = version
                const isCurrent = (): boolean => isVersionCurrent(version)
                for (const [property, saved] of ownedStyles) {
                  if (
                    saved.element !== styleElement ||
                    !(property === 'width' ? sameWidth : fitViewport)
                  ) {
                    restoreStyle(property)
                  }
                }

                const position = await computePosition(reference, floating, {
                  middleware,
                  placement,
                  platform: floatingPlatform,
                  strategy,
                })
                if (!isVersionCurrent(version)) {
                  return
                }

                flush(() => {
                  options.onPlacementChange(position.placement)
                  if (options.onArrowPositionChange) {
                    const arrowData = position.middlewareData.arrow
                    options.onArrowPositionChange(
                      arrowData
                        ? {
                            x: arrowData.x !== undefined ? round(arrowData.x) : undefined,
                            y: arrowData.y !== undefined ? round(arrowData.y) : undefined,
                            centerOffset: arrowData.centerOffset,
                          }
                        : undefined,
                    )
                  }
                })
                if (!isCurrent()) {
                  return
                }
                setStyleProperty(
                  styleElement,
                  '--transform-origin',
                  position.middlewareData.subfTransformOrigin.value,
                )

                if (useOffsetPosition) {
                  const left = `${round(position.x)}px`
                  const top = `${round(position.y)}px`
                  if (floating.style.left !== left) {
                    floating.style.left = left
                  }
                  if (floating.style.top !== top) {
                    floating.style.top = top
                  }
                } else if (!skipTransform) {
                  const transform = `translate3d(${round(position.x)}px, ${round(position.y)}px, 0)`
                  const initialPosition = !committed ? options.initialPosition?.() : undefined
                  if (initialPosition && initialPosition !== consumedInitialPosition) {
                    const scale = await platform.getScale(floating)
                    if (!isCurrent()) {
                      return
                    }
                    floating.style.transform = 'none'
                    const rect = floating.getBoundingClientRect()
                    const initialTransform = `translate3d(${round((initialPosition.x - rect.left) / scale.x)}px, ${round((initialPosition.y - rect.top) / scale.y)}px, 0)`
                    if (floating.style.transform !== initialTransform) {
                      floating.style.transform = initialTransform
                    }
                    consumedInitialPosition = initialPosition
                    pendingTransform = transform
                  } else if (pendingTransform !== undefined && !positioned) {
                    pendingTransform = transform
                  } else {
                    if (floating.style.transform !== transform) {
                      floating.style.transform = transform
                    }
                    pendingTransform = undefined
                  }
                }
                const targetVisibility =
                  hideWhenDetached && position.middlewareData.hide?.referenceHidden
                    ? 'hidden'
                    : 'visible'
                if (floating.style.visibility !== targetVisibility) {
                  floating.style.visibility = targetVisibility
                }
                committed = isCurrent
                if (!positioned) {
                  if (!options.deferPositioned && pendingTransform === undefined) {
                    publishPositioned(true)
                  } else if (positionedFrame === undefined && positionedTimeout === undefined) {
                    if (typeof ownerWindow?.requestAnimationFrame === 'function') {
                      positionedFrame = ownerWindow.requestAnimationFrame(markPositioned)
                    }
                    positionedTimeout = setTimeout(markPositioned, 16)
                  }
                }
              }

              if (disableAnchorTracking) {
                cleanupAutoUpdate?.()
                cleanupAutoUpdate = undefined
                void updatePosition()
              } else if (cleanupAutoUpdate) {
                void updatePosition()
              } else if (
                floating.isConnected &&
                (!('isConnected' in reference) || reference.isConnected)
              ) {
                cleanupAutoUpdate = autoUpdate(
                  reference,
                  floating,
                  () => {
                    void updatePosition()
                  },
                  { elementResize: typeof ResizeObserver === 'function' },
                )
              }
              return () => {
                requestVersion += 1
              }
            },
          )
          return dispose
        }),
      )
    },
  )
}
