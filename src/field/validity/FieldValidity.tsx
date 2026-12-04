import type { JSX } from '@solidjs/web'
import { createMemo } from 'solid-js'

import { useFieldRootContext } from '../../internals/field-root-context'
import type { FieldValidityData } from '../../internals/field-root-context'
import { createTransitionStatus } from '../../internals/transition-status'
import type { TransitionStatus } from '../../internals/transition-status'
import { getCombinedFieldValidityData } from '../utils/getCombinedFieldValidityData'

export interface FieldValidityState extends Omit<FieldValidityData, 'state'> {
  /**
   * The validity state.
   */
  validity: FieldValidityData['state']
  /**
   * The transition status of the component.
   */
  transitionStatus: TransitionStatus
}

export interface FieldValidityProps {
  /**
   * A function that accepts the field validity state as an argument.
   */
  children: (state: FieldValidityState) => JSX.Element
}

/**
 * Used to display a custom message based on the field's validity.
 * Requires `children` to be a function that accepts field validity state as an argument.
 *
 * Documentation: [Base UI Field](https://base-ui.com/react/components/field)
 */
export function FieldValidity(props: FieldValidityProps): JSX.Element {
  const { validityData, invalid } = useFieldRootContext(false)

  const combinedFieldValidityData = createMemo(() =>
    getCombinedFieldValidityData(validityData(), invalid()),
  )
  const isInvalid = () => combinedFieldValidityData().state.valid === false
  const { transitionStatus } = createTransitionStatus({ open: isInvalid })

  const fieldValidityState = createMemo<FieldValidityState>(() => {
    const combined = combinedFieldValidityData()
    return {
      ...combined,
      validity: combined.state,
      transitionStatus: transitionStatus(),
    }
  })

  return <>{props.children(fieldValidityState())}</>
}

export namespace FieldValidity {
  export type State = FieldValidityState
  export type Props = FieldValidityProps
}
