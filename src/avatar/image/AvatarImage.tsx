import { dynamic, isServer } from '@solidjs/web'
import type { JSX } from '@solidjs/web'
import { Show, createEffect, createSignal, omit, onCleanup, untrack } from 'solid-js'

import { composeHandlers } from '../../internals/events'
import { createTransitionStatus } from '../../internals/transition-status'
import type { TransitionStatus } from '../../internals/transition-status'
import type {
  BaseUIComponentProps,
  ElementPropsOf,
  IntrinsicElementTag,
  RenderElementProps,
} from '../../internals/types'
import type { AvatarRootState, ImageLoadingStatus } from '../root/AvatarRoot'
import { useAvatarRootContext } from '../root/AvatarRootContext'

export interface AvatarImageState extends AvatarRootState {
  /**
   * The transition status of the component.
   */
  transitionStatus: TransitionStatus
}

export interface AvatarImageProps extends BaseUIComponentProps<'img', AvatarImageState> {
  /**
   * Callback fired when the loading status changes.
   */
  onLoadingStatusChange?: ((status: ImageLoadingStatus) => void) | undefined
  /**
   * Whether the image element stays mounted and loads in place instead of being preloaded.
   * Supports `loading="lazy"` and optimized image components.
   * @default false
   */
  keepMounted?: boolean | undefined
}

/**
 * The image to be displayed in the avatar.
 * Renders an `<img>` element.
 *
 * Documentation: [Base UI Avatar](https://base-ui.com/react/components/avatar)
 */
