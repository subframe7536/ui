import { dynamic } from '@solidjs/web'
import type { JSX } from '@solidjs/web'
import { omit, untrack } from 'solid-js'

import type {
  BaseUIComponentProps,
  ElementPropsOf,
  IntrinsicElementTag,
  RenderElementProps,
} from '../../internals/types'

import { CollapsibleRootContext, createCollapsibleRoot } from './CollapsibleRootContext'
import type {
  CollapsibleRootChangeEventDetails,
  CollapsibleRootChangeEventReason,
  CollapsibleRootState,
} from './CollapsibleRootContext'

export type {
  CollapsibleRootChangeEventDetails,
  CollapsibleRootChangeEventReason,
  CollapsibleRootState,
}

export interface CollapsibleRootProps extends BaseUIComponentProps<'div', CollapsibleRootState> {
  /**
   * Whether the collapsible panel is currently open.
   *
   * To render an uncontrolled collapsible, use the `defaultOpen` prop instead.
   */
  open?: boolean | undefined
  /**
   * Whether the collapsible panel is initially open.
   *
   * To render a controlled collapsible, use the `open` prop instead.
   * @default false
   */
  defaultOpen?: boolean | undefined
  /**
   * Event handler called when the panel is opened or closed.
   */
  onOpenChange?:
    | ((open: boolean, eventDetails: CollapsibleRoot.ChangeEventDetails) => void)
    | undefined
  /**
   * Whether the component should ignore user interaction.
   * @default false
   */
  disabled?: boolean | undefined
}

/**
 * Groups all parts of the collapsible.
 * Renders a `<div>` element.
 *
 * Documentation: [Base UI Collapsible](https://base-ui.com/react/components/collapsible)
 */
export function CollapsibleRoot(props: CollapsibleRootProps): JSX.Element {
  const disabled = (): boolean => Boolean(props.disabled)

  const collapsible = createCollapsibleRoot({
    open: () => props.open,
    defaultOpen: () => Boolean(props.defaultOpen),
    disabled,
    onOpenChange: (nextOpen, eventDetails) => props.onOpenChange?.(nextOpen, eventDetails),
  })

  const rest = omit(
    props,
    'render',
    'class',
    'style',
    'open',
    'defaultOpen',
    'onOpenChange',
    'disabled',
  )

  const Render = (p: RenderElementProps<'div'>): JSX.Element => {
    if (typeof props.render === 'function') {
      return untrack(() =>
        (props.render as (p: Record<string, unknown>, s: CollapsibleRootState) => JSX.Element)(
          p as Record<string, unknown>,
          new Proxy({} as CollapsibleRootState, {
            get: (_, key) => collapsible.state()[key as keyof CollapsibleRootState],
          }),
        ),
      )
    }
    if (typeof props.render === 'string') {
      const Tag = dynamic(() => props.render as IntrinsicElementTag)
      return <Tag {...(p as Record<string, unknown>)} />
    }
    return <div {...(p as ElementPropsOf<'div'>)} />
  }

  return (
    <CollapsibleRootContext value={collapsible}>
      <Render
        data-open={collapsible.open() ? '' : undefined}
        data-closed={collapsible.open() ? undefined : ''}
        data-disabled={collapsible.disabled() ? '' : undefined}
        data-starting-style={collapsible.transitionStatus() === 'starting' ? '' : undefined}
        data-ending-style={collapsible.transitionStatus() === 'ending' ? '' : undefined}
        {...rest}
        class={typeof props.class === 'function' ? props.class(collapsible.state()) : props.class}
        style={typeof props.style === 'function' ? props.style(collapsible.state()) : props.style}
      />
    </CollapsibleRootContext>
  )
}

export namespace CollapsibleRoot {
  export type State = CollapsibleRootState
  export type Props = CollapsibleRootProps
  export type ChangeEventReason = CollapsibleRootChangeEventReason
  export type ChangeEventDetails = CollapsibleRootChangeEventDetails
}
