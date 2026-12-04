import { dynamic } from '@solidjs/web'
import type { JSX } from '@solidjs/web'
import { createEffect, createSignal, omit, untrack } from 'solid-js'

import { composeHandlers } from '../../internals/events'
import type {
  BaseUIComponentProps,
  ElementPropsOf,
  IntrinsicElementTag,
  RenderElementProps,
} from '../../internals/types'
import { EMPTY_STATE } from '../../internals/utils'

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
  const [el, setEl] = createSignal<HTMLElement>()

  const chipsRef: { current: Array<HTMLElement | null> } = { current: [] }
  const [, setChipVersion] = createSignal(0)

  const sortChips = () => {
    chipsRef.current.sort((a, b) => {
      if (!a || !b || a === b) {
        return 0
      }
      const pos = a.compareDocumentPosition(b)
      if (pos & Node.DOCUMENT_POSITION_FOLLOWING) {
        return -1
      }
      if (pos & Node.DOCUMENT_POSITION_PRECEDING) {
        return 1
      }
      return 0
    })
  }

  const registerChip = (chipEl: HTMLElement) => {
    if (!chipsRef.current.includes(chipEl)) {
      chipsRef.current.push(chipEl)
      sortChips()
      setChipVersion((v) => v + 1)
    }
    return () => {
      chipsRef.current = chipsRef.current.filter((item) => item !== chipEl)
      setChipVersion((v) => v + 1)
    }
  }

  const getChipIndex = (chipEl: HTMLElement): number => {
    return chipsRef.current.indexOf(chipEl)
  }

  createEffect(el, (node) => {
    ctx.setChipsElement(node)
    return () => {
      if (untrack(ctx.chipsElement) === node) {
        ctx.setChipsElement(undefined)
      }
    }
  })

  const rest = omit(props, 'render', 'class', 'style', 'ref', 'onMouseDown')

  const Render = (p: RenderElementProps<'div'>): JSX.Element => {
    if (typeof props.render === 'function') {
      return untrack(() =>
        (props.render as (p: Record<string, unknown>, s: ComboboxChipsState) => JSX.Element)(
          p as Record<string, unknown>,
          EMPTY_STATE,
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
    <ComboboxChipsContextProvider value={{ chipsRef, registerChip, getChipIndex }}>
      <Render
        role={ctx.hasSelectionChips() ? 'toolbar' : undefined}
        {...rest}
        ref={[props.ref, (node) => setEl(node)]}
        class={typeof props.class === 'function' ? props.class(EMPTY_STATE) : props.class}
        style={typeof props.style === 'function' ? props.style(EMPTY_STATE) : props.style}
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
