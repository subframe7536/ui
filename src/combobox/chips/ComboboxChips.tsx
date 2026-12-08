import type { JSX } from '@solidjs/web'
import { omit, untrack } from 'solid-js'

import { createElementSetterRef } from '../../internals/element-ref'
import { composeHandlers } from '../../internals/events'
import { compareDomPosition } from '../../internals/overlay/dom'
import { Render } from '../../internals/render'
import type { BaseUIComponentProps } from '../../internals/types'
import { useComboboxRootContext } from '../root/ComboboxRootContext'
import { handleInputPress } from '../utils/handleInputPress'

import { ComboboxChipsContextProvider } from './ComboboxChipsContext'

export interface ComboboxChipsState extends Record<string, unknown> {}

export interface ComboboxChipsProps extends BaseUIComponentProps<'div', ComboboxChipsState> {}

/**
 * A container for the chips in a multiselectable input.
 * Renders a `<div>` element.
 *
 * Documentation: [Base UI Combobox](https://base-ui.com/react/components/combobox)
 */
export function ComboboxChips(props: ComboboxChipsProps): JSX.Element {
  const ctx = useComboboxRootContext()
  let chips: Array<HTMLElement | null> = []

  const sortChips = () => {
    chips.sort(compareDomPosition)
  }

  const registerChip = (chipEl: HTMLElement) => {
    if (!chips.includes(chipEl)) {
      chips.push(chipEl)
      sortChips()
    }
    return () => {
      chips = chips.filter((item) => item !== chipEl)
    }
  }

  const getChipIndex = (chipEl: HTMLElement): number => {
    return chips.indexOf(chipEl)
  }

  const chipsElRef = createElementSetterRef(ctx.setChipsElement, ctx.chipsElement)

  const rest = omit(props, 'ref', 'onMouseDown')

  return (
    <ComboboxChipsContextProvider value={{ getChips: () => chips, registerChip, getChipIndex }}>
      <Render
        defaultTag="div"
        role={ctx.hasSelectionChips() ? 'toolbar' : undefined}
        {...rest}
        ref={[props.ref, chipsElRef]}
        onMouseDown={composeHandlers(props.onMouseDown, (event) => {
          handleInputPress(event, ctx, untrack(ctx.disabled))
        })}
      />
    </ComboboxChipsContextProvider>
  )
}

export namespace ComboboxChips {
  export type State = ComboboxChipsState
  export type Props = ComboboxChipsProps
}
