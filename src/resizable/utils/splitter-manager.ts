import { attachEventListener } from '../../internals/event-listener'
import type { Orientation } from '../../internals/types'

export const SPLITTER_ROOT_ATTRIBUTE = 'resizable-root'
export const SPLITTER_START_TARGET_ATTRIBUTE = 'resizable-start-target'
export const SPLITTER_END_TARGET_ATTRIBUTE = 'resizable-end-target'

export const SPLITTER_ROOT_SELECTOR = `[data-${SPLITTER_ROOT_ATTRIBUTE}]`
export const SPLITTER_TARGET_SELECTOR = `[data-${SPLITTER_START_TARGET_ATTRIBUTE}], [data-${SPLITTER_END_TARGET_ATTRIBUTE}]`

export type SplitterIntersectionTarget = 'handle' | 'start' | 'end'
export type SplitterIntersectionEdge = 'start' | 'end'

const INTERSECTION_TOLERANCE = 4
const INTERSECTION_EDGE_THRESHOLD = 12

export interface SplitterHandleRegistration {
  id: symbol
  getElement: () => HTMLElement | undefined
  getRootElement: () => HTMLElement | undefined
  getOrientation: () => Orientation
  getStartIntersectionEnabled: () => boolean
  getEndIntersectionEnabled: () => boolean
  getStartIntersection: () => SplitterHandleRegistration | null
  getEndIntersection: () => SplitterHandleRegistration | null
  setStartIntersection: (handle: SplitterHandleRegistration | null) => void
  setEndIntersection: (handle: SplitterHandleRegistration | null) => void
  setDragging: (dragging: boolean) => void
  setCrossHovered: (hovered: boolean) => void
  onDrag: (deltaPx: number, altKey: boolean, event: PointerEvent) => void
  onDragEnd: (event: PointerEvent | TouchEvent | MouseEvent) => void
}

interface RegisteredHandleEntry {
  handle: SplitterHandleRegistration
  rootElement: HTMLElement | undefined
  startIntersection: SplitterHandleRegistration | null
  endIntersection: SplitterHandleRegistration | null
}

interface DragHandleSnapshot {
  handle: SplitterHandleRegistration
  orientation: Orientation
}

interface DragSession {
  ownerDocument: Document
  handles: Array<DragHandleSnapshot>
  pointerId: number | undefined
  hasPointerCapture: boolean
  startX: number
  startY: number
  lastX: number
  lastY: number
  rafId: number | null
  pendingDeltaX: number
  pendingDeltaY: number
  pendingAltKey: boolean
  pendingEvent: PointerEvent | null
  captureElement?: HTMLElement | null
  selectionSnapshot?: { userSelect: string; webkitUserSelect: string }
  cleanup: () => void
}

interface HandleSnapshot {
  handle: SplitterHandleRegistration
  orientation: Orientation
  rect: DOMRect
}

const registeredHandles = new Map<symbol, RegisteredHandleEntry>()
const dragSessions = new Map<Document, DragSession>()
let intersectionsRefreshScheduled = false
const crossHoverRefCount = new Map<symbol, number>()

function equalsWithTolerance(a: number, b: number): boolean {
  return Math.abs(a - b) <= INTERSECTION_TOLERANCE
}

function isMatchingPointer(session: DragSession, event: PointerEvent): boolean {
  if (typeof session.pointerId !== 'number' || typeof event.pointerId !== 'number') {
    return true
  }

  return event.pointerId === session.pointerId
}

function setHandleCrossHovered(handle: SplitterHandleRegistration, hovered: boolean): void {
  const currentCount = crossHoverRefCount.get(handle.id) ?? 0
  const nextCount = hovered ? currentCount + 1 : Math.max(0, currentCount - 1)

  if (nextCount === 0) {
    crossHoverRefCount.delete(handle.id)
  } else {
    crossHoverRefCount.set(handle.id, nextCount)
  }

  handle.setCrossHovered(nextCount > 0)
}

function lockDocumentTextSelection(session: DragSession): void {
  if (session.selectionSnapshot) {
    return
  }

  const body = session.ownerDocument.body
  if (!body) {
    return
  }

  const style = body.style as CSSStyleDeclaration & { webkitUserSelect: string }
  session.selectionSnapshot = {
    userSelect: style.userSelect,
    webkitUserSelect: style.webkitUserSelect,
  }

  style.userSelect = 'none'
  style.webkitUserSelect = 'none'
}

