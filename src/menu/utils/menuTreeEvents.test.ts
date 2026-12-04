import { describe, expect, it, vi } from 'vitest'

import { REASONS } from '../../internals/reasons'

import { createMenuTreeEvents, getMenuTreeEvents } from './menuTreeEvents'

describe('menuTreeEvents', () => {
  it('registers, emits, and unregisters listeners', () => {
    const events = createMenuTreeEvents()
    const listener = vi.fn<(...args: Array<any>) => any>()

    events.on('nodeOpenChange', listener)
    events.emit('nodeOpenChange', {
      open: true,
      reason: REASONS.triggerPress,
      nodeId: 'node-1',
      parentNodeId: null,
    })
    expect(listener).toHaveBeenCalledTimes(1)

    events.off('nodeOpenChange', listener)
    events.emit('nodeOpenChange', {
      open: false,
      reason: REASONS.escapeKey,
      nodeId: 'node-1',
      parentNodeId: null,
    })
    expect(listener).toHaveBeenCalledTimes(1)
  })

  it('returns the same emitter instance per tree object', () => {
    const tree = {}
    const a = getMenuTreeEvents(tree)
    const b = getMenuTreeEvents(tree)
    expect(a).toBe(b)
  })
})
