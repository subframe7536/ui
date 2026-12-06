import type { JSX } from '@solidjs/web'
import { omit } from 'solid-js'

import { VISUALLY_HIDDEN_INPUT_STYLE } from './utils'

export interface HiddenInputProps extends Omit<JSX.InputHTMLAttributes<HTMLInputElement>, 'style'> {
  style?: JSX.CSSProperties
  visuallyHidden?: boolean
}

export function HiddenInput(props: HiddenInputProps): JSX.Element {
  const rest = omit(props, 'style', 'visuallyHidden')

  return (
    <input
      {...rest}
      style={
        props.visuallyHidden === false
          ? props.style
          : {
              ...VISUALLY_HIDDEN_INPUT_STYLE,
              ...props.style,
            }
      }
    />
  )
}
