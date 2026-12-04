import { Checkbox } from '@subf/ui/checkbox'
import { CheckboxGroup } from '@subf/ui/checkbox-group'
import { For, createSignal, Show } from 'solid-js'

const MAIN_PERMISSIONS = ['view-dashboard', 'manage-users', 'access-reports']
const USER_MANAGEMENT = ['create-user', 'edit-user', 'delete-user']

export function CheckboxGroupNestedDemo() {
  const [mainValue, setMainValue] = createSignal<Array<string>>(['view-dashboard'])
  const [managementValue, setManagementValue] = createSignal<Array<string>>(['create-user'])

  const isManagementIndeterminate = () =>
    managementValue().length > 0 && managementValue().length < USER_MANAGEMENT.length

  return (
    <CheckboxGroup
      aria-labelledby="permissions-caption"
      value={mainValue()}
      onValueChange={(next) => {
        if (next.includes('manage-users') && !mainValue().includes('manage-users')) {
          setManagementValue(USER_MANAGEMENT)
        } else if (!next.includes('manage-users') && mainValue().includes('manage-users')) {
          setManagementValue([])
        }
        setMainValue(next)
      }}
      allValues={MAIN_PERMISSIONS}
      class="flex flex-col gap-2"
    >
      <label
        id="permissions-caption"
        class="flex cursor-pointer items-center gap-2 text-sm font-medium text-neutral-900 dark:text-neutral-100"
      >
        <Checkbox.Root
          parent
          indeterminate={
            isManagementIndeterminate() ||
            (mainValue().length > 0 && mainValue().length < MAIN_PERMISSIONS.length)
          }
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
        User permissions
      </label>

      <div class="ml-5 flex flex-col gap-1.5">
        <label class="flex cursor-pointer items-center gap-2 text-sm text-neutral-700 dark:text-neutral-300">
          <Checkbox.Root
            value="view-dashboard"
            class="flex size-4 items-center justify-center rounded border border-neutral-300 bg-white data-[checked]:(border-neutral-900 bg-neutral-900 text-white) dark:border-neutral-700 dark:bg-neutral-900 dark:data-[checked]:(border-neutral-100 bg-neutral-100 text-neutral-900)"
          >
            <Checkbox.Indicator>
              <span class="i-lucide:check block size-3" />
            </Checkbox.Indicator>
          </Checkbox.Root>
          View dashboard
        </label>

        <CheckboxGroup
          aria-labelledby="manage-users-caption"
          value={managementValue()}
          onValueChange={(next) => {
            setManagementValue(next)
            if (next.length === USER_MANAGEMENT.length) {
              setMainValue((prev) =>
                prev.includes('manage-users') ? prev : [...prev, 'manage-users'],
              )
            } else {
              setMainValue((prev) => prev.filter((item) => item !== 'manage-users'))
            }
          }}
          allValues={USER_MANAGEMENT}
          class="flex flex-col gap-1.5"
        >
          <label
            id="manage-users-caption"
            class="flex cursor-pointer items-center gap-2 text-sm text-neutral-700 dark:text-neutral-300"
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
            Manage users
          </label>

          <div class="ml-5 flex flex-col gap-1.5">
            <For each={USER_MANAGEMENT}>
              {(perm) => (
                <label class="flex cursor-pointer items-center gap-2 text-sm text-neutral-600 dark:text-neutral-400">
                  <Checkbox.Root
                    value={perm}
                    class="flex size-4 items-center justify-center rounded border border-neutral-300 bg-white data-[checked]:(border-neutral-900 bg-neutral-900 text-white) dark:border-neutral-700 dark:bg-neutral-900 dark:data-[checked]:(border-neutral-100 bg-neutral-100 text-neutral-900)"
                  >
                    <Checkbox.Indicator>
                      <span class="i-lucide:check block size-3" />
                    </Checkbox.Indicator>
                  </Checkbox.Root>
                  {perm.replaceAll('-', ' ')}
                </label>
              )}
            </For>
          </div>
        </CheckboxGroup>

        <label class="flex cursor-pointer items-center gap-2 text-sm text-neutral-700 dark:text-neutral-300">
          <Checkbox.Root
            value="access-reports"
            class="flex size-4 items-center justify-center rounded border border-neutral-300 bg-white data-[checked]:(border-neutral-900 bg-neutral-900 text-white) dark:border-neutral-700 dark:bg-neutral-900 dark:data-[checked]:(border-neutral-100 bg-neutral-100 text-neutral-900)"
          >
            <Checkbox.Indicator>
              <span class="i-lucide:check block size-3" />
            </Checkbox.Indicator>
          </Checkbox.Root>
          Access reports
        </label>
      </div>
    </CheckboxGroup>
  )
}
