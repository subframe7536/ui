import type { Accessor } from 'solid-js'

import { createContextProvider } from '../../internals/create-context-provider'
import type { CalendarView, CalendarYearMonth } from '../utils/types'

export interface CalendarGridContextValue {
  readonly view: Accessor<CalendarView>
  readonly monthIndex: Accessor<number>
  readonly month: Accessor<CalendarYearMonth>
}

const [CalendarGridContextProvider, useCalendarGridContext] =
  createContextProvider<CalendarGridContextValue>('CalendarGrid')

export { CalendarGridContextProvider, useCalendarGridContext }
