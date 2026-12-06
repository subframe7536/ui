import type { JSX } from '@solidjs/web'

import { Render } from '../../internals/render'
import type { BaseUIComponentProps } from '../../internals/types'
import type { MeterRootState } from '../root/MeterRoot'

export interface MeterTrackState extends MeterRootState {}

export interface MeterTrackProps extends BaseUIComponentProps<'div', MeterTrackState> {}

/**
 * Contains the meter indicator and represents the entire range of the meter.
 * Renders a `<div>` element.
 *
 * Documentation: [Base UI Meter](https://base-ui.com/react/components/meter)
 */
export function MeterTrack(props: MeterTrackProps): JSX.Element {
  return <Render defaultTag="div" {...props} />
}

export namespace MeterTrack {
  export type State = MeterTrackState
  export type Props = MeterTrackProps
}
