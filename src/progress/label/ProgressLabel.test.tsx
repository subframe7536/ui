import { fireEvent, render, screen } from '@solidjs/testing-library'
import { Show, createSignal, flush } from 'solid-js'
import { describe, expect, it } from 'vitest'

import { Progress, ProgressLabelDataAttributes } from '../index'

describe('<Progress.Label />', () => {
  it('renders a span with role="presentation", status data attributes, and forwards ref', () => {
    let capturedRef: HTMLSpanElement | undefined
    const [val, setVal] = createSignal<number | null>(40)

    render(() => (
      <Progress.Root value={val()}>
        <Progress.Label
          ref={(el) => {
            capturedRef = el
          }}
        >
          Upload
        </Progress.Label>
      </Progress.Root>
    ))

    const label = screen.getByText('Upload')
    const progressbar = screen.getByRole('progressbar')
    expect(label.tagName).toBe('SPAN')
    expect(capturedRef).toBe(label)
    expect(label.getAttribute('role')).toBe('presentation')
    expect(progressbar.getAttribute('aria-labelledby')).toBe(label.getAttribute('id'))
    expect(label.hasAttribute(ProgressLabelDataAttributes.progressing)).toBe(true)

    setVal(100)
    flush()
    expect(label.hasAttribute(ProgressLabelDataAttributes.complete)).toBe(true)

    setVal(null)
    flush()
    expect(label.hasAttribute(ProgressLabelDataAttributes.indeterminate)).toBe(true)
  })

  it('updates and clears the progress bar label association', () => {
    function App() {
      const [labelId, setLabelId] = createSignal('label-a')
      const [showLabel, setShowLabel] = createSignal(true)

      return (
        <>
          <Progress.Root value={40}>
            <Show when={showLabel()}>
              <Progress.Label id={labelId()}>Upload progress</Progress.Label>
            </Show>
          </Progress.Root>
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

    const progressbar = screen.getByRole('progressbar')
    expect(progressbar.getAttribute('aria-labelledby')).toBe('label-a')

    fireEvent.click(screen.getByRole('button', { name: 'Change id' }))
    expect(progressbar.getAttribute('aria-labelledby')).toBe('label-b')

    fireEvent.click(screen.getByRole('button', { name: 'Remove label' }))
    expect(progressbar.hasAttribute('aria-labelledby')).toBe(false)
  })

  it('supports string and function render props including custom or omitted ids', () => {
    render(() => (
      <>
        <Progress.Root value={30}>
          <Progress.Label render="div" id="tag-label" class={(s) => `lbl-${s.status}`}>
            Tag Label
          </Progress.Label>
        </Progress.Root>
        <Progress.Root value={30}>
          <Progress.Label render={(props) => <span {...props} id="custom" />}>
            Custom ID
          </Progress.Label>
        </Progress.Root>
        <Progress.Root value={30}>
          <Progress.Label render={(props) => <span {...props} id={undefined} />}>
            No ID
          </Progress.Label>
        </Progress.Root>
      </>
    ))

    const bars = screen.getAllByRole('progressbar')
    const tagLabel = screen.getByText('Tag Label')
    expect(tagLabel.tagName).toBe('DIV')
    expect(tagLabel.className).toBe('lbl-progressing')
    expect(bars[0]!.getAttribute('aria-labelledby')).toBe('tag-label')

    expect(screen.getByText('Custom ID').getAttribute('id')).toBe('custom')
    expect(bars[1]!.getAttribute('aria-labelledby')).toBe('custom')

    expect(screen.getByText('No ID').hasAttribute('id')).toBe(false)
    expect(bars[2]!.hasAttribute('aria-labelledby')).toBe(false)
  })

  it('throws when rendered outside Progress.Root', () => {
    expect(() => render(() => <Progress.Label>Orphan</Progress.Label>)).toThrow(
      /useProgressRootContext must be used/,
    )
  })
})
