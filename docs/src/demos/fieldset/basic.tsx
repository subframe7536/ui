import { Field } from '@subf/ui/field'
import { Fieldset } from '@subf/ui/fieldset'

export function FieldsetBasicDemo() {
  return (
    <Fieldset.Root class="flex w-full max-w-xs flex-col gap-3 rounded-lg border border-zinc-200 p-4 dark:border-zinc-800">
      <Fieldset.Legend class="text-sm font-semibold text-zinc-900 dark:text-zinc-100">
        Billing details
      </Fieldset.Legend>
      <Field.Root name="company" class="flex flex-col gap-1">
        <Field.Label class="text-xs font-medium text-zinc-700 dark:text-zinc-300">
          Company
        </Field.Label>
        <Field.Control
          placeholder="Acme Inc."
          class="h-9 rounded-md border border-zinc-300 bg-transparent px-3 text-sm dark:border-zinc-700"
        />
      </Field.Root>
    </Fieldset.Root>
  )
}
