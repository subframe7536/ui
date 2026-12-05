import { Checkbox } from '@subf/ui/checkbox'
import { CheckboxGroup } from '@subf/ui/checkbox-group'
import { For } from 'solid-js'

const FRUITS = ['apple', 'banana', 'cherry']

export function CheckboxGroupBasicDemo() {
  return (
    <CheckboxGroup
      aria-label="Favorite fruits"
      defaultValue={['apple']}
      allValues={FRUITS}
      class="flex flex-col gap-2 text-sm text-neutral-800 dark:text-neutral-200"
    >
      <label class="inline-flex cursor-pointer items-center gap-2 font-medium">
        <Checkbox.Root
          parent
          class="flex h-4 w-4 items-center justify-center rounded border border-neutral-400 data-[checked]:bg-neutral-900 data-[indeterminate]:bg-neutral-900 data-[checked]:text-white data-[indeterminate]:text-white dark:border-neutral-600 dark:data-[checked]:bg-neutral-100 dark:data-[indeterminate]:bg-neutral-100 dark:data-[checked]:text-neutral-900 dark:data-[indeterminate]:text-neutral-900"
        >
          <Checkbox.Indicator
            render={(props, state) => <span {...props}>{state.indeterminate ? '−' : '✓'}</span>}
          />
        </Checkbox.Root>
        All fruits
      </label>
      <div class="ml-5 flex flex-col gap-1.5">
        <For each={FRUITS}>
          {(fruit) => (
            <label class="inline-flex cursor-pointer items-center gap-2 capitalize">
              <Checkbox.Root
                value={fruit}
                class="flex h-4 w-4 items-center justify-center rounded border border-neutral-400 data-[checked]:bg-neutral-900 data-[checked]:text-white dark:border-neutral-600 dark:data-[checked]:bg-neutral-100 dark:data-[checked]:text-neutral-900"
              >
                <Checkbox.Indicator>✓</Checkbox.Indicator>
              </Checkbox.Root>
              {fruit}
            </label>
          )}
        </For>
      </div>
    </CheckboxGroup>
  )
}
