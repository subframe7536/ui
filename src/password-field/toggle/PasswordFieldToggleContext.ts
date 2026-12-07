import type { Accessor } from 'solid-js'

import { createContextProvider } from '../../internals/create-context-provider'

/**
 * Whether the toggle should ignore user interaction.
 */
export const [PasswordFieldToggleContextProvider, usePasswordFieldToggleContext] =
  createContextProvider<Accessor<boolean>>('PasswordFieldToggle')

export const PasswordFieldToggleContext = PasswordFieldToggleContextProvider

export const useOptionalPasswordFieldToggleContext = () => usePasswordFieldToggleContext(true)
