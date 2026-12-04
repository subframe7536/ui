import { render } from '@solidjs/testing-library'
import { describe, expect, it } from 'vitest'

import { Combobox } from '../index'

describe('<Combobox.Portal />', () => {
  it('mounts popup into a custom container when open', () => {
    const container = document.createElement('div')
    document.body.appendChild(container)

    render(() => (
      <Combobox.Root items={['Apple']} defaultOpen>
        <Combobox.Input />
        <Combobox.Portal container={container}>
          <Combobox.Positioner>
            <Combobox.Popup data-testid="popup">Popup</Combobox.Popup>
          </Combobox.Positioner>
        </Combobox.Portal>
      </Combobox.Root>
    ))

    expect(container.querySelector('[data-testid="popup"]')).toBeTruthy()
    container.remove()
  })
})
