import type { JSX } from '@solidjs/web'
import { Show, createEffect, createSignal, omit, onCleanup, untrack } from 'solid-js'

import { Render } from '../../internals/render'
import { createTimeout } from '../../internals/timeout-manager'
import type { BaseUIComponentProps } from '../../internals/types'
import type { AvatarRootState } from '../root/AvatarRoot'
import { useAvatarRootContext } from '../root/AvatarRootContext'

export interface AvatarFallbackState extends AvatarRootState {}

export interface AvatarFallbackProps extends BaseUIComponentProps<'span', AvatarFallbackState> {
  /**
   * How long to wait before showing the fallback. Specified in milliseconds.
   *
   * @default 0
   */
  delay?: number | undefined
}

/**
 * Rendered when the image fails to load or when no image is provided.
 * Renders a `<span>` element.
 *
 * Documentation: [Base UI Avatar](https://base-ui.com/react/components/avatar)
 */
export function AvatarFallback(props: AvatarFallbackProps): JSX.Element {
  const { imageLoadingStatus } = useAvatarRootContext()
  const delay = () => props.delay ?? 0
  const [delayPassed, setDelayPassed] = createSignal(untrack(delay) === 0)
  const timeout = createTimeout()

  createEffect(delay, (currentDelay) => {
    if (currentDelay > 0) {
      timeout.start(currentDelay, () => setDelayPassed(true))
    } else {
      // Once the fallback is shown without a delay, keep it visible. Otherwise a later
      // change from no delay to a number would re-hide an already-visible fallback.
      setDelayPassed(true)
    }

    return () => {
      timeout.clear()
    }
  })

  onCleanup(() => timeout.clear())

  const state: AvatarFallbackState = {
    get imageLoadingStatus() {
      return imageLoadingStatus()
    },
  }

  const shouldRender = () => imageLoadingStatus() !== 'loaded' && (delay() === 0 || delayPassed())

  const rest = omit(props, 'render', 'delay', 'class', 'style', 'ref')

  return (
    <Show when={shouldRender()}>
      <Render
        defaultTag="span"
        render={props.render}
        state={state}
        {...rest}
        ref={props.ref}
        class={typeof props.class === 'function' ? props.class(state) : props.class}
        style={typeof props.style === 'function' ? props.style(state) : props.style}
      />
    </Show>
  )
}

export namespace AvatarFallback {
  export type State = AvatarFallbackState
  export type Props = AvatarFallbackProps
}
