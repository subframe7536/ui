import { fireEvent, render, screen } from '@solidjs/testing-library'
import { flush } from 'solid-js'
import { describe, expect, it, vi } from 'vitest'

import { Field } from '../../field'
import { Combobox } from '../index'

describe('<Combobox.Chips />', () => {
  it('does not set role="toolbar" when there are no chips', () => {
    render(() => (
      <Combobox.Root multiple items={['A', 'B']} defaultValue={[]}>
        <Combobox.Chips data-testid="chips">
          <Combobox.Value>
            {(values: Array<string>) => values.map((v) => <Combobox.Chip>{v}</Combobox.Chip>)}
          </Combobox.Value>
          <Combobox.Input />
        </Combobox.Chips>
      </Combobox.Root>
    ))
    flush()

    expect(screen.getByTestId('chips').hasAttribute('role')).toBe(false)
  })

  it('sets role="toolbar" when there is at least one chip', () => {
    render(() => (
      <Combobox.Root multiple items={['A', 'B']} defaultValue={['A']}>
        <Combobox.Chips data-testid="chips">
          <Combobox.Value>
            {(values: Array<string>) => values.map((v) => <Combobox.Chip>{v}</Combobox.Chip>)}
          </Combobox.Value>
          <Combobox.Input />
        </Combobox.Chips>
      </Combobox.Root>
    ))
    flush()

    expect(screen.getByTestId('chips').getAttribute('role')).toBe('toolbar')
  })

  it('focuses the input when clicking anywhere in the Chips area', () => {
    render(() => (
      <Combobox.Root multiple items={['A', 'B']} defaultValue={['A']}>
        <Combobox.Chips data-testid="chips">
          <Combobox.Value>
            {(values: Array<string>) => values.map((v) => <Combobox.Chip>{v}</Combobox.Chip>)}
          </Combobox.Value>
          <Combobox.Input />
        </Combobox.Chips>
      </Combobox.Root>
    ))
    flush()

    const chips = screen.getByTestId('chips')
    const input = screen.getByRole('combobox')
    expect(document.activeElement).not.toBe(input)

    fireEvent.mouseDown(chips)
    flush()

    expect(document.activeElement).toBe(input)
  })

  it('opens the popup when clicking in the Chips area with openOnInputClick true', () => {
    render(() => (
      <Combobox.Root multiple items={['A', 'B']} defaultValue={['A']}>
        <Combobox.Chips data-testid="chips">
          <Combobox.Value>
            {(values: Array<string>) => values.map((v) => <Combobox.Chip>{v}</Combobox.Chip>)}
          </Combobox.Value>
          <Combobox.Input />
        </Combobox.Chips>
        <Combobox.Portal>
          <Combobox.Positioner>
            <Combobox.Popup>
              <Combobox.List>
                {(item: string) => <Combobox.Item value={item}>{item}</Combobox.Item>}
              </Combobox.List>
            </Combobox.Popup>
          </Combobox.Positioner>
        </Combobox.Portal>
      </Combobox.Root>
    ))
    flush()

    expect(screen.queryByRole('listbox')).toBeNull()
    fireEvent.mouseDown(screen.getByTestId('chips'))
    flush()
    expect(screen.getByRole('listbox')).toBeTruthy()
  })

  it('lets onMouseDown prevent the built-in focus and open behavior', () => {
    render(() => (
      <Combobox.Root multiple items={['A', 'B']} defaultValue={['A']}>
        <Combobox.Chips
          data-testid="chips"
          onMouseDown={(e) => {
            e.preventBaseUIHandler()
          }}
        >
          <Combobox.Value>
            {(values: Array<string>) => values.map((v) => <Combobox.Chip>{v}</Combobox.Chip>)}
          </Combobox.Value>
          <Combobox.Input />
        </Combobox.Chips>
        <Combobox.Portal>
          <Combobox.Positioner>
            <Combobox.Popup>
              <Combobox.List>
                {(item: string) => <Combobox.Item value={item}>{item}</Combobox.Item>}
              </Combobox.List>
            </Combobox.Popup>
          </Combobox.Positioner>
        </Combobox.Portal>
      </Combobox.Root>
    ))
    flush()

    const chips = screen.getByTestId('chips')
    const input = screen.getByRole('combobox')

    fireEvent.mouseDown(chips)
    flush()

    expect(document.activeElement).not.toBe(input)
    expect(screen.queryByRole('listbox')).toBeNull()
  })

  it('lets nested chip onMouseDown prevent the built-in focus and open behavior', () => {
    render(() => (
      <Combobox.Root multiple items={['A', 'B']} defaultValue={['A']}>
        <Combobox.Chips data-testid="chips">
          <Combobox.Value>
            {(values: Array<string>) =>
              values.map((v) => (
                <Combobox.Chip
                  data-testid={`chip-${v}`}
                  onMouseDown={(e) => {
                    e.preventBaseUIHandler()
                  }}
                >
                  {v}
                </Combobox.Chip>
              ))
            }
          </Combobox.Value>
          <Combobox.Input />
        </Combobox.Chips>
        <Combobox.Portal>
          <Combobox.Positioner>
            <Combobox.Popup>
              <Combobox.List>
                {(item: string) => <Combobox.Item value={item}>{item}</Combobox.Item>}
              </Combobox.List>
            </Combobox.Popup>
          </Combobox.Positioner>
        </Combobox.Portal>
      </Combobox.Root>
    ))
    flush()

    const chip = screen.getByTestId('chip-A')
    const input = screen.getByRole('combobox')

    fireEvent.mouseDown(chip)
    flush()

    expect(document.activeElement).not.toBe(input)
    expect(screen.queryByRole('listbox')).toBeNull()
  })

  it('fires nested chip onContextMenu without opening the popup', () => {
    const onContextMenu = vi.fn<() => void>()
    render(() => (
      <Combobox.Root multiple items={['A', 'B']} defaultValue={['A']}>
        <Combobox.Chips data-testid="chips">
          <Combobox.Value>
            {(values: Array<string>) =>
              values.map((v) => (
                <Combobox.Chip data-testid={`chip-${v}`} onContextMenu={onContextMenu}>
                  {v}
                </Combobox.Chip>
              ))
            }
          </Combobox.Value>
          <Combobox.Input />
        </Combobox.Chips>
        <Combobox.Portal>
          <Combobox.Positioner>
            <Combobox.Popup>
              <Combobox.List>
                {(item: string) => <Combobox.Item value={item}>{item}</Combobox.Item>}
              </Combobox.List>
            </Combobox.Popup>
          </Combobox.Positioner>
        </Combobox.Portal>
      </Combobox.Root>
    ))
    flush()

    fireEvent.contextMenu(screen.getByTestId('chip-A'))
    flush()

    expect(onContextMenu).toHaveBeenCalledTimes(1)
    expect(screen.queryByRole('listbox')).toBeNull()
  })

  it('does not treat chip remove presses as chips-area presses', () => {
    const onOpenChange = vi.fn<(...args: Array<any>) => any>()
    render(() => (
      <Combobox.Root
        multiple
        items={['A', 'B']}
        defaultValue={['A', 'B']}
        onOpenChange={onOpenChange}
      >
        <Combobox.Chips data-testid="chips">
          <Combobox.Value>
            {(values: Array<string>) =>
              values.map((v) => (
                <Combobox.Chip>
                  {v}
                  <Combobox.ChipRemove data-testid={`remove-${v}`}>x</Combobox.ChipRemove>
                </Combobox.Chip>
              ))
            }
          </Combobox.Value>
          <Combobox.Input />
        </Combobox.Chips>
        <Combobox.Portal>
          <Combobox.Positioner>
            <Combobox.Popup>
              <Combobox.List>
                {(item: string) => <Combobox.Item value={item}>{item}</Combobox.Item>}
              </Combobox.List>
            </Combobox.Popup>
          </Combobox.Positioner>
        </Combobox.Portal>
      </Combobox.Root>
    ))
    flush()

    fireEvent.mouseDown(screen.getByTestId('remove-A'))
    fireEvent.click(screen.getByTestId('remove-A'))
    flush()

    expect(onOpenChange).not.toHaveBeenCalled()
    expect(screen.queryByRole('listbox')).toBeNull()
  })

  it('does not focus or open when disabled by Field.Root', () => {
    render(() => (
      <Field.Root disabled>
        <Combobox.Root multiple items={['A', 'B']} defaultValue={['A']}>
          <Combobox.Chips data-testid="chips">
            <Combobox.Value>
              {(values: Array<string>) => values.map((v) => <Combobox.Chip>{v}</Combobox.Chip>)}
            </Combobox.Value>
            <Combobox.Input />
          </Combobox.Chips>
          <Combobox.Portal>
            <Combobox.Positioner>
              <Combobox.Popup>
                <Combobox.List>
                  {(item: string) => <Combobox.Item value={item}>{item}</Combobox.Item>}
                </Combobox.List>
              </Combobox.Popup>
            </Combobox.Positioner>
          </Combobox.Portal>
        </Combobox.Root>
      </Field.Root>
    ))
    flush()

    const chips = screen.getByTestId('chips')
    const input = screen.getByRole('combobox')

    fireEvent.mouseDown(chips)
    flush()

    expect(document.activeElement).not.toBe(input)
    expect(screen.queryByRole('listbox')).toBeNull()
  })

  it('focuses the input when readOnly', () => {
    render(() => (
      <Combobox.Root multiple items={['A', 'B']} defaultValue={['A']} readOnly>
        <Combobox.Chips data-testid="chips">
          <Combobox.Value>
            {(values: Array<string>) => values.map((v) => <Combobox.Chip>{v}</Combobox.Chip>)}
          </Combobox.Value>
          <Combobox.Input />
        </Combobox.Chips>
      </Combobox.Root>
    ))
    flush()

    fireEvent.mouseDown(screen.getByTestId('chips'))
    flush()
    expect(document.activeElement).toBe(screen.getByRole('combobox'))
  })

  it('opens and focuses an input rendered inside the popup when the chips area is pressed', () => {
    render(() => (
      <Combobox.Root multiple items={['A', 'B']} defaultValue={['A']}>
        <Combobox.Chips data-testid="chips">
          <Combobox.Value>
            {(values: Array<string>) => values.map((v) => <Combobox.Chip>{v}</Combobox.Chip>)}
          </Combobox.Value>
        </Combobox.Chips>
        <Combobox.Portal>
          <Combobox.Positioner>
            <Combobox.Popup>
              <Combobox.Input data-testid="popup-input" />
              <Combobox.List>
                {(item: string) => <Combobox.Item value={item}>{item}</Combobox.Item>}
              </Combobox.List>
            </Combobox.Popup>
          </Combobox.Positioner>
        </Combobox.Portal>
      </Combobox.Root>
    ))
    flush()

    fireEvent.mouseDown(screen.getByTestId('chips'))
    flush()

    expect(screen.getByRole('listbox')).toBeTruthy()
    expect(document.activeElement).toBe(screen.getByTestId('popup-input'))
  })

  it('supports custom render prop and removes role="toolbar" when all chips are removed', () => {
    render(() => (
      <Combobox.Root multiple items={['A']} defaultValue={['A']}>
        <Combobox.Chips data-testid="chips" render={(props) => <section {...props} />}>
          <Combobox.Value>
            {(values: Array<string>) =>
              values.map((v) => (
                <Combobox.Chip>
                  {v}
                  <Combobox.ChipRemove data-testid="remove-A">x</Combobox.ChipRemove>
                </Combobox.Chip>
              ))
            }
          </Combobox.Value>
          <Combobox.Input />
        </Combobox.Chips>
      </Combobox.Root>
    ))
    flush()

    const chips = screen.getByTestId('chips')
    expect(chips.tagName).toBe('SECTION')
    expect(chips.getAttribute('role')).toBe('toolbar')

    fireEvent.click(screen.getByTestId('remove-A'))
    flush()

    expect(chips.hasAttribute('role')).toBe(false)
  })
})
