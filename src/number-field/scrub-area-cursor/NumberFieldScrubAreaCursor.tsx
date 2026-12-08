import { Portal } from '@solidjs/web'
import type { JSX } from '@solidjs/web'
import { Show, omit, onCleanup, createEffect } from 'solid-js'

import { isWebKitEngine } from '../../internals/overlay/dom'
import { Render } from '../../internals/render'
import type { BaseUIComponentProps } from '../../internals/types'
import type { NumberFieldRootState } from '../root/NumberFieldRoot'
import { useNumberFieldRootContext } from '../root/NumberFieldRootContext'
import { useNumberFieldScrubAreaContext } from '../scrub-area/NumberFieldScrubAreaContext'

const CURSOR_STYLE: JSX.CSSProperties = {
  position: 'fixed',
  top: 0,
  left: 0,
  'pointer-events': 'none',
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
  const { isScrubbing, isTouchInput, isPointerLockDenied, setScrubAreaCursorElement } =
    useNumberFieldScrubAreaContext()

  const shouldRender = (): boolean =>
    isScrubbing() && !isWebKitEngine() && !isTouchInput() && !isPointerLockDenied()

  const assignRef = (el: HTMLSpanElement): void => {
    setScrubAreaCursorElement(el)
  }

  createEffect(shouldRender, (rendered) => {
    if (!rendered) {
      setScrubAreaCursorElement(null)
    }
  })

  onCleanup(() => {
    setScrubAreaCursorElement(null)
  })

  const rest = omit(props, 'ref')

  return (
    <Show when={shouldRender()}>
      <Portal mount={typeof document !== 'undefined' ? document.body : undefined}>
        <Render
          defaultTag="span"
          state={state}
          role="presentation"
          data-scrubbing={state.scrubbing}
          data-disabled={state.disabled}
          data-readonly={state.readOnly}
          data-required={state.required}
          data-valid={state.valid === true}
          data-invalid={state.valid === false}
          data-touched={state.touched}
          data-dirty={state.dirty}
          data-filled={state.filled}
          data-focused={state.focused}
          {...rest}
          ref={[props.ref, assignRef]}
          baseStyle={CURSOR_STYLE}
        />
      </Portal>
    </Show>
  )
}

export namespace NumberFieldScrubAreaCursor {
  export type State = NumberFieldScrubAreaCursorState
  export type Props = NumberFieldScrubAreaCursorProps
}
