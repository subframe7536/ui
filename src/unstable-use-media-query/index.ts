import { isServer } from '@solidjs/web'
import type { Accessor } from 'solid-js'
import { createEffect, createSignal } from 'solid-js'

export interface UseMediaQueryOptions {
  /**
   * As `window.matchMedia()` is unavailable on the server,
   * it returns a default matches during the first mount.
   * @default false
   */
  defaultMatches?: boolean | undefined
  /**
   * You can provide your own implementation of matchMedia.
   * This can be used for handling an iframe content window.
   */
  matchMedia?: typeof window.matchMedia | undefined
  /**
   * To perform the server-side hydration, the hook needs to render twice.
   * A first time with `defaultMatches`, the value of the server, and a second time with the resolved value.
   * This double pass rendering cycle comes with a drawback: it's slower.
   * You can set this option to `true` if you use the returned value **only** client-side.
   * @default false
   */
  noSsr?: boolean | undefined
  /**
   * You can provide your own implementation of `matchMedia`, it's used when rendering server-side.
   */
  ssrMatchMedia?: ((query: string) => { matches: boolean }) | undefined
}

export interface UseMediaQueryState {}

/**
 * Reactive media query primitive aligned with Base UI's `useMediaQuery`.
 * Returns a SolidJS `Accessor<boolean>` indicating whether the media query currently matches.
 */
export function useMediaQuery(
  query: string | Accessor<string>,
  options: useMediaQuery.Options = {},
): Accessor<boolean> {
  const supportMatchMedia = typeof window !== 'undefined' && window.matchMedia !== undefined

  const normalizeQuery = () =>
    (typeof query === 'function' ? query() : query).replace(/^@media( ?)/m, '')

  const {
    defaultMatches = false,
    matchMedia = supportMatchMedia ? window.matchMedia.bind(window) : null,
    ssrMatchMedia = null,
    noSsr = false,
  } = options

  const resolveServerSnapshot = (): boolean => {
    const q = normalizeQuery()
    if (noSsr && matchMedia) {
      return matchMedia(q).matches
    }
    if (ssrMatchMedia !== null) {
      return ssrMatchMedia(q).matches
    }
    return defaultMatches
  }

  const getInitialValue = (): boolean => {
    if (isServer) {
      return resolveServerSnapshot()
    }
    if (matchMedia === null) {
      return defaultMatches
    }
    return matchMedia(normalizeQuery()).matches
  }

  const [matches, setMatches] = createSignal<boolean>(getInitialValue())

  if (!isServer) {
    createEffect(normalizeQuery, (q) => {
      if (matchMedia === null) {
        setMatches(defaultMatches)
        return
      }
      const mediaQueryList = matchMedia(q)
      setMatches(mediaQueryList.matches)
      const listener = () => {
        setMatches(mediaQueryList.matches)
      }
      mediaQueryList.addEventListener('change', listener)
      return () => {
        mediaQueryList.removeEventListener('change', listener)
      }
    })
  }

  return matches
}

export namespace useMediaQuery {
  export type State = UseMediaQueryState
  export type Options = UseMediaQueryOptions
}
