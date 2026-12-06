import * as NavigationMenuPopupCssVars from '../popup/NavigationMenuPopupCssVars'
import * as NavigationMenuPositionerCssVars from '../positioner/NavigationMenuPositionerCssVars'

export function setPopupSize(popup: HTMLElement, width: number, height: number): void {
  popup.style.setProperty(NavigationMenuPopupCssVars.popupWidth, `${width}px`)
  popup.style.setProperty(NavigationMenuPopupCssVars.popupHeight, `${height}px`)
}

export function setPositionerSize(positioner: HTMLElement, width: number, height: number): void {
  positioner.style.setProperty(NavigationMenuPositionerCssVars.positionerWidth, `${width}px`)
  positioner.style.setProperty(NavigationMenuPositionerCssVars.positionerHeight, `${height}px`)
}

export function setSharedFixedSize(
  popup: HTMLElement,
  positioner: HTMLElement,
  width: number,
  height: number,
): void {
  setPopupSize(popup, width, height)
  setPositionerSize(positioner, width, height)
}
