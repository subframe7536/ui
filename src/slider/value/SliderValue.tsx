import { dynamic, isServer } from '@solidjs/web'
import type { JSX } from '@solidjs/web'
import { createMemo, omit, untrack } from 'solid-js'

import type {
  BaseUIComponentProps,
  ElementPropsOf,
  IntrinsicElementTag,
  RenderElementProps,
} from '../../internals/types'
import type { SliderRootState } from '../root/SliderRoot'
import { useSliderRootContext } from '../root/SliderRootContext'
import { formatSliderNumber } from '../utils/helpers'

export interface SliderValueState extends SliderRootState {}

export interface SliderValueProps extends Omit<
  BaseUIComponentProps<'output', SliderValueState>,
  'children'
> {
  children?:
    | null
    | ((formattedValues: ReadonlyArray<string>, values: ReadonlyArray<number>) => JSX.Element)
    | undefined
}

/**
 * Displays the current value of the slider as text.
 * Renders an `<output>` element.
 *
 * Documentation: [Base UI Slider](https://base-ui.com/react/components/slider)
 */
export function SliderValue(props: SliderValueProps): JSX.Element {
  const { thumbEntries, state, values, format, locale } = useSliderRootContext()

  const formatLocale = () => locale() ?? (isServer ? 'en-US' : undefined)

  const outputFor = createMemo<string | undefined>(() => {
    const ids = thumbEntries()
      .map((entry) => entry.inputId)
      .filter((id): id is string => Boolean(id))
      .join(' ')
      .trim()
    return ids || undefined
  })

  const formattedValues = createMemo<ReadonlyArray<string>>(() => {
    const loc = formatLocale()
    const fmt = format()
    return values().map((v) => formatSliderNumber(v, loc, fmt))
  })

  const renderedChildren = (): JSX.Element => {
    if (typeof props.children === 'function') {
      return props.children(formattedValues(), values())
    }
    return formattedValues().join(' – ')
  }

  const rest = omit(props, 'aria-live', 'render', 'class', 'style', 'children')

  const Render = (p: RenderElementProps<'output'>): JSX.Element => {
    if (typeof props.render === 'function') {
      return untrack(() =>
        (props.render as (p: Record<string, unknown>, s: SliderValueState) => JSX.Element)(
          p as Record<string, unknown>,
          state(),
        ),
      )
    }
    if (typeof props.render === 'string') {
      const Tag = dynamic(() => props.render as IntrinsicElementTag)
      return <Tag {...(p as Record<string, unknown>)} />
    }
    return <output {...(p as ElementPropsOf<'output'>)} />
  }

  return (
    <Render
      aria-live={props['aria-live'] ?? 'off'}
      for={outputFor()}
      data-dragging={state().dragging ? '' : undefined}
      data-orientation={state().orientation}
      data-disabled={state().disabled ? '' : undefined}
      data-valid={state().valid === true ? '' : undefined}
      data-invalid={state().valid === false ? '' : undefined}
      data-touched={state().touched ? '' : undefined}
      data-dirty={state().dirty ? '' : undefined}
      data-focused={state().focused ? '' : undefined}
      {...rest}
      class={typeof props.class === 'function' ? props.class(state()) : props.class}
      style={typeof props.style === 'function' ? props.style(state()) : props.style}
    >
      {renderedChildren()}
    </Render>
  )
}

export namespace SliderValue {
  export type State = SliderValueState
  export type Props = SliderValueProps
}
