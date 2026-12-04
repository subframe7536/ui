import { render } from '@solidjs/testing-library'
import { describe, expect, it } from 'vitest'

import {
  useNavigationMenuRootContext,
  useOptionalNavigationMenuRootContext,
} from './NavigationMenuRootContext'

describe('NavigationMenuRootContext', () => {
  it('returns undefined when optional is true outside NavigationMenu.Root', () => {
    let result: unknown = 'unset'
    render(() => {
      result = useNavigationMenuRootContext(true)
      return null
    })
    expect(result).toBeUndefined()
  })

  it('throws a descriptive error when required outside NavigationMenu.Root', () => {
    expect(() =>
      render(() => {
        useNavigationMenuRootContext()
        return null
      }),
    ).toThrow(
      'Base UI: NavigationMenuRootContext is missing. Navigation Menu parts must be placed within <NavigationMenu.Root>.',
    )
  })

  it('returns undefined from useOptionalNavigationMenuRootContext outside provider', () => {
    let result: unknown = 'unset'
    render(() => {
      result = useOptionalNavigationMenuRootContext()
      return null
    })
    expect(result).toBeUndefined()
  })
})
