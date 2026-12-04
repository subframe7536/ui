import { Portal, dynamic, isServer } from '@solidjs/web'
import type { JSX } from '@solidjs/web'
import { Show, omit, onCleanup, untrack } from 'solid-js'

import type {
  BaseUIComponentProps,
  ElementPropsOf,
  IntrinsicElementTag,
  RenderElementProps,
} from '../../internals/types'
import type { NumberFieldRootState } from '../root/NumberFieldRoot'
import { useNumberFieldRootContext } from '../root/NumberFieldRootContext'
import { useNumberFieldScrubAreaContext } from '../scrub-area/NumberFieldScrubAreaContext'

const CURSOR_STYLE: JSX.CSSProperties = {
  position: 'fixed',
  top: 0,
  left: 0,
  'pointer-events': 'none',
}

function isWebKitEngine(): boolean {
  if (isServer || typeof navigator === 'undefined') {
    return false
  }
  const ua = navigator.userAgent ?? ''
  return /AppleWebKit/i.test(ua) && !/Chrome|Chromium|Edg|OPR|jsdom/i.test(ua)
}

export interface NumberFieldScrubAreaCursorState extends NumberFieldRootState {}

export interface NumberFieldScrubAreaCursorProps extends BaseUIComponentProps<
  'span',
  NumberFieldScrubAreaCursorState
> {}

/**
 * A custom element to display instead of the native cursor while using the scrub area.
 * Renders a `<span>` element.
 *
 * This component uses the [Pointer Lock API](https://developer.mozilla.org/en-US/docs/Web/API/Pointer_Lock_API), which may prompt the browser to display a related notification. It is disabled
 * in Safari to avoid a layout shift that this notification causes there.
 *
 * Documentation: [Base UI Number Field](https://base-ui.com/react/components/number-field)
 */
export function NumberFieldScrubAreaCursor(props: NumberFieldScrubAreaCursorProps): JSX.Element {
  const { state } = useNumberFieldRootContext()
  const { isScrubbing, isTouchInput, isPointerLockDenied, scrubAreaCursorRef } =
    useNumberFieldScrubAreaContext()

  const shouldRender = (): boolean =>
    isScrubbing() && !isWebKitEngine() && !isTouchInput() && !isPointerLockDenied()

  const assignRef = (el: HTMLSpanElement): void => {
    scrubAreaCursorRef.current = el
  }

  onCleanup(() => {
    scrubAreaCursorRef.current = null
  })

  const resolvedStyle = (): JSX.CSSProperties | string => {
    const userStyle = typeof props.style === 'function' ? props.style(state()) : props.style
    if (typeof userStyle === 'string') {
      return `position:fixed;top:0;left:0;pointer-events:none;${userStyle}`
    }
    return {
      ...CURSOR_STYLE,
      ...userStyle,
    }
  }

  const rest = omit(props, 'render', 'class', 'style', 'ref')

  const Render = (p: RenderElementProps<'span'>): JSX.Element => {
    if (typeof props.render === 'function') {
      return untrack(() =>
        (
          props.render as (
            p: Record<string, unknown>,
            s: NumberFieldScrubAreaCursorState,
          ) => JSX.Element
        )(p as Record<string, unknown>, state()),
      )
    }
    if (typeof props.render === 'string') {
      const Tag = dynamic(() => props.render as IntrinsicElementTag)
      return <Tag {...(p as Record<string, unknown>)} />
    }
    return <span {...(p as ElementPropsOf<'span'>)} />
  }

  return (
    <Show when={shouldRender()}>
      <Portal mount={typeof document !== 'undefined' ? document.body : undefined}>
        <Render
          role="presentation"
          data-scrubbing={state().scrubbing ? '' : undefined}
          data-disabled={state().disabled ? '' : undefined}
          data-readonly={state().readOnly ? '' : undefined}
          data-required={state().required ? '' : undefined}
          data-valid={state().valid === true ? '' : undefined}
          data-invalid={state().valid === false ? '' : undefined}
          data-touched={state().touched ? '' : undefined}
          data-dirty={state().dirty ? '' : undefined}
          data-filled={state().filled ? '' : undefined}
          data-focused={state().focused ? '' : undefined}
          {...rest}
          ref={[props.ref, assignRef]}
          class={typeof props.class === 'function' ? props.class(state()) : props.class}
          style={resolvedStyle()}
        />
      </Portal>
    </Show>
  )
}

export namespace NumberFieldScrubAreaCursor {
  export type State = NumberFieldScrubAreaCursorState
  export type Props = NumberFieldScrubAreaCursorProps
}
