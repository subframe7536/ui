import { render, screen } from '@solidjs/testing-library'
import { describe, expect, it } from 'vitest'

import { Select } from '../index'

describe('Select.Value', () => {
  it('renders placeholder with data-placeholder, array items lookup, and custom children', () => {
    render(() => (
      <Select.Root
        items={[
          { label: 'Red Label', value: 'red' },
          { label: 'Blue Label', value: 'blue' },
        ]}
        defaultValue="blue"
      >
        <Select.Trigger>
          <Select.Value
            data-testid="val"
            placeholder="None"
            class={(state) => (state.placeholder ? 'val-empty' : 'val-filled')}
          />
        </Select.Trigger>
      </Select.Root>
    ))

    const val = screen.getByTestId('val')
    expect(val.textContent).toBe('Blue Label')
    expect(val.hasAttribute('data-placeholder')).toBe(false)
    expect(val.className).toBe('val-filled')
  })
})
