import { dynamic } from '@solidjs/web'
import type { JSX } from '@solidjs/web'
import { omit, untrack } from 'solid-js'

import type {
  BaseUIComponentProps,
  ElementPropsOf,
  IntrinsicElementTag,
  RenderElementProps,
} from '../../internals/types'
import type { SliderRootState } from '../root/SliderRoot'
import { useSliderRootContext } from '../root/SliderRootContext'
import { valueToPercent } from '../utils/helpers'

function getIndicatorStyles(
  vertical: boolean,
  range: boolean,
  inset: boolean,
  start: number | undefined,
  end: number | undefined,
): JSX.CSSProperties {
  const styles: JSX.CSSProperties & Record<string, unknown> = {
    visibility:
      inset && (start === undefined || (range && end === undefined)) ? 'hidden' : undefined,
    position: vertical ? 'absolute' : 'relative',
    [vertical ? 'width' : 'height']: 'inherit',
  }

  let startValue = `${start ?? 0}%`
  let sizeValue = `${(end ?? 0) - (start ?? 0)}%`

  if (inset) {
    styles['--start-position'] = startValue
    startValue = 'var(--start-position)'

    if (range) {
      styles['--relative-size'] = sizeValue
      sizeValue = 'var(--relative-size)'
    }
  }

  styles[vertical ? 'bottom' : 'inset-inline-start'] = range ? startValue : '0'
  styles[vertical ? 'height' : 'width'] = range ? sizeValue : startValue

  return styles
}

export interface SliderIndicatorState extends SliderRootState {}

export interface SliderIndicatorProps extends BaseUIComponentProps<'div', SliderIndicatorState> {}

/**
 * Visualizes the current value of the slider.
 * Renders a `<div>` element.
 *
 * Documentation: [Base UI Slider](https://base-ui.com/react/components/slider)
 */
export function SliderIndicator(props: SliderIndicatorProps): JSX.Element {
  const { indicatorPosition, inset, max, min, orientation, state, values } = useSliderRootContext()

  const computedStyle = (): JSX.CSSProperties => {
    const vertical = orientation() === 'vertical'
    const currentValues = values()
    const range = currentValues.length > 1
    const isInset = inset()
    const pos = indicatorPosition()
    const start = isInset ? pos[0] : valueToPercent(currentValues[0]!, min(), max())
    const end = isInset
      ? pos[1]
      : valueToPercent(currentValues[currentValues.length - 1]!, min(), max())
    return getIndicatorStyles(vertical, range, isInset, start, end)
  }

  const resolvedStyle = (): JSX.CSSProperties | string => {
    const base = computedStyle()
    const userStyle = typeof props.style === 'function' ? props.style(state()) : props.style
    if (typeof userStyle === 'string') {
      const baseCss = Object.entries(base)
        .filter(([, v]) => v !== undefined)
        .map(([k, v]) => `${k}:${v}`)
        .join(';')
      return `${baseCss};${userStyle}`
    }
    return {
      ...base,
      ...userStyle,
    }
  }

  const rest = omit(props, 'render', 'class', 'style')

  const Render = (p: RenderElementProps<'div'>): JSX.Element => {
    if (typeof props.render === 'function') {
      return untrack(() =>
        (props.render as (p: Record<string, unknown>, s: SliderIndicatorState) => JSX.Element)(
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
    <Render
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
      style={resolvedStyle()}
    />
  )
}

export namespace SliderIndicator {
  export type State = SliderIndicatorState
  export type Props = SliderIndicatorProps
}
