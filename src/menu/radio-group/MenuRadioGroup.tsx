import { dynamic } from '@solidjs/web'
import type { JSX } from '@solidjs/web'
import { createMemo, createSignal, omit, untrack } from 'solid-js'

import { createControllableValue } from '../../internals/controllable-value'
import type {
  BaseUIComponentProps,
  ElementPropsOf,
  IntrinsicElementTag,
  RenderElementProps,
} from '../../internals/types'
import { createId } from '../../internals/utils'
import { MenuGroupProvider, useOptionalMenuGroupContext } from '../group/MenuGroupContext'
import type { MenuRootChangeEventDetails, MenuRootChangeEventReason } from '../root/MenuRootContext'

import { MenuRadioGroupProvider } from './MenuRadioGroupContext'

export type MenuRadioGroupChangeEventReason = MenuRootChangeEventReason
export type MenuRadioGroupChangeEventDetails = MenuRootChangeEventDetails

export interface MenuRadioGroupState extends Record<string, unknown> {
  /**
   * Whether the component is disabled.
   */
  disabled: boolean
}

export interface MenuRadioGroupProps<Value = unknown> extends BaseUIComponentProps<
  'div',
  MenuRadioGroupState
> {
  /**
   * The content of the component.
   */
  children?: JSX.Element
  /**
   * The controlled value of the radio item that should be currently selected.
   * To render an uncontrolled radio group, use the `defaultValue` prop instead.
   */
  value?: Value | undefined
  /**
   * The uncontrolled value of the radio item that should be initially selected.
   * To render a controlled radio group, use the `value` prop instead.
   */
  defaultValue?: Value | undefined
  /**
   * Function called when the selected value changes.
   */
  onValueChange?:
    | ((value: Value, eventDetails: MenuRadioGroupChangeEventDetails) => void)
    | undefined
  /**
   * Whether the component should ignore user interaction.
   * @default false
   */
  disabled?: boolean | undefined
}

/**
 * Groups related radio items.
 * Renders a `<div>` element.
 *
 * Documentation: [Base UI Menu](https://base-ui.com/react/components/menu)
 */
export function MenuRadioGroup<Value = unknown>(props: MenuRadioGroupProps<Value>): JSX.Element {
  const parentGroupCtx = useOptionalMenuGroupContext()
  const groupId = createId(() => props.id, 'menu-radio-group')
  const [labelId, setLabelId] = createSignal<string | undefined>(undefined)
  const disabled = createMemo(() => Boolean(props.disabled))

  const [value, setValue] = createControllableValue<
    Value | undefined,
    MenuRadioGroupChangeEventDetails
  >({
    value: () => props.value,
    defaultValue: () => props.defaultValue,
    onChange(nextValue, details) {
      props.onValueChange?.(nextValue as Value, details)
    },
  })

  const state = (): MenuRadioGroupState => ({
    disabled: disabled(),
  })

  const rest = omit(
    props,
    'render',
    'value',
    'defaultValue',
    'onValueChange',
    'disabled',
    'class',
    'style',
  )

  const Render = (p: RenderElementProps<'div'>): JSX.Element => {
    if (typeof props.render === 'function') {
      return untrack(() =>
        (props.render as (p: Record<string, unknown>, s: MenuRadioGroupState) => JSX.Element)(
          p as Record<string, unknown>,
          state(),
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
    <MenuGroupProvider
      value={{
        groupId: () => parentGroupCtx?.groupId() ?? groupId(),
        labelId,
        setLabelId,
      }}
    >
      <MenuRadioGroupProvider
        value={{
          value,
          setValue(next, details) {
            setValue(next as Value, details)
          },
          disabled,
        }}
      >
        <Render
          role="group"
          aria-labelledby={props['aria-labelledby'] ?? labelId() ?? parentGroupCtx?.labelId()}
          aria-disabled={disabled() ? 'true' : undefined}
          data-disabled={disabled() ? '' : undefined}
          {...rest}
          class={typeof props.class === 'function' ? props.class(state()) : props.class}
          style={typeof props.style === 'function' ? props.style(state()) : props.style}
        />
      </MenuRadioGroupProvider>
    </MenuGroupProvider>
  )
}

export namespace MenuRadioGroup {
  export type Props<Value = unknown> = MenuRadioGroupProps<Value>
  export type State = MenuRadioGroupState
  export type ChangeEventReason = MenuRadioGroupChangeEventReason
  export type ChangeEventDetails = MenuRadioGroupChangeEventDetails
}
