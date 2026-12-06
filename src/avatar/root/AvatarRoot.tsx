import type { JSX } from '@solidjs/web'
import { createSignal, omit } from 'solid-js'

import { Render } from '../../internals/render'
import type { BaseUIComponentProps } from '../../internals/types'

import { AvatarRootProvider } from './AvatarRootContext'
import type { AvatarRootContextValue } from './AvatarRootContext'

export type ImageLoadingStatus = 'idle' | 'loading' | 'loaded' | 'error'

export interface AvatarRootState extends Record<string, unknown> {
  /**
   * The image loading status.
   */
  imageLoadingStatus: ImageLoadingStatus
}

export interface AvatarRootProps extends BaseUIComponentProps<'span', AvatarRootState> {}

/**
 * Displays a user's profile picture, initials, or fallback icon.
 * Renders a `<span>` element.
 *
 * Documentation: [Base UI Avatar](https://base-ui.com/react/components/avatar)
 */
export function AvatarRoot(props: AvatarRootProps): JSX.Element {
  const [imageLoadingStatus, setImageLoadingStatus] = createSignal<ImageLoadingStatus>('idle')

  const state: AvatarRootState = {
    get imageLoadingStatus() {
      return imageLoadingStatus()
    },
  }

  const contextValue: AvatarRootContextValue = {
    imageLoadingStatus,
    setImageLoadingStatus,
  }

  const rest = omit(props, 'render', 'class', 'style', 'ref')

  return (
    <AvatarRootProvider value={contextValue}>
      <Render
        defaultTag="span"
        render={props.render}
        state={state}
        {...rest}
        ref={props.ref}
        class={typeof props.class === 'function' ? props.class(state) : props.class}
        style={typeof props.style === 'function' ? props.style(state) : props.style}
      />
    </AvatarRootProvider>
  )
}

export namespace AvatarRoot {
  export type State = AvatarRootState
  export type Props = AvatarRootProps
}
