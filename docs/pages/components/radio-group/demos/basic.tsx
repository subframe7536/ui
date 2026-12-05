import { Radio } from '@subf/ui/radio'
import { RadioGroup } from '@subf/ui/radio-group'
import { For } from 'solid-js'

const PLANS = [
  { value: 'starter', label: 'Starter' },
  { value: 'pro', label: 'Pro' },
  { value: 'enterprise', label: 'Enterprise' },
]

export function RadioGroupBasicDemo() {
  return (
    <RadioGroup
      aria-label="Subscription plan"
      defaultValue="pro"
      class="flex flex-col gap-2 text-sm text-neutral-800 dark:text-neutral-200"
    >
      <For each={PLANS}>
        {(plan) => (
          <label class="inline-flex cursor-pointer items-center gap-2.5">
            <Radio.Root
              value={plan.value}
              class="flex h-4 w-4 items-center justify-center rounded-full border border-neutral-400 data-[checked]:border-neutral-900 dark:border-neutral-600 dark:data-[checked]:border-neutral-100"
            >
              <Radio.Indicator class="h-2 w-2 rounded-full bg-neutral-900 dark:bg-neutral-100" />
            </Radio.Root>
            {plan.label}
          </label>
        )}
      </For>
    </RadioGroup>
  )
}
