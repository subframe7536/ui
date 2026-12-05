import { Checkbox } from '@subf/ui/checkbox'
import { CheckboxGroup } from '@subf/ui/checkbox-group'
import { For, Show } from 'solid-js'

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
          class="flex size-4 items-center justify-center rounded border border-neutral-400 data-[checked]:(border-neutral-900 bg-neutral-900 text-white) data-[indeterminate]:(border-neutral-900 bg-neutral-900 text-white) dark:border-neutral-600 dark:data-[checked]:(border-neutral-100 bg-neutral-100 text-neutral-900) dark:data-[indeterminate]:(border-neutral-100 bg-neutral-100 text-neutral-900)"
        >
          <Checkbox.Indicator
            render={(props, state) => (
              <span {...props}>
                <Show
                  when={state.indeterminate}
                  fallback={<span class="i-lucide:check block size-3" />}
                >
                  <span class="i-lucide:minus block size-3" />
                </Show>
              </span>
            )}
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
                class="flex size-4 items-center justify-center rounded border border-neutral-400 data-[checked]:(border-neutral-900 bg-neutral-900 text-white) dark:border-neutral-600 dark:data-[checked]:(border-neutral-100 bg-neutral-100 text-neutral-900)"
              >
                <Checkbox.Indicator>
                  <span class="i-lucide:check block size-3" />
                </Checkbox.Indicator>
              </Checkbox.Root>
              {fruit}
            </label>
          )}
        </For>
      </div>
    </CheckboxGroup>
  )
}
