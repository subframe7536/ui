import type { JSX, ValidComponent } from '@solidjs/web'

export type { ValidComponent }

export type Orientation = 'horizontal' | 'vertical'

export type Side = 'top' | 'bottom' | 'left' | 'right'
export type Align = 'start' | 'center' | 'end'

export type OverlayPlacement = Side
export type OverlayAlign = Align

export type MaybeAccessor<T> = T | (() => T)

export type BaseUIEvent<E extends Event = Event> = E & {
  preventBaseUIHandler: () => void
  readonly baseUIHandlerPrevented: boolean
}

export type MaybeBaseUIEvent<E extends Event = Event> = E &
  Partial<Pick<BaseUIEvent<E>, 'preventBaseUIHandler' | 'baseUIHandlerPrevented'>>

export type BaseUIEventHandler<TElement, E extends Event> =
  | JSX.EventHandler<TElement, BaseUIEvent<E>>
  | JSX.BoundEventHandler<TElement, BaseUIEvent<E>>

export type ClassNameProp<State> = string | ((state: State) => string | undefined) | undefined

export type StyleProp<State> =
  | JSX.CSSProperties
  | ((state: State) => JSX.CSSProperties | undefined)
  | undefined

export type ComponentRenderFn<Props, State> = (props: Props, state: State) => JSX.Element

export type IntrinsicElementTag = keyof JSX.IntrinsicElements

export type ElementPropsOf<Tag extends IntrinsicElementTag> = JSX.IntrinsicElements[Tag]

export type BaseUIComponentProps<
  Tag extends IntrinsicElementTag,
  State extends Record<string, unknown> = Record<string, never>,
  RenderProps extends Record<string, unknown> = Record<string, unknown>,
> = Omit<ElementPropsOf<Tag>, 'class' | 'classList' | 'style' | 'children'> & {
  /**
   * Optional HTML tag or Solid component to render instead of the default element.
   */
  as?: ValidComponent | undefined
  /**
   * Function renderer receiving merged DOM props and the component state.
   */
  render?: ComponentRenderFn<RenderProps, State> | undefined
  /**
   * CSS class applied to the element, or a function deriving a class from state.
   */
  class?: ClassNameProp<State>
  /**
   * Alias for `class` for Base UI prop compatibility.
   */
  className?: ClassNameProp<State>
  /**
   * Inline style applied to the element, or a function deriving styles from state.
   */
  style?: StyleProp<State>
  children?: JSX.Element
}

export interface NativeButtonProps {
  /**
   * Whether the component renders a native `<button>` element.
   * Set to `false` when rendering a non-button element via `as` or `render`.
   * @default true
   */
  nativeButton?: boolean | undefined
}
