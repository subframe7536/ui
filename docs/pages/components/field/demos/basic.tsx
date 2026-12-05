import { Field } from '@subf/ui/field'

export function FieldBasicDemo() {
  return (
    <Field.Root name="name" class="flex w-full max-w-xs flex-col gap-1.5">
      <Field.Label class="text-sm font-medium text-zinc-900 dark:text-zinc-100">Name</Field.Label>
      <Field.Control
        required
        placeholder="Required"
        class="h-9 rounded-md border border-zinc-300 bg-transparent px-3 text-sm dark:border-zinc-700"
      />
      <Field.Error class="text-xs text-red-600 dark:text-red-400" match="valueMissing">
        Please enter your name.
      </Field.Error>
      <Field.Description class="text-xs text-zinc-500 dark:text-zinc-400">
        Visible on your profile.
      </Field.Description>
    </Field.Root>
  )
}
