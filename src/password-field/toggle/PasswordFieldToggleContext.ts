import { createContextProvider } from '../../internals/create-context-provider'

export interface PasswordFieldToggleContextValue {
  readonly disabled: boolean
}

export const [PasswordFieldToggleProvider, usePasswordFieldToggleContext] =
  createContextProvider<PasswordFieldToggleContextValue>('PasswordFieldToggle', { optional: true })
