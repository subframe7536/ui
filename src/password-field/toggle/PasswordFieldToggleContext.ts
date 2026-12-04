import type { Accessor } from 'solid-js'

import { createContextProvider } from '../../internals/create-context-provider'

/**
 * Whether the toggle should ignore user interaction.
 */
export const [PasswordFieldToggleContextProvider, , useOptionalPasswordFieldToggleContext] =
  createContextProvider<Accessor<boolean>>('PasswordFieldToggle')

export const PasswordFieldToggleContext = PasswordFieldToggleContextProvider