function unlockDocumentTextSelection(session: DragSession): void {
  if (!session.selectionSnapshot) {
    return
  }

  const body = session.ownerDocument.body
  if (!body) {
    session.selectionSnapshot = undefined
    return
  }

  const style = body.style as CSSStyleDeclaration & { webkitUserSelect: string }
  style.userSelect = session.selectionSnapshot.userSelect
  style.webkitUserSelect = session.selectionSnapshot.webkitUserSelect
  session.selectionSnapshot = undefined
}

function releaseDragPointerCapture(session: DragSession): void {
  if (
    !session.hasPointerCapture ||
    !session.captureElement ||
    typeof session.pointerId !== 'number' ||
    typeof session.captureElement.releasePointerCapture !== 'function'
  ) {
    return
  }

  try {
    if (
      typeof session.captureElement.hasPointerCapture !== 'function' ||
      session.captureElement.hasPointerCapture(session.pointerId)
    ) {
      session.captureElement.releasePointerCapture(session.pointerId)
    }
  } catch {
    // Ignore if pointer capture was already released or the element detached.
  }
}

function applyDragDelta(
  session: DragSession,
  deltaX: number,
  deltaY: number,
  altKey: boolean,
  event: PointerEvent,
): void {
  if (deltaX === 0 && deltaY === 0) {
    return
  }

  for (const dragHandle of session.handles) {
    const deltaPx = dragHandle.orientation === 'horizontal' ? deltaX : deltaY
    if (deltaPx !== 0) {
      dragHandle.handle.onDrag(deltaPx, altKey, event)
    }
  }
}

function flushPendingDragMove(session: DragSession): void {
  if (session.rafId !== null) {
    const cancelFrame = session.ownerDocument.defaultView?.cancelAnimationFrame
    cancelFrame?.(session.rafId)
    session.rafId = null
  }

  const deltaX = session.pendingDeltaX
  const deltaY = session.pendingDeltaY
  const pendingEvent = session.pendingEvent
  session.pendingDeltaX = 0
  session.pendingDeltaY = 0
  session.pendingEvent = null

  if (pendingEvent && (deltaX !== 0 || deltaY !== 0)) {
    applyDragDelta(session, deltaX, deltaY, session.pendingAltKey, pendingEvent)
  }
}

function runScheduledIntersectionsRefresh(): void {
  intersectionsRefreshScheduled = false
  refreshSplitterIntersections()
}

export function scheduleSplitterIntersectionsRefresh(): void {
  if (intersectionsRefreshScheduled) {
    return
  }

  intersectionsRefreshScheduled = true
  queueMicrotask(runScheduledIntersectionsRefresh)
}

function clearDragSession(
  ownerDocument: Document,
  event: PointerEvent | TouchEvent | MouseEvent,
): void {
  const current = dragSessions.get(ownerDocument)
  if (!current) {
    return
  }

  flushPendingDragMove(current)
  dragSessions.delete(ownerDocument)
  current.cleanup()
  releaseDragPointerCapture(current)
  unlockDocumentTextSelection(current)

  for (const dragHandle of current.handles) {
    dragHandle.handle.setDragging(false)
    dragHandle.handle.onDragEnd(event)
  }
}

function onPointerMove(ownerDocument: Document, event: PointerEvent): void {
  const current = dragSessions.get(ownerDocument)
  if (!current || !isMatchingPointer(current, event)) {
    return
  }

  if (event.cancelable) {
    event.preventDefault()
  }

  const deltaX = event.clientX - current.lastX
  const deltaY = event.clientY - current.lastY
  if (deltaX === 0 && deltaY === 0) {
    return
  }

  current.lastX = event.clientX
  current.lastY = event.clientY

  const requestFrame = ownerDocument.defaultView?.requestAnimationFrame
  if (typeof requestFrame !== 'function') {
    applyDragDelta(current, deltaX, deltaY, event.altKey, event)
    return
  }

  if (current.rafId === null) {
    applyDragDelta(current, deltaX, deltaY, event.altKey, event)
    current.rafId = requestFrame(() => {
      current.rafId = null
      const pendingX = current.pendingDeltaX
      const pendingY = current.pendingDeltaY
      const pendingEvent = current.pendingEvent
      current.pendingDeltaX = 0
      current.pendingDeltaY = 0
      current.pendingEvent = null

      if (pendingEvent && (pendingX !== 0 || pendingY !== 0)) {
        applyDragDelta(current, pendingX, pendingY, current.pendingAltKey, pendingEvent)
      }
    })
  } else {
    current.pendingDeltaX += deltaX
    current.pendingDeltaY += deltaY
    current.pendingAltKey = event.altKey
    current.pendingEvent = event
  }
}

