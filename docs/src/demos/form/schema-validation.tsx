import { Field } from '@subf/ui/field'
import { Form } from '@subf/ui/form'
import type { FormErrors } from '@subf/ui/form'
import { Show, createSignal } from 'solid-js'

function validateSchema(values: { name?: string; age?: string }): FormErrors {
  const errs: FormErrors = {}
  if (!values.name || values.name.trim().length < 2) {
    errs.name = 'Name must be at least 2 characters.'
  }
  const age = Number(values.age)
  if (!values.age || Number.isNaN(age) || age < 18) {
    errs.age = 'Age must be 18 or older.'
  }
  return errs
}

export function FormSchemaValidationDemo() {
  const [errors, setErrors] = createSignal<FormErrors>({})
  const [submitted, setSubmitted] = createSignal('')

  return (
    <Form<{ name: string; age: string }>
      errors={errors()}
      onClearErrors={(next) => setErrors(next)}
      onFormSubmit={(values) => {
        const nextErrors = validateSchema(values)
        if (Object.keys(nextErrors).length > 0) {
          setErrors(nextErrors)
          setSubmitted('')
          return
        }
        setSubmitted(`Validated: ${values.name} (${values.age})`)
      }}
      class="flex w-full max-w-xs flex-col gap-3"
    >
      <Field.Root name="name" class="flex flex-col gap-1">
        <Field.Label class="text-sm font-medium text-neutral-900 dark:text-neutral-100">
          Name
        </Field.Label>
        <Field.Control
          placeholder="Ada Lovelace"
          class="h-9 rounded-lg border border-neutral-300 bg-white px-3 text-sm text-neutral-900 outline-none focus:border-neutral-900 dark:border-neutral-700 dark:bg-neutral-950 dark:text-neutral-100 dark:focus:border-neutral-300"
        />
        <Field.Error class="text-xs text-red-600 dark:text-red-400" />
      </Field.Root>

      <Field.Root name="age" class="flex flex-col gap-1">
        <Field.Label class="text-sm font-medium text-neutral-900 dark:text-neutral-100">
          Age
        </Field.Label>
        <Field.Control
          type="number"
          placeholder="21"
          class="h-9 rounded-lg border border-neutral-300 bg-white px-3 text-sm text-neutral-900 outline-none focus:border-neutral-900 dark:border-neutral-700 dark:bg-neutral-950 dark:text-neutral-100 dark:focus:border-neutral-300"
        />
        <Field.Error class="text-xs text-red-600 dark:text-red-400" />
      </Field.Root>

      <button
        type="submit"
        class="inline-flex h-9 items-center justify-center rounded-lg bg-neutral-900 px-4 text-sm font-medium text-white dark:bg-neutral-100 dark:text-neutral-900"
      >
        Validate & Submit
      </button>
      <Show when={submitted()}>
        <p class="text-xs text-emerald-600 dark:text-emerald-400">{submitted()}</p>
      </Show>
    </Form>
  )
}
