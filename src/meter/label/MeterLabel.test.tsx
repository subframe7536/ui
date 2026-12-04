import { fireEvent, render, screen } from '@solidjs/testing-library'
import { Show, createSignal } from 'solid-js'
import { describe, expect, it } from 'vitest'

import { Meter } from '../index'

describe('<Meter.Label />', () => {
  it('renders a span with role="presentation", associates with Meter.Root, and forwards ref', () => {
    let capturedRef: HTMLSpanElement | undefined

    render(() => (
      <Meter.Root value={50}>
        <Meter.Label
          ref={(el) => {
            capturedRef = el
          }}
        >
          Battery
        </Meter.Label>
      </Meter.Root>
    ))

    const label = screen.getByText('Battery')
    const meter = screen.getByRole('meter')
    expect(label.tagName).toBe('SPAN')
    expect(capturedRef).toBe(label)
    expect(label.getAttribute('role')).toBe('presentation')
    expect(label.getAttribute('id')).toBeTruthy()
    expect(meter.getAttribute('aria-labelledby')).toBe(label.getAttribute('id'))
  })

  it('updates and clears the meter label association', () => {
    function App() {
      const [labelId, setLabelId] = createSignal('label-a')
      const [showLabel, setShowLabel] = createSignal(true)

      return (
        <>
          <Meter.Root value={50}>
            <Show when={showLabel()}>
              <Meter.Label id={labelId()}>Battery level</Meter.Label>
            </Show>
          </Meter.Root>
          <button type="button" onClick={() => setLabelId('label-b')}>
            Change id
          </button>
          <button type="button" onClick={() => setShowLabel(false)}>
            Remove label
          </button>
        </>
      )
    }

    render(() => <App />)

    const meter = screen.getByRole('meter')
    expect(meter.getAttribute('aria-labelledby')).toBe('label-a')

    fireEvent.click(screen.getByRole('button', { name: 'Change id' }))
    expect(meter.getAttribute('aria-labelledby')).toBe('label-b')

    fireEvent.click(screen.getByRole('button', { name: 'Remove label' }))
    expect(meter.hasAttribute('aria-labelledby')).toBe(false)
  })

  it('supports string and function render props including custom or omitted ids', () => {
    render(() => (
      <>
        <Meter.Root value={30}>
          <Meter.Label render="div" id="tag-label" class={() => 'lbl-cls'}>
            Tag Label
          </Meter.Label>
        </Meter.Root>
        <Meter.Root value={30}>
          <Meter.Label render={(props) => <span {...props} id="custom" />}>Custom ID</Meter.Label>
        </Meter.Root>
        <Meter.Root value={30}>
          <Meter.Label render={(props) => <span {...props} id={undefined} />}>No ID</Meter.Label>
        </Meter.Root>
      </>
    ))

    const meters = screen.getAllByRole('meter')
    const tagLabel = screen.getByText('Tag Label')
    expect(tagLabel.tagName).toBe('DIV')
    expect(tagLabel.className).toBe('lbl-cls')
    expect(meters[0]!.getAttribute('aria-labelledby')).toBe('tag-label')

    expect(screen.getByText('Custom ID').getAttribute('id')).toBe('custom')
    expect(meters[1]!.getAttribute('aria-labelledby')).toBe('custom')

    expect(screen.getByText('No ID').hasAttribute('id')).toBe(false)
    expect(meters[2]!.hasAttribute('aria-labelledby')).toBe(false)
  })

  it('throws when rendered outside Meter.Root', () => {
    expect(() => render(() => <Meter.Label>Orphan</Meter.Label>)).toThrow(
      /useMeterRootContext must be used/,
    )
  })
})
