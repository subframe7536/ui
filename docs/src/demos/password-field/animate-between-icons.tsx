import { PasswordField } from '@subf/ui/password-field'

export function PasswordFieldAnimateBetweenIconsDemo() {
  return (
    <PasswordField.Root class="w-full max-w-xs">
      <PasswordField.Group class="flex h-10 items-center rounded-lg border border-neutral-300 bg-white px-3 focus-within:border-neutral-900 dark:border-neutral-700 dark:bg-neutral-950 dark:focus-within:border-neutral-300">
        <PasswordField.Input
          placeholder="Enter password"
          defaultValue="solidjs-2.0"
          class="flex-1 bg-transparent text-sm text-neutral-900 outline-none dark:text-neutral-100"
        />
        <PasswordField.Toggle
          aria-label="Toggle password visibility"
          class="relative flex size-7 items-center justify-center rounded-md text-neutral-600 hover:bg-neutral-100 dark:text-neutral-400 dark:hover:bg-neutral-900"
        >
          <PasswordField.ToggleIndicator
            match="hidden"
            class="transition-all duration-150 data-[starting-style]:(scale-75 opacity-0) data-[ending-style]:(scale-75 opacity-0)"
          >
            <span class="i-lucide:eye-off block size-4" />
          </PasswordField.ToggleIndicator>
          <PasswordField.ToggleIndicator
            match="revealed"
            class="transition-all duration-150 data-[starting-style]:(scale-75 opacity-0) data-[ending-style]:(scale-75 opacity-0)"
          >
            <span class="i-lucide:eye block size-4" />
          </PasswordField.ToggleIndicator>
        </PasswordField.Toggle>
      </PasswordField.Group>
    </PasswordField.Root>
  )
}
