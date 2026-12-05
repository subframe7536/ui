import { Checkbox } from '@subf/ui/checkbox'
import { CheckboxGroup } from '@subf/ui/checkbox-group'
import { For, createSignal, Show } from 'solid-js'

const APPLES = ['fuji-apple', 'gala-apple', 'granny-smith-apple']

export function CheckboxGroupParentDemo() {
  const [value, setValue] = createSignal<Array<string>>(['fuji-apple'])

  return (
    <CheckboxGroup
      aria-labelledby="apples-caption"
      value={value()}
      onValueChange={(next) => setValue(next)}
      allValues={APPLES}
      class="flex flex-col gap-2"
    >
      <label
        id="apples-caption"
        class="flex cursor-pointer items-center gap-2 text-sm font-medium text-neutral-900 dark:text-neutral-100"
      >
        <Checkbox.Root
          parent
          class="flex size-4 items-center justify-center rounded border border-neutral-300 bg-white data-[checked]:(border-neutral-900 bg-neutral-900 text-white) data-[indeterminate]:(border-neutral-900 bg-neutral-900 text-white) dark:border-neutral-700 dark:bg-neutral-900 dark:data-[checked]:(border-neutral-100 bg-neutral-100 text-neutral-900) dark:data-[indeterminate]:(border-neutral-100 bg-neutral-100 text-neutral-900)"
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
        Apples
      </label>

      <div class="ml-5 flex flex-col gap-1.5">
        <For each={APPLES}>
          {(apple) => (
            <label class="flex cursor-pointer items-center gap-2 text-sm text-neutral-700 dark:text-neutral-300">
              <Checkbox.Root
                value={apple}
                class="flex size-4 items-center justify-center rounded border border-neutral-300 bg-white data-[checked]:(border-neutral-900 bg-neutral-900 text-white) dark:border-neutral-700 dark:bg-neutral-900 dark:data-[checked]:(border-neutral-100 bg-neutral-100 text-neutral-900)"
              >
                <Checkbox.Indicator>
                  <span class="i-lucide:check block size-3" />
                </Checkbox.Indicator>
              </Checkbox.Root>
              {apple.replaceAll('-', ' ')}
            </label>
          )}
        </For>
      </div>
    </CheckboxGroup>
  )
}