function onPointerEnd(ownerDocument: Document, event: PointerEvent): void {
  const current = dragSessions.get(ownerDocument)
  if (!current || !isMatchingPointer(current, event)) {
    return
  }

  clearDragSession(ownerDocument, event)
}

function onTouchMoveDuringDrag(event: TouchEvent): void {
  if (event.cancelable) {
    event.preventDefault()
  }
}

function resolveTopMostRootElement(handle: SplitterHandleRegistration): HTMLElement | undefined {
  let topMostRoot = handle.getRootElement()
  if (!topMostRoot) {
    return undefined
  }

  let parentRoot = topMostRoot.parentElement?.closest(SPLITTER_ROOT_SELECTOR) as HTMLElement | null

  while (parentRoot) {
    topMostRoot = parentRoot
    parentRoot = topMostRoot.parentElement?.closest(SPLITTER_ROOT_SELECTOR) as HTMLElement | null
  }

  return topMostRoot
}

function resolveRegisteredRootElement(entry: RegisteredHandleEntry): HTMLElement | undefined {
  if (entry.rootElement && entry.rootElement.isConnected) {
    return entry.rootElement
  }

  const nextRoot = resolveTopMostRootElement(entry.handle)
  entry.rootElement = nextRoot
  return nextRoot
}

function resolveHandleOwnerDocument(handle: SplitterHandleRegistration): Document | undefined {
  return handle.getElement()?.ownerDocument
}

function createDragEndEvent(ownerDocument: Document): MouseEvent {
  const ownerWindow = ownerDocument.defaultView
  const MouseEventCtor = ownerWindow?.MouseEvent ?? MouseEvent

  return new MouseEventCtor('mouseup')
}

function resolveIntersectionTargetByPointerEdge(
  handle: SplitterHandleRegistration,
  event: PointerEvent,
): SplitterIntersectionEdge | null {
  const element = handle.getElement()
  if (!element) {
    return null
  }

  const rect = element.getBoundingClientRect()

  if (handle.getOrientation() === 'horizontal') {
    if (event.clientY - rect.top <= INTERSECTION_EDGE_THRESHOLD) {
      return 'start'
    }

    if (rect.bottom - event.clientY <= INTERSECTION_EDGE_THRESHOLD) {
      return 'end'
    }

    return null
  }

  if (event.clientX - rect.left <= INTERSECTION_EDGE_THRESHOLD) {
    return 'start'
  }

  if (rect.right - event.clientX <= INTERSECTION_EDGE_THRESHOLD) {
    return 'end'
  }

  return null
}

function resolveMidSpanIntersectionHandle(
  baseHandle: SplitterHandleRegistration,
  event: PointerEvent,
): SplitterHandleRegistration | null {
  if (!baseHandle.getStartIntersectionEnabled() && !baseHandle.getEndIntersectionEnabled()) {
    return null
  }

  const baseOrientation = baseHandle.getOrientation()

  for (const entry of registeredHandles.values()) {
    if (
      entry.startIntersection?.id !== baseHandle.id &&
      entry.endIntersection?.id !== baseHandle.id
    ) {
      continue
    }

    const otherElement = entry.handle.getElement()
    if (!otherElement) {
      continue
    }

    const otherRect = otherElement.getBoundingClientRect()
    if (baseOrientation === 'horizontal') {
      if (
        event.clientY >= otherRect.top - INTERSECTION_EDGE_THRESHOLD &&
        event.clientY <= otherRect.bottom + INTERSECTION_EDGE_THRESHOLD
      ) {
        return entry.handle
      }
    } else if (
      event.clientX >= otherRect.left - INTERSECTION_EDGE_THRESHOLD &&
      event.clientX <= otherRect.right + INTERSECTION_EDGE_THRESHOLD
    ) {
      return entry.handle
    }
  }

  return null
}

function getHandleIntersection(
  handle: SplitterHandleRegistration,
  edge: SplitterIntersectionEdge,
): SplitterHandleRegistration | null {
  const entry = registeredHandles.get(handle.id)
  if (entry) {
    return edge === 'start' ? entry.startIntersection : entry.endIntersection
  }
  return edge === 'start' ? handle.getStartIntersection() : handle.getEndIntersection()
}

