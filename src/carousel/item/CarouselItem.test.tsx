import { render, screen } from '@solidjs/testing-library'
import { For, createSignal, flush } from 'solid-js'
import { describe, expect, it } from 'vitest'

import { Carousel } from '..'

describe('<Carousel.Item />', () => {
  it('sets slide ARIA attributes, data-index, data-active, and data-in-view', () => {
    render(() => (
      <Carousel.Root aria-label="Slides" defaultIndex={1}>
        <Carousel.Viewport>
          <Carousel.Track>
            <Carousel.Item data-testid="slide-0">First</Carousel.Item>
            <Carousel.Item data-testid="slide-1">Second</Carousel.Item>
            <Carousel.Item data-testid="slide-2">Third</Carousel.Item>
          </Carousel.Track>
        </Carousel.Viewport>
      </Carousel.Root>
    ))

    const slide0 = screen.getByTestId('slide-0')
    const slide1 = screen.getByTestId('slide-1')
    const slide2 = screen.getByTestId('slide-2')

    expect(slide0.getAttribute('role')).toBe('group')
    expect(slide0.getAttribute('aria-roledescription')).toBe('slide')
    expect(slide0.getAttribute('aria-label')).toBe('1 of 3')
    expect(slide0.getAttribute('data-index')).toBe('0')
    expect(slide0.getAttribute('data-active')).toBeNull()

    expect(slide1.getAttribute('aria-label')).toBe('2 of 3')
    expect(slide1.getAttribute('data-index')).toBe('1')
    expect(slide1.getAttribute('data-active')).toBe('')
    expect(slide1.getAttribute('data-in-view')).toBe('')

    expect(slide2.getAttribute('aria-label')).toBe('3 of 3')
    expect(slide2.getAttribute('data-index')).toBe('2')
  })

  it('updates slide count and labels dynamically when items are added or removed', () => {
    const [items, setItems] = createSignal(['A', 'B'])

    render(() => (
      <Carousel.Root aria-label="Dynamic">
        <Carousel.Viewport>
          <Carousel.Track>
            <For each={items()}>
              {(label) => <Carousel.Item data-testid={`item-${label}`}>{label}</Carousel.Item>}
            </For>
          </Carousel.Track>
        </Carousel.Viewport>
      </Carousel.Root>
    ))

    expect(screen.getByTestId('item-A').getAttribute('aria-label')).toBe('1 of 2')
    expect(screen.getByTestId('item-B').getAttribute('aria-label')).toBe('2 of 2')

    setItems(['A', 'B', 'C'])
    flush()
    expect(screen.getByTestId('item-A').getAttribute('aria-label')).toBe('1 of 3')
    expect(screen.getByTestId('item-C').getAttribute('aria-label')).toBe('3 of 3')
    expect(screen.getByTestId('item-C').getAttribute('data-index')).toBe('2')
  })

  it('names slides with the root getItemAriaLabel formatter unless the item sets aria-label', () => {
    render(() => (
      <Carousel.Root
        aria-label="Diapositives"
        getItemAriaLabel={(i, n) => `Diapo ${i + 1} sur ${n}`}
      >
        <Carousel.Viewport>
          <Carousel.Track>
            <Carousel.Item data-testid="slide-0">A</Carousel.Item>
            <Carousel.Item data-testid="slide-1" aria-label="Custom">
              B
            </Carousel.Item>
          </Carousel.Track>
        </Carousel.Viewport>
      </Carousel.Root>
    ))

    expect(screen.getByTestId('slide-0').getAttribute('aria-label')).toBe('Diapo 1 sur 2')
    expect(screen.getByTestId('slide-1').getAttribute('aria-label')).toBe('Custom')
  })

  it('supports render prop, function class/style, and ref composition', () => {
    let itemRef: HTMLElement | undefined
    render(() => (
      <Carousel.Root aria-label="Custom Item">
        <Carousel.Viewport>
          <Carousel.Track>
            <Carousel.Item
              ref={(el) => {
                itemRef = el
              }}
              class={(state) => (state.active ? 'active-slide' : 'inactive-slide')}
              style={(state) => ({ '--slide-idx': String(state.index) })}
              render={(props, state) => (
                <article
                  {...props}
                  data-testid="custom-slide"
                  data-slide-state={String(state.active)}
                />
              )}
            >
              Custom
            </Carousel.Item>
          </Carousel.Track>
        </Carousel.Viewport>
      </Carousel.Root>
    ))

    const slide = screen.getByTestId('custom-slide')
    expect(slide.tagName).toBe('ARTICLE')
    expect(itemRef).toBe(slide)
    expect(slide.classList.contains('active-slide')).toBe(true)
    expect(slide.getAttribute('data-slide-state')).toBe('true')
    expect(slide.style.getPropertyValue('--slide-idx')).toBe('0')
  })
})
