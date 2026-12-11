import { fireEvent } from '@solidjs/testing-library'

/**
 * Replays the pointer/mouse sequence of a real primary-button mouse click on `element`, like
 * `@testing-library/user-event`'s `user.click`. Unlike `fireEvent.click`, which dispatches a lone
 * `detail: 0` click that components may treat as a keyboard/virtual activation, this includes the
 * press that starts on the element.
 */
export function userClick(element: Element): void {
  fireEvent.pointerDown(element, { pointerType: 'mouse', button: 0, buttons: 1, isPrimary: true })
  fireEvent.mouseDown(element, { button: 0, buttons: 1, detail: 1 })
  fireEvent.pointerUp(element, { pointerType: 'mouse', button: 0, buttons: 0, isPrimary: true })
  fireEvent.mouseUp(element, { button: 0, buttons: 0, detail: 1 })
  fireEvent.click(element, { button: 0, buttons: 0, detail: 1 })
}
