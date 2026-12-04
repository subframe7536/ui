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
    document.body.appendChild(customContainer)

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

  it('supports function class/style and render prop (tag + function)', () => {
    render(() => (
      <>
        <Toast.Portal
          data-testid="portal-tag"
          render="section"
          class={() => 'portal-cls'}
          style={() => ({ opacity: '0.8' })}
        >
          Tag
        </Toast.Portal>
        <Toast.Portal
          data-testid="portal-fn"
          render={(props) => <aside {...props} data-custom="yes" />}
        >
          Fn
        </Toast.Portal>
      </>
    ))

    const tagEl = screen.getByTestId('portal-tag')
    expect(tagEl.tagName).toBe('SECTION')
    expect(tagEl.className).toBe('portal-cls')
    expect(tagEl.style.opacity).toBe('0.8')

    const fnEl = screen.getByTestId('portal-fn')
    expect(fnEl.tagName).toBe('ASIDE')
    expect(fnEl.getAttribute('data-custom')).toBe('yes')
  })
})
