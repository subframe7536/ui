import { createMemo, createSignal, latest, untrack } from 'solid-js'
import type { Accessor } from 'solid-js'

export interface CancelableDetails {
  readonly isCanceled?: boolean
}

export interface CreateControllableValueOptions<
  T,
  TDetails extends CancelableDetails = CancelableDetails,
> {
  value: Accessor<T | undefined>
  defaultValue: Accessor<T>
  onChange?: (value: T, eventDetails: TDetails) => void
  equals?: (prev: T, next: T) => boolean
}

type ControllableValueUpdate<T> = T | ((previous: T) => T)

function resolveUpdate<T>(update: ControllableValueUpdate<T>, previous: T): T {
  return typeof update === 'function' ? (update as (previous: T) => T)(previous) : update
}

export function createControllableValue<T, TDetails extends CancelableDetails = CancelableDetails>(
  options: CreateControllableValueOptions<T, TDetails>,
) {
  const equals = options.equals ?? Object.is
  const initialDefaultValue = untrack(options.defaultValue)
  let latestUncontrolled = initialDefaultValue
  const [uncontrolledValue, setUncontrolledValue] = createSignal<T>(
    (typeof initialDefaultValue === 'function'
      ? () => initialDefaultValue
      : initialDefaultValue) as never,
    { equals },
  )

  const value = createMemo<T>(
    () => {
      const controlled = options.value()
      return controlled === undefined ? uncontrolledValue() : controlled
    },
    { equals },
  )

  function setValue(update: ControllableValueUpdate<T>, eventDetails?: TDetails): boolean {
    const controlled = untrack(() => latest(options.value))
    if (controlled !== undefined) {
      const nextValue = resolveUpdate(update, controlled)
      if (!equals(controlled, nextValue)) {
        untrack(() => options.onChange?.(nextValue, eventDetails as TDetails))
        return !eventDetails?.isCanceled
      }
      return false
    }

    const previous = latestUncontrolled
    const nextValue = resolveUpdate(update, previous)
    if (equals(previous, nextValue)) {
      return false
    }

    untrack(() => options.onChange?.(nextValue, eventDetails as TDetails))
    if (eventDetails?.isCanceled) {
      return false
    }

    latestUncontrolled = nextValue
    setUncontrolledValue(() => nextValue)
    return true
  }

  return [value, setValue] as const
}
