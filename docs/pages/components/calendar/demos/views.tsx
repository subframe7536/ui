import { Calendar } from '@subf/ui/calendar'
import type { CalendarDate } from '@subf/ui/calendar'
import { For } from 'solid-js'

const TODAY: CalendarDate = { year: 2026, month: 12, day: 9 }

const NAV_BTN =
  'inline-flex h-8 w-8 items-center justify-center rounded-md border border-neutral-200 text-sm text-neutral-700 hover:bg-neutral-100 disabled:pointer-events-none disabled:opacity-40 dark:border-neutral-800 dark:text-neutral-300 dark:hover:bg-neutral-800'

const DAY_BTN =
  'inline-flex h-9 w-9 items-center justify-center rounded-md text-sm text-neutral-900 transition-colors hover:bg-neutral-100 focus-visible:outline-2 focus-visible:outline-neutral-950 data-[outside-month]:text-neutral-400 data-[selected]:bg-neutral-900 data-[selected]:text-white dark:text-neutral-100 dark:hover:bg-neutral-800 dark:focus-visible:outline-white dark:data-[outside-month]:text-neutral-600 dark:data-[selected]:bg-white dark:data-[selected]:text-neutral-950'

const PERIOD_BTN =
  'inline-flex h-10 w-20 items-center justify-center rounded-md text-sm text-neutral-900 transition-colors hover:bg-neutral-100 focus-visible:outline-2 focus-visible:outline-neutral-950 data-[selected]:bg-neutral-900 data-[selected]:text-white data-[today]:font-semibold dark:text-neutral-100 dark:hover:bg-neutral-800 dark:focus-visible:outline-white dark:data-[selected]:bg-white dark:data-[selected]:text-neutral-950'

export function CalendarViewsDemo() {
  return (
    <Calendar.Root
      today={TODAY}
      defaultValue={TODAY}
      locale="en-US"
      class="inline-block rounded-lg border border-neutral-200 bg-white p-4 shadow-sm dark:border-neutral-800 dark:bg-neutral-950"
    >
      {(calendar) => (
        <>
          <Calendar.Header class="mb-3 flex items-center justify-between gap-2">
            <Calendar.PrevTrigger class={NAV_BTN}>‹</Calendar.PrevTrigger>
            <Calendar.ViewTrigger class="rounded-md px-2.5 py-1 text-sm font-semibold text-neutral-900 hover:bg-neutral-100 disabled:pointer-events-none disabled:opacity-60 dark:text-neutral-100 dark:hover:bg-neutral-800" />
            <Calendar.NextTrigger class={NAV_BTN}>›</Calendar.NextTrigger>
          </Calendar.Header>

          <Calendar.Grid view="day" class="border-collapse">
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
                        <Calendar.Cell date={date} class="p-0.5 text-center">
                          <Calendar.CellTrigger class={DAY_BTN} />
                        </Calendar.Cell>
                      )}
                    </For>
                  </Calendar.GridRow>
                )}
              </For>
            </Calendar.GridBody>
          </Calendar.Grid>

          <Calendar.Grid view="month" class="border-collapse">
            <Calendar.GridBody>
              <For each={calendar.monthRows()}>
                {(row) => (
                  <Calendar.GridRow>
                    <For each={row}>
                      {(item) => (
                        <Calendar.Cell date={item.date} class="p-1 text-center">
                          <Calendar.CellTrigger class={PERIOD_BTN}>
                            {item.shortLabel}
                          </Calendar.CellTrigger>
                        </Calendar.Cell>
                      )}
                    </For>
                  </Calendar.GridRow>
                )}
              </For>
            </Calendar.GridBody>
          </Calendar.Grid>

          <Calendar.Grid view="year" class="border-collapse">
            <Calendar.GridBody>
              <For each={calendar.yearRows()}>
                {(row) => (
                  <Calendar.GridRow>
                    <For each={row}>
                      {(item) => (
                        <Calendar.Cell date={item.date} class="p-1 text-center">
                          <Calendar.CellTrigger class={PERIOD_BTN}>
                            {item.label}
                          </Calendar.CellTrigger>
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
  )
}
