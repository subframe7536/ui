import type { JSX } from '@solidjs/web'

import { Render } from '../../internals/render'
import type { BaseUIComponentProps } from '../../internals/types'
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
  return (
    <Render
      defaultTag="h3"
      state={itemContext.state}
      data-open={itemContext.state.open ? '' : undefined}
      data-closed={itemContext.state.open ? undefined : ''}
      data-disabled={itemContext.state.disabled ? '' : undefined}
      data-orientation={itemContext.state.orientation}
      data-index={itemContext.state.index >= 0 ? String(itemContext.state.index) : undefined}
      {...props}
    />
  )
}

export namespace AccordionHeader {
  export type State = AccordionHeaderState
  export type Props = AccordionHeaderProps
}
