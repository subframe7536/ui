import { dynamic } from '@solidjs/web'
import type { JSX } from '@solidjs/web'
import { createSignal, omit, untrack } from 'solid-js'

import type {
  BaseUIComponentProps,
  ElementPropsOf,
  IntrinsicElementTag,
  RenderElementProps,
} from '../../internals/types'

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

  const state = (): AvatarRootState => ({
    imageLoadingStatus: imageLoadingStatus(),
  })

  const contextValue: AvatarRootContextValue = {
    imageLoadingStatus,
    setImageLoadingStatus,
  }

  const rest = omit(props, 'render', 'class', 'style', 'ref')

  const Render = (p: RenderElementProps<'span'>): JSX.Element => {
    if (typeof props.render === 'function') {
      return untrack(() =>
        (props.render as (p: Record<string, unknown>, s: AvatarRootState) => JSX.Element)(
          p as Record<string, unknown>,
          state(),
        ),
      )
    }
    if (typeof props.render === 'string') {
      const Tag = dynamic(() => props.render as IntrinsicElementTag)
      return <Tag {...(p as Record<string, unknown>)} />
    }
    return <span {...(p as ElementPropsOf<'span'>)} />
  }

  return (
    <AvatarRootProvider value={contextValue}>
      <Render
        {...rest}
        ref={props.ref}
        class={typeof props.class === 'function' ? props.class(state()) : props.class}
        style={typeof props.style === 'function' ? props.style(state()) : props.style}
      />
    </AvatarRootProvider>
  )
}

export namespace AvatarRoot {
  export type State = AvatarRootState
  export type Props = AvatarRootProps
}
