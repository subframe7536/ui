import type { JSX } from '@solidjs/web'
import { omit } from 'solid-js'

import { Render } from '../../internals/render'
import type { BaseUIComponentProps } from '../../internals/types'
import { createGetterState } from '../../internals/utils'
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

  return (
    <Render
      defaultTag="h3"
      render={props.render}
      state={createGetterState(itemContext.state, [
        'value',
        'disabled',
        'orientation',
        'hidden',
        'index',
        'open',
      ])}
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
