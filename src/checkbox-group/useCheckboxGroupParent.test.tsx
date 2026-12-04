import { fireEvent, render, screen } from '@solidjs/testing-library'
import { For, Show, createSignal, flush } from 'solid-js'
import { describe, expect, it, vi } from 'vitest'

import { Checkbox } from '../checkbox'

import { CheckboxGroup } from './index'

describe('useCheckboxGroupParent', () => {
  const allValues = ['a', 'b', 'c']

  it('controls child checkboxes via parent click', () => {
    const parentCheckedChange = vi.fn<(...args: Array<any>) => any>()
    const childCheckedChange = vi.fn<(...args: Array<any>) => any>()

    function App() {
      const [value, setValue] = createSignal<Array<string>>([])
      return (
        <CheckboxGroup value={value()} onValueChange={setValue} allValues={allValues}>
          <Checkbox.Root parent data-testid="parent" onCheckedChange={parentCheckedChange} />
          <Checkbox.Root value="a" />
          <Checkbox.Root value="b" onCheckedChange={childCheckedChange} />
          <Checkbox.Root value="c" />
        </CheckboxGroup>
      )
    }

    render(() => <App />)

    const checkboxes = screen
      .getAllByRole('checkbox')
      .filter(
        (v) =>
          v.getAttribute('data-parent') === undefined || v.getAttribute('data-parent') === null,
      )
    const parent = screen.getByTestId('parent')

    for (const checkbox of checkboxes) {
      expect(checkbox.getAttribute('aria-checked')).toBe('false')
    }

    fireEvent.click(parent)
    expect(parent.getAttribute('aria-checked')).toBe('true')
    for (const checkbox of checkboxes) {
      expect(checkbox.getAttribute('aria-checked')).toBe('true')
    }
    expect(parentCheckedChange).toHaveBeenCalledTimes(1)
    expect(childCheckedChange).toHaveBeenCalledTimes(0)

    fireEvent.click(parent)
    expect(parent.getAttribute('aria-checked')).toBe('false')
    for (const checkbox of checkboxes) {
      expect(checkbox.getAttribute('aria-checked')).toBe('false')
    }
    expect(parentCheckedChange).toHaveBeenCalledTimes(2)
    expect(childCheckedChange).toHaveBeenCalledTimes(0)
  })

  it('marks parent as mixed when some children are checked and updates when all are checked', () => {
    const childCheckedChange = vi.fn<(...args: Array<any>) => any>()

    function App() {
      const [value, setValue] = createSignal<Array<string>>([])
      return (
        <CheckboxGroup value={value()} onValueChange={setValue} allValues={allValues}>
          <Checkbox.Root parent data-testid="parent" />
          <Checkbox.Root value="a" data-testid="a" onCheckedChange={childCheckedChange} />
          <Checkbox.Root value="b" data-testid="b" />
          <Checkbox.Root value="c" data-testid="c" />
        </CheckboxGroup>
      )
    }

    render(() => <App />)

    const parent = screen.getByTestId('parent')
    fireEvent.click(screen.getByTestId('a'))
    expect(childCheckedChange).toHaveBeenCalledTimes(1)
    expect(parent.getAttribute('aria-checked')).toBe('mixed')

    fireEvent.click(screen.getByTestId('b'))
    fireEvent.click(screen.getByTestId('c'))
    expect(parent.getAttribute('aria-checked')).toBe('true')
  })

  it('updates uncontrolled parent-enabled groups from child clicks without duplicate callbacks', () => {
    const handleValueChange = vi.fn<(...args: Array<any>) => any>()

    render(() => (
      <CheckboxGroup allValues={allValues} onValueChange={handleValueChange}>
        <Checkbox.Root parent data-testid="parent" />
        <Checkbox.Root value="a" data-testid="checkboxA" />
        <Checkbox.Root value="b" data-testid="checkboxB" />
        <Checkbox.Root value="c" data-testid="checkboxC" />
      </CheckboxGroup>
    ))

    const parent = screen.getByTestId('parent')
    const checkboxA = screen.getByTestId('checkboxA')
    const checkboxB = screen.getByTestId('checkboxB')
    const checkboxC = screen.getByTestId('checkboxC')

    fireEvent.click(checkboxA)
    expect(handleValueChange).toHaveBeenCalledTimes(1)
    expect(handleValueChange.mock.calls[0]![0]).toEqual(['a'])
    expect(parent.getAttribute('aria-checked')).toBe('mixed')
    expect(checkboxA.getAttribute('aria-checked')).toBe('true')
    expect(checkboxB.getAttribute('aria-checked')).toBe('false')

    fireEvent.click(parent)
    expect(handleValueChange).toHaveBeenCalledTimes(2)
    expect(handleValueChange.mock.calls[1]![0]).toEqual(['a', 'b', 'c'])
    expect(parent.getAttribute('aria-checked')).toBe('true')
    expect(checkboxC.getAttribute('aria-checked')).toBe('true')

    fireEvent.click(parent)
    expect(handleValueChange).toHaveBeenCalledTimes(3)
    expect(handleValueChange.mock.calls[2]![0]).toEqual([])
    expect(parent.getAttribute('aria-checked')).toBe('false')
    expect(checkboxA.getAttribute('aria-checked')).toBe('false')
  })

  it('applies space-separated aria-controls, drops unmounted children, and ignores Object.prototype keys', () => {
    const [showB, setShowB] = createSignal(true)

    render(() => (
      <CheckboxGroup allValues={['a', 'b', 'constructor']}>
        <Checkbox.Root parent data-testid="parent" />
        <For each={['a']}>{(v) => <Checkbox.Root value={v} data-testid={v} />}</For>
        <Show when={showB()}>
          <Checkbox.Root value="b" data-testid="b" />
        </Show>
      </CheckboxGroup>
    ))

    const parent = screen.getByTestId('parent')
    const idA = screen.getByTestId('a').id
    const idB = screen.getByTestId('b').id
    expect(parent.getAttribute('aria-controls')).toBe(`${idA} ${idB}`)

    setShowB(false)
    flush()
    expect(parent.getAttribute('aria-controls')).toBe(idA)
  })

  it('keeps both ids for checkboxes sharing a value and retains the survivor on unmount', () => {
    const [showSecondB, setShowSecondB] = createSignal(true)

    render(() => (
      <CheckboxGroup allValues={allValues}>
        <Checkbox.Root parent data-testid="parent" />
        <Checkbox.Root value="a" data-testid="a" />
        <Checkbox.Root value="b" data-testid="b" />
        <Show when={showSecondB()}>
          <Checkbox.Root value="b" data-testid="second-b" />
        </Show>
      </CheckboxGroup>
    ))

    const parent = screen.getByTestId('parent')
    expect(parent.getAttribute('aria-controls')).toBe(
      `${screen.getByTestId('a').id} ${screen.getByTestId('b').id} ${screen.getByTestId('second-b').id}`,
    )

    setShowSecondB(false)
    flush()
    expect(parent.getAttribute('aria-controls')).toBe(
      `${screen.getByTestId('a').id} ${screen.getByTestId('b').id}`,
    )
  })

  it('preserves initial mixed state across full parent toggle cycle', () => {
    function App() {
      const [value, setValue] = createSignal<Array<string>>([])
      return (
        <CheckboxGroup value={value()} onValueChange={setValue} allValues={allValues}>
          <Checkbox.Root parent data-testid="parent" />
          <Checkbox.Root value="a" data-testid="checkboxA" />
          <Checkbox.Root value="b" data-testid="checkboxB" />
          <Checkbox.Root value="c" data-testid="checkboxC" />
        </CheckboxGroup>
      )
    }

    render(() => <App />)

    const parent = screen.getByTestId('parent')
    const checkboxA = screen.getByTestId('checkboxA')
    const checkboxB = screen.getByTestId('checkboxB')
    const checkboxC = screen.getByTestId('checkboxC')

    fireEvent.click(checkboxA)
    expect(parent.getAttribute('aria-checked')).toBe('mixed')

    fireEvent.click(parent)
    expect(parent.getAttribute('aria-checked')).toBe('true')
    expect(checkboxB.getAttribute('aria-checked')).toBe('true')
    expect(checkboxC.getAttribute('aria-checked')).toBe('true')

    fireEvent.click(parent)
    expect(parent.getAttribute('aria-checked')).toBe('false')
    expect(checkboxA.getAttribute('aria-checked')).toBe('false')

    fireEvent.click(parent)
    expect(parent.getAttribute('aria-checked')).toBe('mixed')
    expect(checkboxA.getAttribute('aria-checked')).toBe('true')
    expect(checkboxB.getAttribute('aria-checked')).toBe('false')
    expect(checkboxC.getAttribute('aria-checked')).toBe('false')
  })

  it('supports cancel() from parent, child, and group onValueChange without advancing cycle or polluting snapshot', () => {
    const parentCancelGroup = vi.fn<(...args: Array<any>) => any>()
    render(() => (
      <CheckboxGroup allValues={allValues} onValueChange={parentCancelGroup}>
        <Checkbox.Root
          parent
          data-testid="cancel-parent"
          onCheckedChange={(_, details) => details.cancel()}
        />
        <Checkbox.Root value="a" data-testid="cancel-child-a" />
      </CheckboxGroup>
    ))

    fireEvent.click(screen.getByTestId('cancel-parent'))
    expect(parentCancelGroup).not.toHaveBeenCalled()
    expect(screen.getByTestId('cancel-child-a').getAttribute('aria-checked')).toBe('false')

    const groupCancelCycle = vi.fn<(...args: Array<any>) => any>(
      (_, details: CheckboxGroup.ChangeEventDetails) => {
        details.cancel()
      },
    )
    render(() => (
      <CheckboxGroup value={['a']} allValues={allValues} onValueChange={groupCancelCycle}>
        <Checkbox.Root parent data-testid="cycle-parent" />
        <Checkbox.Root value="a" />
        <Checkbox.Root value="b" />
        <Checkbox.Root value="c" />
      </CheckboxGroup>
    ))

    const cycleParent = screen.getByTestId('cycle-parent')
    fireEvent.click(cycleParent)
    fireEvent.click(cycleParent)
    expect(groupCancelCycle).toHaveBeenCalledTimes(2)
    expect(groupCancelCycle.mock.calls[0]![0]).toEqual(allValues)
    expect(groupCancelCycle.mock.calls[1]![0]).toEqual(allValues)

    const groupCancelChild = vi.fn<(...args: Array<any>) => any>(
      (_, details: CheckboxGroup.ChangeEventDetails) => {
        details.cancel()
      },
    )
    render(() => (
      <CheckboxGroup value={allValues} allValues={allValues} onValueChange={groupCancelChild}>
        <Checkbox.Root parent data-testid="snap-parent" />
        <Checkbox.Root value="a" data-testid="snap-a" />
        <Checkbox.Root value="b" />
        <Checkbox.Root value="c" />
      </CheckboxGroup>
    ))

    fireEvent.click(screen.getByTestId('snap-a'))
    fireEvent.click(screen.getByTestId('snap-parent'))
    expect(groupCancelChild).toHaveBeenCalledTimes(2)
    expect(groupCancelChild.mock.calls[0]![0]).toEqual(['b', 'c'])
    expect(groupCancelChild.mock.calls[1]![0]).toEqual([])
  })

  it('respects unchecked and checked disabled child checkboxes', () => {
    function UncheckedDisabled() {
      const [value, setValue] = createSignal<Array<string>>([])
      return (
        <CheckboxGroup value={value()} onValueChange={setValue} allValues={allValues}>
          <Checkbox.Root parent data-testid="u-parent" />
          <Checkbox.Root value="a" disabled data-testid="u-a" />
          <Checkbox.Root value="b" data-testid="u-b" />
          <Checkbox.Root value="c" />
        </CheckboxGroup>
      )
    }

    render(() => <UncheckedDisabled />)
    fireEvent.click(screen.getByTestId('u-parent'))
    expect(screen.getByTestId('u-parent').getAttribute('aria-checked')).toBe('mixed')
    expect(screen.getByTestId('u-a').getAttribute('aria-checked')).toBe('false')
    expect(screen.getByTestId('u-b').getAttribute('aria-checked')).toBe('true')

    function CheckedDisabled() {
      const [value, setValue] = createSignal<Array<string>>(['a'])
      return (
        <CheckboxGroup value={value()} onValueChange={setValue} allValues={allValues}>
          <Checkbox.Root parent data-testid="c-parent" />
          <Checkbox.Root value="a" disabled data-testid="c-a" />
          <Checkbox.Root value="b" data-testid="c-b" />
          <Checkbox.Root value="c" />
        </CheckboxGroup>
      )
    }

    render(() => <CheckedDisabled />)
    const cParent = screen.getByTestId('c-parent')
    fireEvent.click(cParent)
    expect(screen.getByTestId('c-a').getAttribute('aria-checked')).toBe('true')
    expect(screen.getByTestId('c-b').getAttribute('aria-checked')).toBe('true')

    fireEvent.click(cParent)
    expect(screen.getByTestId('c-a').getAttribute('aria-checked')).toBe('true')
    expect(screen.getByTestId('c-b').getAttribute('aria-checked')).toBe('false')
  })
})