function resolveSecondaryDragHandle(
  baseHandle: SplitterHandleRegistration,
  target: SplitterIntersectionTarget,
  event: PointerEvent,
): SplitterHandleRegistration | null {
  const edge =
    target === 'handle' ? resolveIntersectionTargetByPointerEdge(baseHandle, event) : target
  const endpointIntersection = edge === null ? null : getHandleIntersection(baseHandle, edge)
  if (endpointIntersection) {
    return endpointIntersection
  }

  if (target === 'handle') {
    return resolveMidSpanIntersectionHandle(baseHandle, event)
  }

  return null
}

function resolveDragHandles(
  baseHandle: SplitterHandleRegistration,
  target: SplitterIntersectionTarget,
  event: PointerEvent,
): Array<SplitterHandleRegistration> {
  const ownerDocument = resolveHandleOwnerDocument(baseHandle)
  const secondaryHandle = resolveSecondaryDragHandle(baseHandle, target, event)
  if (
    !secondaryHandle ||
    secondaryHandle.id === baseHandle.id ||
    resolveHandleOwnerDocument(secondaryHandle) !== ownerDocument ||
    secondaryHandle.getOrientation() === baseHandle.getOrientation()
  ) {
    return [baseHandle]
  }

  return [baseHandle, secondaryHandle]
}

function isCrossAxisOverlapping(
  primaryStart: number,
  primaryEnd: number,
  secondaryStart: number,
  secondaryEnd: number,
): boolean {
  return !(primaryStart > secondaryEnd) && !(primaryEnd < secondaryStart)
}

function setIntersection(
  handle: SplitterHandleRegistration,
  edge: SplitterIntersectionEdge,
  intersection: SplitterHandleRegistration,
): void {
  const entry = registeredHandles.get(handle.id)
  if (edge === 'start') {
    if (handle.getStartIntersectionEnabled()) {
      if (entry) {
        entry.startIntersection = intersection
      }
      handle.setStartIntersection(intersection)
    }

    return
  }

  if (handle.getEndIntersectionEnabled()) {
    if (entry) {
      entry.endIntersection = intersection
    }
    handle.setEndIntersection(intersection)
  }
}

function assignIntersections(snapshots: Array<HandleSnapshot>): void {
  for (const primary of snapshots) {
    for (const secondary of snapshots) {
      if (primary.orientation === secondary.orientation) {
        continue
      }

      if (primary.orientation === 'horizontal') {
        if (
          !isCrossAxisOverlapping(
            primary.rect.left,
            primary.rect.right,
            secondary.rect.left,
            secondary.rect.right,
          )
        ) {
          continue
        }

        if (equalsWithTolerance(primary.rect.top, secondary.rect.bottom)) {
          setIntersection(primary.handle, 'start', secondary.handle)
        }
        if (equalsWithTolerance(primary.rect.bottom, secondary.rect.top)) {
          setIntersection(primary.handle, 'end', secondary.handle)
        }

        continue
      }

      if (
        !isCrossAxisOverlapping(
          primary.rect.top,
          primary.rect.bottom,
          secondary.rect.top,
          secondary.rect.bottom,
        )
      ) {
        continue
      }

      if (equalsWithTolerance(primary.rect.left, secondary.rect.right)) {
        setIntersection(primary.handle, 'start', secondary.handle)
      }
      if (equalsWithTolerance(primary.rect.right, secondary.rect.left)) {
        setIntersection(primary.handle, 'end', secondary.handle)
      }
    }
  }
}

export function refreshSplitterIntersections(): void {
  for (const entry of registeredHandles.values()) {
    entry.startIntersection = null
    entry.endIntersection = null
    entry.handle.setStartIntersection(null)
    entry.handle.setEndIntersection(null)
  }

  const snapshotsByDocument = new Map<Document, Map<HTMLElement, Array<HandleSnapshot>>>()

  for (const entry of registeredHandles.values()) {
    const element = entry.handle.getElement()
    if (!element) {
      continue
    }

    const rootElement = resolveRegisteredRootElement(entry)
    if (!rootElement) {
      continue
    }

    const snapshotsByRoot = snapshotsByDocument.get(element.ownerDocument) ?? new Map()
    const snapshots = snapshotsByRoot.get(rootElement) ?? []
    snapshots.push({
      handle: entry.handle,
      orientation: entry.handle.getOrientation(),
      rect: element.getBoundingClientRect(),
    })
    snapshotsByRoot.set(rootElement, snapshots)
    snapshotsByDocument.set(element.ownerDocument, snapshotsByRoot)
  }

  for (const snapshotsByRoot of snapshotsByDocument.values()) {
    for (const snapshots of snapshotsByRoot.values()) {
      assignIntersections(snapshots)
    }
  }
}

