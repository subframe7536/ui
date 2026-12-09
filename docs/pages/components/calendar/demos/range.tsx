import { Calendar, formatCalendarDate } from '@subf/ui/calendar'
import type { CalendarDate, CalendarDateRange } from '@subf/ui/calendar'
import { For, createSignal } from 'solid-js'

const TODAY: CalendarDate = { year: 2026, month: 12, day: 9 }

const NAV_BTN =
  'inline-flex h-8 w-8 items-center justify-center rounded-md border border-neutral-200 text-sm text-neutral-700 hover:bg-neutral-100 disabled:pointer-events-none disabled:opacity-40 dark:border-neutral-800 dark:text-neutral-300 dark:hover:bg-neutral-800'

const CELL_BTN =
  'inline-flex h-9 w-9 items-center justify-center rounded-md text-sm text-neutral-900 transition-colors hover:bg-neutral-100 focus-visible:outline-2 focus-visible:outline-neutral-950 data-[outside-month]:text-neutral-400 data-[in-range]:rounded-none data-[in-range]:bg-neutral-100 data-[highlighted]:bg-neutral-100 data-[range-start]:rounded-l-md data-[range-start]:bg-neutral-900 data-[range-start]:text-white data-[range-end]:rounded-r-md data-[range-end]:bg-neutral-900 data-[range-end]:text-white dark:text-neutral-100 dark:hover:bg-neutral-800 dark:focus-visible:outline-white dark:data-[outside-month]:text-neutral-600 dark:data-[in-range]:bg-neutral-800 dark:data-[highlighted]:bg-neutral-800 dark:data-[range-start]:bg-white dark:data-[range-start]:text-neutral-950 dark:data-[range-end]:bg-white dark:data-[range-end]:text-neutral-950'

export function CalendarRangeDemo() {
  const [range, setRange] = createSignal<CalendarDateRange | null>({
    start: { year: 2026, month: 12, day: 10 },
    end: { year: 2026, month: 12, day: 16 },
  })

  return (
    <div class="flex flex-col items-start gap-3">
      <Calendar.Root
        mode="range"
        today={TODAY}
        locale="en-US"
        value={range()}
        onValueChange={setRange}
        class="inline-block rounded-lg border border-neutral-200 bg-white p-4 shadow-sm dark:border-neutral-800 dark:bg-neutral-950"
      >
        {(calendar) => (
          <>
            <Calendar.Header class="mb-3 flex items-center justify-between gap-2">
              <Calendar.PrevTrigger class={NAV_BTN}>‹</Calendar.PrevTrigger>
              <Calendar.Heading class="text-sm font-semibold text-neutral-900 dark:text-neutral-100" />
              <Calendar.NextTrigger class={NAV_BTN}>›</Calendar.NextTrigger>
            </Calendar.Header>

            <Calendar.Grid class="border-collapse">
              <Calendar.GridHead>
                <Calendar.GridHeadRow>
                  <For each={calendar.weekdays()}>
                    {(day) => (
                      <Calendar.HeadCell
                        weekday={day}
                        class="h-8 w-9 text-center text-xs font-medium text-neutral-500 dark:text-neutral-400"
                      />
                    )}
                  </For>
                </Calendar.GridHeadRow>
              </Calendar.GridHead>
              <Calendar.GridBody>
                <For each={calendar.months()[0]!.weeks}>
                  {(week) => (
                    <Calendar.GridRow>
                      <For each={week.days}>
                        {(date) => (
                          <Calendar.Cell date={date} class="p-0 text-center">
                            <Calendar.CellTrigger class={CELL_BTN} />
                          </Calendar.Cell>
                        )}
                      </For>
                    </Calendar.GridRow>
                  )}
                </For>
              </Calendar.GridBody>
            </Calendar.Grid>
          </>
        )}
      </Calendar.Root>

      <div class="text-xs text-neutral-600 dark:text-neutral-400">
        Range:{' '}
        {range()
          ? `${formatCalendarDate(range()!.start)} → ${range()!.end ? formatCalendarDate(range()!.end!) : '…'}`
          : 'None'}
      </div>
    </div>
  )
}
