import { useCalendarRootContext } from './root/CalendarRootContext'
import type { CalendarInstance } from './root/CalendarRootContext'

/**
 * Returns the reactive `CalendarInstance` for the nearest `<Calendar.Root>` ancestor.
 *
 * Must be called inside `<Calendar.Root>`.
 */
export function useCalendar(): CalendarInstance {
  return useCalendarRootContext().instance
}
