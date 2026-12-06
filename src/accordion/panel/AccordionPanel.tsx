import type { JSX } from '@solidjs/web'
import { Show, omit } from 'solid-js'

import { createCollapsiblePanel, mergePanelStyle } from '../../collapsible/panel/CollapsiblePanel'
import { useCollapsibleRootContext } from '../../collapsible/root/CollapsibleRootContext'
import { Render } from '../../internals/render'
import type { TransitionStatus } from '../../internals/transition-status'
import type { BaseUIComponentProps } from '../../internals/types'
import { createGetterState } from '../../internals/utils'
import type { AccordionItemState } from '../item/AccordionItem'
import { useAccordionItemContext } from '../item/AccordionItemContext'
import type { AccordionRoot } from '../root/AccordionRoot'
import { useAccordionRootContext } from '../root/AccordionRootContext'

import * as AccordionPanelCssVars from './AccordionPanelCssVars'

export interface AccordionPanelState extends AccordionItemState {
  /**
   * The transition status of the component.
   */
  transitionStatus: TransitionStatus
}

export interface AccordionPanelProps
  extends
    BaseUIComponentProps<'div', AccordionPanelState>,
    Pick<AccordionRoot.Props, 'hiddenUntilFound' | 'keepMounted'> {}

/**
 * A collapsible panel with the accordion item contents.
 * Renders a `<div>` element.
 *
 * Documentation: [Base UI Accordion](https://base-ui.com/react/components/accordion)
 */
export function AccordionPanel(props: AccordionPanelProps): JSX.Element {
  const rootContext = useAccordionRootContext()
  const itemContext = useAccordionItemContext()
  const collapsible = useCollapsibleRootContext()

  const hiddenUntilFound = (): boolean => props.hiddenUntilFound ?? rootContext.hiddenUntilFound()
  const keepMounted = (): boolean => props.keepMounted ?? rootContext.keepMounted()

  const panel = createCollapsiblePanel({
    context: collapsible,
    id: () => (typeof props.id === 'string' ? props.id : undefined),
    hiddenUntilFound,
    keepMounted,
  })

  const state = (): AccordionPanelState => ({
    ...itemContext.state(),
    transitionStatus: collapsible.transitionStatus(),
  })

  const mergedStyle = (): JSX.CSSProperties | string =>
    mergePanelStyle(
      AccordionPanelCssVars.accordionPanelHeight,
      AccordionPanelCssVars.accordionPanelWidth,
      panel.dimensions(),
      props.style,
      state(),
    )

  const rest = omit(
    props,
    'render',
    'class',
    'style',
    'ref',
    'id',
    'hiddenUntilFound',
    'keepMounted',
  )

  return (
    <Show when={panel.shouldRender()}>
      <Render
        defaultTag="div"
        render={props.render}
        state={createGetterState(state, [
          'value',
          'disabled',
          'orientation',
          'hidden',
          'index',
          'open',
          'transitionStatus',
        ])}
        id={panel.panelId()}
        role="region"
        aria-labelledby={itemContext.triggerId()}
        hidden={panel.isHidden() ? (hiddenUntilFound() ? 'until-found' : true) : undefined}
        data-open={collapsible.open() ? '' : undefined}
        data-closed={collapsible.open() ? undefined : ''}
        data-disabled={itemContext.state().disabled ? '' : undefined}
        data-orientation={itemContext.state().orientation}
        data-index={itemContext.state().index >= 0 ? String(itemContext.state().index) : undefined}
        data-starting-style={
          collapsible.transitionStatus() === 'starting' || panel.persistStartingStyle()
            ? ''
            : undefined
        }
        data-ending-style={collapsible.transitionStatus() === 'ending' ? '' : undefined}
        {...rest}
        ref={[props.ref, (el) => panel.setPanelEl(el as HTMLElement)]}
        class={typeof props.class === 'function' ? props.class(state()) : props.class}
        style={mergedStyle()}
      />
    </Show>
  )
}

export namespace AccordionPanel {
  export type State = AccordionPanelState
  export type Props = AccordionPanelProps
}
