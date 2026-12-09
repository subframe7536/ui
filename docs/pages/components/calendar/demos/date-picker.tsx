import { Calendar, formatCalendarDate } from '@subf/ui/calendar'
import type { CalendarDate } from '@subf/ui/calendar'
import { Popover } from '@subf/ui/popover'
import { For, createSignal } from 'solid-js'

const TODAY: CalendarDate = { year: 2026, month: 12, day: 9 }

const NAV_BTN =
  'inline-flex h-8 w-8 items-center justify-center rounded-md border border-neutral-200 text-sm text-neutral-700 hover:bg-neutral-100 disabled:pointer-events-none disabled:opacity-40 dark:border-neutral-800 dark:text-neutral-300 dark:hover:bg-neutral-800'

const CELL_BTN =
  'inline-flex h-9 w-9 items-center justify-center rounded-md text-sm text-neutral-900 transition-colors hover:bg-neutral-100 focus-visible:outline-2 focus-visible:outline-neutral-950 data-[outside-month]:text-neutral-400 data-[selected]:bg-neutral-900 data-[selected]:text-white dark:text-neutral-100 dark:hover:bg-neutral-800 dark:focus-visible:outline-white dark:data-[outside-month]:text-neutral-600 dark:data-[selected]:bg-white dark:data-[selected]:text-neutral-950'

export function CalendarDatePickerDemo() {
  const [open, setOpen] = createSignal(false)
  const [date, setDate] = createSignal<CalendarDate | null>(TODAY)

  return (
    <Popover.Root open={open()} onOpenChange={setOpen}>
      <Popover.Trigger class="inline-flex h-9 items-center gap-2 rounded-md border border-neutral-300 bg-white px-3 text-sm text-neutral-900 shadow-sm hover:bg-neutral-50 focus-visible:outline-2 focus-visible:outline-neutral-950 dark:border-neutral-700 dark:bg-neutral-950 dark:text-neutral-100 dark:hover:bg-neutral-900 dark:focus-visible:outline-white">
        <span>{date() ? formatCalendarDate(date()!) : 'Pick a date'}</span>
      </Popover.Trigger>

      <Popover.Portal>
        <Popover.Positioner sideOffset={8} align="start">
          <Popover.Popup class="rounded-lg border border-neutral-200 bg-white p-4 shadow-lg dark:border-neutral-800 dark:bg-neutral-950">
            <Calendar.Root
              today={TODAY}
              locale="en-US"
              value={date()}
              onValueChange={(next) => {
                setDate(next)
                setOpen(false)
              }}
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
                              {(dayDate) => (
                                <Calendar.Cell date={dayDate} class="p-0.5 text-center">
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
          </Popover.Popup>
        </Popover.Positioner>
      </Popover.Portal>
    </Popover.Root>
  )
}
