import { dynamic } from '@solidjs/web'
import type { JSX } from '@solidjs/web'
import { omit, untrack } from 'solid-js'

import type {
  BaseUIComponentProps,
  ElementPropsOf,
  IntrinsicElementTag,
  RenderElementProps,
} from '../../internals/types'

import type { AccordionItemState } from '../item/AccordionItem'
import { useAccordionItemContext } from '../item/AccordionItemContext'

export interface AccordionHeaderState extends AccordionItemState {}

export interface AccordionHeaderProps extends BaseUIComponentProps<'h3', AccordionHeaderState> {}

/**
 * A heading that labels the corresponding panel.
 * Renders an `<h3>` element.
 *
 * Documentation: [Base UI Accordion](https://base-ui.com/react/components/accordion)
 */
export function AccordionHeader(props: AccordionHeaderProps): JSX.Element {
  const itemContext = useAccordionItemContext()
  const rest = omit(props, 'render', 'class', 'style')

  const Render = (p: RenderElementProps<'h3'>): JSX.Element => {
    if (typeof props.render === 'function') {
      return untrack(() =>
        (props.render as (p: Record<string, unknown>, s: AccordionHeaderState) => JSX.Element)(
          p as Record<string, unknown>,
          new Proxy({} as AccordionHeaderState, {
            get: (_, key) => itemContext.state()[key as keyof AccordionHeaderState],
          }),
        ),
      )
    }
    if (typeof props.render === 'string') {
      const Tag = dynamic(() => props.render as IntrinsicElementTag)
      return <Tag {...(p as Record<string, unknown>)} />
    }
    return <h3 {...(p as ElementPropsOf<'h3'>)} />
  }

  return (
    <Render
      data-open={itemContext.state().open ? '' : undefined}
      data-closed={itemContext.state().open ? undefined : ''}
      data-disabled={itemContext.state().disabled ? '' : undefined}
      data-orientation={itemContext.state().orientation}
      data-index={itemContext.state().index >= 0 ? String(itemContext.state().index) : undefined}
      {...rest}
      class={typeof props.class === 'function' ? props.class(itemContext.state()) : props.class}
      style={typeof props.style === 'function' ? props.style(itemContext.state()) : props.style}
    />
  )
}

export namespace AccordionHeader {
  export type State = AccordionHeaderState
  export type Props = AccordionHeaderProps
}