export function registerSplitterHandle(handle: SplitterHandleRegistration): () => void {
  registeredHandles.set(handle.id, {
    handle,
    rootElement: resolveTopMostRootElement(handle),
    startIntersection: null,
    endIntersection: null,
  })
  scheduleSplitterIntersectionsRefresh()

  return () => {
    crossHoverRefCount.delete(handle.id)
    registeredHandles.delete(handle.id)

    for (const [ownerDocument, session] of dragSessions) {
      if (!session.handles.some((sessionHandle) => sessionHandle.handle.id === handle.id)) {
        continue
      }

      clearDragSession(ownerDocument, createDragEndEvent(ownerDocument))
    }

    scheduleSplitterIntersectionsRefresh()
  }
}

export function updateSplitterIntersectionHover(
  handle: SplitterHandleRegistration,
  edge: SplitterIntersectionEdge,
  hovered: boolean,
): void {
  setHandleCrossHovered(handle, hovered)

  const secondaryHandle = getHandleIntersection(handle, edge)

  if (!secondaryHandle || secondaryHandle.id === handle.id) {
    return
  }

  setHandleCrossHovered(secondaryHandle, hovered)
}

export function startSplitterDrag(
  handle: SplitterHandleRegistration,
  event: PointerEvent,
  target: SplitterIntersectionTarget,
  captureElement?: HTMLElement | null,
): void {
  if (event.pointerType === 'mouse' && event.button !== 0) {
    return
  }

  if (event.pointerType === 'touch' && event.isPrimary === false) {
    return
  }

  if (event.cancelable) {
    event.preventDefault()
  }

  const handles = resolveDragHandles(handle, target, event)
  if (handles.some((dragHandle) => !dragHandle.getElement())) {
    return
  }

  const ownerDocument = resolveHandleOwnerDocument(handle) ?? captureElement?.ownerDocument
  if (!ownerDocument) {
    return
  }

  if (handles.some((dragHandle) => resolveHandleOwnerDocument(dragHandle) !== ownerDocument)) {
    return
  }

  const previousSession = dragSessions.get(ownerDocument)
  if (previousSession) {
    clearDragSession(ownerDocument, event)
  }

  const pointerId = typeof event.pointerId === 'number' ? event.pointerId : undefined
  let hasPointerCapture = false
  if (
    captureElement &&
    typeof pointerId === 'number' &&
    typeof captureElement.setPointerCapture === 'function'
  ) {
    try {
      captureElement.setPointerCapture(pointerId)
      hasPointerCapture = true
    } catch {
      hasPointerCapture = false
    }
  }

  const dragHandles: Array<DragHandleSnapshot> = handles.map((dragHandle) => ({
    handle: dragHandle,
    orientation: dragHandle.getOrientation(),
  }))

  const cleanups: Array<VoidFunction> = []
  if (hasPointerCapture && captureElement) {
    cleanups.push(
      attachEventListener(captureElement, 'lostpointercapture', (nextEvent) =>
        onPointerEnd(ownerDocument, nextEvent),
      ),
    )
  }

  const ownerWindow = ownerDocument.defaultView
  const pointerTarget = ownerWindow ?? ownerDocument
  cleanups.push(
    attachEventListener(pointerTarget, 'pointermove', (nextEvent) =>
      onPointerMove(ownerDocument, nextEvent),
    ),
    attachEventListener(pointerTarget, 'pointerup', (nextEvent) =>
      onPointerEnd(ownerDocument, nextEvent),
    ),
    attachEventListener(pointerTarget, 'pointercancel', (nextEvent) =>
      onPointerEnd(ownerDocument, nextEvent),
    ),
    attachEventListener(pointerTarget, 'contextmenu', (nextEvent) =>
      clearDragSession(ownerDocument, nextEvent),
    ),
    attachEventListener(ownerDocument, 'touchmove', onTouchMoveDuringDrag, { passive: false }),
  )

  const session: DragSession = {
    ownerDocument,
    handles: dragHandles,
    pointerId,
    hasPointerCapture,
    startX: event.clientX,
    startY: event.clientY,
    lastX: event.clientX,
    lastY: event.clientY,
    rafId: null,
    pendingDeltaX: 0,
    pendingDeltaY: 0,
    pendingAltKey: false,
    pendingEvent: null,
    captureElement,
    cleanup: () => {
      for (const fn of cleanups) {
        fn()
      }
    },
  }
  dragSessions.set(ownerDocument, session)
  lockDocumentTextSelection(session)

  for (const dragHandle of dragHandles) {
    dragHandle.handle.setDragging(true)
  }
}
