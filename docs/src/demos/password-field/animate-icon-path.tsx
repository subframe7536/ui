import { PasswordField } from '@subf/ui/password-field'

export function PasswordFieldAnimateIconPathDemo() {
  return (
    <PasswordField.Root class="w-full max-w-xs">
      <PasswordField.Group class="flex h-10 items-center rounded-lg border border-neutral-300 bg-white px-3 focus-within:border-neutral-900 dark:border-neutral-700 dark:bg-neutral-950 dark:focus-within:border-neutral-300">
        <PasswordField.Input
          placeholder="Enter password"
          defaultValue="s3cr3t-pass"
          class="flex-1 bg-transparent text-sm text-neutral-900 outline-none dark:text-neutral-100"
        />
        <PasswordField.Toggle
          aria-label="Toggle password visibility"
          class="flex size-7 items-center justify-center rounded-md text-neutral-600 hover:bg-neutral-100 dark:text-neutral-400 dark:hover:bg-neutral-900"
        >
          <PasswordField.ToggleIndicator class="group flex items-center justify-center">
            <svg viewBox="0 0 24 24" class="size-4 fill-none stroke-current" stroke-width="2">
              <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7Z" />
              <circle cx="12" cy="12" r="3" />
              <path
                d="M3 3l18 18"
                class="transition-opacity duration-200 group-data-[revealed]:opacity-0"
              />
            </svg>
          </PasswordField.ToggleIndicator>
        </PasswordField.Toggle>
      </PasswordField.Group>
    </PasswordField.Root>
  )
}
