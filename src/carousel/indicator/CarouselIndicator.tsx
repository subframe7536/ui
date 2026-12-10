import type { JSX } from '@solidjs/web'
import { omit } from 'solid-js'

import { createButtonBehavior } from '../../internals/button-behavior'
import { composeHandlers } from '../../internals/events'
import { Render } from '../../internals/render'
import type { BaseUIComponentProps, NativeButtonProps, Orientation } from '../../internals/types'
import { useCarouselRootContext } from '../root/CarouselRootContext'

export interface CarouselIndicatorState extends Record<string, unknown> {
  /**
   * Whether this indicator corresponds to the currently active slide.
   */
  active: boolean
  /**
   * The zero-based slide index targeted by this indicator.
   */
  index: number
  /**
   * Whether the indicator button is disabled.
   */
  disabled: boolean
  /**
   * The layout and scrolling orientation of the carousel.
   */
  orientation: Orientation
}

export interface CarouselIndicatorProps
  extends NativeButtonProps, BaseUIComponentProps<'button', CarouselIndicatorState> {
  /**
   * The zero-based index of the slide this indicator activates.
   */
  index: number
  /**
   * Whether the button should ignore user interaction.
   * @default false
   */
  disabled?: boolean | undefined
  /**
   * Whether the button remains focusable when disabled.
   * @default false
   */
  focusableWhenDisabled?: boolean | undefined
}

/**
 * A pagination dot button that navigates directly to the slide at `index`.
 * Renders a `<button>` element.
 */
export function CarouselIndicator(props: CarouselIndicatorProps): JSX.Element {
  const root = useCarouselRootContext()

  const isDisabled = (): boolean => Boolean(props.disabled) || root.disabled()
  const isActive = (): boolean => props.index === root.index()
  const focusableWhenDisabled = (): boolean => Boolean(props.focusableWhenDisabled)
  const isNativeButton = (): boolean => props.nativeButton ?? true

  const behavior = createButtonBehavior({
    disabled: isDisabled,
    focusableWhenDisabled,
    nativeButton: isNativeButton,
    tabIndex: () => props.tabindex,
    type: () => props.type,
  })

  const handleClick = (event: MouseEvent): void => {
    const targetIndex = props.index
    behavior.handleClick(event, (ev) => {
      root.scrollTo(
        targetIndex,
        'indicator-press',
        ev,
        ev.currentTarget instanceof Element ? ev.currentTarget : undefined,
      )
    })
  }

  const state: CarouselIndicatorState = {
    get active() {
      return isActive()
    },
    get index() {
      return props.index
    },
    get disabled() {
      return isDisabled()
    },
    get orientation() {
      return root.orientation()
    },
  }

  const rest = omit(
    props,
    'index',
    'nativeButton',
    'disabled',
    'focusableWhenDisabled',
    'type',
    'tabindex',
    'onClick',
    'onKeyDown',
    'onKeyUp',
  )

  return (
    <Render
      defaultTag="button"
      state={state}
      type={behavior.type()}
      role={behavior.role()}
      disabled={behavior.disabled()}
      aria-disabled={behavior.ariaDisabled()}
      aria-current={isActive() ? 'true' : undefined}
      data-active={isActive() ? '' : undefined}
      data-index={props.index}
      data-orientation={root.orientation()}
      data-disabled={behavior.dataDisabled()}
      tabindex={behavior.tabIndex()}
      {...rest}
      onClick={(event) => {
        if (isDisabled()) {
          event.preventDefault()
          return
        }
        composeHandlers(props.onClick, handleClick)(event)
      }}
      onKeyDown={(event) => {
        if (isDisabled()) {
          behavior.handleKeyDown(event)
          return
        }
        composeHandlers(props.onKeyDown, behavior.handleKeyDown)(event)
      }}
      onKeyUp={(event) => {
        if (isDisabled()) {
          return
        }
        composeHandlers(props.onKeyUp, behavior.handleKeyUp)(event)
      }}
    />
  )
}

export namespace CarouselIndicator {
  export type State = CarouselIndicatorState
  export type Props = CarouselIndicatorProps
}
