import { render, screen } from '@solidjs/testing-library'
import { describe, expect, it } from 'vitest'

import { Select } from '../index'

describe('select.Positioner', () => {
  it('defaults to alignItemWithTrigger=true with fixed positioning and data-side="none" on positioner and popup', async () => {
    render(() => (
      <Select.Root defaultOpen defaultValue="b">
        <Select.Trigger
          data-testid="trigger"
          ref={(el) => {
            el.getBoundingClientRect = () => new DOMRect(100, 200, 160, 36)
          }}
        >
          <Select.Value
            data-testid="value"
            ref={(el) => {
              el.getBoundingClientRect = () => new DOMRect(112, 208, 80, 20)
            }}
          />
        </Select.Trigger>
        <Select.Portal>
          <Select.Positioner
            data-testid="pos"
            ref={(el) => {
              el.getBoundingClientRect = () => new DOMRect(0, 0, 160, 80)
            }}
          >
            <Select.Popup data-testid="popup">
              <Select.List>
                <Select.Item value="a">
                  <Select.ItemText>Alpha</Select.ItemText>
                </Select.Item>
                <Select.Item value="b">
                  <Select.ItemText
                    data-testid="item-b-text"
                    ref={(el) => {
                      el.getBoundingClientRect = () => new DOMRect(28, 44, 80, 20)
                    }}
                  >
                    Beta
                  </Select.ItemText>
                </Select.Item>
              </Select.List>
            </Select.Popup>
          </Select.Positioner>
        </Select.Portal>
      </Select.Root>
    ))

    const pos = screen.getByTestId('pos')
    const popup = screen.getByTestId('popup')
    expect(pos.getAttribute('data-side')).toBe('none')
    expect(popup.getAttribute('data-side')).toBe('none')
    expect(pos.style.position).toBe('fixed')

    await Promise.resolve()
    await new Promise<void>((resolve) => {
      setTimeout(resolve, 25)
    })

    expect(pos.style.transform).toBe('none')
    // alignedLeft = positionerRect.left(0) + (valueRect.left(112) - textRect.left(28)) = 84px
    expect(pos.style.left).toBe('84px')
    // offsetY = textCenter(54) - valueCenterFromTrigger(18) = 36 -> top = triggerTop(200) - 36 = 164px
    expect(pos.style.top).toBe('164px')
  })

  it('exposes directional data-side, data-align, and positionMethod when alignItemWithTrigger={false}', () => {
    render(() => (
      <Select.Root defaultOpen>
        <Select.Trigger>
          <Select.Value placeholder="Choose" />
        </Select.Trigger>
        <Select.Portal>
          <Select.Positioner
            data-testid="pos"
            alignItemWithTrigger={false}
            side="top"
            align="start"
            sideOffset={8}
            alignOffset={4}
            collisionPadding={10}
            positionMethod="fixed"
          >
            <Select.Popup data-testid="popup">
              <Select.Item value="a">
                <Select.ItemText>Alpha</Select.ItemText>
              </Select.Item>
            </Select.Popup>
          </Select.Positioner>
        </Select.Portal>
      </Select.Root>
    ))

    const pos = screen.getByTestId('pos')
    const popup = screen.getByTestId('popup')
    expect(pos.getAttribute('data-side')).toBe('top')
    expect(popup.getAttribute('data-side')).toBe('top')
    expect(pos.getAttribute('data-align')).toBe('start')
    expect(pos.style.position).toBe('fixed')
  })

  it('supports custom anchor, collisionAvoidance, collisionBoundary, sticky, arrowPadding, and disableAnchorTracking without leaking to DOM', () => {
    const customAnchor = document.createElement('div')
    document.body.append(customAnchor)

    render(() => (
      <Select.Root defaultOpen>
        <Select.Trigger>
          <Select.Value placeholder="Choose" />
        </Select.Trigger>
        <Select.Portal>
          <Select.Positioner
            data-testid="pos"
            anchor={customAnchor}
            alignItemWithTrigger={false}
            collisionBoundary="clipping-ancestors"
            collisionAvoidance={{ side: 'flip', align: 'shift' }}
            arrowPadding={6}
            sticky
            disableAnchorTracking
          >
            <Select.Popup>
              <Select.Item value="a">
                <Select.ItemText>Alpha</Select.ItemText>
              </Select.Item>
            </Select.Popup>
          </Select.Positioner>
        </Select.Portal>
      </Select.Root>
    ))

    const pos = screen.getByTestId('pos')
    expect(pos.hasAttribute('alignItemWithTrigger')).toBe(false)
    expect(pos.hasAttribute('collisionAvoidance')).toBe(false)
    expect(pos.hasAttribute('collisionBoundary')).toBe(false)
    expect(pos.hasAttribute('disableAnchorTracking')).toBe(false)
    expect(pos.hasAttribute('arrowPadding')).toBe(false)
    expect(pos.hasAttribute('sticky')).toBe(false)
    expect(pos.style.position).toBe('absolute')
    customAnchor.remove()
  })
})
