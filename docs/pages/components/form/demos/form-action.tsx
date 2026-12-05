import { Field } from '@subf/ui/field'
import { Form } from '@subf/ui/form'
import type { FormErrors } from '@subf/ui/form'
import { Show, createSignal } from 'solid-js'

async function submitUsername(username: string): Promise<{ errors?: FormErrors; ok?: boolean }> {
  await new Promise<void>((resolve) => {
    setTimeout(resolve, 400)
  })
  if (username.trim().toLowerCase() === 'admin') {
    return { errors: { username: 'The username "admin" is reserved.' } }
  }
  return { ok: true }
}

export function FormActionDemo() {
  const [errors, setErrors] = createSignal<FormErrors>({})
  const [pending, setPending] = createSignal(false)
  const [status, setStatus] = createSignal('')

  async function handleFormSubmit(values: { username: string }) {
    setPending(true)
    setStatus('')
    const result = await submitUsername(values.username ?? '')
    setPending(false)
    if (result.errors) {
      setErrors(result.errors)
      return
    }
    setStatus(`Saved username "${values.username}".`)
  }

  return (
    <Form<{ username: string }>
      errors={errors()}
      onClearErrors={(next) => setErrors(next)}
      onFormSubmit={(values) => {
        void handleFormSubmit(values)
      }}
      class="flex w-full max-w-xs flex-col gap-3"
    >
      <Field.Root name="username" class="flex flex-col gap-1">
        <Field.Label class="text-sm font-medium text-neutral-900 dark:text-neutral-100">
          Username
        </Field.Label>
        <Field.Control
          required
          placeholder="Try 'admin' or any other name"
          class="h-9 rounded-lg border border-neutral-300 bg-white px-3 text-sm text-neutral-900 outline-none focus:border-neutral-900 dark:border-neutral-700 dark:bg-neutral-950 dark:text-neutral-100 dark:focus:border-neutral-300"
        />
        <Field.Error class="text-xs text-red-600 dark:text-red-400" />
      </Field.Root>
      <button
        type="submit"
        disabled={pending()}
        class="inline-flex h-9 items-center justify-center rounded-lg bg-neutral-900 px-4 text-sm font-medium text-white disabled:opacity-60 dark:bg-neutral-100 dark:text-neutral-900"
      >
        {pending() ? 'Submitting...' : 'Submit'}
      </button>
      <Show when={status()}>
        <p class="text-xs text-emerald-600 dark:text-emerald-400">{status()}</p>
      </Show>
    </Form>
  )
}
