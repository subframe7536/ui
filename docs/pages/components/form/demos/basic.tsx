import { Button } from '@subf/ui/button'
import { Field } from '@subf/ui/field'
import { Form } from '@subf/ui/form'
import { createSignal, Show } from 'solid-js'

export function FormBasicDemo() {
  const [submitted, setSubmitted] = createSignal<string | null>(null)

  return (
    <Form<{ url: string }>
      class="flex w-full max-w-xs flex-col gap-4"
      onFormSubmit={(values) => setSubmitted(values.url)}
    >
      <Field.Root
        name="url"
        validate={(value) => {
          if (!value) {
            return 'Please enter a URL.'
          }
          return String(value).startsWith('https://') ? null : 'URL must start with https://'
        }}
        class="flex flex-col gap-1.5"
      >
        <Field.Label class="text-sm font-medium text-zinc-900 dark:text-zinc-100">
          Homepage
        </Field.Label>
        <Field.Control
          type="url"
          placeholder="https://example.com"
          class="h-9 rounded-md border border-zinc-300 bg-transparent px-3 text-sm dark:border-zinc-700"
        />
        <Field.Error class="text-xs text-red-600 dark:text-red-400" />
      </Field.Root>
      <Button
        type="submit"
        class="h-9 rounded-md bg-zinc-900 px-3 text-sm font-medium text-white cursor-pointer dark:bg-zinc-100 dark:text-zinc-900"
      >
        Submit
      </Button>
      <Show when={submitted()}>
        <p class="text-xs text-zinc-600 dark:text-zinc-400">Submitted: {submitted()}</p>
      </Show>
    </Form>
  )
}
