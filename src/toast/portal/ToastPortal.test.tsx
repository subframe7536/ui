import { cleanup, render, screen } from '@solidjs/testing-library'
import { afterEach, describe, expect, it } from 'vitest'

import { Toast } from '../index'

afterEach(cleanup)

describe('<Toast.Portal />', () => {
  it('renders a div into document.body by default', () => {
    render(() => (
      <Toast.Portal data-testid="portal">
        <span>Portaled Toast</span>
      </Toast.Portal>
    ))

    const portal = screen.getByTestId('portal')
    expect(portal.tagName).toBe('DIV')
    expect(portal.textContent).toBe('Portaled Toast')
    expect(document.body.contains(portal)).toBe(true)
  })

  it('renders into a custom container element', () => {
    const customContainer = document.createElement('div')
    customContainer.id = 'custom-toast-portal'
    document.body.append(customContainer)

    try {
      render(() => (
        <Toast.Portal container={customContainer} data-testid="portal">
          Custom Target
        </Toast.Portal>
      ))

      const portal = screen.getByTestId('portal')
      expect(customContainer.contains(portal)).toBe(true)
    } finally {
      customContainer.remove()
    }
  })

  it('supports function class/style and function render prop', () => {
    render(() => (
      <Toast.Portal
        data-testid="portal-fn"
        class={() => 'portal-cls'}
        style={() => ({ opacity: '0.8' })}
        render={(props) => <aside {...props} data-custom="yes" />}
      >
        Fn
      </Toast.Portal>
    ))

    const fnEl = screen.getByTestId('portal-fn')
    expect(fnEl.tagName).toBe('ASIDE')
    expect(fnEl.className).toBe('portal-cls')
    expect(fnEl.style.opacity).toBe('0.8')
    expect(fnEl.getAttribute('data-custom')).toBe('yes')
  })
})