export function AvatarImage(props: AvatarImageProps): JSX.Element {
  const { setImageLoadingStatus: setRootImageLoadingStatus } = useAvatarRootContext()
  const [imageLoadingStatus, setImageLoadingStatus] = createSignal<ImageLoadingStatus>('idle')
  const [imageEl, setImageEl] = createSignal<HTMLImageElement | undefined>()

  const keepMounted = () => Boolean(props.keepMounted)

  // Preload mode: probe the image off-DOM so the element only mounts once loaded.
  createEffect(
    () => ({
      enabled: !keepMounted(),
      src: typeof props.src === 'string' ? props.src : undefined,
      srcset: typeof props.srcset === 'string' ? props.srcset : undefined,
      sizes: typeof props.sizes === 'string' ? props.sizes : undefined,
      crossorigin: typeof props.crossorigin === 'string' ? props.crossorigin : undefined,
      referrerpolicy: typeof props.referrerpolicy === 'string' ? props.referrerpolicy : undefined,
    }),
    ({ enabled, src, srcset, sizes, crossorigin, referrerpolicy }) => {
      if (!enabled) {
        return
      }

      if (!src && !srcset) {
        setImageLoadingStatus('error')
        return
      }

      if (typeof window === 'undefined' || window.Image === undefined) {
        return
      }

      let isMounted = true
      const image = new window.Image()

      const updateStatus = (status: ImageLoadingStatus) => () => {
        if (!isMounted) {
          return
        }
        setImageLoadingStatus(status)
      }

      setImageLoadingStatus('loading')
      image.onload = updateStatus('loaded')
      image.onerror = updateStatus('error')
      if (referrerpolicy) {
        image.referrerPolicy = referrerpolicy
      }
      image.crossOrigin = crossorigin === '' ? 'anonymous' : (crossorigin ?? null)
      if (sizes) {
        image.sizes = sizes
      }
      if (srcset) {
        image.srcset = srcset
      }
      if (src) {
        image.src = src
      }

      // Fast path for cached/decoded images
      if (image.complete) {
        setImageLoadingStatus(image.naturalWidth > 0 ? 'loaded' : 'error')
      }

      return () => {
        isMounted = false
        image.onload = null
        image.onerror = null
      }
    },
  )

  // With `keepMounted`, the status comes from the rendered element itself, whose `load` event may
  // have already fired (cached images, or loads completed before hydration).
  createEffect(
    () => ({
      enabled: keepMounted(),
      image: imageEl(),
      src: props.src,
      srcset: props.srcset,
      sizes: props.sizes,
      crossorigin: props.crossorigin,
      referrerpolicy: props.referrerpolicy,
      render: props.render,
    }),
    ({ enabled, image }) => {
      if (!enabled) {
        return
      }

      if (!image) {
        return
      }

      if (!image.complete) {
        setImageLoadingStatus('loading')
        return
      }

      setImageLoadingStatus(image.naturalWidth > 0 ? 'loaded' : 'error')
    },
  )

  createEffect(imageLoadingStatus, (status) => {
    if (status !== 'idle') {
      props.onLoadingStatusChange?.(status)
      setRootImageLoadingStatus(status)
    }
  })

  onCleanup(() => {
    if (!isServer) {
      setRootImageLoadingStatus('idle')
    }
  })

  const isVisible = () => imageLoadingStatus() === 'loaded'
  const transition = createTransitionStatus({ open: isVisible })

  createEffect(imageEl, (node) => {
    if (!node) {
      return
    }
    return transition.registerElement(node)
  })

  const state = (): AvatarImageState => {
    const status = transition.transitionStatus()
    return {
      imageLoadingStatus: imageLoadingStatus(),
      transitionStatus: keepMounted() && status === 'ending' ? 'idle' : status,
    }
  }

  const shouldRender = () => keepMounted() || transition.mounted()

  const rest = omit(
    props,
    'render',
    'class',
    'style',
    'ref',
    'onLoadingStatusChange',
    'keepMounted',
    'sizes',
    'srcset',
    'src',
    'aria-hidden',
    'onLoad',
    'onError',
  )

  const sourceProps = (): Partial<Pick<ElementPropsOf<'img'>, 'sizes' | 'srcset' | 'src'>> => {
    const result: Partial<Pick<ElementPropsOf<'img'>, 'sizes' | 'srcset' | 'src'>> = {}
    if (props.sizes !== undefined) {
      result.sizes = props.sizes
    }
    if (props.srcset !== undefined) {
      result.srcset = props.srcset
    }
    if (props.src !== undefined) {
      result.src = props.src
    }
    return result
  }

  const Render = (p: RenderElementProps<'img'>): JSX.Element => {
    if (typeof props.render === 'function') {
      return untrack(() =>
        (props.render as (p: Record<string, unknown>, s: AvatarImageState) => JSX.Element)(
          p as Record<string, unknown>,
          state(),
        ),
      )
    }
    if (typeof props.render === 'string') {
      const Tag = dynamic(() => props.render as IntrinsicElementTag)
      return <Tag {...(p as Record<string, unknown>)} />
    }
    return <img {...(p as ElementPropsOf<'img'>)} />
  }

  return (
    <Show when={shouldRender()}>
      <Render
        {...rest}
        {...sourceProps()}
        ref={[props.ref, (node) => setImageEl(node)]}
        class={typeof props.class === 'function' ? props.class(state()) : props.class}
        style={typeof props.style === 'function' ? props.style(state()) : props.style}
        data-loading={keepMounted() && imageLoadingStatus() === 'loading' ? '' : undefined}
        data-error={keepMounted() && imageLoadingStatus() === 'error' ? '' : undefined}
        data-starting-style={transition.transitionStatus() === 'starting' ? '' : undefined}
        data-ending-style={
          !keepMounted() && transition.transitionStatus() === 'ending' ? '' : undefined
        }
        aria-hidden={
          props['aria-hidden'] !== undefined
            ? props['aria-hidden']
            : keepMounted() && imageLoadingStatus() !== 'loaded'
              ? 'true'
              : undefined
        }
        onLoad={composeHandlers(props.onLoad, () => {
          if (keepMounted()) {
            setImageLoadingStatus('loaded')
          }
        })}
        onError={composeHandlers(props.onError, () => {
          if (keepMounted()) {
            setImageLoadingStatus('error')
          }
        })}
      />
    </Show>
  )
}

export namespace AvatarImage {
  export type State = AvatarImageState
  export type Props = AvatarImageProps
}
